# Chương trình Học tập PoraRu — Trình độ ТРКИ-A1 (ТЭУ)

> **Пора́ учи́ть ру́сский!** — Tài liệu tổng hợp khung kiến thức 33 chữ cái Kirin (đối chiếu 3 mặt chữ & hướng dẫn đi nét Про́писи), 84 thẻ từ vựng A1, 30 câu ghép ngữ pháp và 6 đoạn hội thoại giao tiếp.

---

## Học phần 1: Bảng 33 Chữ cái Kirin — Đối chiếu 3 Mặt chữ & Hướng dẫn Đi nét (Про́писи)

### 1.1. Phông chữ & Tuân thủ Bảo mật Offline
- Phông viết tay tiếng Nga cục bộ: `MarckScript-Cyrillic.woff2` và `MarckScript-Latin.woff2` lưu tại `public/fonts/`, khai báo qua `@font-face` (`font-family: "RussianHandwriting"`) trong `app/globals.css`.
- Không sử dụng font CDN bên ngoài, đảm bảo tuân thủ tuyệt đối `Content-Security-Policy: font-src 'self' data:` và hoạt động 100% khi PWA Offline.

### 1.2. Hệ thống 3 mặt chữ cần nhận diện
1. **Chữ in thẳng (Sans-serif):** Dùng trên biển báo, giao diện web, sách giáo khoa cơ bản.
2. **Chữ in nghiêng báo chí & sách truyện (Serif Italic — Georgia / Times New Roman):** Dùng trong lời thoại, trích dẫn văn học, báo chí Nga. Hệ thống chữ in dân sự Nga (*Гражда́нский шрифт*) giữ dáng chữ viết tay cho dạng in nghiêng, khiến nhiều chữ thay đổi hình dạng so với in thẳng.
3. **Chữ viết tay chuẩn Nga (Про́писи):** Đặt trên vở ô ly có dòng kẻ ngang và đường kẻ nghiêng **65 độ** (`#CBD5E1`) cùng quy tắc nối nét trên / nối nét dưới.

### 1.3. Quy tắc 8 cặp chữ dễ đọc nhầm nhất & Nối nét chuẩn Viện Pushkin

| Chữ in thẳng | Dáng in nghiêng / viết tay | Lưu ý nhận diện & Đi nét |
| :--- | :--- | :--- |
| **Т т** | Trông giống **`m`** (chữ thường) | 3 chân vòm nối đỉnh; phân biệt với **ш** nối đáy. |
| **Д д** | Hoa giống **`D`**, Thường giống **`g`** | Chữ thường kéo vòng khuyết thòng xuống dưới dòng kẻ. |
| **И и / Й й** | Trông giống **`u` / `ŭ`** | Mất gạch chéo thẳng, lượn võng đáy (Й thêm dấu mũ ngắn). |
| **П п** | Trông giống **`n`** (chữ thường) | Uốn vòm mái tròn trên đỉnh như chữ `n` Latinh. |
| **Г г** | Trông giống **`r` ngược** | Chữ thường lượn nét móc hai đầu mềm mại. |
| **З з** | Giống **số `3`** | Chữ thường viết tay kéo vòng khuyết dài xuống dưới dòng. |
| **Л л / М м / Я я** | **Nét móc đầu bắt buộc** | Bắt buộc bắt đầu từ móc tròn nhỏ chân trái; dùng **nối nét dưới** từ chữ đứng trước. |
| **Ш ш / Щ щ / Ц ц** | Nhóm cột đứng & đuôi dưới | Ш: 3 cột nối đáy; Щ: 3 cột + đuôi thắt (петля́); Ц: 2 cột + đuôi thắt. |

- **Quy tắc nghiêng 65°:** Toàn bộ các nét sổ thẳng đều nghiêng sang phải tạo góc **65°** so với đường kẻ ngang cơ sở.
- **Nối nét trên:** Áp dụng khi nối sang chữ có nét khởi đầu phía trên hoặc thân bầu dục (`о, а, э, ю, е, в`).
- **Nối nét dưới (Bắt buộc):** Áp dụng khi nối vào `л, м, я` (và `г`) để làm rõ móc đầu bên trái, tránh hòa mất chữ khi viết liền mạch.

### 1.4. Bảng chi tiết 33 Chữ cái (`А` – `Я`)

