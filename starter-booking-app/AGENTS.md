# Hướng dẫn dự án Đặt phòng họp (`starter-booking-app`)

## 1. Tổng quan công nghệ & kiến trúc
- **Frontend**: React 19 + Vite (chạy ở cổng `5190`, proxy `/api` sang `http://localhost:5191`).
- **Backend**: Node.js `node:http` + `node:sqlite` (`server/index.js`, `server/db.js`), chạy ở cổng `5191`.
- **Cơ sở dữ liệu**: SQLite (`server/data.db`), tự tạo và nạp dữ liệu mẫu khi khởi động nếu bảng `rooms` trống. Muốn đưa dữ liệu về mặc định: tắt server, xóa `server/data.db` và chạy lại.

## 2. Lệnh thường dùng
- Cài thư viện: `npm install`
- Chạy backend: `npm run server`
- Chạy frontend: `npm run dev`
- Build kiểm tra: `npm run build`
- Xem dữ liệu lịch đặt phòng: `npm run show:bookings`

## 3. Quy tắc nghiệp vụ bắt buộc
1. **Dữ liệu thật, không tính lịch đã hủy**: Mọi số liệu thống kê, đếm lịch hay danh sách hiển thị phải lấy từ SQLite/API và chỉ tính các dòng có `cancelled_at IS NULL`. Tuyệt đối không hardcode số liệu giả ở frontend.
2. **Hủy lịch không xóa dòng**: Chỉ cập nhật cột `cancelled_at` (ISO timestamp).
3. **Trùng giờ cùng phòng**: Backend trả mã HTTP `409`.
4. **Ngôn ngữ**: Toàn bộ giao diện, thông báo lỗi và phản hồi cho thành viên sử dụng tiếng Việt.

## 4. Quy ước code, giao diện & kiểm thử
- Đọc kỹ `docs/design/` và `docs/handoff.md` trước khi sửa code.
- Tuân thủ CSS tokens trong `src/styles.css` (`--primary: #b3121b`, bo góc nút `8px`).
- Hiển thị danh sách bằng thẻ (card), **không dùng bảng (`<table>`)**.
- Không dùng hộp thoại `window.confirm()` / `alert()`.
- Khi kiểm thử API có thay đổi dữ liệu (như hủy lịch thử nghiệm), phải xóa `server/data.db` sau khi test để trả lại dữ liệu mẫu sạch ban đầu.
