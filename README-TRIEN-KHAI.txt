# Gameshow AI Agent trực tuyến – THPT Liên Hà

## Các tệp
- `teacher.html`: màn hình điều khiển trên máy tính giáo viên.
- `student.html`: trang dành cho điện thoại đại diện 15 lớp.
- `questions.js`: ngân hàng 54 câu hỏi lấy từ bản gameshow trước.
- `firebase-config.js`: cấu hình kết nối Firebase (cần điền).

## 1. Tạo Firebase
1. Truy cập https://console.firebase.google.com/ và tạo một project.
2. Thêm ứng dụng Web (biểu tượng `</>`), sao chép cấu hình SDK.
3. Vào Realtime Database → Create Database. Sao chép URL database.
4. Điền các trường tương ứng vào `firebase-config.js`.

## 2. Quy tắc bảo mật – lưu ý quan trọng
Bản mẫu hiện tại là bản thử nghiệm cho sự kiện nội bộ. Để chạy thử nhanh, có thể cấu hình Realtime Database ở chế độ test trong thời gian ngắn, nhưng **không để chế độ test khi triển khai chính thức**. Bản này chưa có xác thực tài khoản giáo viên/Cloud Functions; người có quyền truy cập có thể can thiệp dữ liệu nếu quy tắc DB quá rộng. Trước ngày tổ chức cần bổ sung xác thực và quy tắc bảo mật phù hợp, hoặc nhờ quản trị viên Firebase triển khai phần backend an toàn. Không đưa mật khẩu hay khóa dịch vụ riêng tư vào các tệp HTML/JS.

## 3. Đưa website lên mạng
Có thể dùng Firebase Hosting:
1. Cài Node.js và Firebase CLI trên máy tính.
2. Trong thư mục chứa 4 tệp, chạy `firebase login`.
3. Chạy `firebase init hosting`, chọn project vừa tạo, thư mục public là thư mục hiện tại (hoặc tạo thư mục `public` rồi chép 4 tệp vào đó), cấu hình không phải SPA.
4. Chạy `firebase deploy`.
5. Mở địa chỉ Hosting được cấp, vào `teacher.html`. Mã QR sẽ dẫn tới `student.html?room=...`.

## 4. Quy trình ngày tổ chức
1. Giáo viên mở `teacher.html` trên máy tính có Internet.
2. Nhấn **Tạo phòng mới**; chiếu QR lên màn hình lớn.
3. 15 lớp quét QR bằng điện thoại, chọn đúng lớp và nhấn Tham gia.
4. Giáo viên nhấn **Bắt đầu gameshow**. Với từng câu: nhấn **Mở nhận đáp án** → chờ 15 lớp gửi → **Khóa đáp án** → **Công bố đáp án** → **Câu tiếp theo**.
5. Thử trước với 2–3 điện thoại và kiểm tra Wi-Fi/4G ở khu vực tổ chức.

## 5. Ghi chú
- Hệ thống dùng 15 điện thoại đại diện, mỗi lớp một lượt trả lời cho mỗi câu.
- Điểm được tính theo số câu trả lời đúng; mỗi câu hiện tính 1 điểm trên bảng xếp hạng.
- Mạng Internet cần ổn định ở khu vực học sinh. Nên chuẩn bị phương án dự phòng nếu Wi-Fi yếu.
