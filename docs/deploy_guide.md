# Hướng dẫn đưa MUA ĐI ĐÃ lên mạng (Deploy to Railway)

Bạn chỉ cần thực hiện 3 bước sau để có link website công khai:

### Bước 1: Chuẩn bị tài khoản
1. Truy cập [github.com](https://github.com/) và tạo tài khoản (nếu chưa có).
2. Truy cập [railway.app](https://railway.app/) và đăng nhập bằng tài khoản GitHub vừa tạo.

### Bước 2: Tải code lên GitHub
Cách đơn giản nhất là dùng công cụ kéo thả:
1. Tạo một Repository mới trên GitHub tên là `mua-di-da`.
2. Truy cập thư mục `C:\Users\NguyenDucHung\.gemini\antigravity\scratch\mua_di_da` trên máy tính.
3. Nén toàn bộ file trong thư mục này thành file `.zip`.
4. Trên GitHub, bấm **"uploading an existing file"** và kéo thả file Zip (hoặc từng thư mục) vào đó.

### Bước 3: Deploy lên Railway (Tối ưu nhất)
1. Trên Dashboard của Railway, bấm **"New Project"** -> **"Deploy from GitHub repo"**.
2. Chọn repo `mua-di-da` bạn vừa tạo.
3. ** Railway tự động làm hết**: Hệ thống sẽ thấy file `docker-compose.yml` và tự động tạo ra 3 dịch vụ: `db`, `backend`, và `frontend`.
4. Bạn không cần làm gì thêm, chỉ cần chờ vài phút để hệ thống build xong là sẽ có link!

---
**Chờ khoảng 2-3 phút, bạn sẽ thấy biểu tượng tích xanh ✅ kèm theo một đường link công khai!**
