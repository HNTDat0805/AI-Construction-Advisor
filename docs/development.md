# Practical Developer Guide

Tài liệu này hướng dẫn cài đặt môi trường, quản lý thư viện phụ thuộc (dependencies), chạy ứng dụng local, kiểm thử và triển khai dự án **AI Construction Advisor**.

---

## 1. Prerequisites & Dependencies Summary

### 1.1. Yêu cầu Tiền đề Runtime:
* **Python**: `>= 3.14` (Quản lý môi trường và dependencies với `uv`).
* **Node.js / Bun**: `Bun` package manager (hoặc Node.js >= 20).
* **Container Runtime**: `Docker` & `Docker Compose` (cho PostgreSQL 18).

### 1.2. Danh sách Package Dependencies chính:
- **Backend (`backend/pyproject.toml`)**:
  - `starlette>=0.40.0`, `hypercorn>=0.17.0` (ASGI Server & Routing)
  - `sqlmodel>=0.0.39`, `psycopg[binary]>=3.3.4`, `alembic>=1.12.1` (ORM & DB Migrations)
  - `google-genai>=1.0.0` (Official Google Gemini AI SDK)
  - `pydantic>2.0`, `pyjwt>=2.13.0`, `pwdlib[argon2,bcrypt]` (Validation & Security)
- **Frontend (`frontend/package.json`)**:
  - `react^19.2.8`, `typescript^6.0.3`, `vite^8.2.0` (Core SPA framework)
  - `@tanstack/react-router^1.170.18`, `@tanstack/react-query^5.101.4` (Routing & State)
  - `tailwindcss^4.2.1`, `@radix-ui/*`, `lucide-react` (UI Component Design System)

---

## 2. Environment Setup

```bash
# 1. Clone repository
git clone https://github.com/HNTDat0805/AI-Construction-Advisor.git
cd AI-Construction-Advisor

# 2. Cấu hình file biến môi trường .env
cp .env.example .env
```

---

## 3. Run Locally

### Backend & Database:
```bash
# Start PostgreSQL container
docker compose up -d db

# Cài đặt Python dependencies bằng uv & chạy database migrations
cd backend
uv sync
uv run bash scripts/prestart.sh

# Chạy FastAPI / Hypercorn dev server
uv run hypercorn app.main:app --reload
```
* API Swagger Docs: `http://localhost:8000/docs`

### Frontend:
```bash
# Cài đặt frontend dependencies bằng Bun & chạy Vite dev server
cd frontend
bun install
bun run dev
```
* App URL: `http://localhost:5173`

---

## 4. Environment Variables (`.env`)

```env
PROJECT_NAME="AI Construction Advisor"
DATABASE_URL=postgresql+psycopg://postgres:12345678@localhost:5433/app
SECRET_KEY=changethis_to_a_secure_random_key
FIRST_SUPERUSER=admin@example.com
FIRST_SUPERUSER_PASSWORD=changethis
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
VITE_API_URL=http://localhost:8000
```

---

## 5. Testing & Quality Checks

```bash
# Run backend Pytest suite (121 test cases)
cd backend
uv run pytest

# Run frontend Playwright E2E tests
cd frontend
bunx playwright test
```

---

## 6. Build & Production Deployment

### Option 1: Docker Compose Production (Khuyên dùng)
```bash
docker compose -f compose.yml -f compose.deploy.yml up -d --build
```

### Option 2: Standalone Embedded Build
```bash
# Build frontend static assets into backend/app/frontend
cd frontend
bun run build

# Start backend hypercorn server
cd ../backend
uv run hypercorn app.main:app --bind 0.0.0.0:8000 --workers 4
```