| # | Chữ cái | Latinh | Từ mẫu | Đặc điểm đối chiếu & Tóm tắt đi nét |
| :-: | :---: | :---: | :--- | :--- |
| 01 | **А а** | `a` | `арбу́з` | Giữ khung chữ; thường viết tay bầu dục + nét móc phải. Hoa: xiên lên đỉnh -> xuống -> thanh ngang. |
| 02 | **Б б** | `b` | `брат` | Thường viết tay biến đổi mạnh (vòng tròn nhỏ vươn cổ cao uốn mũ phải). Hoa: sổ xuống lượn bụng -> mái sóng. |
| 03 | **В в** | `v` | `вода́` | Giữ khung; thường viết tay có vòng thắt cao vượt dòng trên. Hoa: sổ thẳng -> hai bụng phải. |
| 04 | **Г г** | `g` | `го́род` | Thường in nghiêng & viết tay thành dáng `r` ngược. Hoa: sổ xuống móc trái -> mái ngang. |
| 05 | **Д д** | `d` | `дом` | Biến dạng hoàn toàn: Hoa giống `D`, Thường giống `g` có vòng khuyết dưới dòng. |
| 06 | **Е е** | `ye / e` | `есть` | Giữ khung: Hoa giống số `3` ngược; Thường giống `e` viết tay Latinh. |
| 07 | **Ё ё** | `yo` | `ёлка` | Giống `Е е` kèm 2 dấu chấm phía trên (sách báo Nga thường lược dấu chấm). |
| 08 | **Ж ж** | `zh` | `жить` | Hai cánh cong úp lưng vào trục thẳng giữa (`с` ngược + trục giữa + `с`). |
| 09 | **З з** | `z` | `за́втра` | Giống số `3`; chữ thường viết tay kéo khuyết dài xuống dưới dòng. |
| 10 | **И и** | `i` | `и́мя` | Biến dạng hoàn toàn ở thường in nghiêng & viết tay: giống hệt chữ `u` Latinh. |
| 11 | **Й й** | `y / i` | `чай` | Giống `И и` viết tay kèm dấu mũ vòng cung ngắn (кра́тка) phía trên. |
| 12 | **К к** | `k` | `кни́га` | Giữ khung; thường viết tay nằm gọn trong dòng nhỏ (không vươn cao như `k` Latinh). |
| 13 | **Л л** | `l` | `люби́ть` | Nét móc tròn đầu bắt buộc ở chân trái -> đỉnh nhọn -> chân phải (nối dưới). |
| 14 | **М м** | `m` | `ма́ма` | Nét móc tròn đầu bắt buộc ở chân trái -> hai đỉnh nhọn (khác `m` Latinh). |
| 15 | **Н н** | `n` | `нет` | Hoa giống `H`; thường đưa liền nét từ chân trái lên giữa thân sang cột phải. |
| 16 | **О о** | `o` | `окно́` | Bầu dục khép kín ngược chiều kim đồng hồ; linh hoạt nối nét trên hoặc dưới. |
| 17 | **П п** | `p` | `па́па` | Thường in nghiêng & viết tay biến dạng hoàn toàn thành chữ `n` Latinh. |
| 18 | **Р р** | `r` | `рабо́та` | Giữ khung giống `P p`; thường kéo chân dài xuống dưới dòng rồi vòng bụng phải. |
| 19 | **С с** | `s` | `семья́` | Giữ khung bán nguyệt giống `C c` trên cả 3 mặt chữ. |
| 20 | **Т т** | `t` | `три` | Biến dạng kinh điển: Thường in nghiêng & viết tay có 3 vòm nối trên giống chữ `m`. |
| 21 | **У у** | `u` | `у́тро` | Hoa nằm gọn trên dòng kẻ; thường kéo khuyết thòng xuống dưới dòng như chữ `y`. |
| 22 | **Ф ф** | `f` | `фо́то` | Hai vòng bầu dục đối xứng qua trục thẳng giữa, viết liền nét. |
| 23 | **Х х** | `kh` | `хлеб` | Hai vòng cung `с` úp lưng chạm nhau ở eo giữa (không viết 2 gạch cắt thẳng). |
| 24 | **Ц ц** | `ts` | `у́лица` | Giống `и` (2 cột đứng) kèm vòng thắt đuôi nhỏ (петля́) dưới dòng bên phải. |
| 25 | **Ч ч** | `ch` | `чай` | Dáng số `4` mở, nét nối trên uốn võng tròn mềm vào cột phải. |
| 26 | **Ш ш** | `sh` | `хорошо́` | 3 cột đứng nối ở đáy (ngược với `т` nối ở đỉnh). |
| 27 | **Щ щ** | `shch` | `борщ` | Giống `Ш ш` (3 cột nối đáy) kèm vòng thắt đuôi nhỏ (петля́) dưới dòng bên phải. |
| 28 | **Ъ ъ** | `"` | `объе́кт` | Có mũ ngang/cong chìa sang trái ở đỉnh + bụng tròn nửa dưới phải. |
| 29 | **Ы ы** | `y` | `ры́ба` | Phần `ь` bên trái nối liền từ bụng tròn sang cột đứng bên phải. |
| 30 | **Ь ь** | `'` | `письмо́` | 1 cột thẳng + bụng tròn nhỏ nửa dưới phải (không có mũ trái). |
| 31 | **Э э** | `e` | `э́то` | Bán nguyệt mở sang trái + thanh ngang ở chính giữa thân. |
| 32 | **Ю ю** | `yu` | `юг` | Cột thẳng trái + thanh nối giữa + bầu dục lớn bên phải. |
| 33 | **Я я** | `ya` | `я́блоко` | Nét móc tròn đầu bắt buộc ở chân trái -> bụng tròn trên trái -> chân phải. |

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
