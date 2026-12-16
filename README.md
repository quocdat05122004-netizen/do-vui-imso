# Đố vui Lớp Toán IMSO

- Trang học sinh: `/`
- Trang giáo viên: `/admin` (mật khẩu: biến môi trường `ADMIN_KEY`, mặc định `thaydat`)
- Sửa câu hỏi trong `questions.js`; giao diện ở `index.html` và `admin.html`; đổi tên bài bằng biến môi trường `QUIZ_TITLE`.
- Chạy: `npm start` (không cần cài thư viện).
- Kết quả của các ngày trước tự xoá (theo giờ Việt Nam).
- Muốn giữ kết quả khi Railway khởi động lại: gắn một Volume vào service (biến `RAILWAY_VOLUME_MOUNT_PATH` được dùng tự động).
