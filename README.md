# AI Construction Advisor

> Nền tảng tư vấn xây dựng thông minh ứng dụng AI & Business Engines hỗ trợ khảo sát khu đất, đề xuất kiến trúc 2D/3D, bóc tách vật tư, dự toán chi phí và quản lý khách hàng tiềm năng.

---

## Project Overview

**AI Construction Advisor** là dự án phần mềm nguồn mở được phát triển phục vụ giải pháp chuyển đổi số trong ngành xây dựng dân dụng. Hệ thống hỗ trợ chủ nhà, kiến trúc sư và nhà thầu tự động hóa quy trình tư vấn ban đầu — từ khảo sát nhu cầu, phân tích chỉ số khu đất, đề xuất mẫu nhà cá nhân hóa bằng Google Gemini AI đến lập dự toán vật tư, chi phí và phong thủy.

---

## Problem

Khách hàng cá nhân khi chuẩn bị xây nhà thường gặp nhiều khó khăn:
1. **Thông tin phân mảnh**: Phải tham khảo rời rạc thông số đất, tư vấn phong thủy và mẫu nhà ở nhiều nguồn khác nhau.
2. **Chi phí & Vật tư thiếu minh bạch**: Khó hình dung khối lượng vật tư (xi măng, cát, thép, gạch) và dự toán tổng thể trước khi gặp thầu.
3. **Rào cản tư vấn ban đầu**: Các công ty xây dựng tốn nhiều thời gian tư vấn sơ bộ cho khách hàng chưa chốt nhu cầu rõ ràng.

---

## Solution

**AI Construction Advisor** giải quyết các thách thức trên thông qua luồng làm việc tự động hóa tập trung (Guest Zero-Login Flow):

```text
Survey (Khảo sát đất & nhu cầu)
         │
         ▼
Land Analysis (Phân tích chỉ số xây dựng)
         │
         ▼
House Proposal (Gợi ý mẫu nhà phù hợp)
         │
         ▼
House Selection (Xem mẫu & Chốt phương án)
         │
         ▼
Material & Cost Engines (Bóc tách vật tư & Dự toán m²)
         │
         ▼
Feng Shui & Schedule (Phong thủy Bát Trạch & Kế hoạch thi công)
         │
         ▼
Guest Lead / Admin CRM (Chuyển tiếp Lead cho Kiến trúc sư)
```

---

## Key Features

- **Land & Construction Survey**: Khảo sát kích thước đất (rộng, dài), diện tích, ngân sách, số tầng và nhu cầu phòng ngủ mà không cần đăng nhập.
- **AI House Proposal (2D/3D)**: Đề xuất 3 phương án kiến trúc bằng Google Gemini AI kèm mô tả công năng và xem bản vẽ 2D/3D.
- **Material Quantity Calculation**: Bóc tách khối lượng xi măng (kg), cát (m³), thép (kg), gạch (viên), bê tông (m³) và sơn (lít).
- **Cost Estimation**: Tính dự toán chi phí phần thô và trọn gói hoàn thiện theo m² sàn xây dựng.
- **Feng Shui Analysis**: Tư vấn hướng nhà Bát Trạch theo năm sinh gia chủ.
- **Construction Schedule**: Lập tiến độ thi công 5 giai đoạn chi tiết.
- **Guest Lead & Admin CRM**: Khách hàng chốt mẫu nhà gửi thông tin liên hệ; Quản trị viên theo dõi và quản lý leads trên Admin Dashboard.
- **Market Material Pricing**: *Partially implemented* (Tính theo công thức định mức m² hiện tại; kết nối API giá thị trường thời gian thực nằm trong Roadmap).

---

## Architecture

Hệ thống được thiết kế theo kiến trúc Layered Architecture mượt mà:

```mermaid
flowchart TD
    Client["React 19 SPA (Vite + TanStack Router)"]
    API["FastAPI / Starlette ASGI Server (Hypercorn)"]
    Services["Service Layer (Proposal Orchestrator & Engines)"]
    DB[("PostgreSQL 18 (SQLModel ORM)")]
    AI["Google Gemini API (google-genai SDK)"]

    Client -->|RESTful APIs| API
    API --> Services
    Services --> DB
    Services --> AI
```

