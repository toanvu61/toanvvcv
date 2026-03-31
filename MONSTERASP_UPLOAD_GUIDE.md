# Hướng dẫn Upload lên MonsterASP

## File: portfolio-cv.zip

### Các bước upload:

1. **Đăng nhập vào MonsterASP Control Panel**
   - Truy cập: https://www.monsterasp.com/
   - Đăng nhập tài khoản của bạn

2. **Truy cập File Manager**
   - Vào Control Panel → File Manager
   - Hoặc dùng FTP client (FileZilla, WinSCP)

3. **Upload file zip**
   - Nếu dùng File Manager:
     - Vào thư mục `public_html` hoặc `wwwroot`
     - Upload file `portfolio-cv.zip`
     - Extract/Unzip file
     - Xoá file zip sau khi extract

   - Nếu dùng FTP:
     - Connect tới FTP server
     - Upload `portfolio-cv.zip` vào thư mục public_html
     - Extract file

4. **Cấu hình Domain (nếu cần)**
   - Trỏ domain về hosting
   - Chờ DNS cập nhật (15-30 phút)

5. **Truy cập trang web**
   - Mở browser: http://yourdomain.com
   - Hoặc: http://your-ip-address

### Nội dung file zip:

```
dist/
├── index.html          (Trang chính)
├── web.config          (Cấu hình IIS)
├── cvvuvantoan20260303.pdf  (File CV)
├── favicon.svg
├── icons.svg
└── assets/
    ├── index-DPw5J6L1.js   (JavaScript)
    └── index-ByfJNjOc.css  (CSS)
```

### Lưu ý quan trọng:

✅ File `web.config` rất quan trọng - nó cho phép React Router hoạt động đúng
✅ Tất cả file đã được build sẵn - không cần cài Node.js
✅ File CV (cvvuvantoan20260303.pdf) đã được include
✅ Trang web hoàn toàn tĩnh - không cần backend

### Nếu gặp lỗi:

1. **404 Not Found khi refresh trang**
   - Đảm bảo file `web.config` đã được upload
   - Kiểm tra IIS URL Rewrite module đã bật

2. **File CSS/JS không load**
   - Xoá cache browser (Ctrl+Shift+Delete)
   - Kiểm tra đường dẫn file trong dist/assets/

3. **CV không download được**
   - Kiểm tra file `cvvuvantoan20260303.pdf` có trong dist/
   - Kiểm tra quyền file (chmod 644)

### Support:

Nếu cần hỗ trợ, liên hệ MonsterASP support hoặc kiểm tra:
- https://www.monsterasp.com/support
- Email: support@monsterasp.com
