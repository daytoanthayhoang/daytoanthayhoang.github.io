# Rubik 3D

Standalone GitHub Pages tool at `/clb_rubik/`. It intentionally adds no link to the club or home page.

## Scope
- Exact integer sticker-state engine for 2×2–5×5, Three.js animation with SVG fallback when WebGL is unavailable.
- 50 prepared cases synchronized with the source teaching material; 363 checked frames.
- One continuous prepared 4×4 walkthrough: 15 stages, 125 moves and 126 states. It starts with 16/24 center stickers correctly placed, but no completed centers or paired edges. This is not a generic 4×4 solver.
- 3×3 two-phase solver using cube.js in a local worker. Every solution is independently replayed before display.
- Keyboard/buttons, orbit/pinch camera, timeline/groups, local progress and target comparison.

## Rebuild UI
`npm install && npm run build` from this `clb_rubik` directory. Dependencies are pinned. The readable engine and reduction predicates are in this directory. No build is required for GitHub Pages.

## Data
`cases.json` and `walkthrough4.json` store immutable sticker colors/home identities and compact position/normal/tangent arrays. Numeric ID is the fixed array index. Apply moves from the exact supplied initial state; do not substitute a generic inverse-algorithm case. Frame strings use URFDLB order. Source SHA256 values preserve provenance.

## Verified
Core engine tests plus the expanded journey/geometry tests: moves/inverses, all canonical and compact frames, real solver replay, stage predicates, selected-piece locations, source hashes. Browser interaction checks covered play/pause, step/group/seek, prepared state loading, checkpoint comparison, final solve, and a 375px content viewport.

## Limits
Cloud-browser WebGL was unavailable, so observed rendering used Three.js SVG fallback. Physical touchscreen/TV and GPU WebGL still require device testing. No arbitrary sticker-color import, camera recognition, general 4×4 solver, WCA random-state scrambler, or complete support for non-cubic puzzles. A first load needs network access; this is not a guaranteed offline PWA.

MIT licenses for Three.js and cube.js are retained in vendor/.

The matching 88-page PDF and self-contained LaTeX source are in `tai-lieu/`. External algorithms must use explicit `2R/2U` (inner) or `Rw/Uw` (wide); ambiguous lowercase r/u input is rejected. The last-two-edge mechanism panel is linked to exact B4-6 and W4-10 states, not inferred from colors in an unrelated photograph.


## Continuous journey expansion
Catalog `journeys.json` selects verified 2×2/3×3/4×4/5×5 timelines. New 2/3 manifests are checked frame by frame in JS including stable IDs, tangents, labels and independent metrics. Bound narrative explains repeated S cycles and all four D transfers. 5×5 retains exact independent Python/JS verification from its source. Cubic counts: 9/19/15/16 stages and 84/148/125/176 moves. Other puzzle cards show their actual availability, not implied implementation.

## Separate mechanisms
`pyraminx/` is a true tetrahedral model with tips and 120-degree turns. `skewb/` is a true corner-turning cube with explicitly labeled local axes. Each has an exact prepared continuous route and its own notation/parser. Mirror 2/3 use nonuniform physical boxes from `mirror-geometry.js`; complete animation endpoints and final physical shape are checked, not only colors. Megaminx has a deliberately prepared 102-move route, beginning with 4/5 white edges already correct. Ghost shell geometry is not yet validated.

New print downloads retain the earlier 88-page guide and add 74 pages for 3×3/2×2 and 48 pages for 5×5, with reproducible LaTeX packages.

## 5×5 branch practice
`branches5.json` holds nine independent prepared examples. Each has a continuous timeline, explicit recognition conditions, decision and checks. The existing 176-move walkthrough remains unchanged. Identity-matched wings are not counted as fully paired if their orientation differs from the midge; T does not fix that residual. New browser tests cover selecting another branch, seeking and restarting the continuous journey.


## Trang học từng bước (12/2026)
Bốn trang cùng một giao diện (`learn.css`): `2x2/`, `3x3/`, `4x4/`, `megaminx/`. Mỗi trang có 4 phần: Làm quen, Học từng bước (các thế cần nhận dạng, Xem/Tự làm), Tự xoay (tiến độ + gợi ý), Luyện công thức (chấm đúng sai, bấm giờ). Có chế độ Trình chiếu cho máy chiếu/TV.

- Nội dung bài: `megaminx/lessons.js`, `cube/lessons2.js`, `cube/lessons3.js`, `cube/lessons4.js`. Công thức viết theo tên mặt khi cầm.
- `node megaminx/build-lessons.mjs` và `node cube/build-lessons.mjs` sinh trạng thái mẫu cho từng thế và KIỂM mọi công thức bằng engine chính xác (thất bại thì dừng). Kết quả ở các file `*.data.json`.
- `npm run build:learn` sinh lại dữ liệu và ba bundle.
- Megaminx dùng màu khối GAN (trắng đối xám; quanh trắng: đỏ, xanh lá, tím, vàng, xanh dương). Trang Megaminx cũ (hành trình 102 nước) được thay bằng trang học mới; dữ liệu cũ (`manifest.json`, `app.js`) vẫn giữ trong thư mục nhưng không còn được dùng.
