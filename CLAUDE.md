# Legacy 89 — website dự án

## Bối cảnh
Website cho dự án bất động sản **Legacy 89** (Mỹ Hào, Hưng Yên). **Anh Thuận Group** (trước đây gọi "Anh Thuận Land") là đơn vị đã mua lại 200 lô trong dự án và có toàn quyền bán hàng, xây dựng, ra sổ, bàn giao cho khách với vai trò **đơn vị phát triển & phân phối** (200 lô này) — không phải chủ đầu tư chính của toàn dự án (chủ đầu tư chính là Công ty CP Đầu tư Dịch vụ Hưng Hải, nguồn ngoài chưa xác nhận chính thức). Toàn bộ nội dung web phải phản ánh đúng vai trò này.

## Quy tắc nội dung
- Mọi số liệu (diện tích, giá, pháp lý, tiện ích, tiến độ...) chỉ lấy từ `tai-lieu/thong-tin-du-an.md`. Số nào chưa có trong file đó thì để nguyên `[CẦN XÁC NHẬN]` trên web — không tự suy đoán, không làm tròn, không bịa số.
- Không bao giờ ghi "website chính thức chủ đầu tư". Luôn ghi rõ **"Anh Thuận Group — đơn vị phát triển & phân phối"**.
- Giá, chính sách, tiến độ: chỉ đăng nội dung có văn bản/xác nhận, ghi kèm ngày áp dụng. Bảng giá chi tiết thu qua form, không niêm yết công khai nếu chưa được xác nhận.
- Ảnh/video: chỉ dùng ảnh do chủ đầu tư cấp hoặc tự chụp thực tế (thư mục `tai-lieu/anh/`). Không copy ảnh hoặc chữ từ website khác.
- Mặt bằng tương tác: dùng nguyên ảnh phối cảnh gốc, không dùng AI vẽ thêm hay chỉnh sửa nội dung ảnh.

## Quy tắc kỹ thuật
- Nền tảng: **Astro + Tailwind CSS**, xuất ra trang tĩnh (static output).
- Ngôn ngữ: tiếng Việt (`lang="vi"`), đường dẫn không dấu, ngắn gọn (vd. `/mat-bang-san-pham`).
- Màu sắc: nền/khối lớn xanh rêu đậm + vàng champagne + trắng ngà; thương hiệu (logo, nút CTA chính, thanh điều hướng cố định) dùng navy + cam theo bộ nhận diện Anh Thuận Group.
- Font: tiêu đề **Noto Serif Display**, nội dung **Be Vietnam Pro**.
- Mobile-first: luôn thiết kế/kiểm tra bản điện thoại (375px) trước, có thanh đáy cố định Zalo / Gọi / Nhận bảng giá.
- SEO/GEO: tuân theo checklist trong tài liệu gốc — tiêu đề/mô tả riêng từng trang, 1 H1/trang, canonical, robots.txt + sitemap.xml, ảnh WebP có alt, schema JSON-LD (RealEstateAgent, Place, FAQPage, BreadcrumbList, Article), file `llms.txt`, cho phép GPTBot/ClaudeBot/PerplexityBot/Google-Extended trong robots.txt.
- Form thu lead: gửi dữ liệu qua Google Apps Script sang Google Sheet, không cần backend/database riêng.
- Deploy: Cloudflare Pages (dùng chung tài khoản Cloudflare đang chạy cho nhaoxahoi.id.vn, domain riêng cho Legacy 89).

## Phải hỏi trước khi làm
Luôn hỏi và chờ xác nhận trước khi:
- Deploy lên môi trường thật hoặc đổi DNS/tên miền
- Xóa file hoặc thư mục trong `tai-lieu/`
- Cài đặt hoặc đăng ký bất kỳ dịch vụ trả phí nào
- Commit/push code lên git remote (nếu có)
