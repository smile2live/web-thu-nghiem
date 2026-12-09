# Chương trình Học tập PoraRu — Trình độ ТРКИ-A1 (ТЭУ)

> **Пора́ учи́ть ру́сский!** — Tài liệu tổng hợp khung kiến thức 33 chữ cái Kirin (đối chiếu 3 mặt chữ & hướng dẫn đi nét trực quan bằng ký hiệu mũi tên), 84 thẻ từ vựng A1, 30 câu ghép ngữ pháp và 6 đoạn hội thoại giao tiếp.

---

## Học phần 1: Bảng 33 Chữ cái Kirin — Đối chiếu 3 Mặt chữ & Đi nét Chuẩn Про́писи

### 1.1. Phông chữ & Tuân thủ Bảo mật Offline
- Phông viết tay tiếng Nga cục bộ: `MarckScript-Cyrillic.woff2` và `MarckScript-Latin.woff2` lưu tại `public/fonts/`, khai báo qua `@font-face` (`font-family: "RussianHandwriting"`) trong `app/globals.css`.
- Không sử dụng font CDN bên ngoài, đảm bảo tuân thủ tuyệt đối `Content-Security-Policy: font-src 'self' data:` và hoạt động 100% khi PWA Offline.

### 1.2. Hệ thống 3 mặt chữ & Bộ 33 Vector SVG Thư pháp Про́писи (`/images/propisi/`)
1. **Chữ in thẳng (Sans-serif):** Biển báo, giao diện web, sách giáo khoa cơ bản.
2. **Chữ in nghiêng báo chí & sách truyện (Serif Italic — Georgia / Times New Roman):** Lời thoại, trích dẫn văn học, báo chí Nga.
3. **Chữ viết tay chuẩn Nga (Про́писи):** Hiển thị bộ **33 tệp vector SVG cục bộ** (`/images/propisi/01.svg` đến `33.svg`, `viewBox="0 0 260 110"`) tuân thủ `img-src 'self'` và được precache hoàn toàn trong Service Worker để hoạt động 100% Offline:
   - **Lớp 1 (Nền vở ô ly 65°):** Nền sáng `#F8FAFC`, các dòng kẻ ngang chuẩn (đỉnh chữ Hoa `y=20`, đỉnh chữ Thường `y=45`, đáy chữ `y=80`, giới hạn nét khuyết dưới `y=102`) và hệ đường chéo nghiêng **65°** (`#CBD5E1`).
   - **Lớp 2 (Dáng chữ thư pháp *Про́писи*):** Cặp Chữ Hoa (`x=20..120`) và Chữ Thường (`x=145..240`) chuẩn quy tắc sư phạm Nga (`А` hoa 2 nét đỉnh nhọn + thanh ngang; `Б, В, Г, Д, Р` hoa nét sổ uốn móc trái; `л, м, я` móc mở đầu bắt buộc; `р` thường đá móc phải; `д, з, у, ц, щ` vòng khuyết/móc kéo xuống `y=102`).
   - **Lớp 3 (Chỉ dẫn thao tác ngòi bút):** Chấm tròn đỏ (`#EF4444`, `r=3.5`) tại điểm đặt bút đầu tiên của từng nét, số thứ tự (`1`, `2`, `3`) và mũi tên đỏ mảnh ôm sát hướng di chuyển của ngòi bút (`● Điểm đặt bút • 1→2→ Hướng đi nét • Chuẩn Про́писи`).
- Giao diện hiển thị gọn 1 thẻ duy nhất **Nhận diện mặt chữ (In vs Viết tay)** trải ngang `w-full` bên dưới 3 cột đối chiếu, kèm khung **Viết mẫu cả từ** sử dụng font `'RussianHandwriting'`.

