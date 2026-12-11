# Đặc tả màn hình "Tổng quan"

## 1. Mục tiêu & lý do lựa chọn nội dung
Màn hình **"Tổng quan"** giúp trưởng nhóm (chị Linh) và thành viên mới nắm nhanh tình hình phòng họp và lịch sử dụng thực tế trong ngày ngay khi mở ứng dụng, từ đó chọn nhanh phòng trống để đặt lịch.

Mỗi thành phần trên màn "Tổng quan" được chọn dựa trên nhu cầu vận hành thực tế:
1. **Bộ chọn ngày xem tổng quan** (mặc định `2026-12-14` — khớp dữ liệu khởi tạo trong DB):
   - *Vì sao*: Người dùng cần xem nhanh tình trạng phòng trong một ngày cụ thể (và có sẵn số liệu thực ngay khi mới mở app thay vì trống).
2. **3 thẻ chỉ số tổng hợp (KPI Cards)**:
   - **Thẻ 1 — Tổng số phòng**: Đếm số phòng từ bảng `rooms`, dòng phụ `"Phòng họp hiện có"`. (*Vì sao*: Biết tổng tài nguyên phòng hiện có.)
   - **Thẻ 2 — Lịch họp trong ngày**: Đếm số lịch hợp lệ (`cancelled_at IS NULL`) trong ngày đang chọn, dòng phụ là ngày đang chọn dạng `"Thứ Hai, 14/12"`. (*Vì sao*: Nắm mật độ họp của ngày đó mà không bị sai lệch bởi lịch đã hủy.)
   - **Thẻ 3 — Phòng đã có lịch**: Hiển thị `<bookedRoomsCount>/<totalRooms> phòng`, dòng phụ `"Tổng <totalActiveBookings> lịch còn hiệu lực"`. (*Vì sao*: Đánh giá mức độ lấp đầy phòng trong ngày và tổng khối lượng đặt phòng hiện hành toàn hệ thống.)
3. **Danh sách thẻ tình trạng từng phòng trong ngày**:
   - Hiển thị mỗi phòng bằng 1 thẻ gồm: tên phòng, sức chứa (`Sức chứa: X người`), badge trạng thái (`X lịch` hoặc `Trống cả ngày`), các khung giờ đã đặt trong ngày (`09:00–10:00 · Nội dung (Người đặt)`), và nút `"Đặt phòng này"`.
   - **Hành vi nút `"Đặt phòng này"`**: Chuyển sang màn `"Đặt phòng"` với **cả `roomId` lẫn `date` đang xem ở Tổng quan** được điền sẵn vào form (`initialRoomId`, `initialDate`). (*Vì sao*: Người dùng đang xem ngày nào và thấy phòng còn trống thì bấm đặt đúng phòng và đúng ngày đó luôn.)
4. **Danh sách thẻ lịch họp trong ngày đang chọn**:
   - Hiển thị các lịch hợp lệ (`cancelled_at IS NULL`) trong ngày đang chọn sắp xếp theo `start_time ASC, id ASC`; nếu ngày đó chưa có lịch thì hiện lời nhắn `"Chưa có lịch họp nào trong ngày này."` kèm nút `"Đặt phòng"` (khi bấm sẽ chuyển sang màn `"Đặt phòng"` với ngày đang chọn).
   - *Vì sao*: Nhìn chi tiết các cuộc họp trong ngày để tránh trùng lịch và tuân thủ quy ước trạng thái rỗng.

## 2. Điều hướng & màn hình mặc định (`src/main.jsx`)
- **Màn hình mặc định khi mở ứng dụng**: `'overview'` (`Tổng quan`), để thành viên mới và chị Linh nhìn thấy ngay tình trạng phòng họp trong ngày đầu tiên.
- **Thứ tự 4 nút trong `.app-nav`**: `Tổng quan` -> `Phòng họp` -> `Đặt phòng` -> `Lịch của tôi`.
- Tiêu đề `<h1>` trong `TITLES` của màn `'overview'` là `'Tổng quan'`.

## 3. Hợp đồng API Backend (`GET /api/overview`)
- **Endpoint**: `GET /api/overview?date=YYYY-MM-DD`
- **Giá trị mặc định & kiểm tra đầu vào**:
  - Nếu thiếu `date` (hoặc rỗng): mặc định `'2026-12-14'`.
  - Nếu `date` không đúng định dạng `YYYY-MM-DD` hoặc không phải ngày dương lịch hợp lệ (ví dụ `2026-02-30`, `bad`): trả HTTP `400` với `{ error: 'Ngày không hợp lệ' }`.
- **Quy tắc dữ liệu**: Mọi truy vấn thống kê và danh sách lịch bắt buộc lọc `cancelled_at IS NULL`.
- **Schema JSON trả về (HTTP `200`)**:
  ```json
  {
    "date": "2026-12-14",
    "summary": {
      "totalRooms": 3,
      "dayBookingsCount": 2,
      "bookedRoomsCount": 2,
      "totalActiveBookings": 3
    },
    "rooms": [
      {
        "id": 1,
        "name": "Phòng Sen",
        "capacity": 6,
        "bookingsCount": 1,
        "bookings": [
          { "id": 1, "roomId": 1, "roomName": "Phòng Sen", "owner": "Nam", "title": "Họp nhóm tuần", "date": "2026-12-14", "startTime": "09:00", "endTime": "10:00" }
        ]
      }
    ],
    "bookings": [
      { "id": 1, "roomId": 1, "roomName": "Phòng Sen", "owner": "Nam", "title": "Họp nhóm tuần", "date": "2026-12-14", "startTime": "09:00", "endTime": "10:00" }
    ]
  }
  ```
