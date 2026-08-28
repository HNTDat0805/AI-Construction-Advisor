# Backend Reference

Tài liệu này tóm tắt kiến trúc, API routes, các engine nghiệp vụ, cơ sở dữ liệu và tích hợp AI của Backend.

---

## 1. Overview & Architecture

Backend được viết bằng **Python 3.14+**, phát triển trên nền **FastAPI / Starlette** và thực thi qua **Hypercorn** ASGI server.

* **Pattern**: Separation of concerns giữa Router (`app/api/routes`), Services (`app/services`), Persistence (`app/models.py`, `app/crud`) và Core Config (`app/core/config.py`).
* **Security**: Authentication JWT OAuth2 mã hóa mật khẩu via `pwdlib` (argon2/bcrypt). Endpoints admin được bảo mật theo `is_superuser`.

---

## 2. API Groups

Tất cả API endpoints nằm tại prefix `/api/v1`:

| API Prefix | Access | Function |
| :--- | :--- | :--- |
| `/api/v1/surveys` | Public (Guest) | Đăng ký & nộp thông tin khảo sát nhu cầu khu đất |
| `/api/v1/proposals` | Public (Guest) | Sinh đề xuất mẫu nhà AI, bóc tách vật tư & dự toán |
| `/api/v1/house-selections` | Public (Guest) | Xác nhận "Chốt mẫu nhà" và lưu thông tin lead |
| `/api/v1/admin/customers` | **Superuser** | Dashboard CRM thống kê, lọc và cập nhật lead khách hàng |
| `/api/v1/login` | Public / Admin | Đăng nhập Admin lấy OAuth2 Access Token |

*Chi tiết schemas và parameters tự động phát sinh qua Swagger UI tại `/docs`.*

---

## 3. Business Services & Engines (`app/services/`)

* **`proposal_orchestrator.py`**: Điều phối chính giữa các engine nghiệp vụ và AI Provider.
* **`land_analysis.py`**: Phân tích diện tích đất, mật độ xây dựng và diện tích sàn ước tính.
* **`material_engine.py`**: Bóc tách khối lượng xi măng, cát, thép, gạch, bê tông, sơn.
* **`cost_engine.py`**: Tính toán tổng dự toán thô và trọn gói hoàn thiện theo m².
* **`feng_shui.py`**: Tra cứu quẻ Mệnh Bát Trạch và hướng nhà theo tuổi gia chủ.
* **`construction_schedule.py`**: Lập tiến độ thi công 5 giai đoạn chi tiết.

---

## 4. Database (`app/models.py`)

Cơ sở dữ liệu sử dụng **PostgreSQL 18** và ORM **SQLModel** (SQLAlchemy + Pydantic), quản lý migration qua **Alembic**.

### Các Entity Chính:
* **`Customer`**: Lưu vết khách hàng tiềm năng (`phone_number` unique index, `full_name`, `email`).
* **`HouseSelection`**: Mẫu nhà khách chọn (`customer_id`, `house_plan_id`, `status`: `NEW`, `CONTACTED`, `CONSULTING`, `CLOSED`).
* **`ConstructionSurvey`**: Bản khảo sát thông số đất (`land_width`, `land_length`, `budget`, `num_floors`).
* **`User`**: Tài khoản hệ thống Admin (`email`, `hashed_password`, `is_superuser`).

---

## 5. AI Integration (`app/services/ai_service.py`)

* **Provider**: Sử dụng duy nhất **Google Gemini API** qua SDK `google-genai`.
* **Output**: Ép cấu trúc đầu ra JSON Schema (Structured Output) với 3 phương án mẫu nhà.
* **Fallback**: Tự động kích hoạt heuristic fallback nếu mất kết nối hoặc quá timeout.
* **Config**: Cấu hình qua `.env` với `GEMINI_API_KEY`, `GEMINI_MODEL="gemini-2.5-flash"`, `GEMINI_TIMEOUT_SECONDS=15`.
