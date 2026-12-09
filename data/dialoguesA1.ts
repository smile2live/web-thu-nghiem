export interface DialogueKeyPhrase {
  ruWithStress: string;
  vi: string;
}

export interface DialogueLine {
  speaker: "A" | "B";
  roleName: string;
  ruWithStress: string;
  transliteration: string;
  vi: string;
}

export interface RussianDialogue {
  id: number;
  titleRu: string;
  titleVi: string;
  contextVi: string;
  grammarTipVi: string;
  keyPhrases: DialogueKeyPhrase[];
  lines: DialogueLine[];
}

export const DIALOGUES_A1: RussianDialogue[] = [
  {
    id: 1,
    titleRu: "Знако́мство",
    titleVi: "Làm quen",
    contextVi: "Hai người lần đầu gặp mặt và giới thiệu tên, nghề nghiệp.",
    grammarTipVi:
      "Câu hỏi không có từ để hỏi (\"Вы студе́нтка?\") dùng ngữ điệu ИК-3: vút cao giọng đột ngột ngay tại âm tiết trọng âm \"-де́нт-\" rồi hạ xuống ở cuối câu.",
    keyPhrases: [
      { ruWithStress: "Как вас зову́т?", vi: "Tên ngài/bạn là gì?" },
      { ruWithStress: "Вы студе́нтка?", vi: "Bạn là nữ sinh viên phải không?" },
    ],
    lines: [
      {
        speaker: "A",
        roleName: "Ива́н",
        ruWithStress: "Здра́вствуйте! Меня́ зову́т Ива́н. А как вас зову́т?",
        transliteration: "Zdrást-vuy-tye! Mye-nyá za-vút I-ván. A kak vas za-vút?",
        vi: "Xin chào! Tôi tên là Ivan. Còn tên bạn là gì?",
      },
      {
        speaker: "B",
        roleName: "А́нна",
        ruWithStress: "О́чень прия́тно! Меня́ зову́т А́нна.",
        transliteration: "Ó-chyen' pri-yát-na! Mye-nyá za-vút Án-na.",
        vi: "Rất hân hạnh! Tôi tên là Anna.",
      },
      {
        speaker: "A",
        roleName: "Ива́н",
        ruWithStress: "Вы студе́нтка?",
        transliteration: "Vy stu-dyént-ka?",
        vi: "Bạn là nữ sinh viên phải không?",
      },
      {
        speaker: "B",
        roleName: "А́нна",
        ruWithStress: "Нет, я врач. Я рабо́таю в Москве́.",
        transliteration: "Nyet, ya vrach. Ya ra-bó-ta-yu v Ma-skvyé.",
        vi: "Không, tôi là bác sĩ. Tôi làm việc ở Moscow.",
      },
    ],
  },
  {
    id: 2,
    titleRu: "В кафе́",
    titleVi: "Tại quán cà phê",
    contextVi: "Gọi đồ uống, bánh mì và xin thanh toán tại quán cà phê Nga.",
    grammarTipVi:
      "Khi gọi món lịch sự trong quán cà phê Nga, mẫu câu \"Мо́жно, пожа́луйста...\" (Cho tôi gọi... được không ạ?) tự nhiên và nhã nhặn hơn cách nói mệnh lệnh.",
    keyPhrases: [
      { ruWithStress: "Что вы хоти́те?", vi: "Ngài muốn dùng gì?" },
      { ruWithStress: "Мо́жно, пожа́луйста...", vi: "Cho tôi gọi... được không ạ?" },
      { ruWithStress: "Принеси́те счёт", vi: "Mang hóa đơn tới" },
    ],
    lines: [
      {
        speaker: "A",
        roleName: "Официа́нт (Phục vụ)",
        ruWithStress: "До́брый день! Что вы хоти́те?",
        transliteration: "Dób-ryy dyen'! Shto vy kha-tí-tye?",
        vi: "Chào buổi trưa! Ngài muốn dùng gì ạ?",
      },
      {
        speaker: "B",
        roleName: "Гость (Khách)",
        ruWithStress:
          "До́брый день! Мо́жно, пожа́луйста, чёрный ко́фе и све́жий хлеб?",
        transliteration:
          "Dób-ryy dyen'! Mózh-na, pa-zhá-lu-sta, chór-nyy kó-fye i svyé-zhiy khlyep?",
        vi: "Chào anh! Cho tôi gọi một cà phê đen và bánh mì tươi được không?",
      },
      {
        speaker: "A",
        roleName: "Официа́нт (Phục vụ)",
        ruWithStress: "Хорошо́. Что-нибудь ещё?",
        transliteration: "Kha-ra-shó. Shto-ni-bút' ye-shchó?",
        vi: "Vâng ạ. Ngài có dùng thêm gì nữa không?",
      },
      {
        speaker: "B",
        roleName: "Гость (Khách)",
        ruWithStress: "Нет, спаси́бо. И принеси́те, пожа́луйста, счёт.",
        transliteration:
          "Nyet, spa-sí-ba. I pri-nye-sí-tye, pa-zhá-lu-sta, shchyot.",
        vi: "Không, cảm ơn. Và làm ơn mang giúp tôi hóa đơn nhé.",
      },
    ],
  },
  {
    id: 3,
    titleRu: "На у́лице",
    titleVi: "Hỏi đường trên phố",
    contextVi: "Hỏi người qua đường vị trí ga tàu điện ngầm và hiệu thuốc.",
    grammarTipVi:
      "Các trạng từ chỉ hướng cơ bản: \"пря́мо\" (đi thẳng), \"нале́во\" (rẽ trái), \"напра́во\" (rẽ phải), \"ря́дом\" (ở ngay gần).",
    keyPhrases: [
      {
        ruWithStress: "Иди́те пря́мо, пото́м нале́во",
        vi: "Hãy đi thẳng, sau đó rẽ trái",
      },
      { ruWithStress: "Ря́дом", vi: "Ở ngay gần đây" },
    ],
    lines: [
      {
        speaker: "A",
        roleName: "Тури́ст (Du khách)",
        ruWithStress: "Извини́те, пожа́луйста, где здесь метро́?",
        transliteration: "Iz-vi-ní-tye, pa-zhá-lu-sta, gdye zdyes' mye-tró?",
        vi: "Xin lỗi làm ơn cho hỏi ga tàu điện ngầm ở đâu quanh đây ạ?",
      },
      {
        speaker: "B",
        roleName: "Прохо́жий (Người qua đường)",
        ruWithStress:
          "Метро́? Иди́те пря́мо, пото́м нале́во. Там ря́дом банк и метро́.",
        transliteration:
          "Mye-tró? I-dí-tye pryá-ma, pa-tóm na-lyé-va. Tam ryá-dam bank i mye-tró.",
        vi: "Tàu điện ngầm à? Ngài cứ đi thẳng, sau đó rẽ trái. Ngân hàng và ga tàu ở ngay gần đó.",
      },
      {
        speaker: "A",
        roleName: "Тури́ст (Du khách)",
        ruWithStress: "А апте́ка там есть?",
        transliteration: "A ap-tyé-ka tam yest'?",
        vi: "Thế ở đó có hiệu thuốc không ạ?",
      },
      {
        speaker: "B",
        roleName: "Прохо́жий (Người qua đường)",
        ruWithStress: "Да, апте́ка и магази́н то́же ря́дом.",
        transliteration: "Da, ap-tyé-ka i ma-ga-zín tó-zhe ryá-dam.",
        vi: "Có, hiệu thuốc và cửa hàng cũng ở ngay gần đó.",
      },
    ],
  },
  {
    id: 4,
    titleRu: "Моя́ семья́",
    titleVi: "Gia đình của tôi",
    contextVi: "Giới thiệu các thành viên trong gia đình qua bức ảnh.",
    grammarTipVi:
      "Câu hỏi \"Кто он/она́ по профе́ссии?\" (Anh ấy/Cô ấy làm nghề gì?) dùng Cách 3 của danh từ \"профе́ссия\" -> \"по профе́ссии\".",
    keyPhrases: [
      { ruWithStress: "На фо́то", vi: "Trong bức ảnh" },
      { ruWithStress: "По профе́ссии", vi: "Về nghề nghiệp" },
    ],
    lines: [
      {
        speaker: "A",
        roleName: "Друг (Bạn)",
        ruWithStress: "Кто э́то на фо́то?",
        transliteration: "Kto é-ta na fó-ta?",
        vi: "Ai đây trong bức ảnh vậy?",
      },
      {
        speaker: "B",
        roleName: "Анто́н",
        ruWithStress: "Э́то моя́ семья́: мой па́па, моя́ ма́ма и мой брат.",
        transliteration:
          "É-ta ma-yá sye-myá: moy pá-pa, ma-yá má-ma i moy brat.",
        vi: "Đây là gia đình của tôi: bố tôi, mẹ tôi và anh trai tôi.",
      },
      {
        speaker: "A",
        roleName: "Друг (Bạn)",
        ruWithStress: "А кто ва́ша сестра́ по профе́ссии?",
        transliteration: "A kto vá-sha sye-strá pa pra-fyés-si-i?",
        vi: "Thế chị/em gái của bạn làm nghề gì?",
      },
      {
        speaker: "B",
        roleName: "Анто́н",
        ruWithStress: "Она́ студе́нтка, она́ изуча́ет ру́сский язы́к.",
        transliteration: "A-ná stu-dyént-ka, a-ná i-zu-chá-yet rús-skiy ya-zýk.",
        vi: "Cô ấy là sinh viên, cô ấy đang học tiếng Nga.",
      },
    ],
  },
  {
    id: 5,
    titleRu: "В магази́не",
    titleVi: "Tại cửa hàng",
    contextVi: "Hỏi mua thực phẩm tươi tại cửa hàng.",
    grammarTipVi:
      "Sau động từ \"да́йте\" (hãy đưa cho tôi), danh từ giống cái kết thúc bằng -а chuyển sang Cách 4 thành -у (\"ры́ба\" -> \"ры́бу\").",
    keyPhrases: [
      { ruWithStress: "У вас есть...?", vi: "Chỗ bạn có... không?" },
      { ruWithStress: "Хоро́шего дня!", vi: "Chúc một ngày tốt lành!" },
    ],
    lines: [
      {
        speaker: "A",
        roleName: "Покупа́тель (Khách mua)",
        ruWithStress: "Скажи́те, пожа́луйста, у вас есть све́жая ры́ба?",
        transliteration:
          "Ska-zhí-tye, pa-zhá-lu-sta, u vas yest' svyé-zha-ya rý-ba?",
        vi: "Làm ơn cho hỏi cửa hàng mình có cá tươi không ạ?",
      },
      {
        speaker: "B",
        roleName: "Продаве́ц (Người bán)",
        ruWithStress: "Да, есть ры́ба и мя́со. Всё о́чень вку́сно!",
        transliteration: "Da, yest' rý-ba i myá-sa. Vsyo ó-chyen' vkús-na!",
        vi: "Có ạ, có cả cá và thịt. Mọi thứ đều rất ngon!",
      },
      {
        speaker: "A",
        roleName: "Покупа́тель (Khách mua)",
        ruWithStress: "Хорошо́, да́йте, пожа́луйста, ры́бу.",
        transliteration: "Kha-ra-shó, dáy-tye, pa-zhá-lu-sta, rý-bu.",
        vi: "Tốt quá, làm ơn bán cho tôi cá nhé.",
      },
      {
        speaker: "B",
        roleName: "Продаве́ц (Người bán)",
        ruWithStress: "Пожа́луйста! Хоро́шего дня!",
        transliteration: "Pa-zhá-lu-sta! Kha-ró-she-va dnya!",
        vi: "Của quý khách đây! Chúc một ngày tốt lành!",
      },
    ],
  },
  {
    id: 6,
    titleRu: "Пла́ны на за́втра",
    titleVi: "Kế hoạch ngày mai",
    contextVi: "Hỏi thăm công việc hôm nay và dự định nghỉ ngơi ngày mai.",
    grammarTipVi:
      "Động từ \"отдыха́ть\" (nghỉ ngơi) và \"де́лать\" (làm) đều chia theo Nhóm I: ngôi \"ты\" thêm \"-ешь\" (де́лаешь), ngôi \"я\" thêm \"-ю\" (отдыха́ю).",
    keyPhrases: [
      { ruWithStress: "Что ты де́лаешь?", vi: "Cậu đang/sẽ làm gì?" },
      {
        ruWithStress: "Я отдыха́ю ве́чером",
        vi: "Tôi nghỉ ngơi vào buổi tối",
      },
    ],
    lines: [
      {
        speaker: "A",
        roleName: "Ири́на",
        ruWithStress: "Приве́т, Анто́н! Как дела́?",
        transliteration: "Pri-vyét, An-tón! Kak dye-lá?",
        vi: "Chào Anton! Dạo này cậu thế nào?",
      },
      {
        speaker: "B",
        roleName: "Анто́н",
        ruWithStress:
          "Приве́т! Спаси́бо, хорошо́. Сего́дня я рабо́таю в го́роде.",
        transliteration:
          "Pri-vyét! Spa-sí-ba, kha-ra-shó. Sye-vód-nya ya ra-bó-ta-yu v gó-ra-dye.",
        vi: "Chào cậu! Cảm ơn, mình ổn. Hôm nay mình làm việc ở trong thành phố.",
      },
      {
        speaker: "A",
        roleName: "Ири́на",
        ruWithStress: "А что ты де́лаешь за́втра?",
        transliteration: "A shto ty dyé-la-yesh' záf-tra?",
        vi: "Thế ngày mai cậu làm gì?",
      },
      {
        speaker: "B",
        roleName: "Анто́н",
        ruWithStress: "За́втра я отдыха́ю ве́чером и чита́ю кни́гу.",
        transliteration:
          "Záf-tra ya at-dy-khá-yu vyé-chye-ram i chi-tá-yu kní-gu.",
        vi: "Ngày mai buổi tối mình nghỉ ngơi và đọc sách.",
      },
    ],
  },
];
