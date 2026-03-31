# Fix lỗi 403 - Forbidden trên MonsterASP

## Nguyên nhân:
IIS không tìm thấy file mặc định (index.html) hoặc không có quyền truy cập

## Giải pháp:

### Cách 1: Upload file web.config mới (KHUYẾN NGHỊ)

1. **Download file `portfolio-cv-final.zip`**
2. **Xoá tất cả file cũ trong wwwroot**
3. **Upload file zip mới**
4. **Unzip**
5. **Di chuyển tất cả file từ dist/ ra wwwroot/**
   - Vào wwwroot/dist/
   - Select tất cả (Ctrl+A)
   - Cut (Ctrl+X)
   - Quay lại wwwroot/
   - Paste (Ctrl+V)
   - Xoá thư mục dist/ trống

### Cách 2: Cấu hình thủ công qua File Manager

1. **Kiểm tra file web.config**
   - Phải có dòng: `<add value="index.html" />`
   - Phải có section: `<defaultDocument>`

2. **Kiểm tra quyền file**
   - Right-click trên wwwroot
   - Properties → Permissions
   - Đảm bảo có quyền Read & Execute

3. **Kiểm tra index.html**
   - File phải ở trực tiếp trong wwwroot/
   - Không phải trong wwwroot/dist/

### Cách 3: Liên hệ MonsterASP Support

Nếu vẫn lỗi, yêu cầu support:

```
Tôi đang deploy một ứng dụng React trên wwwroot.
Tôi gặp lỗi 403 Forbidden.
Tôi đã:
1. Đặt index.html ở wwwroot/
2. Tạo file web.config với defaultDocument
3. Kiểm tra quyền file

Vui lòng kiểm tra:
- IIS Default Document có bật không?
- Directory Browsing có bị bật không?
- Có cần bật URL Rewrite Module không?
```

## Cấu trúc file đúng:

```
wwwroot/
├── index.html                    ← File chính
├── web.config                    ← Cấu hình IIS
├── cvvuvantoan20260303.pdf      ← File CV
├── favicon.svg
├── icons.svg
└── assets/
    ├── index-DPw5J6L1.js
    └── index-ByfJNjOc.css
```

## Nội dung web.config cần thiết:

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <system.webServer>
    <defaultDocument>
      <files>
        <add value="index.html" />
      </files>
    </defaultDocument>
    <!-- ... rest of config ... -->
  </system.webServer>
</configuration>
```

## Kiểm tra qua Browser:

1. Mở DevTools (F12)
2. Vào tab Network
3. Refresh trang (F5)
4. Kiểm tra:
   - index.html: Phải là 200 OK (không phải 403)
   - assets/index-*.js: Phải là 200 OK
   - assets/index-*.css: Phải là 200 OK

## Nếu vẫn 403:

### Kiểm tra 1: Directory Browsing
- Nếu thấy danh sách file thay vì trang web
- Liên hệ support yêu cầu tắt "Directory Browsing"

### Kiểm tra 2: MIME Types
- Kiểm tra .js, .css, .svg có đúng MIME type không
- web.config đã có cấu hình MIME types

### Kiểm tra 3: Quyền NTFS
- Kiểm tra quyền thư mục wwwroot
- Đảm bảo IIS_IUSRS có quyền Read

## Liên hệ hỗ trợ:

MonsterASP Support:
- Email: support@monsterasp.com
- Website: https://www.monsterasp.com/support
- Ticket: Tạo ticket qua control panel

Cung cấp thông tin:
- Domain/IP của bạn
- Screenshot lỗi 403
- Cấu trúc file trong wwwroot
