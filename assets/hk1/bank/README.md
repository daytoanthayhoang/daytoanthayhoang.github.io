# Ngân hàng bài ôn tập (HK1)

- Mỗi file `*.json` ở đây là một mảng bài theo mẫu: `id, slot, muc, nguon{tai_lieu, vi_tri}, de, hinh, tu_khoa, cho_hoi, y[{nhan, buoc[{t,d,note}]}], tru_diem` (trắc nghiệm có thêm `lua_chon, dap_an, giai_thich`).
- `slot` khớp với mã câu trong `assets/hk1/nam/<năm học>.js` (ví dụ `L6-B6a`, `L8-B5`).
- Sau khi sửa JSON, chạy `python3 assets/hk1/bank/dong-goi.py` để tạo lại `tat-ca-6.js` và `tat-ca-8.js` (trang web nạp file theo khối).
- Năm học mới: giữ bài cũ, thêm bài mới; câu nào đổi dạng thì đổi `slot` trong file năm học tương ứng.
