# Quyết định thiết kế đã chốt

1. **Màu sắc chủ đạo**: Màu chính `#b3121b` (`--primary`), hover `#910e15`, nền `#f6f8fa`, viền `#e2e4e9`. Không dùng màu xanh dương ở bản mockup v1 cũ.
2. **Nút bấm**: Bo góc `8px`.
3. **Định dạng ngày giờ**:
   - Ngày hiển thị dạng `"Thứ Hai, 14/12"` (giống hàm `formatDate` trong `src/MyBookings.jsx`).
   - Giờ hiển thị dạng `"09:00–10:00"` (dấu gạch ngang `–`).
4. **Bố cục danh sách**: Mọi danh sách (phòng họp, lịch đặt, tổng quan) hiển thị bằng thẻ (card / grid), **không dùng bảng (`<table>`)**.
5. **Xác nhận thao tác nguy hiểm**: Hủy lịch xác nhận ngay trên thẻ bằng nút `"Chắc chắn hủy"`, không dùng `confirm()`.
6. **Trạng thái rỗng**: Khi không có lịch nào, hiển thị thông báo tiếng Việt rõ ràng kèm nút `"Đặt phòng"`.
7. **Thanh điều hướng**: Đặt ở `.app-header` phía trên, mỗi màn hình có tiêu đề `<h1>` tương ứng trong `TITLES` (`src/main.jsx`).