### 1.3. Quy tắc 8 cặp chữ dễ đọc nhầm & Nối nét
- `Т т` → `m`; `Д д` → `D / g`; `И и / Й й` → `u / ŭ`; `П п` → `n`; `Г г` → `r` ngược; `З з` → số `3`; `Л / М / Я` → nét móc đầu bắt buộc ở chân trái (nối dưới); `Ш / Щ / Ц` → phân biệt số cột đứng & vòng thắt dưới dòng (`ц`, `щ`).
- **Nối nét trên:** Nối sang chữ tròn/bắt đầu từ trên (`о, а, э, ю, е, в`).
- **Nối nét dưới (bắt buộc):** Nối vào `л, м, я` (và `г`) để làm rõ móc đầu bên trái.

### 1.4. Trình tự đi nét chi tiết 33 Chữ cái (`А` – `Я`)

| # | Chữ | Latinh | Từ mẫu | Đi nét Chữ Hoa (`strokeOrderUpperVi`) | Đi nét Chữ Thường (`strokeOrderLowerVi`) |
| :-: | :---: | :---: | :--- | :--- | :--- |
| 01 | **А а** | `a` | `арбу́з` | 1 (Đặt bút góc dưới trái, ↗ kéo xiên lên đỉnh -> ↘ kéo xiên xuống chân phải ↳) -> 2 (Từ giữa thân trái, ↺ lượn cung nhẹ cắt ngang qua phải) | 1 (Đặt bút trên phải thân bầu dục, ↺ lượn vòng bầu dục khép kín) -> 2 (Từ đỉnh phải ↘ kéo xuống chạm đáy -> ↳ đá móc nối sang phải) |
| 02 | **Б б** | `b` | `брат` | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↺ lượn bụng tròn phải khép kín) -> 2 (Từ đỉnh trái, ↳ lượn mái sóng ngang sang phải) | 1 (Đặt bút trên phải thân chữ, ↺ lượn vòng tròn khép kín) -> 2 (Đưa liền ↗ xiên lên vượt dòng trên -> ↳ uốn mũ cong sang phải) |
| 03 | **В в** | `v` | `вода́` | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↲ uốn móc trái) -> 2 (Từ đỉnh trái, ↻ lượn bụng trên nhỏ -> ↻ nối tiếp bụng dưới rộng sang trái) | 1 (Đặt bút giữa thân, ↗ đưa xiên vượt dòng trên -> ↺ vòng khuyết trái -> ↘ kéo xuống đáy) -> 2 (↺ lượn vòng tròn nhỏ nửa dưới khép kín -> ↳ đá móc nối sang phải) |
| 04 | **Г г** | `g` | `го́род` | 1 (Đặt bút gần đỉnh trên, ↘ kéo xuống đáy -> ↲ uốn móc tròn sang trái) -> 2 (Đặt bút phía trên trái, ↳ lượn mái ngang mềm sang phải) | 1 (Đặt bút dưới trái, ↗ lượn cong chạm dòng trên -> ↘ kéo xuống đáy -> ↳ đá móc nối sang phải) |
| 05 | **Д д** | `d` | `дом` | 1 (Đặt bút đỉnh trên, ↘ kéo xuống đáy -> ↺ thắt vòng nhỏ góc chân trái) -> 2 (↻ lượn vòng cung rộng phải lên đỉnh trên tạo dáng chữ D) | 1 (Đặt bút trên phải, ↺ lượn bầu dục khép kín như 'а') -> 2 (↘ kéo thẳng xuống sâu dưới dòng phụ -> ↺ lượn vòng khuyết trái dưới dòng -> ↗ hất xiên cắt dòng đáy ↳ nối phải) |
| 06 | **Е е** | `ye / e` | `есть` | 1 (Đặt bút trên phải, ↺ lượn nửa vòng cung trên mở sang phải vào eo giữa) -> 2 (↺ lượn tiếp nửa vòng cung dưới rộng hơn -> ↗ hất nhẹ sang phải) | 1 (Đặt bút 1/3 dưới trái, ↗ đưa xiên lên đỉnh -> ↺ vòng khuyết trái -> ↘ kéo xuống đáy -> ↳ đá móc nối sang phải) |
| 07 | **Ё ё** | `yo` | `ёлка` | 1 (Đặt bút trên phải, ↺ lượn nửa vòng cung trên -> ↺ nối vòng cung dưới mở phải) -> 2 (Nhấc bút chấm 2 dấu chấm tròn cân đối phía trên đỉnh) | 1 (Đặt bút 1/3 dưới trái, ↗ lên đỉnh -> ↺ vòng khuyết trái -> ↘ xuống đáy -> ↳ đá móc nối sang phải) -> 2 (Sau khi viết xong từ, chấm 2 chấm nhỏ phía trên) |
| 08 | **Ж ж** | `zh` | `жить` | 1 (Đặt bút trên trái, ↻ lượn vòng cung trái -> ↗ hất xiên lên đỉnh giữa) -> 2 (↘ kéo trục thẳng giữa xuống đáy) -> 3 (↗ lên giữa -> ↺ lượn vòng cung phải -> ↳ đá móc nối phải) | 1 (Đặt bút trên trái, ↻ lượn vòng cung trái -> ↗ hất xiên lên đỉnh giữa) -> 2 (↘ kéo trục giữa xuống đáy) -> 3 (↗ lên giữa -> ↺ lượn vòng cung phải -> ↳ đá móc nối sang phải) |
| 09 | **З з** | `z` | `за́втра` | 1 (Đặt bút trên trái, ↻ lượn vòng cung nhỏ nửa trên vào eo giữa) -> 2 (↻ lượn vòng cung lớn hơn nửa dưới -> ↲ uốn móc sang trái) | 1 (Đặt bút trên trái, ↻ lượn vòng cung nhỏ nửa trên) -> 2 (↘ kéo xuống sâu dưới dòng phụ -> ↺ lượn vòng khuyết trái dưới dòng -> ↗ hất xiên cắt dòng đáy ↳ nối phải) |
| 10 | **И и** | `i` | `и́мя` | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↺ lượn võng lên đỉnh phải) -> 2 (Từ đỉnh phải ↘ kéo xuống đáy -> ↳ đá móc nối sang phải) | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↺ lượn võng lên đỉnh phải) -> 2 (Từ đỉnh phải ↘ kéo xuống đáy -> ↳ đá móc nối sang phải) |
| 11 | **Й й** | `y / i` | `чай` | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↺ lượn lên đỉnh phải) -> 2 (↘ kéo xuống đáy -> ↳ đá móc nối sang phải) -> 3 (Nhấc bút ↺ viết mũ vòng cung ngắn phía trên) | 1 (↘ kéo xuống đáy -> ↺ lượn lên đỉnh phải) -> 2 (↘ kéo xuống đáy -> ↳ đá móc nối sang phải) -> 3 (Nhấc bút ↺ đặt mũ vòng cung ngắn phía trên) |
| 12 | **К к** | `k` | `кни́га` | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↲ uốn móc nhỏ sang trái) -> 2 (Từ trên phải ↙ lượn vào eo giữa -> ↘ đá chân xiên xuống đáy phải -> ↳ móc nối phải) | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy) -> 2 (↗ đưa lên giữa thân -> ↻ lượn móc nhỏ sang phải -> ↘ kéo xuống đáy -> ↳ đá móc nối sang phải) |
| 13 | **Л л** | `l` | `люби́ть` | 1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ kéo xiên lên đỉnh trên) -> 2 (Từ đỉnh ↘ kéo thẳng xuống chân phải -> ↳ đá móc nối sang phải) | 1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ kéo xiên lên đỉnh dòng) -> 2 (Từ đỉnh ↘ kéo xuống đáy -> ↳ đá móc nối sang phải) |
| 14 | **М м** | `m` | `ма́ма` | 1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ lên đỉnh 1) -> 2 (↘ kéo xuống đáy giữa -> ↗ lên đỉnh 2) -> 3 (↘ kéo xuống chân phải -> ↳ đá móc nối sang phải) | 1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ lên đỉnh 1) -> 2 (↘ kéo xuống đáy giữa -> ↗ lên đỉnh 2) -> 3 (↘ kéo xuống chân phải -> ↳ đá móc nối sang phải) |
| 15 | **Н н** | `n` | `нет` | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↲ uốn móc nhỏ) -> 2 (Đặt bút đỉnh phải, ↘ kéo xuống đáy -> ↳ móc nối) -> 3 (Từ giữa cột trái ↳ lượn thanh ngang nối cột phải) | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy) -> 2 (↗ đưa lên giữa thân -> ↻ lượn vòng nối lên đỉnh phải) -> 3 (↘ kéo xuống đáy -> ↳ đá móc nối sang phải) |
| 16 | **О о** | `o` | `окно́` | 1 (Đặt bút lệch phải dưới đỉnh trên, ↺ lượn vòng bầu dục khép kín tại đỉnh) | 1 (Đặt bút trên phải, ↺ lượn bầu dục khép kín) -> 2 (↻ lượn mái nhỏ nối trên hoặc ↳ vòng nối dưới sang phải) |
| 17 | **П п** | `p` | `па́па` | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↲ uốn móc trái) -> 2 (Đặt bút đỉnh phải, ↘ kéo xuống đáy -> ↳ móc nối phải) -> 3 (Từ trên trái ↳ lượn mái ngang qua phải) | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy) -> 2 (↗ đưa ngược lên đỉnh trái -> ↻ lượn vòm cầu sang đỉnh phải -> ↘ kéo xuống đáy -> ↳ đá móc nối sang phải) |
| 18 | **Р р** | `r` | `рабо́та` | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↲ uốn móc nhỏ sang trái) -> 2 (Từ đỉnh trên, ↻ lượn bụng tròn nửa trên bên phải khép vào trục) | 1 (Đặt bút đỉnh trái, ↘ kéo thẳng xuống sâu dưới dòng phụ) -> 2 (↗ đưa ngược lên đỉnh -> ↻ lượn vòm cong phải xuống chạm dòng đáy -> ↳ đá móc nối sang phải) |
| 19 | **С с** | `s` | `семья́` | 1 (Đặt bút trên phải, ↺ lượn vòng cung lớn mở sang phải xuống đáy -> ↗ hất nhẹ lên) | 1 (Đặt bút trên phải, ↺ lượn vòng cung xuống chạm dòng đáy -> ↳ đá móc nối sang phải) |
| 20 | **Т т** | `t` | `три` | 1 (↘ kéo cột trái xuống đáy -> ↲ móc nhỏ) -> 2 (↘ kéo cột giữa xuống đáy) -> 3 (↘ kéo cột phải xuống đáy -> ↳ nối phải) -> 4 (Từ trên trái ↳ lượn mái ngang rộng trên đỉnh) | 1 (↘ kéo cột 1 xuống đáy) -> 2 (↗ lên đỉnh -> ↻ lượn vòm cột 2 ↘ xuống đáy) -> 3 (↗ lên đỉnh -> ↻ lượn vòm cột 3 ↘ xuống đáy -> ↳ đá móc nối sang phải) |
| 21 | **У у** | `u` | `у́тро` | 1 (Đặt bút đỉnh trái, ↘ kéo xuống uốn võng -> ↗ hất lên đỉnh phải) -> 2 (Từ đỉnh phải ↘ kéo xuống đáy -> ↲ uốn móc sang trái) | 1 (Đặt bút đỉnh trái, ↘ xuống -> ↺ lượn võng lên đỉnh phải) -> 2 (↘ kéo thẳng xuống sâu dưới dòng phụ -> ↺ lượn vòng khuyết trái dưới dòng -> ↗ hất xiên cắt dòng đáy ↳ nối phải) |
| 22 | **Ф ф** | `f` | `фо́то` | 1 (Đặt bút gần trục giữa, ↺ lượn vòng bầu dục trái khép kín) -> 2 (Từ đỉnh trên ↘ kéo trục thẳng đứng xuống đáy) -> 3 (↻ lượn vòng bầu dục phải khép vào trục) | 1 (↺ lượn vòng bầu dục trái khép kín) -> 2 (↘ kéo trục giữa xuống dưới dòng phụ một chút -> ↗ lên đỉnh) -> 3 (↻ lượn vòng bầu dục phải -> ↳ đá móc nối sang phải) |
| 23 | **Х х** | `kh` | `хлеб` | 1 (Đặt bút trên trái, ↻ lượn vòng cung trái xuống đáy -> ↲ uốn móc trái) -> 2 (Đặt bút trên phải, ↺ lượn vòng cung phải chạm eo giữa xuống đáy phải -> ↳ đá móc nối phải) | 1 (Đặt bút trên trái, ↻ lượn nửa vòng cung trái -> ↲ móc nhỏ) -> 2 (Đặt bút trên phải, ↺ lượn vòng cung phải chạm lưng nét 1 -> ↳ đá móc nối sang phải) |
| 24 | **Ц ц** | `ts` | `у́лица` | 1 (Đặt bút đỉnh trái, ↘ xuống đáy -> ↺ lượn lên đỉnh phải) -> 2 (↘ kéo xuống chân phải -> ↘ thòng xuống dưới dòng phụ, ↺ thắt vòng đuôi nhỏ -> ↗ hất xiên cắt dòng đáy ↳ nối phải) | 1 (Đặt bút đỉnh trái, ↘ xuống đáy -> ↺ lượn lên đỉnh phải) -> 2 (↘ kéo xuống chân phải -> ↘ kéo xuống dưới dòng phụ, ↺ thắt vòng đuôi nhỏ -> ↗ hất xiên cắt dòng đáy ↳ nối phải) |
| 25 | **Ч ч** | `ch` | `чай` | 1 (Đặt bút gần đỉnh trái, ↘ kéo xuống uốn võng mềm -> ↗ hất lên đỉnh phải) -> 2 (Từ đỉnh phải ↘ kéo thẳng xuống đáy -> ↳ đá móc nối sang phải) | 1 (Đặt bút trên trái, ↘ kéo nhẹ -> ↺ lượn võng lên đỉnh phải) -> 2 (↘ kéo thẳng xuống đáy -> ↳ đá móc nối sang phải) |
| 26 | **Ш ш** | `sh` | `хорошо́` | 1 (↘ kéo cột 1 xuống đáy -> ↺ lượn lên đỉnh 2) -> 2 (↘ kéo cột 2 xuống đáy -> ↺ lượn lên đỉnh 3) -> 3 (↘ kéo cột 3 xuống đáy -> ↳ đá móc nối sang phải) | 1 (↘ kéo cột 1 xuống đáy -> ↺ lượn lên đỉnh 2) -> 2 (↘ kéo cột 2 xuống đáy -> ↺ lượn lên đỉnh 3) -> 3 (↘ kéo cột 3 xuống đáy -> ↳ đá móc nối sang phải) |
| 27 | **Щ щ** | `shch` | `борщ` | 1 (↘ kéo cột 1 xuống đáy -> ↺ lên đỉnh 2) -> 2 (↘ kéo cột 2 xuống đáy -> ↺ lên đỉnh 3) -> 3 (↘ kéo cột 3 xuống chân phải -> ↘ thòng xuống dưới dòng phụ, ↺ thắt vòng đuôi nhỏ -> ↗ hất cắt dòng đáy ↳ nối phải) | 1 (↘ kéo cột 1 xuống đáy -> ↺ lên đỉnh 2) -> 2 (↘ kéo cột 2 xuống đáy -> ↺ lên đỉnh 3) -> 3 (↘ kéo cột 3 xuống chân phải -> ↘ kéo xuống dưới dòng phụ, ↺ thắt vòng đuôi nhỏ -> ↗ hất cắt dòng đáy ↳ nối phải) |
| 28 | **Ъ ъ** | `"` | `объе́кт` | 1 (Đặt bút trên trái, ↳ lượn mũ ngang ngắn vào đỉnh trục -> ↘ kéo xuống đáy) -> 2 (↺ lượn vòng bụng tròn khép kín nửa dưới bên phải) | 1 (Đặt bút trên trái, ↳ uốn nét mũ nhỏ vào đỉnh -> ↘ kéo thẳng xuống đáy) -> 2 (↺ lượn vòng bụng tròn nửa dưới bên phải khép vào thân) |
| 29 | **Ы ы** | `y` | `ры́ба` | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↺ lượn bụng tròn khép vào thân -> ↗ hất lên đỉnh cột phải) -> 2 (↘ kéo cột phải xuống đáy -> ↳ đá móc nối sang phải) | 1 (Đặt bút đỉnh trái, ↘ xuống đáy -> ↺ lượn bụng tròn khép vào thân -> ↗ hất nối lên đỉnh cột phải) -> 2 (↘ kéo cột phải xuống đáy -> ↳ đá móc nối sang phải) |
| 30 | **Ь ь** | `'` | `письмо́` | 1 (Đặt bút đỉnh trên, ↘ kéo thẳng xuống đáy) -> 2 (↺ lượn vòng bụng tròn nửa dưới bên phải khép vào trục) | 1 (Đặt bút đỉnh trái, ↘ kéo thẳng xuống đáy) -> 2 (↺ lượn vòng bụng tròn nửa dưới bên phải khép kín -> ↳ hất nhẹ nét nối sang phải) |
| 31 | **Э э** | `e` | `э́то` | 1 (Đặt bút trên trái, ↻ lượn vòng cung lớn mở sang trái -> ↲ uốn móc sang trái) -> 2 (Từ eo giữa, ↳ đặt thanh ngang ngắn nối vào bụng cong) | 1 (Đặt bút trên trái, ↻ lượn vòng cung nhỏ mở sang trái -> ↲ uốn cong đáy) -> 2 (↳ đặt nét ngang ngắn ở giữa chạm bụng cong) |
| 32 | **Ю ю** | `yu` | `юг` | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy) -> 2 (↗ đưa lên giữa cột -> ↳ nối ngang sang phải) -> 3 (↺ lượn vòng bầu dục lớn bên phải khép kín) | 1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy) -> 2 (↗ lên giữa cột -> ↳ nối ngang sang phải) -> 3 (↺ lượn bầu dục bên phải khép kín -> ↳ đá móc nối sang phải) |
| 33 | **Я я** | `ya` | `я́блоко` | 1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ kéo lên đỉnh) -> 2 (↺ lượn vòng bụng tròn trên trái khép lên đỉnh) -> 3 (↘ kéo thẳng chân phải xuống đáy -> ↳ đá móc nối sang phải) | 1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ kéo lên đỉnh dòng) -> 2 (↺ lượn vòng tròn nhỏ nửa trên trái khép lên đỉnh) -> 3 (↘ kéo chân phải xuống đáy -> ↳ đá móc nối sang phải) |

