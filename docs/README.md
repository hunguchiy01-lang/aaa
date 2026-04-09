# MUA ĐI ĐÃ - Dropshipping Tech Store

Hệ thống Thương mại điện tử hoàn chỉnh tối ưu chuyển đổi dành cho thương hiệu dropshipping Việt Nam.

## 🌟 Tính năng
- **Frontend cực mượt**: Tối ưu chuyển đổi với các hiệu ứng FOMO (Fake scarcity, Social Proof).
- **Backend hiệu năng**: FastAPI xử lý hàng ngàn request đồng thời.
- **Quản lý Dropshipping**: Tự động tính giá bán dựa trên giá nhập và biên lợi nhuận. Tích hợp link nhà cung cấp (1688/Taobao).
- **Admin Dashboard**: Quản lý sản phẩm và đơn hàng trực quan.

## 🛠 Tech Stack
- **Frontend**: Next.js 14, React, Framer Motion, Vanilla CSS.
- **Backend**: FastAPI (Python 3.10), SQLAlchemy.
- **Database**: PostgreSQL 15.
- **DevOps**: Docker & Docker Compose.

## 🚀 Hướng dẫn cài đặt

### 1. Yêu cầu hệ thống
- Đã cài đặt Docker và Docker Compose.

### 2. Chạy ứng dụng
Mở terminal tại thư mục dự án và chạy:

```bash
cd docker
docker-compose up --build
```

Sau khi chạy thành công:
- **Frontend**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

### 3. Setup dữ liệu mẫu (Seed Data)
Để có các sản phẩm mẫu trong hệ thống, hãy gọi API seed:

```bash
curl -X POST http://localhost:8000/seed
```

## 📂 Cấu trúc thư mục
- `backend/`: Chứa mã nguồn FastAPI, Models, Schemas.
- `frontend/`: Chứa mã nguồn Next.js, Các components FOMO.
- `docker/`: Chứa cấu hình Docker Compose.

---
Phát triển bởi **Antigravity AI** cho thương hiệu **MUA ĐI ĐÃ**.
Slogan: "Thấy là thích - Click là mua"
