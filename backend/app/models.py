import uuid
from datetime import UTC, datetime
from enum import StrEnum
from typing import Self

from pydantic import EmailStr, field_validator, model_validator
from sqlalchemy import JSON, Column, DateTime
from sqlmodel import Field, Relationship, SQLModel

from app.core.config import settings


def get_datetime_utc() -> datetime:
    return datetime.now(UTC)


class RoomType(StrEnum):
    BEDROOM = "bedroom"
    LIVING_ROOM = "living_room"
    KITCHEN = "kitchen"
    DINING_ROOM = "dining_room"
    BATHROOM = "bathroom"
    WORSHIP_ROOM = "worship_room"
    GARAGE = "garage"
    OFFICE = "office"
    LAUNDRY_ROOM = "laundry_room"
    GARDEN = "garden"
    OTHER = "other"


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
    items: list[Item] = Relationship(back_populates="owner", cascade_delete=True)
    surveys: list[ConstructionSurvey] = Relationship(back_populates="owner")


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


# ==============================================================================
# GUEST LEAD & ADMIN CONSULTATION MANAGEMENT MODELS
# ==============================================================================


class CustomerStatus(StrEnum):
    NEW = "NEW"
    CONTACTED = "CONTACTED"
    CONSULTING = "CONSULTING"
    CLOSED = "CLOSED"


class CustomerBase(SQLModel):
    full_name: str = Field(min_length=1, max_length=255, description="Họ và tên khách hàng")
    phone: str = Field(min_length=8, max_length=20, index=True, description="Số điện thoại")
    email: EmailStr | None = Field(default=None, max_length=255, description="Email (nếu có)")


class CustomerCreate(CustomerBase):
    pass


