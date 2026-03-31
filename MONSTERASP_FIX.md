# Hướng dẫn Fix lỗi trên MonsterASP

## Vấn đề:
Trang web không hoạt động sau khi upload

## Giải pháp:

### Bước 1: Xoá toàn bộ file cũ
- Vào wwwroot
- Xoá tất cả file (index.html, assets, web.config, v.v.)
- Chỉ giữ lại thư mục wwwroot trống

### Bước 2: Upload file zip mới
- Download file `portfolio-cv-fixed.zip`
- Upload vào wwwroot
- Extract/Unzip

### Bước 3: Kiểm tra cấu trúc
Sau khi unzip, cấu trúc phải như sau:
```
wwwroot/
├── dist/
│   ├── index.html
│   ├── web.config          ← QUAN TRỌNG
│   ├── cvvuvantoan20260303.pdf
│   ├── favicon.svg
│   ├── icons.svg
│   └── assets/
│       ├── index-DPw5J6L1.js
│       └── index-ByfJNjOc.css
```

### Bước 4: Di chuyển file từ dist/ ra wwwroot/
**QUAN TRỌNG:** Tất cả file phải ở trực tiếp trong wwwroot, không phải trong thư mục dist

Cách làm:
1. Vào File Manager
2. Vào thư mục `wwwroot/dist/`
3. Select tất cả file (Ctrl+A)
4. Cut (Ctrl+X)
5. Quay lại `wwwroot/`
6. Paste (Ctrl+V)
7. Xoá thư mục `dist/` trống

**Hoặc dùng FTP:**
```
Kéo tất cả file từ dist/ ra wwwroot/
```

### Bước 5: Kiểm tra file web.config
- Đảm bảo file `web.config` ở trong `wwwroot/` (không phải trong dist/)
- Nội dung phải có:
  ```xml
  <rule name="React Routes" stopProcessing="true">
  ```

### Bước 6: Truy cập trang web
- Mở browser: http://yourdomain.com
- Hoặc: http://your-ip-address

## Nếu vẫn không hoạt động:

### Kiểm tra 1: IIS URL Rewrite
- Liên hệ MonsterASP support
- Yêu cầu bật "IIS URL Rewrite Module"
- Đây là module cần thiết để React Router hoạt động

### Kiểm tra 2: Quyền file
- Đảm bảo tất cả file có quyền read (644)
- Thư mục có quyền execute (755)

### Kiểm tra 3: Browser Console
- Mở DevTools (F12)
- Vào tab Console
- Kiểm tra có lỗi gì không
- Gửi screenshot lỗi cho support

### Kiểm tra 4: Network
- Mở DevTools (F12)
- Vào tab Network
- Refresh trang
- Kiểm tra:
  - index.html: 200 OK
  - assets/index-*.js: 200 OK
  - assets/index-*.css: 200 OK

## File cần thiết:

✅ `index.html` - Trang chính
✅ `web.config` - Cấu hình IIS (QUAN TRỌNG)
✅ `assets/index-*.js` - JavaScript
✅ `assets/index-*.css` - CSS
✅ `cvvuvantoan20260303.pdf` - File CV
✅ `favicon.svg` - Icon
✅ `icons.svg` - Icons

## Liên hệ hỗ trợ:

Nếu vẫn gặp vấn đề:
- MonsterASP Support: support@monsterasp.com
- Hoặc liên hệ tôi với screenshot lỗi
