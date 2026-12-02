export type LetterCategory = "vowel" | "consonant" | "sign";

export interface RussianLetter {
  id: number;
  upper: string;
  lower: string;
  latin: string;
  ruName: string;
  viHint: string;
  speechText: string;
  category: LetterCategory;
}

export const RUSSIAN_ALPHABET: RussianLetter[] = [
  { id: 1, upper: "А", lower: "а", latin: "a", ruName: "а", viHint: "a (như 'a' trong 'ba')", speechText: "а", category: "vowel" },
  { id: 2, upper: "Б", lower: "б", latin: "b", ruName: "бэ", viHint: "b (bê)", speechText: "бэ", category: "consonant" },
  { id: 3, upper: "В", lower: "в", latin: "v", ruName: "вэ", viHint: "v (vê)", speechText: "вэ", category: "consonant" },
  { id: 4, upper: "Г", lower: "г", latin: "g", ruName: "гэ", viHint: "g (ghê)", speechText: "гэ", category: "consonant" },
  { id: 5, upper: "Д", lower: "д", latin: "d", ruName: "дэ", viHint: "d (đê)", speechText: "дэ", category: "consonant" },
  { id: 6, upper: "Е", lower: "е", latin: "ye / e", ruName: "е", viHint: "iê / dê", speechText: "е", category: "vowel" },
  { id: 7, upper: "Ё", lower: "ё", latin: "yo", ruName: "ё", viHint: "iô / dô", speechText: "ё", category: "vowel" },
  { id: 8, upper: "Ж", lower: "ж", latin: "zh", ruName: "жэ", viHint: "gi (giê rung)", speechText: "жэ", category: "consonant" },
  { id: 9, upper: "З", lower: "з", latin: "z", ruName: "зэ", viHint: "d / z (dê)", speechText: "зэ", category: "consonant" },
  { id: 10, upper: "И", lower: "и", latin: "i", ruName: "и", viHint: "i", speechText: "и", category: "vowel" },
  { id: 11, upper: "Й", lower: "й", latin: "y / i", ruName: "и краткое", viHint: "i ngắn (như 'y' trong 'may')", speechText: "и краткое", category: "consonant" },
  { id: 12, upper: "К", lower: "к", latin: "k", ruName: "ка", viHint: "k (ca)", speechText: "ка", category: "consonant" },
  { id: 13, upper: "Л", lower: "л", latin: "l", ruName: "эль", viHint: "l (en-lờ)", speechText: "эль", category: "consonant" },
  { id: 14, upper: "М", lower: "м", latin: "m", ruName: "эм", viHint: "m (em)", speechText: "эм", category: "consonant" },
  { id: 15, upper: "Н", lower: "н", latin: "n", ruName: "эн", viHint: "n (en)", speechText: "эн", category: "consonant" },
  { id: 16, upper: "О", lower: "о", latin: "o", ruName: "о", viHint: "ô", speechText: "о", category: "vowel" },
  { id: 17, upper: "П", lower: "п", latin: "p", ruName: "пэ", viHint: "p (pê)", speechText: "пэ", category: "consonant" },
  { id: 18, upper: "Р", lower: "р", latin: "r", ruName: "эр", viHint: "r (e-rờ rung lưỡi)", speechText: "эр", category: "consonant" },
  { id: 19, upper: "С", lower: "с", latin: "s", ruName: "эс", viHint: "x / s (ét)", speechText: "эс", category: "consonant" },
  { id: 20, upper: "Т", lower: "т", latin: "t", ruName: "тэ", viHint: "t (tê)", speechText: "тэ", category: "consonant" },
  { id: 21, upper: "У", lower: "у", latin: "u", ruName: "у", viHint: "u", speechText: "у", category: "vowel" },
  { id: 22, upper: "Ф", lower: "ф", latin: "f", ruName: "эф", viHint: "ph / f (ép)", speechText: "эф", category: "consonant" },
  { id: 23, upper: "Х", lower: "х", latin: "kh", ruName: "ха", viHint: "kh (kha)", speechText: "ха", category: "consonant" },
  { id: 24, upper: "Ц", lower: "ц", latin: "ts", ruName: "цэ", viHint: "tx (xê bật hơi)", speechText: "цэ", category: "consonant" },
  { id: 25, upper: "Ч", lower: "ч", latin: "ch", ruName: "че", viHint: "ch (chê)", speechText: "че", category: "consonant" },
  { id: 26, upper: "Ш", lower: "ш", latin: "sh", ruName: "ша", viHint: "s nặng (sa)", speechText: "ша", category: "consonant" },
  { id: 27, upper: "Щ", lower: "щ", latin: "shch", ruName: "ща", viHint: "s nhẹ kéo dài (s-cha)", speechText: "ща", category: "consonant" },
  { id: 28, upper: "Ъ", lower: "ъ", latin: '" (cứng)', ruName: "твёрдый знак", viHint: "Dấu cứng (không phát âm riêng)", speechText: "твёрдый знак", category: "sign" },
  { id: 29, upper: "Ы", lower: "ы", latin: "y", ruName: "ы", viHint: "ư-i (âm sâu trong họng)", speechText: "ы", category: "vowel" },
  { id: 30, upper: "Ь", lower: "ь", latin: "' (mềm)", ruName: "мягкий знак", viHint: "Dấu mềm (làm mềm phụ âm trước)", speechText: "мягкий знак", category: "sign" },
  { id: 31, upper: "Э", lower: "э", latin: "e", ruName: "э", viHint: "e", speechText: "э", category: "vowel" },
  { id: 32, upper: "Ю", lower: "ю", latin: "yu", ruName: "ю", viHint: "iu / du", speechText: "ю", category: "vowel" },
  { id: 33, upper: "Я", lower: "я", latin: "ya", ruName: "я", viHint: "ia / da", speechText: "я", category: "vowel" },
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
