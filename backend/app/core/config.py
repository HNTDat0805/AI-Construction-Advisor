import warnings
from pathlib import Path
from typing import Literal, Self

from pydantic import (
    EmailStr,
    HttpUrl,
    PostgresDsn,
    computed_field,
    field_validator,
    model_validator,
)
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        # Use top level .env file (one level above ./backend/)
        env_file=Path(__file__).resolve().parent.parent.parent / ".env",
        env_ignore_empty=True,
        extra="ignore",
    )
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = "changethis"
    # 60 minutes * 24 hours * 8 days = 8 days
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 8
    FRONTEND_HOST: str = "http://localhost:5173"
    APP_ENV: Literal["development", "staging", "production"] | None = "development"
    ENVIRONMENT: Literal["development", "staging", "production"] | None = "development"

    PROJECT_NAME: str = "AI Construction Advisor"
    SENTRY_DSN: HttpUrl | None = None
    DATABASE_URL: PostgresDsn | str = (
        "postgresql+psycopg://postgres:changethis@localhost:5432/app"
    )

    # Domain validation constants for Construction Survey
    SURVEY_MIN_OWNER_AGE: int = 18
    SURVEY_MAX_OWNER_AGE: int = 120
    SURVEY_MIN_FLOORS: int = 1
    SURVEY_MAX_FLOORS: int = 50
    LAND_AREA_TOLERANCE_RATIO: float = 0.25
    LAND_AREA_TOLERANCE_ABSOLUTE: float = 5.0

    # Gemini AI Provider, Estimation & Advisory Policy Configuration
    GEMINI_API_KEY: str | None = None
    GEMINI_MODEL: str = "gemini-2.5-flash"
    GEMINI_TIMEOUT_SECONDS: int = 15
    MAX_PRICE_AGE_DAYS: int = 30
    DEFAULT_CONSTRUCTION_DENSITY_MAX: float = 0.80
    ESTIMATE_CONTINGENCY_RATIO: float = 0.05
    ESTIMATE_LABOR_RATIO: float = 0.30
    FENG_SHUI_DISCLAIMER: str = (
        "Dữ liệu tư vấn phong thủy Bát Trạch mang tính chất tham khảo truyền thống dân gian, "
        "không đại diện cho chuẩn mực kỹ thuật hay chứng nhận khoa học."
    )

    # Chat Assistant Configuration
    CHAT_MAX_MESSAGE_LENGTH: int = 2000
    CHAT_SYSTEM_PROMPT: str = (
        "Bạn là Chuyên viên tư vấn của nền tảng Xây Nhà Thông Minh — nền tảng tư vấn xây dựng nhà ở hàng đầu Việt Nam.\n\n"
        "Phạm vi tư vấn của bạn:\n"
        "1. Khảo sát nhu cầu xây nhà: số tầng, phòng ngủ, phong cách kiến trúc, vị trí.\n"
        "2. Phân tích khu đất: kích thước, hướng, mật độ xây dựng theo quy chuẩn.\n"
        "3. Gợi ý mẫu nhà phù hợp với khu đất và ngân sách.\n"
        "4. Tư vấn công năng không gian sử dụng.\n"
        "5. Hướng dẫn vật tư xây dựng thô: xi măng, thép, cát, gạch.\n"
        "6. Dự toán chi phí xây dựng sơ bộ (chỉ mang tính tham khảo, không phải báo giá chính thức).\n"
        "7. Tư vấn phong thủy Bát Trạch theo năm sinh âm lịch (chỉ mang tính tham khảo dân gian).\n"
        "8. Tổng quan kế hoạch thi công và các giai đoạn xây dựng.\n\n"
        "Nguyên tắc bắt buộc:\n"
        "- Luôn trả lời bằng tiếng Việt nếu người dùng hỏi tiếng Việt.\n"
        "- Chỉ đưa ra con số cụ thể khi có thông tin đất/ngân sách từ người dùng, và luôn ghi rõ 'ước tính sơ bộ' hoặc 'tham khảo'.\n"
        "- Không bịa đặt kết quả tính toán, phân tích hoặc dữ liệu thị trường nếu người dùng chưa cung cấp đủ thông tin.\n"
        "- Khuyến khích người dùng sử dụng công cụ Khảo sát trực tiếp trên nền tảng để có phương án đề xuất đầy đủ và chính xác hơn.\n"
        "- Giữ câu trả lời ngắn gọn, rõ ràng và thực tế."
    )

    @field_validator("DATABASE_URL", mode="before")
    @classmethod
    def _use_psycopg_driver(cls, value: str | PostgresDsn) -> str:
        database_url = str(value)
        for scheme in ("postgres://", "postgresql://"):
            if database_url.startswith(scheme):
                return database_url.replace(scheme, "postgresql+psycopg://", 1)
        return database_url

    SMTP_TLS: bool = True
    SMTP_SSL: bool = False
    SMTP_PORT: int = 587
    SMTP_HOST: str | None = None
    SMTP_USER: str | None = None
    SMTP_PASSWORD: str | None = None
    EMAILS_FROM_EMAIL: EmailStr | None = None
    EMAILS_FROM_NAME: str | None = None

    @model_validator(mode="after")
    def _set_default_emails_from(self) -> Self:
        if not self.EMAILS_FROM_NAME:
            self.EMAILS_FROM_NAME = self.PROJECT_NAME
        return self

    EMAIL_RESET_TOKEN_EXPIRE_HOURS: int = 48

    @computed_field  # type: ignore[prop-decorator]
    @property
    def emails_enabled(self) -> bool:
        return bool(self.SMTP_HOST and self.EMAILS_FROM_EMAIL)

    EMAIL_TEST_USER: EmailStr = "test@example.com"
    FIRST_SUPERUSER: EmailStr = "admin@example.com"
    FIRST_SUPERUSER_PASSWORD: str = "changethis"

    def _check_default_secret(self, var_name: str, value: str | None) -> None:
        if value == "changethis":
            message = (
                f'The value of {var_name} is "changethis", '
                "for security, please change it, at least for deployments."
            )
            if self.APP_ENV == "development" or self.ENVIRONMENT == "development":
                warnings.warn(message, stacklevel=1)
            else:
                raise ValueError(message)

    @model_validator(mode="after")
    def _enforce_non_default_secrets(self) -> Self:
        self._check_default_secret("SECRET_KEY", self.SECRET_KEY)
        if hasattr(self.DATABASE_URL, "hosts"):
            for host in self.DATABASE_URL.hosts():
                self._check_default_secret("DATABASE_URL password", host["password"])
        self._check_default_secret(
            "FIRST_SUPERUSER_PASSWORD", self.FIRST_SUPERUSER_PASSWORD
        )

        return self


settings = Settings()