*Xem thêm chi tiết tại [docs/architecture.md](./docs/architecture.md).*

---

## Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Backend** | Python 3.14+, FastAPI / Starlette, Hypercorn | RESTful API & ASGI server |
| **ORM & Database** | SQLModel, PostgreSQL 18, Alembic | Entity persistence & migrations |
| **AI Integration** | Google Gemini API (`google-genai` SDK) | AI house proposal generation |
| **Frontend** | React 19, TypeScript 6, Vite 8, Bun | SPA framework & bundler |
| **Routing & State** | TanStack Router, TanStack Query v5 | Type-safe routing & server state |
| **UI & Styling** | Tailwind CSS v4, Radix UI, Lucide Icons | Responsive UI design system |
| **DevOps & Testing**| Docker Compose, Pytest, Playwright | Container runtime & test suite |

---

## Open Source

Dự án được phát triển dưới dạng phần mềm nguồn mở nhằm tham gia cuộc thi **Olympic Tin học Sinh viên Việt Nam 2026 (OLP 2026) — Phân môn Phần mềm nguồn mở**.

- **Source Code**: [https://github.com/HNTDat0805/AI-Construction-Advisor](https://github.com/HNTDat0805/AI-Construction-Advisor)
- **License**: [MIT License](./LICENSE) (OSI-approved open-source license)
- **Issue Tracker**: [GitHub Issues](https://github.com/HNTDat0805/AI-Construction-Advisor/issues)
- **Releases**: *NOT AVAILABLE YET (Giai đoạn chuẩn bị dự thi OLP 2026)*

---

## Build & Run from Source

### 1. Khởi động Cơ sở dữ liệu PostgreSQL
```bash
docker compose up -d db
```

### 2. Khởi động Backend API
```bash
cd backend
uv sync
uv run bash scripts/prestart.sh
uv run hypercorn app.main:app --reload
```
* Swagger UI Docs: `http://localhost:8000/docs`

### 3. Khởi động Frontend Web App
```bash
cd frontend
bun install
bun run dev
```
* App URL: `http://localhost:5173`

*Xem chi tiết quy trình setup tại [docs/development.md](./docs/development.md).*

---

## Project Structure

```text
AI-Construction-Advisor/
├── backend/            # Python FastAPI Backend (Routes, Services, Models, Migrations)
├── frontend/           # React 19 Frontend (Routes, Components, Features, Services)
├── docs/               # Hệ thống tài liệu chính thức (Architecture, Backend, Frontend, Dev)
├── compose.yml         # Container configuration cho PostgreSQL và dịch vụ
├── LICENSE             # MIT Open Source License
└── release-notes.md    # Lịch sử cập nhật dự án
```

---

## Documentation

- 🏗️ **[Kiến trúc & Công nghệ (`docs/architecture.md`)](./docs/architecture.md)**
- 🐍 **[Tài liệu Backend (`docs/backend.md`)](./docs/backend.md)**
- 🎨 **[Tài liệu Frontend (`docs/frontend.md`)](./docs/frontend.md)**
- 💻 **[Hướng dẫn Phát triển (`docs/development.md`)](./docs/development.md)**

---

## Project Status & Roadmap

- **Status**: Development & OLP 2026 Competition Preparation.
- **Roadmap**:
  - [x] Khảo sát khu đất & Đề xuất kiến trúc AI qua Google Gemini.
  - [x] Bóc tách khối lượng vật tư, dự toán chi phí m² & tư vấn phong thủy Bát Trạch.
  - [x] Luồng khách hàng "Chốt mẫu nhà" & Admin CRM Dashboard quản lý leads.
  - [ ] Đồng bộ dữ liệu giá vật tư thị trường thời gian thực qua API đối tác.
  - [ ] Tích hợp xuất hồ sơ bản vẽ PDF và bảng dự toán Excel tự động.

---

## Contributing

Mọi đóng góp cho dự án được hoan nghênh. Vui lòng tham khảo [CONTRIBUTING.md](./CONTRIBUTING.md) trước khi tạo Pull Request.

---

## License

Phần mềm được phát hành theo giấy phép nguồn mở **[MIT License](./LICENSE)**.
