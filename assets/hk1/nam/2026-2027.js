/* Cấu trúc đề cuối HK I năm học 2026–2027 (theo ma trận, đề minh họa của trường).
   Năm sau: chép file này thành nam/2027-2028.js, sửa danh sách câu, đổi HK1.namMacDinh trong dau-vao.js. */
window.HK1 = window.HK1 || {};
HK1.nam = HK1.nam || {};
HK1.nam['2026-2027'] = {
  ten: 'Năm học 2026 – 2027',
  lop: {
    6: {
      tieuDe: 'Toán 6 · Cuối học kì I',
      thoiGian: 90,
      nhom: [
        { ten: 'Phần 1 · Trắc nghiệm (2,0 điểm)', cau: [
          { slot: 'L6-TN1', ten: 'Câu 1 · Nhận biết số nguyên âm', diem: 0.25, phut: 1, muc: 'NB' },
          { slot: 'L6-TN2', ten: 'Câu 2 · Số đối', diem: 0.25, phut: 1, muc: 'NB' },
          { slot: 'L6-TN3', ten: 'Câu 3 · Thứ tự trong tập số nguyên', diem: 0.25, phut: 1, muc: 'NB' },
          { slot: 'L6-TN4', ten: 'Câu 4 · Số nguyên trong thực tế (bảng)', diem: 0.25, phut: 2, muc: 'NB' },
          { slot: 'L6-TN5', ten: 'Câu 5 · Trục đối xứng', diem: 0.25, phut: 1, muc: 'NB' },
          { slot: 'L6-TN6', ten: 'Câu 6 · Tâm đối xứng', diem: 0.25, phut: 1, muc: 'NB' },
          { slot: 'L6-TN7', ten: 'Câu 7 · Trục đối xứng qua hình', diem: 0.25, phut: 2, muc: 'TH' },
          { slot: 'L6-TN8', ten: 'Câu 8 · Tâm đối xứng qua hình', diem: 0.25, phut: 2, muc: 'TH' }
        ]},
        { ten: 'Phần 2 · Tự luận (8,0 điểm)', cau: [
          { slot: 'L6-B1', ten: 'Bài 1 · Trục số, so sánh', diem: 1, phut: 6, muc: 'NB' },
          { slot: 'L6-B2', ten: 'Bài 2 · Thực hiện phép tính', diem: 1, phut: 8, muc: 'TH' },
          { slot: 'L6-B3', ten: 'Bài 3 · Liệt kê, tính tổng', diem: 1, phut: 8, muc: 'TH' },
          { slot: 'L6-B4', ten: 'Bài 4 · Tìm x, y và tính giá trị', diem: 1, phut: 8, muc: 'TH' },
          { slot: 'L6-B5', ten: 'Bài 5 · Chia hết, tìm x', diem: 1, phut: 8, muc: 'VD' },
          { slot: 'L6-B6a', ten: 'Bài 6a · Thực tế số nguyên', diem: 1, phut: 10, muc: 'VD' },
          { slot: 'L6-B6b', ten: 'Bài 6b · Thực tế chu vi, diện tích', diem: 1, phut: 10, muc: 'VD' },
          { slot: 'L6-B7', ten: 'Bài 7 · Thực tế hình học (VDC)', diem: 1, phut: 12, muc: 'VDC' }
        ]},
        { ten: 'Phần 3 · Luyện thêm cho đủ dạng (ngoài ma trận)', ngoai: true, cau: [
          { slot: 'L6-BT-SO', ten: 'Trắc nghiệm số học (cộng, trừ, nhân, chia, ước, bội)', diem: 0.25, phut: 1, muc: 'TH' },
          { slot: 'L6-BT-HINH', ten: 'Nhận biết hình phẳng và tính chất', diem: 0.25, phut: 2, muc: 'NB' },
          { slot: 'L6-BT-UB', ten: 'Ước, bội, chia hết (tự luận)', diem: 1, phut: 8, muc: 'TH' }
        ]}
      ],
      khoCu: { ten: 'Kho bài luyện 2025 – 2026', ds: [
        ['Trắc nghiệm chủ đề 1-2-3', '6_hk1_tracnghiem_123.html'], ['Trắc nghiệm chủ đề 4', '6_hk1_tracnghiem_4.html'],
        ['Trắc nghiệm chủ đề 5-6', '6_hk1_tracnghiem_56.html'], ['Trắc nghiệm chủ đề 7-8', '6_hk1_tracnghiem_78.html'],
        ['Bài 1 (cũ)', '6_hk1_bai1.html'], ['Bài 2 (cũ)', '6_hk1_bai2.html'], ['Bài 3 (cũ)', '6_hk1_bai3.html'],
        ['Bài 4 (cũ)', '6_hk1_bai4.html'], ['Bài 5 (cũ)', '6_hk1_bai5.html'], ['Tìm x (cũ)', '6_hk1_timx.html'],
        ['Bài 6a (cũ)', '6_hk1_bai6a.html'], ['Bài 6b-7 (cũ)', '6_hk1_bai6b7.html']
      ]}
    },
    8: {
      tieuDe: 'Toán 8 · Cuối học kì I',
      thoiGian: 90,
      nhom: [
        { ten: 'Phần 1 · Trắc nghiệm (2,0 điểm)', cau: [
          { slot: 'L8-TN1', ten: 'Câu 1 · Thu thập dữ liệu', diem: 0.25, phut: 1, muc: 'NB' },
          { slot: 'L8-TN2', ten: 'Câu 2 · Phân loại dữ liệu', diem: 0.25, phut: 1, muc: 'NB' },
          { slot: 'L8-TN3', ten: 'Câu 3 · Tính hợp lí của dữ liệu', diem: 0.25, phut: 2, muc: 'TH' },
          { slot: 'L8-TN4', ten: 'Câu 4 · Lựa chọn bảng, biểu đồ thích hợp', diem: 0.25, phut: 1, muc: 'NB' },
          { slot: 'L8-TN5', ten: 'Câu 5 · Mối liên hệ giữa các số liệu (biểu đồ tranh)', diem: 0.25, phut: 2, muc: 'TH' },
          { slot: 'L8-TN6', ten: 'Câu 6 · Phát hiện vấn đề, quy luật từ biểu đồ', diem: 0.25, phut: 2, muc: 'TH' },
          { slot: 'L8-TN7', ten: 'Câu 7 · Định lí Thalès (tỉ số, tính độ dài)', diem: 0.25, phut: 1, muc: 'NB' },
          { slot: 'L8-TN8', ten: 'Câu 8 · Tính chất đường phân giác', diem: 0.25, phut: 1, muc: 'NB' }
        ]},
        { ten: 'Phần 2 · Tự luận (8,0 điểm)', cau: [
          { slot: 'L8-B1', ten: 'Bài 1 · Rút gọn biểu thức (a, b, c)', diem: 1.5, phut: 10, muc: 'TH' },
          { slot: 'L8-B2', ten: 'Bài 2 · Phân tích đa thức thành nhân tử (a, b, c)', diem: 1.5, phut: 12, muc: 'TH' },
          { slot: 'L8-B3', ten: 'Bài 3 · Biểu đồ hình quạt tròn', diem: 1.5, phut: 10, muc: 'VD' },
          { slot: 'L8-B4', ten: 'Bài 4 · Đường trung bình trong thực tế', diem: 1, phut: 8, muc: 'TH' },
          { slot: 'L8-B5', ten: 'Bài 5 · Hình học tổng hợp (a: Thalès thuận; b, c: Thalès, đường trung bình, phân giác)', diem: 2.5, phut: 20, muc: 'VDC', ghiChu: 'Không ra nội dung chỉ giải được bằng hệ quả của định lí Thalès. Nếu em dùng hệ quả để giải bất cứ câu nào vẫn được chấm điểm bình thường, không bị trừ.' }
        ]},
        { ten: 'Phần 3 · Luyện thêm cho đủ dạng (ngoài ma trận)', ngoai: true, cau: [
          { slot: 'L8-BT-TL', ten: 'Định lí Thalès trong thực tế (đo chiều cao, khoảng cách)', diem: 1, phut: 8, muc: 'VD' },
          { slot: 'L8-BT-HN', ten: 'Bổ trợ hình nâng cao: 30 bài mô hình (chuỗi tỉ số, Thalès đảo, thẳng hàng – đồng quy, phân giác, hạ cấp mô hình lớp 9)', diem: null, phut: 25, muc: 'VDC', ghiChu: 'Bộ nâng cao ngoài ma trận: dùng định lí Thalès (cả hệ quả), đường trung bình, phân giác, tứ giác; không dùng Pythagore và tam giác đồng dạng. Nhiều bài là mô hình lớp 9 được hạ cấp bằng đường vuông góc. Mỗi bước 0,25 điểm để em tự chấm.' },
          { slot: 'L8-B2-4y', ten: 'Phân tích đa thức thành nhân tử – bài 4 ý (a–d)', diem: 2.5, phut: 15, muc: 'TH' }
        ]}
      ],
      khoCu: { ten: 'Bài luyện khác', ds: [ ['Lí thuyết tứ giác', '8_tugiac_lythuyet.html'], ['Học hằng đẳng thức', 'hoc-hang-dang-thuc.html'], ['Ôn KTTX 1 đại số 8', 'on-tap-kttx1-dai-so-8.html'] ] }
    }
  }
};
