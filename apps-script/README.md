# Nối form Legacy 89 vào Google Sheet

Làm trên tài khoản Google **ngphongbn@gmail.com** (hoặc tài khoản anh chọn để quản lý lead).

## Bước 1 — Tạo Google Sheet

1. Vào sheets.google.com → Tạo trang tính trống → đặt tên "Leads Legacy 89".

## Bước 2 — Gắn Apps Script

1. Trong Sheet vừa tạo, vào menu **Tiện ích mở rộng (Extensions) → Apps Script**.
2. Xoá hết code mẫu trong `Code.gs`, dán toàn bộ nội dung file `Code.gs` cùng thư mục này vào.
3. Bấm **Lưu** (biểu tượng đĩa mềm, hoặc Ctrl/Cmd+S).

## Bước 3 — Triển khai thành Web App

1. Bấm nút **Triển khai (Deploy) → Triển khai mới (New deployment)**.
2. Bấm biểu tượng bánh răng cạnh "Chọn loại" → chọn **Ứng dụng web (Web app)**.
3. Thiết lập:
   - **Thực thi với quyền của (Execute as):** Tôi (email của anh)
   - **Ai có quyền truy cập (Who has access):** **Bất kỳ ai (Anyone)** — bắt buộc chọn mục này thì form trên web mới gửi được dữ liệu vào, không chọn nhầm "Chỉ mình tôi"
4. Bấm **Triển khai (Deploy)** → lần đầu Google sẽ yêu cầu **Cấp quyền (Authorize access)** — chọn đúng tài khoản Google, bấm "Advanced/Nâng cao" → "Go to ... (unsafe)" nếu nó cảnh báo (bình thường vì đây là script của chính mình viết, không phải app lạ) → Cho phép.
5. Sau khi triển khai xong, Google đưa ra một **URL dạng**: `https://script.google.com/macros/s/xxxxxxxxxxxxxxxxxxxx/exec` — copy URL này.

## Bước 4 — Gửi URL đó cho Claude

Gửi URL ở bước 3 vào chat để nối vào file `.env` (`PUBLIC_LEAD_FORM_ENDPOINT`) — form trên web sẽ gửi dữ liệu thẳng vào Sheet này, không cần sửa code gì thêm.

## Lưu ý

- Mỗi lần sửa nội dung `Code.gs`, phải **Triển khai → Quản lý các bản triển khai (Manage deployments) → bấm biểu tượng bút chì → Phiên bản mới (New version) → Triển khai lại** thì thay đổi mới có hiệu lực (sửa code rồi lưu thôi chưa đủ).
- Google Sheet này do anh đứng tên và quản lý hoàn toàn — Claude không có quyền truy cập vào, chỉ viết code sẵn cho anh dán vào.
