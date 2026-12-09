export type LetterCategory = "vowel" | "consonant" | "sign";

export interface StartPoint {
  x: number;
  y: number;
}

export interface StrokeGuide {
  step?: 1 | 2 | 3 | 4;
  x: number;
  y: number;
  /** Direction in SVG degrees: 0=right, 90=down, 180=left, -90=up */
  angle: number;
  labelX?: number;
  labelY?: number;
  color?: string;
  isAuxiliary?: boolean;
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
  strokeGuidesUpper: StrokeGuide[];
  strokeGuidesLower: StrokeGuide[];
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
      "1 (Đặt bút góc dưới trái, ↗ kéo xiên lên đỉnh -> ↘ kéo xiên xuống chân phải ↳) -> 2 (Từ giữa thân trái, ↺ lượn cung nhẹ cắt ngang qua phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút trên phải thân bầu dục, ↺ lượn vòng bầu dục khép kín) -> 2 (Từ đỉnh phải ↘ kéo xuống chạm đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 26, y: 74 },
    startDotLower: { x: 64, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 38, y: 71, angle: -65, labelX: 31, labelY: 77 },
      { step: 2, x: 63, y: 35, angle: 78, labelX: 65, labelY: 27 },
      { step: 3, x: 46, y: 57, angle: 0, labelX: 39, labelY: 57 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 68, y: 42, angle: 175, labelX: 75, labelY: 36 },
      { step: 2, x: 73, y: 46, angle: 110, labelX: 80, labelY: 46 },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↺ lượn bụng tròn phải khép kín) -> 2 (Từ đỉnh trái, ↳ lượn mái sóng ngang sang phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút trên phải thân chữ, ↺ lượn vòng tròn khép kín) -> 2 (Đưa liền ↗ xiên lên vượt dòng trên -> ↳ uốn mũ cong sang phải)",
    startDotUpper: { x: 35, y: 24 },
    startDotLower: { x: 62, y: 42 },
    strokeGuidesUpper: [
      { step: 1, x: 50, y: 35, angle: 112, labelX: 43, labelY: 36 },
      { step: 2, x: 48, y: 31, angle: -5, labelX: 41, labelY: 28 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 67, y: 46, angle: 175, labelX: 74, labelY: 46 },
      { step: 2, x: 64, y: 41, angle: -58, labelX: 70, labelY: 34 },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↲ uốn móc trái) -> 2 (Từ đỉnh trái, ↻ lượn bụng trên nhỏ -> ↻ nối tiếp bụng dưới rộng sang trái)",
    strokeOrderLowerVi:
      "1 (Đặt bút giữa thân, ↗ đưa xiên vượt dòng trên -> ↺ vòng khuyết trái -> ↘ kéo xuống đáy) -> 2 (↺ lượn vòng tròn nhỏ nửa dưới khép kín -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 36, y: 24 },
    startDotLower: { x: 38, y: 55 },
    strokeGuidesUpper: [
      { step: 1, x: 49, y: 35, angle: 112, labelX: 42, labelY: 35 },
      { step: 2, x: 53, y: 34, angle: 5, labelX: 53, labelY: 26 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 48, y: 56, angle: -62, labelX: 41, labelY: 57 },
      { step: 2, x: 52, y: 55, angle: 120, labelX: 45, labelY: 63 },
    ],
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
      "1 (Đặt bút gần đỉnh trên, ↘ kéo xuống đáy -> ↲ uốn móc tròn sang trái) -> 2 (Đặt bút phía trên trái, ↳ lượn mái ngang mềm sang phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút dưới trái, ↗ lượn cong chạm dòng trên -> ↘ kéo xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 40, y: 26 },
    startDotLower: { x: 30, y: 52 },
    strokeGuidesUpper: [
      { step: 1, x: 56, y: 35, angle: 112, labelX: 49, labelY: 36 },
      { step: 2, x: 49, y: 31, angle: -6, labelX: 42, labelY: 29 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 46, y: 52, angle: -55, labelX: 39, labelY: 53 },
    ],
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
      "1 (Đặt bút đỉnh trên, ↘ kéo xuống đáy -> ↺ thắt vòng nhỏ góc chân trái) -> 2 (↻ lượn vòng cung rộng phải lên đỉnh trên tạo dáng chữ D)",
    strokeOrderLowerVi:
      "1 (Đặt bút trên phải, ↺ lượn bầu dục khép kín như 'а') -> 2 (↘ kéo thẳng xuống sâu dưới dòng phụ -> ↺ lượn vòng khuyết trái dưới dòng -> ↗ hất xiên cắt dòng đáy ↳ nối phải)",
    startDotUpper: { x: 42, y: 24 },
    startDotLower: { x: 64, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 57, y: 35, angle: 112, labelX: 50, labelY: 35 },
      { step: 2, x: 43, y: 69, angle: 5, labelX: 36, labelY: 74 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 68, y: 42, angle: 175, labelX: 74, labelY: 36 },
      { step: 2, x: 72, y: 44, angle: 112, labelX: 79, labelY: 46 },
      { x: 54, y: 82, angle: -35, color: "#EF4444", isAuxiliary: true },
    ],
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
      "1 (Đặt bút trên phải, ↺ lượn nửa vòng cung trên mở sang phải vào eo giữa) -> 2 (↺ lượn tiếp nửa vòng cung dưới rộng hơn -> ↗ hất nhẹ sang phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút 1/3 dưới trái, ↗ đưa xiên lên đỉnh -> ↺ vòng khuyết trái -> ↘ kéo xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 64, y: 26 },
    startDotLower: { x: 34, y: 60 },
    strokeGuidesUpper: [
      { step: 1, x: 73, y: 35, angle: 175, labelX: 79, labelY: 31 },
      { step: 2, x: 55, y: 53, angle: 145, labelX: 48, labelY: 53 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 47, y: 60, angle: -52, labelX: 40, labelY: 61 },
    ],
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
      "1 (Đặt bút trên phải, ↺ lượn nửa vòng cung trên -> ↺ nối vòng cung dưới mở phải) -> 2 (Nhấc bút chấm 2 dấu chấm tròn cân đối phía trên đỉnh)",
    strokeOrderLowerVi:
      "1 (Đặt bút 1/3 dưới trái, ↗ lên đỉnh -> ↺ vòng khuyết trái -> ↘ xuống đáy -> ↳ đá móc nối sang phải) -> 2 (Sau khi viết xong từ, chấm 2 chấm nhỏ phía trên)",
    startDotUpper: { x: 64, y: 28 },
    startDotLower: { x: 34, y: 60 },
    strokeGuidesUpper: [
      { step: 1, x: 73, y: 37, angle: 175, labelX: 79, labelY: 33 },
      { step: 2, x: 56, y: 25, angle: 0, labelX: 49, labelY: 24 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 47, y: 60, angle: -52, labelX: 40, labelY: 61 },
      { step: 2, x: 56, y: 33, angle: 0, labelX: 49, labelY: 31 },
    ],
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
      "1 (Đặt bút trên trái, ↻ lượn vòng cung trái -> ↗ hất xiên lên đỉnh giữa) -> 2 (↘ kéo trục thẳng giữa xuống đáy) -> 3 (↗ lên giữa -> ↺ lượn vòng cung phải -> ↳ đá móc nối phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút trên trái, ↻ lượn vòng cung trái -> ↗ hất xiên lên đỉnh giữa) -> 2 (↘ kéo trục giữa xuống đáy) -> 3 (↗ lên giữa -> ↺ lượn vòng cung phải -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 26, y: 30 },
    startDotLower: { x: 28, y: 44 },
    strokeGuidesUpper: [
      { step: 1, x: 41, y: 37, angle: 15, labelX: 34, labelY: 36 },
      { step: 2, x: 61, y: 34, angle: 112, labelX: 61, labelY: 26 },
      { step: 3, x: 79, y: 37, angle: 170, labelX: 86, labelY: 36 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 42, y: 43, angle: 15, labelX: 35, labelY: 42 },
      { step: 2, x: 61, y: 41, angle: 112, labelX: 61, labelY: 33 },
      { step: 3, x: 76, y: 43, angle: 170, labelX: 83, labelY: 42 },
    ],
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
      "1 (Đặt bút trên trái, ↻ lượn vòng cung nhỏ nửa trên vào eo giữa) -> 2 (↻ lượn vòng cung lớn hơn nửa dưới -> ↲ uốn móc sang trái)",
    strokeOrderLowerVi:
      "1 (Đặt bút trên trái, ↻ lượn vòng cung nhỏ nửa trên) -> 2 (↘ kéo xuống sâu dưới dòng phụ -> ↺ lượn vòng khuyết trái dưới dòng -> ↗ hất xiên cắt dòng đáy ↳ nối phải)",
    startDotUpper: { x: 36, y: 26 },
    startDotLower: { x: 36, y: 42 },
    strokeGuidesUpper: [
      { step: 1, x: 48, y: 36, angle: 5, labelX: 41, labelY: 34 },
      { step: 2, x: 57, y: 53, angle: 20, labelX: 49, labelY: 53 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 50, y: 42, angle: 5, labelX: 43, labelY: 40 },
      { x: 54, y: 82, angle: -35, color: "#EF4444", isAuxiliary: true },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↺ lượn võng lên đỉnh phải) -> 2 (Từ đỉnh phải ↘ kéo xuống đáy -> ↳ đá móc nối sang phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↺ lượn võng lên đỉnh phải) -> 2 (Từ đỉnh phải ↘ kéo xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 34, y: 24 },
    startDotLower: { x: 34, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 46, y: 35, angle: 112, labelX: 40, labelY: 32 },
      { step: 2, x: 74, y: 35, angle: 112, labelX: 80, labelY: 32 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 47, y: 42, angle: 112, labelX: 41, labelY: 39 },
      { step: 2, x: 71, y: 42, angle: 112, labelX: 77, labelY: 39 },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↺ lượn lên đỉnh phải) -> 2 (↘ kéo xuống đáy -> ↳ đá móc nối sang phải) -> 3 (Nhấc bút ↺ viết mũ vòng cung ngắn phía trên)",
    strokeOrderLowerVi:
      "1 (↘ kéo xuống đáy -> ↺ lượn lên đỉnh phải) -> 2 (↘ kéo xuống đáy -> ↳ đá móc nối sang phải) -> 3 (Nhấc bút ↺ đặt mũ vòng cung ngắn phía trên)",
    startDotUpper: { x: 34, y: 28 },
    startDotLower: { x: 34, y: 42 },
    strokeGuidesUpper: [
      { step: 1, x: 46, y: 36, angle: 112, labelX: 40, labelY: 33 },
      { step: 2, x: 74, y: 36, angle: 112, labelX: 80, labelY: 33 },
      { step: 3, x: 54, y: 23, angle: 10, labelX: 47, labelY: 21 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 47, y: 43, angle: 112, labelX: 41, labelY: 40 },
      { step: 2, x: 71, y: 43, angle: 112, labelX: 77, labelY: 40 },
      { step: 3, x: 55, y: 32, angle: 10, labelX: 48, labelY: 30 },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↲ uốn móc nhỏ sang trái) -> 2 (Từ trên phải ↙ lượn vào eo giữa -> ↘ đá chân xiên xuống đáy phải -> ↳ móc nối phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy) -> 2 (↗ đưa lên giữa thân -> ↻ lượn móc nhỏ sang phải -> ↘ kéo xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 36, y: 24 },
    startDotLower: { x: 34, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 46, y: 35, angle: 112, labelX: 40, labelY: 33 },
      { step: 2, x: 73, y: 36, angle: 145, labelX: 80, labelY: 32 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 47, y: 42, angle: 112, labelX: 41, labelY: 39 },
      { step: 2, x: 57, y: 54, angle: -35, labelX: 64, labelY: 42 },
    ],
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
      "1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ kéo xiên lên đỉnh trên) -> 2 (Từ đỉnh ↘ kéo thẳng xuống chân phải -> ↳ đá móc nối sang phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ kéo xiên lên đỉnh dòng) -> 2 (Từ đỉnh ↘ kéo xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 24, y: 72 },
    startDotLower: { x: 26, y: 70 },
    strokeGuidesUpper: [
      { step: 1, x: 37, y: 70, angle: -65, labelX: 30, labelY: 75 },
      { step: 2, x: 63, y: 35, angle: 82, labelX: 66, labelY: 27 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 41, y: 66, angle: -65, labelX: 34, labelY: 72 },
      { step: 2, x: 61, y: 42, angle: 105, labelX: 66, labelY: 34 },
    ],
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
      "1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ lên đỉnh 1) -> 2 (↘ kéo xuống đáy giữa -> ↗ lên đỉnh 2) -> 3 (↘ kéo xuống chân phải -> ↳ đá móc nối sang phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ lên đỉnh 1) -> 2 (↘ kéo xuống đáy giữa -> ↗ lên đỉnh 2) -> 3 (↘ kéo xuống chân phải -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 22, y: 72 },
    startDotLower: { x: 24, y: 70 },
    strokeGuidesUpper: [
      { step: 1, x: 33, y: 70, angle: -65, labelX: 26, labelY: 75 },
      { step: 2, x: 51, y: 36, angle: 95, labelX: 50, labelY: 28 },
      { step: 3, x: 75, y: 36, angle: 112, labelX: 81, labelY: 32 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 37, y: 66, angle: -65, labelX: 30, labelY: 72 },
      { step: 2, x: 52, y: 42, angle: 95, labelX: 52, labelY: 34 },
      { step: 3, x: 72, y: 42, angle: 112, labelX: 78, labelY: 38 },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↲ uốn móc nhỏ) -> 2 (Đặt bút đỉnh phải, ↘ kéo xuống đáy -> ↳ móc nối) -> 3 (Từ giữa cột trái ↳ lượn thanh ngang nối cột phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy) -> 2 (↗ đưa lên giữa thân -> ↻ lượn vòng nối lên đỉnh phải) -> 3 (↘ kéo xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 34, y: 24 },
    startDotLower: { x: 34, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 45, y: 35, angle: 112, labelX: 39, labelY: 33 },
      { step: 2, x: 74, y: 35, angle: 112, labelX: 80, labelY: 33 },
      { step: 3, x: 48, y: 54, angle: 0, labelX: 41, labelY: 54 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 46, y: 42, angle: 112, labelX: 40, labelY: 39 },
      { step: 2, x: 51, y: 55, angle: -10, labelX: 44, labelY: 58 },
      { step: 3, x: 70, y: 42, angle: 112, labelX: 76, labelY: 39 },
    ],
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
      "1 (Đặt bút lệch phải dưới đỉnh trên, ↺ lượn vòng bầu dục khép kín tại đỉnh)",
    strokeOrderLowerVi:
      "1 (Đặt bút trên phải, ↺ lượn bầu dục khép kín) -> 2 (↻ lượn mái nhỏ nối trên hoặc ↳ vòng nối dưới sang phải)",
    startDotUpper: { x: 60, y: 28 },
    startDotLower: { x: 62, y: 42 },
    strokeGuidesUpper: [
      { step: 1, x: 67, y: 36, angle: 175, labelX: 74, labelY: 32 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 66, y: 43, angle: 175, labelX: 73, labelY: 38 },
      { step: 2, x: 67, y: 46, angle: -20, labelX: 75, labelY: 48 },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↲ uốn móc trái) -> 2 (Đặt bút đỉnh phải, ↘ kéo xuống đáy -> ↳ móc nối phải) -> 3 (Từ trên trái ↳ lượn mái ngang qua phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy) -> 2 (↗ đưa ngược lên đỉnh trái -> ↻ lượn vòm cầu sang đỉnh phải -> ↘ kéo xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 34, y: 24 },
    startDotLower: { x: 34, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 46, y: 36, angle: 112, labelX: 40, labelY: 35 },
      { step: 2, x: 72, y: 36, angle: 112, labelX: 79, labelY: 35 },
      { step: 3, x: 45, y: 31, angle: -5, labelX: 38, labelY: 29 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 46, y: 42, angle: 112, labelX: 40, labelY: 39 },
      { step: 2, x: 50, y: 42, angle: -22, labelX: 54, labelY: 34 },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↲ uốn móc nhỏ sang trái) -> 2 (Từ đỉnh trên, ↻ lượn bụng tròn nửa trên bên phải khép vào trục)",
    strokeOrderLowerVi:
      "1 (Đặt bút đỉnh trái, ↘ kéo thẳng xuống sâu dưới dòng phụ) -> 2 (↗ đưa ngược lên đỉnh -> ↻ lượn vòm cong phải xuống chạm dòng đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 38, y: 24 },
    startDotLower: { x: 36, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 50, y: 35, angle: 112, labelX: 43, labelY: 35 },
      { step: 2, x: 54, y: 34, angle: 10, labelX: 56, labelY: 26 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 48, y: 42, angle: 112, labelX: 41, labelY: 40 },
      { step: 2, x: 53, y: 42, angle: -18, labelX: 57, labelY: 34 },
      { x: 66, y: 65, angle: -15, color: "#EF4444", isAuxiliary: true },
    ],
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
      "1 (Đặt bút trên phải, ↺ lượn vòng cung lớn mở sang phải xuống đáy -> ↗ hất nhẹ lên)",
    strokeOrderLowerVi:
      "1 (Đặt bút trên phải, ↺ lượn vòng cung xuống chạm dòng đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 64, y: 28 },
    startDotLower: { x: 62, y: 42 },
    strokeGuidesUpper: [
      { step: 1, x: 71, y: 36, angle: 175, labelX: 78, labelY: 32 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 68, y: 43, angle: 175, labelX: 75, labelY: 39 },
    ],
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
      "1 (↘ kéo cột trái xuống đáy -> ↲ móc nhỏ) -> 2 (↘ kéo cột giữa xuống đáy) -> 3 (↘ kéo cột phải xuống đáy -> ↳ nối phải) -> 4 (Từ trên trái ↳ lượn mái ngang rộng trên đỉnh)",
    strokeOrderLowerVi:
      "1 (↘ kéo cột 1 xuống đáy) -> 2 (↗ lên đỉnh -> ↻ lượn vòm cột 2 ↘ xuống đáy) -> 3 (↗ lên đỉnh -> ↻ lượn vòm cột 3 ↘ xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 26, y: 28 },
    startDotLower: { x: 24, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 42, y: 36, angle: 112, labelX: 36, labelY: 37 },
      { step: 2, x: 59, y: 36, angle: 112, labelX: 59, labelY: 28 },
      { step: 3, x: 76, y: 36, angle: 112, labelX: 83, labelY: 35 },
      { step: 4, x: 40, y: 30, angle: -4, labelX: 33, labelY: 28 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 40, y: 42, angle: 112, labelX: 33, labelY: 41 },
      { step: 2, x: 48, y: 42, angle: -25, labelX: 50, labelY: 34 },
      { step: 3, x: 63, y: 42, angle: -25, labelX: 67, labelY: 34 },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống uốn võng -> ↗ hất lên đỉnh phải) -> 2 (Từ đỉnh phải ↘ kéo xuống đáy -> ↲ uốn móc sang trái)",
    strokeOrderLowerVi:
      "1 (Đặt bút đỉnh trái, ↘ xuống -> ↺ lượn võng lên đỉnh phải) -> 2 (↘ kéo thẳng xuống sâu dưới dòng phụ -> ↺ lượn vòng khuyết trái dưới dòng -> ↗ hất xiên cắt dòng đáy ↳ nối phải)",
    startDotUpper: { x: 34, y: 26 },
    startDotLower: { x: 34, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 46, y: 35, angle: 112, labelX: 40, labelY: 33 },
      { step: 2, x: 73, y: 35, angle: 112, labelX: 80, labelY: 33 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 47, y: 42, angle: 112, labelX: 41, labelY: 40 },
      { step: 2, x: 70, y: 42, angle: 112, labelX: 77, labelY: 40 },
      { x: 51, y: 82, angle: -35, color: "#EF4444", isAuxiliary: true },
    ],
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
      "1 (Đặt bút gần trục giữa, ↺ lượn vòng bầu dục trái khép kín) -> 2 (Từ đỉnh trên ↘ kéo trục thẳng đứng xuống đáy) -> 3 (↻ lượn vòng bầu dục phải khép vào trục)",
    strokeOrderLowerVi:
      "1 (↺ lượn vòng bầu dục trái khép kín) -> 2 (↘ kéo trục giữa xuống dưới dòng phụ một chút -> ↗ lên đỉnh) -> 3 (↻ lượn vòng bầu dục phải -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 46, y: 34 },
    startDotLower: { x: 46, y: 42 },
    strokeGuidesUpper: [
      { step: 1, x: 52, y: 40, angle: 175, labelX: 45, labelY: 35 },
      { step: 2, x: 62, y: 31, angle: 112, labelX: 63, labelY: 23 },
      { step: 3, x: 71, y: 40, angle: 10, labelX: 79, labelY: 36 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 52, y: 44, angle: 175, labelX: 44, labelY: 39 },
      { step: 2, x: 62, y: 38, angle: 112, labelX: 62, labelY: 30 },
      { step: 3, x: 69, y: 44, angle: 10, labelX: 77, labelY: 39 },
    ],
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
      "1 (Đặt bút trên trái, ↻ lượn vòng cung trái xuống đáy -> ↲ uốn móc trái) -> 2 (Đặt bút trên phải, ↺ lượn vòng cung phải chạm eo giữa xuống đáy phải -> ↳ đá móc nối phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút trên trái, ↻ lượn nửa vòng cung trái -> ↲ móc nhỏ) -> 2 (Đặt bút trên phải, ↺ lượn vòng cung phải chạm lưng nét 1 -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 30, y: 28 },
    startDotLower: { x: 30, y: 42 },
    strokeGuidesUpper: [
      { step: 1, x: 44, y: 36, angle: 15, labelX: 37, labelY: 34 },
      { step: 2, x: 74, y: 36, angle: 170, labelX: 81, labelY: 34 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 46, y: 43, angle: 15, labelX: 39, labelY: 41 },
      { step: 2, x: 72, y: 43, angle: 170, labelX: 79, labelY: 41 },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ xuống đáy -> ↺ lượn lên đỉnh phải) -> 2 (↘ kéo xuống chân phải -> ↘ thòng xuống dưới dòng phụ, ↺ thắt vòng đuôi nhỏ -> ↗ hất xiên cắt dòng đáy ↳ nối phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút đỉnh trái, ↘ xuống đáy -> ↺ lượn lên đỉnh phải) -> 2 (↘ kéo xuống chân phải -> ↘ kéo xuống dưới dòng phụ, ↺ thắt vòng đuôi nhỏ -> ↗ hất xiên cắt dòng đáy ↳ nối phải)",
    startDotUpper: { x: 32, y: 24 },
    startDotLower: { x: 32, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 46, y: 35, angle: 112, labelX: 40, labelY: 32 },
      { step: 2, x: 73, y: 35, angle: 112, labelX: 80, labelY: 32 },
      { x: 72, y: 76, angle: -30, color: "#EF4444", isAuxiliary: true },
    ],
    strokeGuidesLower: [
      { step: 1, x: 47, y: 42, angle: 112, labelX: 41, labelY: 39 },
      { step: 2, x: 70, y: 42, angle: 112, labelX: 77, labelY: 39 },
      { x: 70, y: 77, angle: -30, color: "#EF4444", isAuxiliary: true },
    ],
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
      "1 (Đặt bút gần đỉnh trái, ↘ kéo xuống uốn võng mềm -> ↗ hất lên đỉnh phải) -> 2 (Từ đỉnh phải ↘ kéo thẳng xuống đáy -> ↳ đá móc nối sang phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút trên trái, ↘ kéo nhẹ -> ↺ lượn võng lên đỉnh phải) -> 2 (↘ kéo thẳng xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 32, y: 26 },
    startDotLower: { x: 32, y: 42 },
    strokeGuidesUpper: [
      { step: 1, x: 46, y: 36, angle: 110, labelX: 40, labelY: 33 },
      { step: 2, x: 72, y: 35, angle: 112, labelX: 79, labelY: 33 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 47, y: 42, angle: 110, labelX: 41, labelY: 40 },
      { step: 2, x: 70, y: 42, angle: 112, labelX: 77, labelY: 40 },
    ],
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
      "1 (↘ kéo cột 1 xuống đáy -> ↺ lượn lên đỉnh 2) -> 2 (↘ kéo cột 2 xuống đáy -> ↺ lượn lên đỉnh 3) -> 3 (↘ kéo cột 3 xuống đáy -> ↳ đá móc nối sang phải)",
    strokeOrderLowerVi:
      "1 (↘ kéo cột 1 xuống đáy -> ↺ lượn lên đỉnh 2) -> 2 (↘ kéo cột 2 xuống đáy -> ↺ lượn lên đỉnh 3) -> 3 (↘ kéo cột 3 xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 24, y: 24 },
    startDotLower: { x: 24, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 41, y: 35, angle: 112, labelX: 35, labelY: 33 },
      { step: 2, x: 58, y: 35, angle: 112, labelX: 58, labelY: 27 },
      { step: 3, x: 76, y: 35, angle: 112, labelX: 83, labelY: 33 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 41, y: 42, angle: 112, labelX: 35, labelY: 40 },
      { step: 2, x: 58, y: 42, angle: 112, labelX: 58, labelY: 34 },
      { step: 3, x: 74, y: 42, angle: 112, labelX: 81, labelY: 40 },
    ],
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
      "1 (↘ kéo cột 1 xuống đáy -> ↺ lên đỉnh 2) -> 2 (↘ kéo cột 2 xuống đáy -> ↺ lên đỉnh 3) -> 3 (↘ kéo cột 3 xuống chân phải -> ↘ thòng xuống dưới dòng phụ, ↺ thắt vòng đuôi nhỏ -> ↗ hất cắt dòng đáy ↳ nối phải)",
    strokeOrderLowerVi:
      "1 (↘ kéo cột 1 xuống đáy -> ↺ lên đỉnh 2) -> 2 (↘ kéo cột 2 xuống đáy -> ↺ lên đỉnh 3) -> 3 (↘ kéo cột 3 xuống chân phải -> ↘ kéo xuống dưới dòng phụ, ↺ thắt vòng đuôi nhỏ -> ↗ hất cắt dòng đáy ↳ nối phải)",
    startDotUpper: { x: 22, y: 24 },
    startDotLower: { x: 22, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 39, y: 35, angle: 112, labelX: 33, labelY: 33 },
      { step: 2, x: 56, y: 35, angle: 112, labelX: 56, labelY: 27 },
      { step: 3, x: 73, y: 35, angle: 112, labelX: 80, labelY: 33 },
      { x: 75, y: 76, angle: -30, color: "#EF4444", isAuxiliary: true },
    ],
    strokeGuidesLower: [
      { step: 1, x: 40, y: 42, angle: 112, labelX: 34, labelY: 40 },
      { step: 2, x: 56, y: 42, angle: 112, labelX: 56, labelY: 34 },
      { step: 3, x: 72, y: 42, angle: 112, labelX: 79, labelY: 40 },
      { x: 72, y: 77, angle: -30, color: "#EF4444", isAuxiliary: true },
    ],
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
      "1 (Đặt bút trên trái, ↳ lượn mũ ngang ngắn vào đỉnh trục -> ↘ kéo xuống đáy) -> 2 (↺ lượn vòng bụng tròn khép kín nửa dưới bên phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút trên trái, ↳ uốn nét mũ nhỏ vào đỉnh -> ↘ kéo thẳng xuống đáy) -> 2 (↺ lượn vòng bụng tròn nửa dưới bên phải khép vào thân)",
    startDotUpper: { x: 28, y: 26 },
    startDotLower: { x: 28, y: 42 },
    strokeGuidesUpper: [
      { step: 1, x: 42, y: 34, angle: 10, labelX: 35, labelY: 32 },
      { step: 2, x: 56, y: 56, angle: 15, labelX: 64, labelY: 50 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 43, y: 42, angle: 10, labelX: 36, labelY: 40 },
      { step: 2, x: 57, y: 56, angle: 15, labelX: 65, labelY: 50 },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy -> ↺ lượn bụng tròn khép vào thân -> ↗ hất lên đỉnh cột phải) -> 2 (↘ kéo cột phải xuống đáy -> ↳ đá móc nối sang phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút đỉnh trái, ↘ xuống đáy -> ↺ lượn bụng tròn khép vào thân -> ↗ hất nối lên đỉnh cột phải) -> 2 (↘ kéo cột phải xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 28, y: 24 },
    startDotLower: { x: 28, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 42, y: 35, angle: 112, labelX: 35, labelY: 33 },
      { step: 2, x: 75, y: 35, angle: 112, labelX: 82, labelY: 33 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 42, y: 42, angle: 112, labelX: 35, labelY: 40 },
      { step: 2, x: 72, y: 42, angle: 112, labelX: 79, labelY: 40 },
    ],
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
      "1 (Đặt bút đỉnh trên, ↘ kéo thẳng xuống đáy) -> 2 (↺ lượn vòng bụng tròn nửa dưới bên phải khép vào trục)",
    strokeOrderLowerVi:
      "1 (Đặt bút đỉnh trái, ↘ kéo thẳng xuống đáy) -> 2 (↺ lượn vòng bụng tròn nửa dưới bên phải khép kín -> ↳ hất nhẹ nét nối sang phải)",
    startDotUpper: { x: 38, y: 24 },
    startDotLower: { x: 38, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 50, y: 35, angle: 112, labelX: 43, labelY: 33 },
      { step: 2, x: 56, y: 56, angle: 15, labelX: 65, labelY: 50 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 50, y: 42, angle: 112, labelX: 43, labelY: 40 },
      { step: 2, x: 56, y: 56, angle: 15, labelX: 65, labelY: 50 },
    ],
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
      "1 (Đặt bút trên trái, ↻ lượn vòng cung lớn mở sang trái -> ↲ uốn móc sang trái) -> 2 (Từ eo giữa, ↳ đặt thanh ngang ngắn nối vào bụng cong)",
    strokeOrderLowerVi:
      "1 (Đặt bút trên trái, ↻ lượn vòng cung nhỏ mở sang trái -> ↲ uốn cong đáy) -> 2 (↳ đặt nét ngang ngắn ở giữa chạm bụng cong)",
    startDotUpper: { x: 36, y: 28 },
    startDotLower: { x: 36, y: 42 },
    strokeGuidesUpper: [
      { step: 1, x: 48, y: 36, angle: 5, labelX: 41, labelY: 33 },
      { step: 2, x: 54, y: 54, angle: 0, labelX: 47, labelY: 54 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 50, y: 42, angle: 5, labelX: 43, labelY: 40 },
      { step: 2, x: 54, y: 54, angle: 0, labelX: 47, labelY: 54 },
    ],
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
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy) -> 2 (↗ đưa lên giữa cột -> ↳ nối ngang sang phải) -> 3 (↺ lượn vòng bầu dục lớn bên phải khép kín)",
    strokeOrderLowerVi:
      "1 (Đặt bút đỉnh trái, ↘ kéo xuống đáy) -> 2 (↗ lên giữa cột -> ↳ nối ngang sang phải) -> 3 (↺ lượn bầu dục bên phải khép kín -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 26, y: 24 },
    startDotLower: { x: 26, y: 40 },
    strokeGuidesUpper: [
      { step: 1, x: 40, y: 35, angle: 112, labelX: 34, labelY: 33 },
      { step: 2, x: 46, y: 54, angle: 0, labelX: 46, labelY: 62 },
      { step: 3, x: 68, y: 36, angle: 175, labelX: 75, labelY: 31 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 41, y: 42, angle: 112, labelX: 35, labelY: 40 },
      { step: 2, x: 47, y: 54, angle: 0, labelX: 47, labelY: 62 },
      { step: 3, x: 68, y: 43, angle: 175, labelX: 75, labelY: 38 },
    ],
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
      "1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ kéo lên đỉnh) -> 2 (↺ lượn vòng bụng tròn trên trái khép lên đỉnh) -> 3 (↘ kéo thẳng chân phải xuống đáy -> ↳ đá móc nối sang phải)",
    strokeOrderLowerVi:
      "1 (Đặt bút chân trái, ↺ lượn móc mở đầu -> ↗ kéo lên đỉnh dòng) -> 2 (↺ lượn vòng tròn nhỏ nửa trên trái khép lên đỉnh) -> 3 (↘ kéo chân phải xuống đáy -> ↳ đá móc nối sang phải)",
    startDotUpper: { x: 24, y: 72 },
    startDotLower: { x: 26, y: 70 },
    strokeGuidesUpper: [
      { step: 1, x: 41, y: 70, angle: -55, labelX: 34, labelY: 75 },
      { step: 2, x: 54, y: 36, angle: 175, labelX: 47, labelY: 34 },
      { step: 3, x: 74, y: 35, angle: 112, labelX: 81, labelY: 33 },
    ],
    strokeGuidesLower: [
      { step: 1, x: 43, y: 66, angle: -55, labelX: 36, labelY: 72 },
      { step: 2, x: 54, y: 42, angle: 175, labelX: 47, labelY: 40 },
      { step: 3, x: 72, y: 42, angle: 112, labelX: 79, labelY: 40 },
    ],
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
