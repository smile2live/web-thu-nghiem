export type SentenceLevel =
  | "Cơ bản"
  | "Chia động từ & Sở hữu"
  | "Số đếm & Biến cách";

export interface RussianSentenceExercise {
  id: number;
  level: SentenceLevel;
  meaningVi: string;
  correctTokens: string[];
  distractors: string[];
  explanation: string;
}

export const SENTENCE_LEVELS: SentenceLevel[] = [
  "Cơ bản",
  "Chia động từ & Sở hữu",
  "Số đếm & Biến cách",
];

export const SENTENCES_A1: RussianSentenceExercise[] = [
  // Cấp độ: Cơ bản (01 - 10)
  {
    id: 1,
    level: "Cơ bản",
    meaningVi: "Đây là nhà của tôi.",
    correctTokens: ["Э́то", "мой", "дом."],
    distractors: ["моя́", "моё"],
    explanation:
      'Danh từ "дом" thuộc Giống Đực (M) nên đi với đại từ sở hữu "мой".',
  },
  {
    id: 2,
    level: "Cơ bản",
    meaningVi: "Đây là gia đình của tôi.",
    correctTokens: ["Э́то", "моя́", "семья́."],
    distractors: ["мой", "моё"],
    explanation:
      'Danh từ "семья́" thuộc Giống Cái (F) nên đi với đại từ sở hữu "моя́".',
  },
  {
    id: 3,
    level: "Cơ bản",
    meaningVi: "Đây là cửa sổ của tôi.",
    correctTokens: ["Э́то", "моё", "окно́."],
    distractors: ["мой", "моя́"],
    explanation:
      'Danh từ "окно́" thuộc Giống Trung (N) nên đi với đại từ sở hữu "моё".',
  },
  {
    id: 4,
    level: "Cơ bản",
    meaningVi: "Đây là quyển sách mới.",
    correctTokens: ["Э́то", "но́вая", "кни́га."],
    distractors: ["но́вый", "кто"],
    explanation:
      'Tính từ "но́вая" chia đuôi Giống Cái (-ая) để hòa hợp với "кни́га" (F).',
  },
  {
    id: 5,
    level: "Cơ bản",
    meaningVi: "Đây là bạn tốt của tôi.",
    correctTokens: ["Э́то", "мой", "хоро́ший", "друг."],
    distractors: ["моя́", "что"],
    explanation: '"друг" là Giống Đực (M) nên dùng "мой хоро́ший".',
  },
  {
    id: 6,
    level: "Cơ bản",
    meaningVi: "Tôi tên là Anna. Rất hân hạnh!",
    correctTokens: ["Меня́", "зову́т", "А́нна.", "О́чень", "прия́тно!"],
    distractors: ["я", "пока́"],
    explanation: 'Mẫu câu giới thiệu tên kinh điển: "Меня́ зову́т + Tên".',
  },
  {
    id: 7,
    level: "Cơ bản",
    meaningVi: "Xin chào, dạo này cậu thế nào?",
    correctTokens: ["Приве́т,", "как", "дела́?"],
    distractors: ["кто", "хорошо́"],
    explanation:
      'Lời chào thân mật "Приве́т" đi kèm câu hỏi thăm "как дела́?".',
  },
  {
    id: 8,
    level: "Cơ bản",
    meaningVi: "Cảm ơn, mọi việc của tôi đều tốt.",
    correctTokens: ["Спаси́бо,", "у", "меня́", "всё", "хорошо́."],
    distractors: ["нет", "пока́"],
    explanation:
      'Cấu trúc "у меня́ всё хорошо́" diễn đạt mọi việc của tôi đều ổn.',
  },
  {
    id: 9,
    level: "Cơ bản",
    meaningVi: "Xin lỗi, tôi không hiểu tiếng Nga.",
    correctTokens: ["Извини́те,", "я", "не", "понима́ю", "по-ру́сски."],
    distractors: ["понима́ешь", "да"],
    explanation:
      'Ngôi "я" chia động từ Nhóm I "понима́ть" thành "понима́ю".',
  },
  {
    id: 10,
    level: "Cơ bản",
    meaningVi: "Làm ơn cho hỏi ga tàu điện ngầm ở đâu?",
    correctTokens: ["Скажи́те,", "пожа́луйста,", "где", "метро́?"],
    distractors: ["кто", "спаси́бо"],
    explanation: 'Từ để hỏi vị trí nơi chốn là "где" (ở đâu).',
  },

  // Cấp độ: Chia động từ & Sở hữu (11 - 20)
  {
    id: 11,
    level: "Chia động từ & Sở hữu",
    meaningVi: "Tôi đang đọc một quyển sách tiếng Nga.",
    correctTokens: ["Я", "чита́ю", "ру́сскую", "кни́гу."],
    distractors: ["чита́ешь", "кни́га"],
    explanation:
      'Đối tượng chịu tác động chia ở Cách 4: "ру́сскую кни́гу" (кни́га -> кни́гу).',
  },
  {
    id: 12,
    level: "Chia động từ & Sở hữu",
    meaningVi: "Cậu có nói tiếng Nga không?",
    correctTokens: ["Ты", "говори́шь", "по-ру́сски?"],
    distractors: ["говорю́", "вы"],
    explanation:
      'Ngôi "ты" chia động từ Nhóm II "говори́ть" thành "говори́шь".',
  },
  {
    id: 13,
    level: "Chia động từ & Sở hữu",
    meaningVi: "Anh ấy đang viết thư cho bạn.",
    correctTokens: ["Он", "пи́шет", "письмо́", "дру́гу."],
    distractors: ["пишу́", "друг"],
    explanation:
      'Người nhận hành động chia ở Cách 3: "дру́гу" (друг -> дру́гу).',
  },
  {
    id: 14,
    level: "Chia động từ & Sở hữu",
    meaningVi: "Chúng tôi đang nghe nhạc Nga.",
    correctTokens: ["Мы", "слу́шаем", "ру́сскую", "му́зыку."],
    distractors: ["слу́шаю", "му́зыка"],
    explanation:
      'Ngôi "мы" chia động từ "слу́шать" thành "слу́шаем"; "му́зыку" ở Cách 4.',
  },
  {
    id: 15,
    level: "Chia động từ & Sở hữu",
    meaningVi: "Ngài hiểu tiếng Nga rất tốt.",
    correctTokens: ["Вы", "хорошо́", "понима́ете", "по-ру́сски."],
    distractors: ["понима́ю", "ты"],
    explanation:
      'Ngôi "вы" (lịch sự/số nhiều) chia động từ thành "понима́ете".',
  },
  {
    id: 16,
    level: "Chia động từ & Sở hữu",
    meaningVi: "Tôi sống ở Việt Nam.",
    correctTokens: ["Я", "живу́", "во", "Вьетна́ме."],
    distractors: ["живёшь", "Вьетна́м"],
    explanation:
      'Chỉ nơi chốn dùng Cách 6 "во Вьетна́ме" (thêm "во" trước cụm phụ âm Вь-).',
  },
  {
    id: 17,
    level: "Chia động từ & Sở hữu",
    meaningVi: "Chúng tôi sống ở Moscow.",
    correctTokens: ["Мы", "живём", "в", "Москве́."],
    distractors: ["живу́", "Москва́"],
    explanation:
      'Danh từ "Москва́" chuyển sang Cách 6 chỉ địa điểm thành "в Москве́".',
  },
  {
    id: 18,
    level: "Chia động từ & Sở hữu",
    meaningVi: "Tôi yêu thích văn học Nga.",
    correctTokens: ["Я", "люблю́", "ру́сскую", "литерату́ру."],
    distractors: ["лю́бишь", "литерату́ра"],
    explanation:
      'Ngôi "я" của "люби́ть" có biến âm thành "люблю́"; đối tượng ở Cách 4.',
  },
  {
    id: 19,
    level: "Chia động từ & Sở hữu",
    meaningVi: "Tôi muốn học tiếng Nga.",
    correctTokens: ["Я", "хочу́", "изуча́ть", "ру́сский", "язы́к."],
    distractors: ["хо́чешь", "мы"],
    explanation:
      'Động từ bất quy tắc "хоте́ть" ở ngôi "я" là "хочу́", theo sau là động từ nguyên thể.',
  },
  {
    id: 20,
    level: "Chia động từ & Sở hữu",
    meaningVi: "Đây là hộ chiếu và thị thực của ngài.",
    correctTokens: ["Э́то", "ваш", "па́спорт", "и", "ва́ша", "ви́за."],
    distractors: ["ва́ша", "ваш"],
    explanation: '"па́спорт" (M) đi với "ваш"; "ви́за" (F) đi với "ва́ша".',
  },

  // Cấp độ: Số đếm & Biến cách (21 - 30)
  {
    id: 21,
    level: "Số đếm & Biến cách",
    meaningVi: "Tôi có một người anh trai.",
    correctTokens: ["У", "меня́", "есть", "оди́н", "брат."],
    distractors: ["одна́", "одно́"],
    explanation: '"брат" là danh từ Giống Đực (M) nên dùng số đếm "оди́н".',
  },
  {
    id: 22,
    level: "Số đếm & Biến cách",
    meaningVi: "Ở đây có hai cái bàn.",
    correctTokens: ["Здесь", "два", "стола́."],
    distractors: ["стол", "столы́"],
    explanation:
      'Sau số 2, 3, 4 danh từ chia ở Cách 2 số ít: "стол" -> "стола́".',
  },
  {
    id: 23,
    level: "Số đếm & Biến cách",
    meaningVi: "Hôm nay có ba tiết học.",
    correctTokens: ["Сего́дня", "три", "уро́ка."],
    distractors: ["уро́к", "уро́ки"],
    explanation:
      'Sau số 2, 3, 4 danh từ chia ở Cách 2 số ít: "уро́к" -> "уро́ка".',
  },
  {
    id: 24,
    level: "Số đếm & Biến cách",
    meaningVi: "Trong phòng có bốn cái ghế.",
    correctTokens: ["В", "ко́мнате", "четы́ре", "сту́ла."],
    distractors: ["стул", "сту́лья"],
    explanation:
      'Sau số 2, 3, 4 danh từ chia ở Cách 2 số ít: "стул" -> "сту́ла".',
  },
  {
    id: 25,
    level: "Số đếm & Biến cách",
    meaningVi: "Tôi cần năm phút.",
    correctTokens: ["Мне", "ну́жно", "пять", "мину́т."],
    distractors: ["мину́та", "мину́ты"],
    explanation:
      'Từ số 5 trở đi danh từ chia ở Cách 2 số nhiều: "мину́та" -> "мину́т".',
  },
  {
    id: 26,
    level: "Số đếm & Biến cách",
    meaningVi: "Một tuần có bảy ngày.",
    correctTokens: ["В", "неде́ле", "семь", "дней."],
    distractors: ["день", "дня"],
    explanation:
      'Từ số 5 trở đi danh từ chia ở Cách 2 số nhiều: "день" -> "дней".',
  },
  {
    id: 27,
    level: "Số đếm & Biến cách",
    meaningVi: "Tiết học bắt đầu lúc tám giờ.",
    correctTokens: ["Уро́к", "начина́ется", "в", "во́семь", "часо́в."],
    distractors: ["час", "часа́"],
    explanation:
      'Từ số 5 trở đi danh từ chia ở Cách 2 số nhiều: "час" -> "часо́в".',
  },
  {
    id: 28,
    level: "Số đếm & Biến cách",
    meaningVi: "Quyển sách nằm ở trên bàn.",
    correctTokens: ["Кни́га", "лежи́т", "на", "столе́."],
    distractors: ["стол", "стола́"],
    explanation:
      'Chỉ vị trí ở trên bề mặt dùng giới từ "на" + Cách 6: "на столе́".',
  },
  {
    id: 29,
    level: "Số đếm & Biến cách",
    meaningVi: "Làm ơn cho tôi một cốc nước.",
    correctTokens: ["Да́йте,", "пожа́луйста,", "стака́н", "воды́."],
    distractors: ["вода́", "во́ду"],
    explanation: 'Chỉ định lượng (một cốc gì) dùng Cách 2: "вода́" -> "воды́".',
  },
  {
    id: 30,
    level: "Số đếm & Biến cách",
    meaningVi: "Ngài làm việc ở đâu?",
    correctTokens: ["Где", "вы", "рабо́таете?"],
    distractors: ["рабо́таю", "кто"],
    explanation:
      'Ngôi "вы" chia động từ Nhóm I "рабо́тать" thành "рабо́таете".',
  },
];
