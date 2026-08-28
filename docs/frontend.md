# Frontend Reference

Tài liệu này tóm tắt kiến trúc, định tuyến, các trang chính, luồng trải nghiệm người dùng và tích hợp API của Frontend.

---

## 1. Overview & Architecture

Frontend được phát triển theo mô hình Single Page Application (SPA):

* **Framework**: React 19 + TypeScript 6.
* **Build Tool**: Vite 8 & Bun package manager.
* **Routing**: TanStack Router (strictly typed file-based routes).
* **Server State**: TanStack Query v5 (React Query).
* **Styling**: Tailwind CSS v4 + Radix UI primitives.

---

## 2. Main Pages & User Flow

```text
/                      -> Trang chủ giới thiệu giải pháp Xây Nhà Thông Minh
/survey                -> Wizard khảo sát đất & nhu cầu khách hàng
/proposals/$id         -> Trang kết quả Đề xuất (Mẫu nhà, vật tư, dự toán, phong thủy)
/admin/login           -> Trang đăng nhập dành cho Quản trị viên
/_layout/admin         -> Dashboard Admin Quản lý Leads CRM & Tài khoản Superuser
```

### Key User Flows:
1. **Khảo sát Nhu cầu (`SurveyWizard.tsx`)**: Khách hàng nhập thông số đất, ngân sách, số tầng và phong thủy mà không cần đăng nhập.
2. **Xem Chi tiết & Chốt Mẫu Nhà (`HousePlanDetailModal.tsx`)**: Hiển thị chi tiết mẫu nhà. Khi khách bấm "Chốt mẫu nhà này", hệ thống gửi `POST /api/v1/house-selections/confirm` lưu lead.
3. **Quản lý Leads CRM (`CustomerLeadManagement.tsx`)**: Admin xem tổng quan stats, lọc trạng thái (`NEW`, `CONTACTED`, `CONSULTING`, `CLOSED`) và thêm ghi chú tư vấn.

---

## 3. API Integration & Build Setup

* **API Services (`frontend/src/services/api/`)**: `proposals.ts`, `houseSelections.ts`, `adminCustomers.ts`.
* **Client Generation**: Mã SDK client được tạo tự động từ OpenAPI backend qua script `bun run generate-client`.
* **Production Build**:
  ```bash
  bun run build
  ```
  Kết quả build tĩnh tự động xuất ra `backend/app/frontend/` và được FastAPI phục vụ tại root path `/`.
