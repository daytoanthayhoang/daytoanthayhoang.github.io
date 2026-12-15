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
        v = re.sub(r'(trang \d+) PDF', r'\1', ng.get('vi_tri', '').replace('trang PDF', 'trang')).replace('(bản Word)', '')
        for a, b in [('OnTap_CK1_Toan8_2026-2027.pdf', 'Đề cương Toán 8 (bản in)'), ('DeCuong6_v6_HocSinh.pdf', 'Đề cương Toán 6 (bản in)'), ('ChuyenDe_ThucTe_SoNguyen_HinhHoc_Toan6.pdf', 'Chuyên đề thực tế Toán 6'), ('PhieuBoTro_CK1_Toan8_2026-2027_v2.pdf', 'Phiếu bổ trợ Toán 8'), ('ChuyenDe_Thales_DTB_PhanGiac_Toan8.pdf', 'Chuyên đề Thalès')]:
            v = v.replace(a, b)
        ng['vi_tri'] = v.strip()
        out.append(it)

# --- Chuyển ngân hàng Toán 8 sang cấu trúc đề minh họa chính thức 2026–2027 ---
# Bài 1 rút gọn (1,5) · Bài 2 phân tích (1,5) · Bài 3 quạt tròn (1,5) · Bài 4 đường trung bình (1,0) · Bài 5 hình (2,5)
def _gop(y, tong):
    """Đưa một ý về tổng điểm `tong` (0,5): gộp các bước đầu, giữ bước cuối."""
    b = y['buoc']
    if round(sum(s['d'] for s in b), 2) == tong: return y
    if len(b) == 1: b[0]['d'] = tong; return y
    dau = {'t': '<br>'.join(s['t'] for s in b[:-1]), 'd': round(tong - 0.25, 2)}
    notes = [s.get('note') for s in b[:-1] if s.get('note')]
    if notes: dau['note'] = ' '.join(notes)
    y['buoc'] = [dau, dict(b[-1], d=0.25)]; return y
MH8 = {'L8-B1-01': 'Bài 2', 'L8-B2-01': 'Bài 3', 'L8-B3-01': 'Bài 4', 'L8-B5-01': 'Bài 5'}
moi = []
for it in out:
    s = it['slot']
    if it.get('moi'): moi.append(it); continue
    if it['id'] in MH8: it['nguon']['vi_tri'] = 'Đề minh họa chính thức – ' + MH8[it['id']] + ' (nguyên văn)'
    if it['id'] == 'L8-B4-01': it['nguon']['tai_lieu'] = 'Đề minh họa (bản nháp, không thuộc đề chính thức)'
    if s == 'L8-B1':
        ys = it.get('y', [])
        if len(ys) == 4 and [y['nhan'] for y in ys] == ['a)', 'b)', 'c)', 'd)']:
            m = re.findall(r'[a-d]\) (\$[^$]+\$)', it['de'])
            if len(m) == 4:
                it['de'] = 'Phân tích các đa thức sau thành nhân tử:<br>a) ' + m[0] + ' &nbsp;&nbsp;&nbsp; b) ' + m[2] + '<br>c) ' + m[3]
                ys = [ys[0], dict(ys[2], nhan='b)'), dict(ys[3], nhan='c)')]
        it['y'] = [_gop(y, 0.5) for y in ys] if len(ys) == 3 else ys
        it['slot'] = 'L8-B2'
    elif s == 'L8-B2': it['slot'] = 'L8-B3'
    elif s == 'L8-B3': it['slot'] = 'L8-B4'
    elif s == 'L8-B4': it['slot'] = 'L8-BT-TL'
    elif s == 'L8-BT-RG':
        it['slot'] = 'L8-B1'; it['y'] = [_gop(y, 0.5) for y in it.get('y', [])]
    elif s == 'L8-B5':
        ys = it.get('y', [])
        if ys and ys[0]['nhan'] == 'a)' and round(sum(b['d'] for b in ys[0]['buoc']), 2) == 0.5:
            for b in ys[0]['buoc']: b['d'] = round(b['d'] * 2, 2)
    moi.append(it)
out = moi
for it in out:
    if it['slot'] in ('L8-B1', 'L8-B2', 'L8-B3', 'L8-B4', 'L8-B5', 'L8-BT-TL'): it['slot'] = it['slot']

# --- Đánh dấu bài "chuẩn ma trận" và sắp xếp: đề minh họa → chuẩn ma trận → mở rộng ---
import re as _re
def _diem(it): return [round(sum(b['d'] for b in y['buoc']), 2) for y in it.get('y', [])]
def chuan(it):
    s = it['slot']; d = _diem(it); txt = it['de'] + ' '.join(b['t'] for y in it.get('y', []) for b in y['buoc'])
    if it.get('luu_y') and 'hệ quả' in it['luu_y']: return False
    if s == 'L8-B1': return d == [0.5, 0.5, 0.5] or d == [0.5]
    if s in ('L8-B2', 'L8-B3'): return d == [0.5, 0.5, 0.5]
    if s == 'L8-B4': return abs(sum(d) - 1) < 1e-9
    if s == 'L8-B5': return d == [1.0, 0.75, 0.75]
    if s == 'L8-TN7': return True
    if s in ('L6-B6a', 'L6-B6b', 'L6-B7'):
        return abs(sum(d) - 1) < 1e-9 and not _re.search(r'\d\{,\}\d|\d,\d', txt)
    if s in ('L6-B1', 'L6-B2', 'L6-B3', 'L6-B4', 'L6-B5'): return abs(sum(d) - 1) < 1e-9
    if '-BT-' in s: return False
    return True
def hang(it):
    mh = 'minh họa' in it.get('nguon', {}).get('tai_lieu', '').lower() and not it['id'].startswith('BT-')
    return 0 if mh else (1 if it['chuan'] else 2)
for it in out: it['chuan'] = chuan(it)
out = sorted(enumerate(out), key=lambda p: (p[1]['slot'], hang(p[1]), p[0]))
out = [p[1] for p in out]
for lop in '68':
    js = '/* Tự động tạo bởi dong-goi.py – không sửa tay */\nHK1.themBank(' + json.dumps([x for x in out if x['slot'].startswith('L' + lop)], ensure_ascii=False) + ');\n'
    open(os.path.join(D, 'tat-ca-' + lop + '.js'), 'w', encoding='utf-8').write(js)
if os.path.exists(os.path.join(D, 'tat-ca.js')): os.remove(os.path.join(D, 'tat-ca.js'))
print(len(out), 'bài')
