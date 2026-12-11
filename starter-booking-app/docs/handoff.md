# Bàn giao dự án cho thành viên mới

## 1. Hiện trạng mã nguồn (`starter-booking-app`)
Ứng dụng đã hoàn thiện các phần sau:
- **Backend (`server/db.js`, `server/index.js`)**:
  - Bảng `rooms` (3 phòng mẫu: Phòng Sen 6 người, Phòng Trúc 10 người, Phòng Mai 20 người) và `bookings` (3 lịch mẫu ngày `2026-12-14` và `2026-12-15`, có cột `cancelled_at`).
  - Các API hiện có: `GET /api/rooms`, `GET /api/bookings` (đã lọc `cancelled_at IS NULL`), `POST /api/bookings` (kiểm tra trùng giờ trả `409`), `PATCH /api/bookings/:id/cancel`, `PATCH /api/bookings/:id/reschedule`.
- **Frontend (`src/`)**:
  - `src/main.jsx`: Điều hướng 3 màn (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`). Hiện mặc định mở `'rooms'`, chưa có mục `"Tổng quan"`.
  - `src/Rooms.jsx`: Danh sách thẻ phòng họp + nút `"Đặt phòng này"`.
  - `src/BookingForm.jsx`: Form đặt phòng mới (nhận `initialRoomId`; cần bổ sung nhận thêm `initialDate` tùy chọn để khi chuyển từ `"Tổng quan"` thì điền sẵn ngày đang xem, còn nếu không truyền `initialDate` vẫn giữ mặc định `'2026-12-16'`).
  - `src/MyBookings.jsx`: Danh sách lịch của `Nam`, hỗ trợ đổi giờ inline và hủy lịch xác nhận ngay trên thẻ.

## 2. Việc cần làm ngay hôm nay
- Dựng màn hình **"Tổng quan"** (cả backend `GET /api/overview` và frontend `src/Overview.jsx`) theo đúng đặc tả trong `docs/design/overview-spec.md` và quy ước trong `AGENTS.md`, `docs/design/design-decisions.md`.
- Đặt `'overview'` làm màn hình mặc định trong `src/main.jsx` với thứ tự nút điều hướng: `Tổng quan`, `Phòng họp`, `Đặt phòng`, `Lịch của tôi`.
- Hỗ trợ truyền `initialDate` (tùy chọn) sang `src/BookingForm.jsx` khi người dùng bấm đặt phòng từ màn `"Tổng quan"`.
- Không sửa hỏng các màn hình và API đang chạy (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`).

## 3. Lưu ý quan trọng & kiểm tra sau khi làm
- Bạn mới chỉ cần đọc `AGENTS.md`, `docs/handoff.md` và `docs/design/` — không cần đọc bất kỳ hội thoại cũ nào.
- Sau khi dựng xong:
  1. Chạy `npm run build` đảm bảo không lỗi.
  2. Chạy server kiểm tra `GET /api/overview` với ngày mặc định (`2026-12-14`), ngày khác (`2026-12-15`, ngày trống), ngày sai định dạng (`400`), và kiểm tra hủy thử 1 lịch qua `PATCH /api/bookings/:id/cancel` để xác nhận số liệu `GET /api/overview` giảm đúng (không tính lịch đã hủy), sau đó xóa `server/data.db` để trả về dữ liệu mẫu sạch.
