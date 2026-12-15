# Hệ thống ôn tập cuối HK I (Toán 6, Toán 8)

Trang dùng: `toan6-hk1.html`, `toan8-hk1.html` (menu), `luyen-hk1.html?lop=..&slot=..` (luyện một câu), `de-tong-hop-hk1.html?lop=..` (đề 90 phút).

## Cấu trúc
- `nam/<năm học>.js`: danh sách câu theo ma trận của năm (mã câu `slot`, điểm, mức độ, thời gian gợi ý), kho bài năm trước.
- `sinh-l6.js`, `sinh-l8.js`: bộ sinh bài tự động (số liệu ngẫu nhiên, lời giải và điểm tự tính).
- `bank/*.json` → `bank/tat-ca-6.js`, `bank/tat-ca-8.js` (tách theo khối): ngân hàng bài cố định có nguồn và vị trí trong tài liệu in (chạy `python3 assets/hk1/bank/dong-goi.py` sau khi sửa).
- `dau-vao.js`: `HK1.namMacDinh` là năm học hiển thị mặc định.

## Sang năm học mới
1. Chép `nam/2026-2027.js` thành `nam/2027-2028.js`, sửa danh sách câu theo ma trận mới.
2. Thêm thẻ `<script src="assets/hk1/nam/2027-2028.js">` vào `toan6-hk1.html`, `toan8-hk1.html`, `luyen-hk1.html`, `de-tong-hop-hk1.html`.
3. Đổi `HK1.namMacDinh` trong `dau-vao.js`. Năm cũ vẫn mở được bằng `?nam=2026-2027` và hiện ở mục “Năm học khác”.
4. Câu nào giữ nguyên dạng thì giữ nguyên mã `slot` để dùng lại ngân hàng bài và bộ sinh.

## Tài liệu in (PDF)
- File PDF đặt trong `assets/hk1/pdf/`, khai báo trong `assets/hk1/tai-lieu.js` (tên tài liệu phải trùng `nguon.tai_lieu` của ngân hàng bài để nút “Xem trang … trong tài liệu gốc” mở đúng trang).
- `xem-tai-lieu.html?f=assets/hk1/pdf/<tên>.pdf&p=<trang>` hiện PDF trực tiếp trên mọi thiết bị (dùng pdf.js), có nút tải.