class Customer(CustomerBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    created_at: datetime = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    updated_at: datetime = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    surveys: list[ConstructionSurvey] = Relationship(back_populates="customer")
    selections: list[HouseSelection] = Relationship(back_populates="customer")


# Shared properties for ConstructionSurvey
class ConstructionSurveyBase(SQLModel):
    land_area: float = Field(gt=0, description="Diện tích khu đất (m²)")
    land_length: float = Field(gt=0, description="Chiều dài khu đất (m)")
    land_width: float = Field(gt=0, description="Chiều rộng khu đất (m)")
    owner_age: int = Field(
        ge=settings.SURVEY_MIN_OWNER_AGE,
        le=settings.SURVEY_MAX_OWNER_AGE,
        description="Tuổi gia chủ",
    )
    number_of_floors: int = Field(
        ge=settings.SURVEY_MIN_FLOORS,
        le=settings.SURVEY_MAX_FLOORS,
        description="Số tầng mong muốn",
    )
    bedroom_count: int = Field(ge=0, description="Số phòng ngủ")
    bathroom_count: int = Field(ge=0, description="Số phòng tắm")
    budget: float = Field(gt=0, description="Ngân sách dự kiến (VNĐ)")
    desired_rooms: list[RoomType] = Field(
        default_factory=list,
        description="Danh sách các phòng/chức năng mong muốn",
    )
    additional_requirements: str | None = Field(
        default=None, max_length=1000, description="Ghi chú/yêu cầu riêng"
    )

    @field_validator("desired_rooms")
    @classmethod
    def validate_desired_rooms(cls, v: list[RoomType]) -> list[RoomType]:
        if not v:
            return v
        seen = set()
        for room in v:
            if room != RoomType.OTHER and room in seen:
                raise ValueError(
                    f"Loại phòng '{room.value}' bị lặp lại trong danh sách mong muốn"
                )
            seen.add(room)
        return v

    @model_validator(mode="after")
    def validate_dimension_consistency(self) -> Self:
        if (
            self.land_area is not None
            and self.land_length is not None
            and self.land_width is not None
        ):
            expected_area = self.land_length * self.land_width
            diff = abs(self.land_area - expected_area)
            if expected_area > 0 and (
                diff / expected_area > settings.LAND_AREA_TOLERANCE_RATIO
                and diff > settings.LAND_AREA_TOLERANCE_ABSOLUTE
            ):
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
    owner_age: int | None = Field(
        default=None,
        ge=settings.SURVEY_MIN_OWNER_AGE,
        le=settings.SURVEY_MAX_OWNER_AGE,
    )
    number_of_floors: int | None = Field(
        default=None,
        ge=settings.SURVEY_MIN_FLOORS,
        le=settings.SURVEY_MAX_FLOORS,
    )
    bedroom_count: int | None = Field(default=None, ge=0)
    bathroom_count: int | None = Field(default=None, ge=0)
    budget: float | None = Field(default=None, gt=0)
    desired_rooms: list[RoomType] | None = None
    additional_requirements: str | None = Field(default=None, max_length=1000)

    @field_validator("desired_rooms")
    @classmethod
    def validate_desired_rooms(cls, v: list[RoomType] | None) -> list[RoomType] | None:
        if v is None:
            return v
        seen = set()
        for room in v:
            if room != RoomType.OTHER and room in seen:
                raise ValueError(
                    f"Loại phòng '{room.value}' bị lặp lại trong danh sách mong muốn"
                )
            seen.add(room)
        return v


# Database model
class ConstructionSurvey(ConstructionSurveyBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    owner_id: uuid.UUID | None = Field(
        default=None, foreign_key="user.id", nullable=True, ondelete="SET NULL"
    )
    customer_id: uuid.UUID | None = Field(
        default=None, foreign_key="customer.id", nullable=True, ondelete="SET NULL"
    )
    desired_rooms: list[RoomType] = Field(
        default_factory=list,
        sa_column=Column(JSON, nullable=False, server_default="[]"),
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
    customer: Customer | None = Relationship(back_populates="surveys")


# Properties to return via API
class ConstructionSurveyPublic(ConstructionSurveyBase):
    id: uuid.UUID
    owner_id: uuid.UUID | None = None
    customer_id: uuid.UUID | None = None
    created_at: datetime | None = None
    updated_at: datetime | None = None


class ConstructionSurveysPublic(SQLModel):
    data: list[ConstructionSurveyPublic]
    count: int


# ==============================================================================
# WEEK 3: ENUMS & DOMAIN ENTITIES
# ==============================================================================


class MaterialCategory(StrEnum):
    FOUNDATION = "foundation"
    STRUCTURE = "structure"
    WALL = "wall"
    ROOF = "roof"
    FINISHING = "finishing"
    OTHER = "other"


class MaterialPriceStatus(StrEnum):
    AVAILABLE = "available"
    STALE = "stale"
    UNAVAILABLE = "unavailable"


class HousePlanRoomBase(SQLModel):
    room_type: RoomType
    quantity: int = Field(gt=0, description="Số lượng phòng")
    target_area: float = Field(gt=0, description="Diện tích dự kiến (m²)")


class HousePlanRoom(HousePlanRoomBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    house_plan_id: uuid.UUID = Field(
        foreign_key="houseplan.id", nullable=False, ondelete="CASCADE"
    )
    house_plan: HousePlan = Relationship(back_populates="rooms")


class HousePlanBase(SQLModel):
    code: str = Field(unique=True, index=True, max_length=64, description="Mã mẫu nhà")
    title: str = Field(min_length=1, max_length=255, description="Tên mẫu nhà")
    architectural_style: str = Field(max_length=100, description="Phong cách kiến trúc")
    min_land_area: float = Field(gt=0, description="Diện tích đất tối thiểu (m²)")
    max_land_area: float = Field(gt=0, description="Diện tích đất tối đa (m²)")
    min_land_width: float = Field(gt=0, description="Chiều rộng đất tối thiểu (m)")
    min_land_length: float = Field(gt=0, description="Chiều dài đất tối thiểu (m)")
    number_of_floors: int = Field(ge=1, description="Số tầng")
    bedroom_count: int = Field(ge=0, description="Số phòng ngủ")
    bathroom_count: int = Field(ge=0, description="Số phòng tắm")
    estimated_construction_area: float = Field(
        gt=0, description="Diện tích sàn xây dựng (m²)"
    )
    reference_cost_range_min: float = Field(
        gt=0, description="Khoảng chi phí tham khảo tối thiểu (Dùng cho sơ bộ)"
    )
    reference_cost_range_max: float = Field(
        gt=0, description="Khoảng chi phí tham khảo tối đa (Dùng cho sơ bộ)"
    )
    description: str | None = Field(default=None, max_length=2000)


class HousePlan(HousePlanBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    created_at: datetime | None = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    rooms: list[HousePlanRoom] = Relationship(
        back_populates="house_plan", cascade_delete=True
    )


class HousePlanRoomPublic(HousePlanRoomBase):
    id: uuid.UUID


class HousePlanPublic(HousePlanBase):
    id: uuid.UUID
    created_at: datetime | None = None
    rooms: list[HousePlanRoomPublic] = []


class HousePlansPublic(SQLModel):
    data: list[HousePlanPublic]
    count: int


# --- Material & Normative Rules Entities ---


class MaterialBase(SQLModel):
    code: str = Field(unique=True, index=True, max_length=64, description="Mã vật tư")
    name: str = Field(min_length=1, max_length=255, description="Tên vật tư")
    category: MaterialCategory = Field(description="Phân loại vật tư")
    unit: str = Field(max_length=32, description="Đơn vị tính (kg, m3, m2, viên, ...)")
    description: str | None = Field(default=None, max_length=1000)


class Material(MaterialBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    created_at: datetime | None = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )


class MaterialPublic(MaterialBase):
    id: uuid.UUID


class MaterialPriceBase(SQLModel):
    material_code: str = Field(
        max_length=64, index=True, description="Mã vật tư tham chiếu"
    )
    price: float = Field(gt=0, description="Đơn giá vật tư (VNĐ)")
    currency: str = Field(default="VND", max_length=10)
    source: str = Field(max_length=255, description="Nguồn thu thập giá")
    source_url: str | None = Field(default=None, max_length=500)


class MaterialPrice(MaterialPriceBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    collected_at: datetime = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )


class MaterialPricePublic(MaterialPriceBase):
    id: uuid.UUID
    collected_at: datetime
    status: MaterialPriceStatus = MaterialPriceStatus.AVAILABLE


class MaterialRuleBase(SQLModel):
    construction_item: str = Field(
        max_length=100,
        index=True,
        description="Cấu kiện xây dựng (vd: concrete_m3, wall_brick_m2)",
    )
    material_code: str = Field(
        max_length=64, index=True, description="Mã vật tư áp dụng"
    )
    basis_quantity: float = Field(
        gt=0, description="Đại lượng đo lường cơ sở (vd: 1.0)"
    )
    basis_unit: str = Field(
        max_length=32, description="Đơn vị đại lượng cơ sở (vd: m3, m2)"
    )
    coefficient: float = Field(gt=0, description="Hệ số định mức vật tư")
    coefficient_unit: str = Field(
        max_length=32, description="Đơn vị tính của hệ số (vd: kg, viên)"
    )
    rule_version: str = Field(
        default="v1.0", max_length=32, description="Phiên bản định mức"
    )
    is_active: bool = Field(default=True, description="Trạng thái kích hoạt")


class MaterialRule(MaterialRuleBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)


# --- Estimate & EstimateItem Entities (Reproducibility Snapshot) ---


class EstimateItemBase(SQLModel):
    category: MaterialCategory
    material_code: str = Field(max_length=64)
    material_name: str = Field(max_length=255)
    quantity: float = Field(ge=0)
    unit: str = Field(max_length=32)
    unit_price: float | None = Field(default=None, ge=0)
    total_price: float | None = Field(default=None, ge=0)
    price_source: str | None = Field(default=None, max_length=255)
    price_collected_at: datetime | None = Field(
        default=None,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    price_status: MaterialPriceStatus = Field(default=MaterialPriceStatus.UNAVAILABLE)


class EstimateItem(EstimateItemBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    estimate_id: uuid.UUID = Field(
        foreign_key="estimate.id", nullable=False, ondelete="CASCADE"
    )
    estimate: Estimate = Relationship(back_populates="items")


class EstimateBase(SQLModel):
    survey_id: uuid.UUID | None = Field(
        default=None, description="ID khảo sát liên quan (nếu có)"
    )
    house_plan_id: uuid.UUID = Field(description="ID mẫu nhà được chọn")
    rule_version_used: str = Field(
        max_length=32, description="Phiên bản định mức được dùng"
    )
    total_area: float = Field(gt=0, description="Tổng diện tích xây dựng (m²)")
    subtotal_cost: float = Field(
        ge=0, description="Tổng chi phí vật tư tính được (VNĐ)"
    )
    total_cost: float = Field(ge=0, description="Tổng dự toán chi phí (VNĐ)")
    currency: str = Field(default="VND", max_length=10)
    has_missing_prices: bool = Field(
        default=False, description="Đánh dấu nếu có vật tư chưa có giá hoặc giá hết hạn"
    )
    assumptions: str | None = Field(
        default=None, max_length=2000, description="Các giả định & lưu ý tính toán"
    )


class Estimate(EstimateBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    created_at: datetime = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    items: list[EstimateItem] = Relationship(
        back_populates="estimate", cascade_delete=True
    )


class EstimateItemPublic(EstimateItemBase):
    id: uuid.UUID


class EstimatePublic(EstimateBase):
    id: uuid.UUID
    created_at: datetime
    items: list[EstimateItemPublic] = []


# --- API Input/Output DTO Schemas ---


class LandAnalysisInput(SQLModel):
    land_area: float = Field(gt=0, description="Diện tích đất (m²)")
    land_length: float = Field(gt=0, description="Chiều dài đất (m)")
    land_width: float = Field(gt=0, description="Chiều rộng đất (m)")
    desired_floors: int = Field(ge=1, description="Số tầng mong muốn")
    bedroom_count: int = Field(ge=0, description="Số phòng ngủ mong muốn")
    bathroom_count: int = Field(ge=0, description="Số phòng tắm mong muốn")
    estimated_budget: float = Field(
        default=0.0, ge=0, description="Ngân sách dự kiến (VNĐ)"
    )
    desired_rooms: list[RoomType] = Field(default_factory=list)


class LandAnalysisResult(SQLModel):
    is_valid: bool
    land_area: float
    land_length: float
    land_width: float
    max_allowed_construction_density: float = Field(
        description="Mật độ xây dựng tối đa theo quy định quy hoạch"
    )
    max_building_footprint_area: float = Field(
        description="Diện tích xây dựng tầng 1 tối đa (m²)"
    )
    estimated_total_usable_area: float = Field(
        description="Tổng diện tích sàn sử dụng dự kiến (m²)"
    )
    layout_constraints: list[str] = Field(
        default_factory=list, description="Các ràng buộc lập quy hoạch/bố trí công năng"
    )
    warnings: list[str] = Field(
        default_factory=list, description="Cảnh báo kỹ thuật/quy hoạch"
    )
    disclaimer: str = Field(
        default="Đây là công cụ hỗ trợ lập phương án sơ bộ, không thay thế hồ sơ thiết kế hoặc chỉ định của kỹ sư kết cấu chuyên nghiệp."
    )


class HouseRecommendationRequest(SQLModel):
    land_analysis: LandAnalysisInput
    architectural_style: str | None = None


class HouseRecommendation(SQLModel):
    house_plan: HousePlanPublic
    match_score: float = Field(ge=0.0, le=100.0, description="Điểm số phù hợp (0-100)")
    reasons: list[str] = Field(description="Lý do đề xuất phù hợp")
    warnings: list[str] = Field(
        default_factory=list, description="Cảnh báo chênh lệch requirement"
    )
    estimated_construction_area: float
    reference_cost_range_min: float
    reference_cost_range_max: float


class HouseRecommendationResponse(SQLModel):
    recommendations: list[HouseRecommendation]
    total_candidates_evaluated: int
    recommendation_source: str = Field(
        description="Nguồn đề xuất: 'ai_ranked' hoặc 'deterministic_fallback'"
    )


class MaterialQuantityItem(SQLModel):
    category: MaterialCategory
    material_code: str
    material_name: str
    quantity: float
    unit: str
    basis_quantity_applied: float
    applied_rule_version: str


class MaterialQuantityResult(SQLModel):
    house_plan_id: uuid.UUID
    total_construction_area: float
    items: list[MaterialQuantityItem]


class EstimateCalculateRequest(SQLModel):
    survey_id: uuid.UUID | None = None
    house_plan_id: uuid.UUID
    land_area: float = Field(gt=0)
    land_length: float = Field(gt=0)
    land_width: float = Field(gt=0)
    number_of_floors: int = Field(ge=1)


# ==============================================================================
# PHASE 4: FENG SHUI, CONSTRUCTION SCHEDULE & MASTER PROPOSAL MODELS
# ==============================================================================


class FengShuiGroup(StrEnum):
    DONG_TU_MENH = "dong_tu_menh"
    TAY_TU_MENH = "tay_tu_menh"


class FengShuiRating(StrEnum):
    SINH_KHI = "sinh_khi"
    THIEN_Y = "thien_y"
    DIEN_NIEN = "dien_nien"
    PHUC_VI = "phuc_vi"
    TUYET_MENH = "tuyet_menh"
    NGU_QUY = "ngu_quy"
    LUC_SAT = "luc_sat"
    HOA_HAI = "hoa_hai"


class FengShuiRuleBase(SQLModel):
    cung_menh: str = Field(
        index=True,
        max_length=50,
        description="Cung mệnh: Càn, Khảm, Cấn, Chấn, Tốn, Ly, Khôn, Đoài",
    )
    group: FengShuiGroup = Field(description="Nhóm mệnh: Đông Tứ Mệnh hoặc Tây Tứ Mệnh")
    direction: str = Field(
        index=True,
        max_length=20,
        description="Hướng: Bắc, Nam, Đông, Tây, Đông Nam, Đông Bắc, Tây Nam, Tây Bắc",
    )
    rating: FengShuiRating = Field(
        description="Đánh giá phong thủy: Sinh Khí, Thiên Y, ..."
    )
    description: str = Field(max_length=255, description="Ý nghĩa cát/hung của hướng")
    active: bool = Field(default=True, description="Trạng thái quy tắc")


class FengShuiRule(FengShuiRuleBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)


class FengShuiRequest(SQLModel):
    birth_year: int = Field(
        ge=1900, le=2100, description="Năm sinh gia chủ (Dương lịch)"
    )
    gender: str = Field(description="Giới tính gia chủ: 'male' hoặc 'female'")
    proposed_direction: str | None = Field(
        default=None, description="Hướng nhà dự kiến (Tùy chọn)"
    )


class FengShuiDirectionItem(SQLModel):
    direction: str
    rating: FengShuiRating
    description: str
    is_favorable: bool


class FengShuiResult(SQLModel):
    birth_year: int
    gender: str
    cung_menh: str
    group: FengShuiGroup
    favorable_directions: list[FengShuiDirectionItem]
    avoided_directions: list[FengShuiDirectionItem]
    proposed_direction_evaluation: FengShuiDirectionItem | None = None
    disclaimer: str


class ConstructionScheduleNormBase(SQLModel):
    phase_code: str = Field(
        unique=True, index=True, max_length=50, description="Mã giai đoạn"
    )
    phase_name: str = Field(max_length=255, description="Tên giai đoạn thi công")
    base_days: float = Field(ge=0, description="Số ngày thi công cơ sở")
    days_per_100m2: float = Field(
        ge=0, description="Số ngày tăng thêm cho mỗi 100m² xây dựng"
    )
    floor_multiplier: float = Field(
        default=1.0, ge=0.5, description="Hệ số nhân theo số tầng"
    )
    sequence_order: int = Field(index=True, ge=1, description="Thứ tự thực hiện")
    active: bool = Field(default=True, description="Trạng thái kích hoạt")


class ConstructionScheduleNorm(ConstructionScheduleNormBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)


class ConstructionPhaseItem(SQLModel):
    phase_code: str
    phase_name: str
    duration_days: int
    sequence_order: int
    start_day_offset: int
    end_day_offset: int
    dependencies: list[str] = Field(default_factory=list)


class ConstructionScheduleRequest(SQLModel):
    total_construction_area: float = Field(
        gt=0, description="Tổng diện tích xây dựng (m²)"
    )
    number_of_floors: int = Field(ge=1, description="Số tầng")


class ConstructionScheduleResult(SQLModel):
    total_construction_area: float
    number_of_floors: int
    total_calendar_days: int
    phases: list[ConstructionPhaseItem]
    assumptions: str


class FinalProposalRequest(SQLModel):
    survey_id: uuid.UUID | None = None
    house_plan_id: uuid.UUID | None = None
    full_name: str | None = Field(default=None, max_length=255)
    phone: str | None = Field(default=None, max_length=20)
    email: EmailStr | None = Field(default=None, max_length=255)
    land_width: float = Field(gt=0)
    land_length: float = Field(gt=0)
    number_of_floors: int = Field(ge=1)
    bedroom_count: int = Field(default=3, ge=0)
    bathroom_count: int = Field(default=2, ge=0)
    architectural_style: str | None = None
    owner_birth_year: int = Field(ge=1900, le=2100)
    owner_gender: str = Field(default="male")
    proposed_direction: str | None = None


class FinalProposalResponse(SQLModel):
    survey_id: uuid.UUID | None = None
    customer_id: uuid.UUID | None = None
    land_analysis: LandAnalysisResult
    selected_house_plan: HousePlanPublic | None = None
    recommendations: list[HouseRecommendation] = Field(default_factory=list)
    recommendation_source: str | None = None
    material_quantity: MaterialQuantityResult
    cost_estimate: EstimatePublic
    feng_shui: FengShuiResult
    schedule: ConstructionScheduleResult
    generated_at: datetime = Field(default_factory=get_datetime_utc)


# ==============================================================================
# HOUSE SELECTIONS & ADMIN DTO SCHEMAS
# ==============================================================================


class HouseSelectionBase(SQLModel):
    customer_id: uuid.UUID = Field(foreign_key="customer.id", index=True)
    survey_id: uuid.UUID | None = Field(
        default=None, foreign_key="constructionsurvey.id", nullable=True
    )
    house_plan_id: uuid.UUID = Field(foreign_key="houseplan.id", index=True)
    status: CustomerStatus = Field(default=CustomerStatus.NEW, description="Trạng thái xử lý lead")
    notes: str | None = Field(default=None, max_length=1000, description="Ghi chú tư vấn của Admin")


class HouseSelection(HouseSelectionBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    selected_at: datetime = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    created_at: datetime = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    updated_at: datetime = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    customer: Customer = Relationship(back_populates="selections")
    survey: ConstructionSurvey | None = Relationship()
    house_plan: HousePlan = Relationship()


class HouseSelectionPublic(HouseSelectionBase):
    id: uuid.UUID
    selected_at: datetime
    created_at: datetime
    updated_at: datetime
    house_plan: HousePlanPublic | None = None


class CustomerPublic(CustomerBase):
    id: uuid.UUID
    created_at: datetime
    updated_at: datetime
    selections: list[HouseSelectionPublic] = []
    surveys: list[ConstructionSurveyPublic] = []


class CustomerLeadDetailPublic(SQLModel):
    customer: CustomerPublic
    latest_survey: ConstructionSurveyPublic | None = None
    selected_house_plan: HousePlanPublic | None = None
    selection: HouseSelectionPublic | None = None
    ai_recommendations: list[HouseRecommendation] = Field(default_factory=list)


class CustomersPublic(SQLModel):
    data: list[CustomerLeadDetailPublic]
    count: int


class HouseSelectionConfirmRequest(SQLModel):
    full_name: str = Field(min_length=1, max_length=255)
    phone: str = Field(min_length=8, max_length=20)
    email: EmailStr | None = Field(default=None, max_length=255)
    survey_id: uuid.UUID | None = None
    house_plan_id: uuid.UUID
    notes: str | None = Field(default=None, max_length=1000)


class CustomerStatusUpdate(SQLModel):
    status: CustomerStatus
    notes: str | None = Field(default=None, max_length=1000)


class AdminDashboardStats(SQLModel):
    total_customers: int
    new_leads: int
    contacted_leads: int
    consulting_leads: int
    closed_leads: int