---

## Học phần 2: Kho Từ vựng & Ngữ pháp Chuẩn ТРКИ-A1 (84 thẻ — 9 Chủ đề)
1. Chào hỏi & Làm quen (`01–10`)
2. Giao tiếp cơ bản (`11–20`)
3. Số đếm 1 – 10 (`21–30`)
4. Đại từ Nhân xưng & Sở hữu (`31–42`)
5. Danh từ Cơ bản theo 3 Giống (`43–50`)
6. Động từ Hành động Cốt lõi A1 (`51–60`)
7. Gia đình & Nghề nghiệp (`61–68`)
8. Ẩm thực & Quán cà phê (`69–76`)
9. Địa điểm & Thời gian (`77–84`)

## Học phần 3: Luyện tập Tương tác & Đánh giá (Tổng 153 mục A1)
- **Ghép câu A1:** 30 bài tập chia 3 cấp độ (*Cơ bản*, *Chia động từ & Sở hữu*, *Số đếm & Biến cách*).
- **Hội thoại A1:** 6 tình huống chuẩn Viện Pushkin & МГУ kèm chế độ Đóng vai (ẩn lời thoại B).
- **Trắc nghiệm nhanh:** 3 chế độ (*Nhận diện chữ cái Kirin*, *Luyện nghe Chữ cái*, *Luyện nghe Từ vựng A1*).
