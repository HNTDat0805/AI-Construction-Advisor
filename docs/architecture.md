# Kiến trúc & Công nghệ (Architecture & Technology Stack)

Tài liệu này tổng hợp kiến trúc hệ thống, công nghệ sử dụng và luồng dữ liệu của **AI Construction Advisor**.

---

## 1. System Architecture

```text
Khách hàng (Guest) / Admin User (Browser)
                  │
                  ▼
Frontend SPA (React 19 + Vite + TanStack Router)
                  │
          (RESTful APIs HTTP)
                  ▼
Backend Application (FastAPI / Starlette + Hypercorn)
                  │
        ┌─────────┴─────────┐
        ▼                   ▼
Service Layer & Engines   SQLModel ORM (psycopg 3)
 (Land, Materials, Cost,    │
  FengShui, Schedule)       ▼
        │               PostgreSQL 18
        ▼
Google Gemini API (google-genai SDK)
```

---

## 2. Technology Stack

| Layer | Technology | Purpose | Source of Truth |
| :--- | :--- | :--- | :--- |
| **Backend** | Python 3.14+, FastAPI / Starlette, Hypercorn | ASGI web server & REST API | `backend/pyproject.toml` |
| **Database & ORM** | PostgreSQL 18, SQLModel, Alembic | Relational database & ORM migration | `backend/pyproject.toml` |
| **AI Cloud** | Google Gemini API (`google-genai` SDK) | AI house proposal generation | `backend/pyproject.toml` |
| **Frontend** | React 19, TypeScript 6, Vite 8, Bun | SPA framework & build tool | `frontend/package.json` |
| **Routing & State**| TanStack Router & TanStack Query v5 | Type-safe routing & server state | `frontend/package.json` |
| **UI & Styling** | Tailwind CSS v4, Radix UI, Lucide Icons | Responsive design system | `frontend/package.json` |
| **Infrastructure**| Docker & Docker Compose | Development & production runtime | `compose.yml` |

---

## 3. Project Structure

```text
AI-Construction-Advisor/
├── backend/            # Mã nguồn FastAPI backend (routes, services, models, alembic)
├── frontend/           # Mã nguồn React 19 frontend (routes, components, features)
├── docs/               # Hệ thống tài liệu tối giản của project
├── scripts/            # Script tiện ích (generate client, prestart)
└── compose.yml         # Container configuration cho DB và dịch vụ
```

---

## 4. Main System Flow

```text
Khảo sát Khu đất (Survey)
         │
         ▼
Phân tích Chỉ số Đất (Land Analysis)
         │
         ▼
Đề xuất Mẫu nhà AI (Gemini AI Proposal)
         │
         ▼
Xem Mẫu nhà & Chốt Mẫu (House Selection)
         │
         ▼
Bóc tách Vật tư & Dự toán Chi phí (Materials & Cost Engines)
         │
         ▼
Lưu Khách hàng Lead & CRM Admin (Guest Lead Capture & Admin CRM)
```
