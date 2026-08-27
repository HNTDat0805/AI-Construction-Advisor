import uuid
from datetime import UTC, datetime

from pydantic import EmailStr, model_validator
from sqlalchemy import DateTime
from sqlmodel import Field, Relationship, SQLModel


def get_datetime_utc() -> datetime:
    return datetime.now(UTC)


# Shared properties
class UserBase(SQLModel):
    email: EmailStr = Field(unique=True, index=True, max_length=255)
    is_active: bool = True
    is_superuser: bool = False
    full_name: str | None = Field(default=None, max_length=255)


# Properties to receive via API on creation
class UserCreate(UserBase):
    password: str = Field(min_length=8, max_length=128)


class UserRegister(SQLModel):
    email: EmailStr = Field(max_length=255)
    password: str = Field(min_length=8, max_length=128)
    full_name: str | None = Field(default=None, max_length=255)


# Properties to receive via API on update, all are optional
class UserUpdate(SQLModel):
    email: EmailStr | None = Field(default=None, max_length=255)
    is_active: bool | None = None
    is_superuser: bool | None = None
    full_name: str | None = Field(default=None, max_length=255)
    password: str | None = Field(default=None, min_length=8, max_length=128)


class UserUpdateMe(SQLModel):
    full_name: str | None = Field(default=None, max_length=255)
    email: EmailStr | None = Field(default=None, max_length=255)


class UpdatePassword(SQLModel):
    current_password: str = Field(min_length=8, max_length=128)
    new_password: str = Field(min_length=8, max_length=128)


# Database model, database table inferred from class name
class User(UserBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    hashed_password: str
    created_at: datetime | None = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    items: list["Item"] = Relationship(back_populates="owner", cascade_delete=True)
    surveys: list["ConstructionSurvey"] = Relationship(back_populates="owner")



# Properties to return via API, id is always required
class UserPublic(UserBase):
    id: uuid.UUID
    created_at: datetime | None = None


class UsersPublic(SQLModel):
    data: list[UserPublic]
    count: int


# Shared properties
class ItemBase(SQLModel):
    title: str = Field(min_length=1, max_length=255)
    description: str | None = Field(default=None, max_length=255)


# Properties to receive on item creation
class ItemCreate(ItemBase):
    pass


# Properties to receive on item update
class ItemUpdate(SQLModel):
    title: str | None = Field(default=None, min_length=1, max_length=255)
    description: str | None = Field(default=None, max_length=255)


# Database model, database table inferred from class name
class Item(ItemBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    created_at: datetime | None = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    owner_id: uuid.UUID = Field(
        foreign_key="user.id", nullable=False, ondelete="CASCADE"
    )
    owner: User | None = Relationship(back_populates="items")


# Properties to return via API, id is always required
class ItemPublic(ItemBase):
    id: uuid.UUID
    owner_id: uuid.UUID
    created_at: datetime | None = None


class ItemsPublic(SQLModel):
    data: list[ItemPublic]
    count: int


# Generic message
class Message(SQLModel):
    message: str


# JSON payload containing access token
class Token(SQLModel):
    access_token: str
    token_type: str = "bearer"


# Contents of JWT token
class TokenPayload(SQLModel):
    sub: str | None = None


class NewPassword(SQLModel):
    token: str
    new_password: str = Field(min_length=8, max_length=128)


# Shared properties for ConstructionSurvey
class ConstructionSurveyBase(SQLModel):
    land_area: float = Field(gt=0, description="Diện tích khu đất (m²)")
    land_length: float = Field(gt=0, description="Chiều dài khu đất (m)")
    land_width: float = Field(gt=0, description="Chiều rộng khu đất (m)")
    owner_age: int = Field(gt=0, le=120, description="Tuổi gia chủ")
    number_of_floors: int = Field(ge=1, description="Số tầng mong muốn")
    bedroom_count: int = Field(ge=0, description="Số phòng ngủ")
    bathroom_count: int = Field(ge=0, description="Số phòng tắm")
    budget: float = Field(gt=0, description="Ngân sách dự kiến (VNĐ)")
    additional_requirements: str | None = Field(
        default=None, max_length=1000, description="Ghi chú/yêu cầu riêng"
    )

    @model_validator(mode="after")
    def validate_dimension_consistency(self) -> "ConstructionSurveyBase":
        if (
            self.land_area is not None
            and self.land_length is not None
            and self.land_width is not None
        ):
            expected_area = self.land_length * self.land_width
            diff = abs(self.land_area - expected_area)
            if expected_area > 0 and (diff / expected_area > 0.25 and diff > 5.0):
                raise ValueError(
                    f"Diện tích khu đất ({self.land_area:.1f} m²) không phù hợp với chiều dài ({self.land_length:.1f} m) × chiều rộng ({self.land_width:.1f} m = {expected_area:.1f} m²)"
                )
        return self


# Properties to receive on construction survey creation
class ConstructionSurveyCreate(ConstructionSurveyBase):
    pass


# Properties to receive on construction survey update
class ConstructionSurveyUpdate(SQLModel):
    land_area: float | None = Field(default=None, gt=0)
    land_length: float | None = Field(default=None, gt=0)
    land_width: float | None = Field(default=None, gt=0)
    owner_age: int | None = Field(default=None, gt=0, le=120)
    number_of_floors: int | None = Field(default=None, ge=1)
    bedroom_count: int | None = Field(default=None, ge=0)
    bathroom_count: int | None = Field(default=None, ge=0)
    budget: float | None = Field(default=None, gt=0)
    additional_requirements: str | None = Field(default=None, max_length=1000)


# Database model
class ConstructionSurvey(ConstructionSurveyBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    owner_id: uuid.UUID | None = Field(
        default=None, foreign_key="user.id", nullable=True, ondelete="SET NULL"
    )
    created_at: datetime | None = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    updated_at: datetime | None = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    owner: User | None = Relationship(back_populates="surveys")


# Properties to return via API
class ConstructionSurveyPublic(ConstructionSurveyBase):
    id: uuid.UUID
    owner_id: uuid.UUID | None = None
    created_at: datetime | None = None
    updated_at: datetime | None = None


class ConstructionSurveysPublic(SQLModel):
    data: list[ConstructionSurveyPublic]
    count: int

