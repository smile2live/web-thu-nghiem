export type LetterCategory = "vowel" | "consonant" | "sign";

export interface StartPoint {
  /** X position percentage inside the ruled notebook cell (0-100) */
  x: number;
  /** Y position percentage inside the ruled notebook cell (0-100) */
  y: number;
}

export interface RussianLetter {
  id: number;
  upper: string;
  lower: string;
  latin: string;
  ruName: string;
  viHint: string;
  speechText: string;
  category: LetterCategory;
  sampleWordRu: string;
  visualDiffVi: string;
  strokeOrderUpperVi: string;
  strokeOrderLowerVi: string;
  startDotUpper: StartPoint;
  startDotLower: StartPoint;
}

export const RUSSIAN_ALPHABET: RussianLetter[] = [
  {
    id: 1,
    upper: "А",
    lower: "а",
    latin: "a",
    ruName: "а",
    viHint: "a (như 'a' trong 'ba')",
    speechText: "а",
    category: "vowel",
    sampleWordRu: "арбу́з",
    visualDiffVi:
      "Nhóm giữ nguyên khung chữ ở cả 3 mặt chữ. Lưu ý chữ thường 'а' viết tay có dạng bầu dục nối nét phải (khác kiểu chữ 'а' hai tầng trên một số phông in).",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút ở góc dưới trái (chân chữ), kéo thẳng xiên lên đỉnh trên rồi kéo thẳng xuống chân phải -> Nét 2: Đặt bút ngang giữa thân trái, lượn vòng cung nhẹ cắt hai nét xiên.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút phía trên bên phải vòng bầu dục, lượn ngược chiều kim đồng hồ tạo hình bầu dục khép kín -> Nét 2: Kéo thẳng xuống chạm dòng kẻ dưới rồi hất nhẹ nét nối phải.",
    startDotUpper: { x: 26, y: 74 },
    startDotLower: { x: 64, y: 40 },
  },
  {
    id: 2,
    upper: "Б",
    lower: "б",
    latin: "b",
    ruName: "бэ",
    viHint: "b (bê)",
    speechText: "бэ",
    category: "consonant",
    sampleWordRu: "брат",
    visualDiffVi:
      "Chữ Hoa 'Б' giữ nguyên khung vuông có mái lượn; chữ Thường 'б' viết tay thay đổi rõ rệt so với chữ in (viết như vòng tròn nhỏ có cổ vươn cao lên trên và uốn mũ cong sang phải).",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút ở đỉnh trái, kéo thẳng xuống đáy rồi lượn vòng bụng tròn sang phải khép kín -> Nét 2: Đặt bút lại đỉnh trái, lượn mái ngang lượn sóng sang phải.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút phía trên bên phải vòng tròn dưới, viết vòng bầu dục ngược chiều kim đồng hồ -> Nét 2: Đưa liền nét thẳng xiên lên cao hơn dòng chữ rồi uốn cong mũ nhẹ sang phải.",
    startDotUpper: { x: 35, y: 24 },
    startDotLower: { x: 62, y: 42 },
  },
  {
    id: 3,
    upper: "В",
    lower: "в",
    latin: "v",
    ruName: "вэ",
    viHint: "v (vê)",
    speechText: "вэ",
    category: "consonant",
    sampleWordRu: "вода́",
    visualDiffVi:
      "Thuộc nhóm giữ nguyên khung chữ cơ bản, nhưng chữ thường 'в' viết tay vươn vòng thắt cao vượt lên trên dòng chữ (trông giống số 8 nghiêng hoặc chữ 'b' đóng bụng).",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút ở đỉnh trái, kéo thẳng xuống đáy -> Nét 2: Vòng lên đỉnh, lượn hai bụng cong nối tiếp bên phải (bụng trên nhỏ, bụng dưới rộng hơn).",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút từ giữa thân chữ, đưa xiên lên cao vượt dòng trên, vòng sang trái tạo khuyết trên rồi kéo thẳng xuống đáy -> Nét 2: Lượn vòng tròn nhỏ ở nửa dưới thân chữ để khép nét.",
    startDotUpper: { x: 36, y: 24 },
    startDotLower: { x: 38, y: 55 },
  },
  {
    id: 4,
    upper: "Г",
    lower: "г",
    latin: "g",
    ruName: "гэ",
    viHint: "g (ghê)",
    speechText: "гэ",
    category: "consonant",
    sampleWordRu: "го́род",
    visualDiffVi:
      "Biến dạng mạnh ở chữ in nghiêng & viết tay! Chữ in thẳng là góc vuông 'Г г', nhưng chữ thường 'г' in nghiêng sách báo và viết tay uốn mềm thành hình chữ 'r' ngược rất dễ đọc nhầm.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút từ gần đỉnh trên, kéo thẳng xuống chân chữ rồi lượn móc nhỏ sang trái -> Nét 2: Đặt bút phía trên, lượn mái ngang mềm mại sang phải.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút từ nửa dưới bên trái, đưa cong lên chạm dòng trên, uốn võng xuống chạm dòng dưới rồi hất nhẹ nét nối phải (nét móc hai đầu).",
    startDotUpper: { x: 40, y: 26 },
    startDotLower: { x: 30, y: 52 },
  },
  {
    id: 5,
    upper: "Д",
    lower: "д",
    latin: "d",
    ruName: "дэ",
    viHint: "d (đê)",
    speechText: "дэ",
    category: "consonant",
    sampleWordRu: "дом",
    visualDiffVi:
      "Biến dạng hoàn toàn! Chữ Hoa 'Д' viết tay giống chữ 'D' Latinh; chữ Thường 'д' trong sách báo in nghiêng và viết tay có vòng khuyết thòng xuống dưới dòng trông giống hệt chữ 'g' Latinh.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút từ đỉnh trên, kéo thẳng xuống đáy, thắt vòng nhỏ ở góc chân trái -> Nét 2: Lượn vòng cung lớn sang phải vòng lên đỉnh trên tạo dáng chữ D viết tay.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút viết vòng bầu dục giống chữ 'а' -> Nét 2: Kéo thẳng xuống sâu dưới dòng kẻ dưới, lượn vòng khuyết bên trái rồi đưa chéo lên cắt tại dòng dưới tạo nét nối.",
    startDotUpper: { x: 42, y: 24 },
    startDotLower: { x: 64, y: 40 },
  },
  {
    id: 6,
    upper: "Е",
    lower: "е",
    latin: "ye / e",
    ruName: "е",
    viHint: "iê / dê",
    speechText: "е",
    category: "vowel",
    sampleWordRu: "есть",
    visualDiffVi:
      "Nhóm giữ nguyên khung chữ: chữ Hoa 'Е' viết tay uốn tròn hai vòng cung như số 3 ngược; chữ Thường 'е' viết tay giống hệt chữ 'e' viết tay Latinh.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút từ phía trên bên phải, lượn nửa vòng cung trên mở sang phải -> Nét 2: Từ eo giữa, lượn tiếp nửa vòng cung dưới rộng hơn và hất nhẹ lên.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút ở khoảng 1/3 dưới dòng chữ, đưa chéo lên trên, vòng sang trái tạo khuyết nhỏ rồi kéo xuống chạm đáy và hất nhẹ nét nối phải.",
    startDotUpper: { x: 64, y: 26 },
    startDotLower: { x: 34, y: 60 },
  },
  {
    id: 7,
    upper: "Ё",
    lower: "ё",
    latin: "yo",
    ruName: "ё",
    viHint: "iô / dô",
    speechText: "ё",
    category: "vowel",
    sampleWordRu: "ёлка",
    visualDiffVi:
      "Khung chữ giống hệt 'Е е' kèm 2 dấu chấm phía trên. Lưu ý trong tiểu thuyết và báo chí Nga thường lược 2 dấu chấm (in thành 'е'), chỉ giữ lại khi tránh hiểu nhầm nghĩa.",
    strokeOrderUpperVi:
      "Nét 1–2: Viết liền hai vòng cung như chữ Hoa 'Е' -> Nét 3: Nhấc bút chấm hai chấm tròn cân đối ngay phía trên đỉnh.",
    strokeOrderLowerVi:
      "Nét 1: Viết liền một nét khuyết nhỏ như chữ thường 'е' -> Nét 2: Sau khi viết xong cả từ mới nhấc bút chấm hai chấm nhỏ phía trên.",
    startDotUpper: { x: 64, y: 28 },
    startDotLower: { x: 34, y: 60 },
  },
  {
    id: 8,
    upper: "Ж",
    lower: "ж",
    latin: "zh",
    ruName: "жэ",
    viHint: "gi (giê rung)",
    speechText: "жэ",
    category: "consonant",
    sampleWordRu: "жить",
    visualDiffVi:
      "Giữ nguyên cấu trúc đối xứng 3 phần (hai cánh cong úp lưng vào trục thẳng giữa) ở cả chữ in và chữ viết tay, khác với 6 nét thẳng rời nhau khi nhìn bản in cứng.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút bên trái, viết vòng cung mở sang trái (như 'с' ngược) rồi đưa chéo lên đỉnh giữa -> Nét 2: Kéo thẳng trục giữa xuống đáy -> Nét 3: Đưa lên viết vòng cung phải (như 'с').",
    strokeOrderLowerVi:
      "Nét 1: Viết vòng cung trái từ trên xuống rồi hất chéo lên giữa -> Nét 2: Kéo trục thẳng giữa -> Nét 3: Viết vòng cung phải chạm vào trục giữa và hất nét nối phải.",
    startDotUpper: { x: 26, y: 30 },
    startDotLower: { x: 28, y: 44 },
  },
  {
    id: 9,
    upper: "З",
    lower: "з",
    latin: "z",
    ruName: "зэ",
    viHint: "d / z (dê)",
    speechText: "зэ",
    category: "consonant",
    sampleWordRu: "за́втра",
    visualDiffVi:
      "Nhóm dễ nhầm nét: Cả chữ in và chữ viết tay đều trông giống số 3! Điểm cần lưu ý là chữ thường 'з' viết tay kéo vòng khuyết dài thòng xuống dưới dòng kẻ (khác với chữ thường in).",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút ở góc trên trái, lượn vòng cung nhỏ phía trên vào giữa -> Nét 2: Lượn tiếp vòng cung lớn hơn ở nửa dưới mở sang trái.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút phía trên trái, viết nửa vòng cung trên nhỏ -> Nét 2: Kéo xuống sâu dưới dòng kẻ dưới, lượn vòng khuyết sang trái rồi đưa chéo lên cắt dòng dưới tạo nét nối.",
    startDotUpper: { x: 36, y: 26 },
    startDotLower: { x: 36, y: 42 },
  },
  {
    id: 10,
    upper: "И",
    lower: "и",
    latin: "i",
    ruName: "и",
    viHint: "i",
    speechText: "и",
    category: "vowel",
    sampleWordRu: "и́мя",
    visualDiffVi:
      "Biến dạng hoàn toàn ở chữ thường in nghiêng & viết tay! Chữ in thẳng 'и' có gạch chéo đi lên, nhưng trong sách báo in nghiêng và viết tay 'и' lượn võng đáy giống hệt chữ 'u' Latinh.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút ở đỉnh trái, kéo xuống uốn võng đáy lên đỉnh phải -> Nét 2: Từ đỉnh phải kéo thẳng xuống đáy và hất nhẹ nét móc nối phải.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút ở đỉnh trái dòng chữ, kéo thẳng xuống đáy, lượn cong lên đỉnh phải -> Nét 2: Kéo thẳng xuống đáy và hất nhẹ nét nối phải.",
    startDotUpper: { x: 34, y: 24 },
    startDotLower: { x: 34, y: 40 },
  },
  {
    id: 11,
    upper: "Й",
    lower: "й",
    latin: "y / i",
    ruName: "и краткое",
    viHint: "i ngắn (như 'y' trong 'may')",
    speechText: "и краткое",
    category: "consonant",
    sampleWordRu: "чай",
    visualDiffVi:
      "Giống hệt chữ 'И и' viết tay (chữ thường trông như chữ 'u' Latinh) nhưng có thêm dấu mũ vòng cung ngắn (кра́тка) phía trên đỉnh.",
    strokeOrderUpperVi:
      "Nét 1–2: Viết giống chữ Hoa 'И' -> Nét 3: Nhấc bút viết dấu mũ vòng cung ngắn mở lên trên ngay phía trên đỉnh.",
    strokeOrderLowerVi:
      "Nét 1–2: Viết giống chữ thường 'и' -> Nét 3: Viết xong cả từ mới nhấc bút đặt dấu mũ vòng cung ngắn phía trên.",
    startDotUpper: { x: 34, y: 28 },
    startDotLower: { x: 34, y: 42 },
  },
  {
    id: 12,
    upper: "К",
    lower: "к",
    latin: "k",
    ruName: "ка",
    viHint: "k (ca)",
    speechText: "ка",
    category: "consonant",
    sampleWordRu: "кни́га",
    visualDiffVi:
      "Giữ nguyên khung chữ ở cả 3 mặt chữ. Lưu ý chữ thường 'к' viết tay nằm gọn trong chiều cao dòng chữ nhỏ (không vươn cao nét đứng như chữ 'k' Latinh).",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút đỉnh trái, kéo thẳng xuống đáy, lượn móc nhỏ sang trái -> Nét 2: Đặt bút phía trên bên phải, lượn vào eo giữa rồi đá chân xiên xuống đáy phải.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút ở đỉnh trái, kéo thẳng xuống đáy -> Nét 2: Đưa nhẹ lên giữa thân, lượn vòng nhỏ sang phải rồi kéo móc xuống chạm đáy tạo nét nối.",
    startDotUpper: { x: 36, y: 24 },
    startDotLower: { x: 34, y: 40 },
  },
  {
    id: 13,
    upper: "Л",
    lower: "л",
    latin: "l",
    ruName: "эль",
    viHint: "l (en-lờ)",
    speechText: "эль",
    category: "consonant",
    sampleWordRu: "люби́ть",
    visualDiffVi:
      "Nhóm có nét móc nối đầu bắt buộc! Chữ in thẳng có khung vuông/nhọn, nhưng khi viết tay bắt buộc khởi đầu bằng nét móc tròn nhỏ ở chân trái (luôn dùng nối dưới khi viết liền với chữ trước).",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút gần chân trái, lượn móc tròn nhỏ rồi kéo thẳng xiên lên đỉnh trên -> Nét 2: Từ đỉnh kéo thẳng xuống chân phải và hất nhẹ nét nối.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút ở góc dưới trái (nét móc đầu bắt buộc), lượn cong lên chạm dòng trên -> Nét 2: Kéo thẳng xuống dòng dưới và hất nhẹ nét nối phải.",
    startDotUpper: { x: 24, y: 72 },
    startDotLower: { x: 26, y: 70 },
  },
  {
    id: 14,
    upper: "М",
    lower: "м",
    latin: "m",
    ruName: "эм",
    viHint: "m (em)",
    speechText: "эм",
    category: "consonant",
    sampleWordRu: "ма́ма",
    visualDiffVi:
      "Nhóm có nét móc đầu bắt buộc! 'М м' viết tay luôn bắt đầu bằng móc tròn nhỏ ở chân trái rồi vươn lên hai đỉnh nhọn — rất khác chữ 'm' Latinh (trong tiếng Nga dáng 'm' là chữ 'т'!).",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút ở chân trái, lượn móc nhỏ lên đỉnh 1 -> Nét 2: Kéo xuống giữa lượn lên đỉnh 2 -> Nét 3: Kéo thẳng xuống chân phải và hất nét nối.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút ở chân trái lượn móc tròn nhỏ lên đỉnh 1 -> Nét 2: Kéo xuống đáy lượn lên đỉnh 2 -> Nét 3: Kéo xuống đáy và hất nhẹ nét nối phải.",
    startDotUpper: { x: 22, y: 72 },
    startDotLower: { x: 24, y: 70 },
  },
  {
    id: 15,
    upper: "Н",
    lower: "н",
    latin: "n",
    ruName: "эн",
    viHint: "n (en)",
    speechText: "эн",
    category: "consonant",
    sampleWordRu: "нет",
    visualDiffVi:
      "Giữ nguyên khung chữ giống chữ 'H' in, nhưng khi viết tay chữ thường 'н' không nhấc bút mà đưa nét từ chân trái lên giữa thân, thắt vòng hoặc lượn ngang sang đỉnh cột phải.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút ở đỉnh trái kéo thẳng xuống đáy -> Nét 2: Đặt bút đỉnh phải kéo thẳng xuống đáy -> Nét 3: Viết nét ngang nối giữa hai cột.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút ở đỉnh trái kéo thẳng xuống đáy -> Nét 2: Đưa ngược lên giữa thân, lượn ngang lên đỉnh cột phải -> Nét 3: Kéo xuống đáy và hất nét nối phải.",
    startDotUpper: { x: 34, y: 24 },
    startDotLower: { x: 34, y: 40 },
  },
  {
    id: 16,
    upper: "О",
    lower: "о",
    latin: "o",
    ruName: "о",
    viHint: "ô",
    speechText: "о",
    category: "vowel",
    sampleWordRu: "окно́",
    visualDiffVi:
      "Giữ nguyên khung bầu dục ở cả in thẳng, in nghiêng và viết tay. Khi viết tay từ dài, chữ thường 'о' dùng nối nét trên (vòng mái nhỏ) hoặc nối nét dưới tùy chữ đứng sau.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút hơi lệch phải dưới đỉnh trên, lượn vòng bầu dục ngược chiều kim đồng hồ khép kín tại đỉnh.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút phía trên bên phải vòng tròn, lượn bầu dục ngược chiều kim đồng hồ khép kín -> Nét 2: Đưa nét nối trên hoặc vòng nối dưới sang chữ tiếp theo.",
    startDotUpper: { x: 60, y: 28 },
    startDotLower: { x: 62, y: 42 },
  },
  {
    id: 17,
    upper: "П",
    lower: "п",
    latin: "p",
    ruName: "пэ",
    viHint: "p (pê)",
    speechText: "пэ",
    category: "consonant",
    sampleWordRu: "па́па",
    visualDiffVi:
      "Biến dạng hoàn toàn ở chữ thường! Chữ in thẳng 'п' là khung cổng vuông, nhưng trong sách báo in nghiêng và chữ viết tay, 'п' uốn vòm đỉnh giống hệt chữ 'n' Latinh.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút đỉnh trái kéo thẳng xuống đáy -> Nét 2: Đặt bút đỉnh phải kéo thẳng xuống đáy -> Nét 3: Viết mái ngang uốn nhẹ phía trên đỉnh.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút ở đỉnh trái kéo thẳng xuống đáy -> Nét 2: Đưa ngược lên đỉnh trái, lượn cầu vòm sang đỉnh phải rồi kéo thẳng xuống đáy và hất nét nối (giống chữ 'n').",
    startDotUpper: { x: 34, y: 24 },
    startDotLower: { x: 34, y: 40 },
  },
  {
    id: 18,
    upper: "Р",
    lower: "р",
    latin: "r",
    ruName: "эр",
    viHint: "r (e-rờ rung lưỡi)",
    speechText: "эр",
    category: "consonant",
    sampleWordRu: "рабо́та",
    visualDiffVi:
      "Giữ nguyên khung chữ giống chữ 'P p' Latinh ở cả 3 mặt chữ. Chữ thường 'р' viết tay kéo chân sổ thẳng xuống sâu dưới dòng kẻ trước khi vòng lên viết mái cong bên phải.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút đỉnh trái kéo thẳng xuống đáy -> Nét 2: Đặt bút phía trên lượn bụng tròn nửa trên bên phải khép vào trục.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút ở đỉnh trái, kéo thẳng xuống sâu quá dòng kẻ dưới -> Nét 2: Đưa ngược lên đỉnh, lượn vòng cầu sang phải chạm đáy dòng chữ rồi hất nhẹ nét nối.",
    startDotUpper: { x: 38, y: 24 },
    startDotLower: { x: 36, y: 40 },
  },
  {
    id: 19,
    upper: "С",
    lower: "с",
    latin: "s",
    ruName: "эс",
    viHint: "x / s (ét)",
    speechText: "эс",
    category: "consonant",
    sampleWordRu: "семья́",
    visualDiffVi:
      "Giữ nguyên khung chữ bán nguyệt giống chữ 'C c' Latinh ở cả chữ in thẳng, chữ in nghiêng sách báo và chữ viết tay.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút hơi lệch phải ở đỉnh trên, lượn vòng cung ngược chiều kim đồng hồ xuống đáy rồi hất nhẹ lên.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút phía trên bên phải, lượn cong xuống chạm dòng dưới và hất nhẹ nét nối phải.",
    startDotUpper: { x: 64, y: 28 },
    startDotLower: { x: 62, y: 42 },
  },
  {
    id: 20,
    upper: "Т",
    lower: "т",
    latin: "t",
    ruName: "тэ",
    viHint: "t (tê)",
    speechText: "тэ",
    category: "consonant",
    sampleWordRu: "три",
    visualDiffVi:
      "Biến dạng kinh điển (dễ đọc nhầm nhất)! Chữ in thẳng 'Т т' giống chữ 'T', nhưng trong sách báo in nghiêng và viết tay, chữ thường 'т' có 3 chân vòm trông giống hệt chữ 'm' Latinh!",
    strokeOrderUpperVi:
      "Nét 1: Kéo cột trái từ đỉnh xuống đáy -> Nét 2: Kéo cột giữa thẳng xuống -> Nét 3: Kéo cột phải thẳng xuống -> Nét 4: Lượn mái ngang rộng trên đỉnh.",
    strokeOrderLowerVi:
      "Nét 1: Kéo cột 1 từ đỉnh xuống đáy -> Nét 2: Vòng lên đỉnh lượn vòm cột 2 xuống đáy -> Nét 3: Vòng lên đỉnh lượn vòm cột 3 xuống đáy và hất nét nối (giống chữ 'm').",
    startDotUpper: { x: 26, y: 28 },
    startDotLower: { x: 24, y: 40 },
  },
  {
    id: 21,
    upper: "У",
    lower: "у",
    latin: "u",
    ruName: "у",
    viHint: "u",
    speechText: "у",
    category: "vowel",
    sampleWordRu: "у́тро",
    visualDiffVi:
      "Nhóm dễ nhầm nét: Chữ thường 'у' giống chữ 'y' Latinh, nhưng chữ Hoa 'У' viết tay nằm gọn bên trên dòng kẻ dưới (không kéo khuyết thòng xuống dưới dòng như chữ thường).",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút đỉnh trái, kéo xuống uốn cong chạm gần đáy rồi đưa lên đỉnh phải -> Nét 2: Từ đỉnh phải kéo thẳng xuống đáy và lượn móc nhẹ sang trái.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút đỉnh trái dòng chữ, lượn võng lên đỉnh phải -> Nét 2: Kéo thẳng xuống sâu dưới dòng kẻ, thắt vòng khuyết trái rồi đưa chéo lên cắt dòng dưới tạo nét nối.",
    startDotUpper: { x: 34, y: 26 },
    startDotLower: { x: 34, y: 40 },
  },
  {
    id: 22,
    upper: "Ф",
    lower: "ф",
    latin: "f",
    ruName: "эф",
    viHint: "ph / f (ép)",
    speechText: "эф",
    category: "consonant",
    sampleWordRu: "фо́то",
    visualDiffVi:
      "Giữ nguyên cấu trúc hai vòng tròn đối xứng qua trục thẳng giữa ở cả 3 mặt chữ; khi viết tay hai vòng bầu dục có thể nối liền không nhấc bút.",
    strokeOrderUpperVi:
      "Nét 1: Viết vòng bầu dục trái -> Nét 2: Kéo trục thẳng đứng từ đỉnh trên xuống đáy -> Nét 3: Lượn tiếp vòng bầu dục phải khép vào trục.",
    strokeOrderLowerVi:
      "Nét 1: Viết vòng bầu dục trái ngược chiều kim đồng hồ -> Nét 2: Kéo trục thẳng giữa xuống dưới dòng một chút -> Nét 3: Đưa lên viết vòng bầu dục phải và hất nét nối.",
    startDotUpper: { x: 46, y: 34 },
    startDotLower: { x: 46, y: 42 },
  },
  {
    id: 23,
    upper: "Х",
    lower: "х",
    latin: "kh",
    ruName: "ха",
    viHint: "kh (kha)",
    speechText: "ха",
    category: "consonant",
    sampleWordRu: "хлеб",
    visualDiffVi:
      "Giữ nguyên khung chữ chéo giống 'X x', nhưng trong chữ viết tay chuẩn Nga không phải hai gạch thẳng cắt nhau mà là hai vòng cung 'с' úp lưng chạm nhau ở giữa.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút trên trái, lượn vòng cung mở sang trái xuống đáy trái -> Nét 2: Đặt bút trên phải, lượn vòng cung chạm lưng nét 1 ở eo giữa rồi xuống đáy phải.",
    strokeOrderLowerVi:
      "Nét 1: Viết nửa vòng cung trái (như 'с' ngược) -> Nét 2: Đặt bút trên phải lượn vòng cung chạm lưng nét 1 và hất nét nối phải.",
    startDotUpper: { x: 30, y: 28 },
    startDotLower: { x: 30, y: 42 },
  },
  {
    id: 24,
    upper: "Ц",
    lower: "ц",
    latin: "ts",
    ruName: "цэ",
    viHint: "tx (xê bật hơi)",
    speechText: "цэ",
    category: "consonant",
    sampleWordRu: "у́лица",
    visualDiffVi:
      "Nhóm dễ nhầm nét (Ш / Щ / Ц): Viết tay giống chữ 'и' có thêm vòng thắt đuôi nhỏ (петля́) thòng xuống dưới dòng ở chân phải. Cần đếm đủ 2 nét đứng (khác 'щ' có 3 nét đứng).",
    strokeOrderUpperVi:
      "Nét 1: Viết giống chữ Hoa 'И' -> Nét 2: Ở góc chân phải tạo vòng thắt nhỏ thòng nhẹ xuống dưới dòng rồi hất lên.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút đỉnh trái kéo xuống vòng lên đỉnh phải -> Nét 2: Kéo xuống chân phải rồi kéo thẳng xuống dưới dòng tạo vòng thắt nhỏ (петля́) hất qua phải.",
    startDotUpper: { x: 32, y: 24 },
    startDotLower: { x: 32, y: 40 },
  },
  {
    id: 25,
    upper: "Ч",
    lower: "ч",
    latin: "ch",
    ruName: "че",
    viHint: "ch (chê)",
    speechText: "че",
    category: "consonant",
    sampleWordRu: "чай",
    visualDiffVi:
      "Giữ nguyên hình dáng giống số 4 mở trên ở cả 3 mặt chữ, nhưng chữ viết tay uốn tròn võng mềm ở thanh nối trên thay vì góc nhọn vuông.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút từ gần đỉnh trái, kéo xuống uốn võng nhẹ lên đỉnh phải -> Nét 2: Từ đỉnh phải kéo thẳng xuống đáy và hất nhẹ nét nối phải.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút góc trên trái, kéo nhẹ xuống gần giữa thân rồi lượn võng lên đỉnh phải -> Nét 2: Kéo thẳng xuống đáy và hất nhẹ nét nối phải.",
    startDotUpper: { x: 32, y: 26 },
    startDotLower: { x: 32, y: 42 },
  },
  {
    id: 26,
    upper: "Ш",
    lower: "ш",
    latin: "sh",
    ruName: "ша",
    viHint: "s nặng (sa)",
    speechText: "ша",
    category: "consonant",
    sampleWordRu: "хорошо́",
    visualDiffVi:
      "Nhóm dễ nhầm nét (Ш / Щ / Т): Có 3 cột đứng nối ở đáy (ngược hoàn toàn với 'т' viết tay nối ở đỉnh). Khi viết ghép cạnh 'и', 'л', 'м' cần giữ đều khoảng cách giữa các chân.",
    strokeOrderUpperVi:
      "Nét 1: Kéo cột trái xuống đáy vòng lên cột giữa -> Nét 2: Kéo xuống đáy vòng lên cột phải -> Nét 3: Kéo xuống đáy và hất nhẹ nét nối phải.",
    strokeOrderLowerVi:
      "Nét 1: Kéo cột 1 xuống đáy vòng lên -> Nét 2: Kéo cột 2 xuống đáy vòng lên -> Nét 3: Kéo cột 3 xuống đáy và hất nhẹ nét nối phải.",
    startDotUpper: { x: 24, y: 24 },
    startDotLower: { x: 24, y: 40 },
  },
  {
    id: 27,
    upper: "Щ",
    lower: "щ",
    latin: "shch",
    ruName: "ща",
    viHint: "s nhẹ kéo dài (s-cha)",
    speechText: "ща",
    category: "consonant",
    sampleWordRu: "борщ",
    visualDiffVi:
      "Nhóm dễ nhầm nét (Ш / Щ / Ц): Viết tay giống hệt 'Ш ш' (3 cột đứng nối đáy) nhưng có thêm vòng thắt đuôi nhỏ (петля́) thòng xuống dưới dòng ở chân phải (giống đuôi 'ц').",
    strokeOrderUpperVi:
      "Nét 1–3: Viết giống hệt chữ Hoa 'Ш' -> Nét 4: Tại chân phải tạo vòng thắt nhỏ thòng nhẹ xuống dưới dòng rồi hất lên.",
    strokeOrderLowerVi:
      "Nét 1–3: Viết 3 cột đứng nối đáy như 'ш' -> Nét 4: Ở chân cột thứ 3 đưa thẳng xuống dưới dòng tạo vòng thắt nhỏ hất sang phải.",
    startDotUpper: { x: 22, y: 24 },
    startDotLower: { x: 22, y: 40 },
  },
  {
    id: 28,
    upper: "Ъ",
    lower: "ъ",
    latin: '" (cứng)',
    ruName: "твёрдый знак",
    viHint: "Dấu cứng (không phát âm riêng)",
    speechText: "твёрдый знак",
    category: "sign",
    sampleWordRu: "объе́кт",
    visualDiffVi:
      "Giữ nguyên cấu trúc ở cả 3 mặt chữ: có mũ cong/ngang chìa sang trái ở trên đỉnh (giúp phân biệt rõ với 'ь') và bụng tròn bên phải ở nửa dưới.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút trên trái lượn nét mũ ngắn vào đỉnh trục -> Nét 2: Kéo thẳng xuống đáy rồi lượn vòng bụng tròn khép kín ở nửa dưới bên phải.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút trên trái tạo nét cong mũ nhỏ rồi kéo thẳng xuống đáy -> Nét 2: Lượn vòng bụng tròn nhỏ ở nửa dưới bên phải khép vào thân.",
    startDotUpper: { x: 28, y: 26 },
    startDotLower: { x: 28, y: 42 },
  },
  {
    id: 29,
    upper: "Ы",
    lower: "ы",
    latin: "y",
    ruName: "ы",
    viHint: "ư-i (âm sâu trong họng)",
    speechText: "ы",
    category: "vowel",
    sampleWordRu: "ры́ба",
    visualDiffVi:
      "Giữ nguyên cấu trúc ghép giữa 'ь' bên trái và cột thẳng đứng bên phải. Khi viết tay nối liền từ bụng tròn của 'ь' sang đỉnh cột phải (tránh nhầm thành 'ь + и').",
    strokeOrderUpperVi:
      "Nét 1: Viết phần 'Ь' bên trái rồi hất nét nối lên đỉnh cột phải -> Nét 2: Kéo cột phải từ đỉnh xuống đáy và hất nét nối.",
    strokeOrderLowerVi:
      "Nét 1: Kéo cột trái xuống đáy, lượn vòng bụng tròn khép vào thân rồi hất nhẹ lên đỉnh cột phải -> Nét 2: Kéo cột phải thẳng xuống đáy và hất nét nối.",
    startDotUpper: { x: 28, y: 24 },
    startDotLower: { x: 28, y: 40 },
  },
  {
    id: 30,
    upper: "Ь",
    lower: "ь",
    latin: "' (mềm)",
    ruName: "мягкий знак",
    viHint: "Dấu mềm (làm mềm phụ âm trước)",
    speechText: "мягкий знак",
    category: "sign",
    sampleWordRu: "письмо́",
    visualDiffVi:
      "Giữ nguyên cấu trúc 1 cột đứng kèm vòng bụng tròn nhỏ ở nửa dưới bên phải (không có mũ trái như 'ъ') ở cả 3 mặt chữ.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút từ đỉnh trên kéo thẳng xuống đáy -> Nét 2: Lượn vòng bụng tròn nhỏ ở nửa dưới bên phải khép vào trục.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút đỉnh trái kéo thẳng xuống đáy -> Nét 2: Lượn vòng bụng tròn khép kín ở nửa dưới bên phải.",
    startDotUpper: { x: 38, y: 24 },
    startDotLower: { x: 38, y: 40 },
  },
  {
    id: 31,
    upper: "Э",
    lower: "э",
    latin: "e",
    ruName: "э",
    viHint: "e",
    speechText: "э",
    category: "vowel",
    sampleWordRu: "э́то",
    visualDiffVi:
      "Giữ nguyên khung chữ bán nguyệt mở sang trái kèm thanh ngang chính giữa (đối xứng ngược với 'С с' / 'Е е') trên cả chữ in thẳng, in nghiêng và viết tay.",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút phía trên bên trái, lượn vòng cung lớn mở sang trái (xuôi chiều kim đồng hồ) -> Nét 2: Đặt thanh ngang ở chính giữa thân.",
    strokeOrderLowerVi:
      "Nét 1: Lượn vòng cung nhỏ mở sang trái xuôi chiều kim đồng hồ -> Nét 2: Đặt nét ngang ngắn ở chính giữa chạm vào bụng cong.",
    startDotUpper: { x: 36, y: 28 },
    startDotLower: { x: 36, y: 42 },
  },
  {
    id: 32,
    upper: "Ю",
    lower: "ю",
    latin: "yu",
    ruName: "ю",
    viHint: "iu / du",
    speechText: "ю",
    category: "vowel",
    sampleWordRu: "юг",
    visualDiffVi:
      "Giữ nguyên cấu trúc cột trái + thanh nối giữa + vòng bầu dục bên phải ở cả 3 mặt chữ. Khi viết tay nối liền thanh giữa lên vòng bầu dục không nhấc bút.",
    strokeOrderUpperVi:
      "Nét 1: Kéo cột trái từ đỉnh xuống đáy -> Nét 2: Đưa ngang từ giữa cột sang phải -> Nét 3: Lượn vòng bầu dục lớn bên phải khép kín.",
    strokeOrderLowerVi:
      "Nét 1: Kéo cột trái từ đỉnh xuống đáy -> Nét 2: Đưa lên giữa cột lượn ngang sang phải -> Nét 3: Viết liền vòng bầu dục bên phải khép kín.",
    startDotUpper: { x: 26, y: 24 },
    startDotLower: { x: 26, y: 40 },
  },
  {
    id: 33,
    upper: "Я",
    lower: "я",
    latin: "ya",
    ruName: "я",
    viHint: "ia / da",
    speechText: "я",
    category: "vowel",
    sampleWordRu: "я́блоко",
    visualDiffVi:
      "Nhóm có nét móc đầu bắt buộc! Chữ in thẳng có nét xiên trái (như chữ R lật ngược), nhưng khi viết tay bắt buộc khởi đầu bằng nét móc tròn nhỏ ở chân trái (chung quy tắc với 'л', 'м').",
    strokeOrderUpperVi:
      "Nét 1: Đặt bút ở chân trái, lượn móc tròn nhỏ đưa lên đỉnh -> Nét 2: Lượn vòng bụng tròn bên trái khép lên đỉnh -> Nét 3: Kéo thẳng chân phải xuống đáy và hất nét nối.",
    strokeOrderLowerVi:
      "Nét 1: Đặt bút ở góc dưới trái (nối dưới bắt buộc), lượn móc nhỏ lên đỉnh -> Nét 2: Lượn vòng tròn nhỏ ở nửa trên bên trái khép lên đỉnh -> Nét 3: Kéo thẳng chân phải xuống đáy và hất nét nối.",
    startDotUpper: { x: 24, y: 72 },
    startDotLower: { x: 26, y: 70 },
  },
];

export const CATEGORY_META: Record<
  LetterCategory,
  { label: string; badgeClass: string; activeBorder: string }
> = {
  vowel: {
    label: "Nguyên âm",
    badgeClass: "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300",
    activeBorder: "border-rose-500 ring-rose-500/20",
  },
  consonant: {
    label: "Phụ âm",
    badgeClass: "bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
    activeBorder: "border-sky-500 ring-sky-500/20",
  },
  sign: {
    label: "Dấu",
    badgeClass: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    activeBorder: "border-amber-500 ring-amber-500/20",
  },
};
