#!/usr/bin/env python3
"""Gom các file bank_*.json thành tat-ca.js, chuẩn hóa tên tài liệu nguồn."""
import json, glob, os, re
D = os.path.dirname(os.path.abspath(__file__))
TEN = [
  (r'DeCuong6|Đề cương ôn tập CK I Toán 6', 'Đề cương ôn tập CK I Toán 6 (bản in)'),
  (r'ChuyenDe_ThucTe|Chuyên đề thực tế', 'Chuyên đề Toán thực tế số nguyên và hình học – Toán 6'),
  (r'(Đề minh họa|ĐỀ MINH HỌA).*(Toán 6|Toán 6)', 'Đề minh họa CK I Toán 6 (2026–2027)'),
  (r'(Đề minh họa|ĐỀ MINH HỌA).*Toán 8', 'Đề minh họa CK I Toán 8 (2026–2027)'),
  (r'OnTap_CK1_T|Đề cương ôn tập CK1 Toán 8|Đề cương ôn tập cuối HK I Toán 8|Đề cương ôn tập CK ?I Toán 8|Ôn tập cuối học kì I – Toán 8|Đề cương Ôn tập cuối học kì I – Toán 8', 'Đề cương ôn tập CK I Toán 8 (bản in)'),
  (r'Thal', 'Chuyên đề Thalès – Đường trung bình – Phân giác (Toán 8)'),
  (r'Khảo sát|KhaoSat', 'Đề khảo sát ôn tập cuối HK I lần 1 – Toán 8'),
  (r'Phiếu bổ trợ|PhieuBoTro', 'Phiếu bổ trợ KTCK I Toán 8 (bản 2)'),
]
out = []
for f in sorted(glob.glob(os.path.join(D, 'bank_*.json'))):
    for it in json.load(open(f, encoding='utf-8')):
        ng = it.get('nguon', {})
        t = ng.get('tai_lieu', '')
        for pat, ten in TEN:
            if re.search(pat, t): ng['tai_lieu'] = ten; break
        v = ng.get('vi_tri', '').replace('trang PDF', 'trang').replace('(bản Word)', '')
        for a, b in [('OnTap_CK1_Toan8_2026-2027.pdf', 'Đề cương Toán 8 (bản in)'), ('DeCuong6_v6_HocSinh.pdf', 'Đề cương Toán 6 (bản in)'), ('ChuyenDe_ThucTe_SoNguyen_HinhHoc_Toan6.pdf', 'Chuyên đề thực tế Toán 6'), ('PhieuBoTro_CK1_Toan8_2026-2027_v2.pdf', 'Phiếu bổ trợ Toán 8'), ('ChuyenDe_Thales_DTB_PhanGiac_Toan8.pdf', 'Chuyên đề Thalès')]:
            v = v.replace(a, b)
        ng['vi_tri'] = v.strip()
        out.append(it)
js = '/* Tự động tạo bởi dong-goi.py – không sửa tay */\nHK1.themBank(' + json.dumps(out, ensure_ascii=False) + ');\n'
open(os.path.join(D, 'tat-ca.js'), 'w', encoding='utf-8').write(js)
print(len(out), 'bài')
