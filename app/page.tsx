"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

type LetterCategory = "vowel" | "consonant" | "sign";

interface RussianLetter {
  id: number;
  upper: string;
  lower: string;
  latin: string;
  ruName: string;
  viHint: string;
  speechText: string;
  category: LetterCategory;
}

const RUSSIAN_ALPHABET: RussianLetter[] = [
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

const CATEGORY_META: Record<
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

type ActiveTab = "alphabet" | "quiz";
type CategoryFilter = "all" | LetterCategory;
type QuizMode = "cyrillic-to-latin" | "latin-to-cyrillic" | "audio-to-cyrillic";

interface QuizQuestion {
  target: RussianLetter;
  options: RussianLetter[];
  mode: QuizMode;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createQuizQuestion(mode: QuizMode, excludeId?: number): QuizQuestion {
  const pool =
    excludeId !== undefined
      ? RUSSIAN_ALPHABET.filter((item) => item.id !== excludeId)
      : RUSSIAN_ALPHABET;
  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = shuffleArray(
    RUSSIAN_ALPHABET.filter((item) => item.id !== target.id && item.latin !== target.latin)
  ).slice(0, 3);
  const options = shuffleArray([target, ...distractors]);
  return { target, options, mode };
}

function SpeakerIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

const emptySubscribe = () => () => {};

function useSpeechSupported() {
  return useSyncExternalStore(
    emptySubscribe,
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    () => true
  );
}

function subscribeOnlineStatus(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function useOnlineStatus() {
  return useSyncExternalStore(
    subscribeOnlineStatus,
    () => (typeof navigator !== "undefined" ? navigator.onLine : true),
    () => true
  );
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("alphabet");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const [selectedLetter, setSelectedLetter] = useState<RussianLetter>(RUSSIAN_ALPHABET[0]);
  const [speechRate, setSpeechRate] = useState<number>(0.9);
  const [ttsError, setTtsError] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [installPromptEvent, setInstallPromptEvent] =
    useState<BeforeInstallPromptEvent | null>(null);

  const isSpeechSupported = useSpeechSupported();
  const isOnline = useOnlineStatus();

  const [quizMode, setQuizMode] = useState<QuizMode>("cyrillic-to-latin");
  const [quizQuestion, setQuizQuestion] = useState<QuizQuestion | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Map<number, HTMLButtonElement>>(new Map());

  useEffect(() => {
    if (!isSpeechSupported) {
      return;
    }

    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [isSpeechSupported]);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPromptEvent(event as BeforeInstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setInstallPromptEvent(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  useEffect(() => {
    if (activeTab !== "alphabet") {
      return;
    }

    const bannerEl = bannerRef.current;
    if (!bannerEl) {
      return;
    }

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        },
        { threshold: 0.1 }
      );
      observer.observe(bannerEl);
      return () => observer.disconnect();
    }

    const onScroll = () => {
      const rect = bannerEl.getBoundingClientRect();
      setShowStickyBar(rect.bottom < 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeTab]);

  const speakRussian = useCallback(
    (letter: RussianLetter) => {
      setSelectedLetter(letter);

      if (!isSpeechSupported) {
        return;
      }

      try {
        const synth = window.speechSynthesis;
        synth.cancel();

        const utterance = new SpeechSynthesisUtterance(letter.speechText);
        utterance.lang = "ru-RU";
        utterance.rate = speechRate;

        const voices = voicesRef.current.length > 0 ? voicesRef.current : synth.getVoices();
        const ruVoice =
          voices.find((v) => v.lang.toLowerCase() === "ru-ru") ??
          voices.find((v) => v.lang.toLowerCase().startsWith("ru"));
        if (ruVoice) {
          utterance.voice = ruVoice;
        }

        utterance.onstart = () => setSpeakingId(letter.id);
        utterance.onend = () => setSpeakingId((prev) => (prev === letter.id ? null : prev));
        utterance.onerror = () => {
          setSpeakingId((prev) => (prev === letter.id ? null : prev));
        };

        setSpeakingId(letter.id);
        synth.speak(utterance);
        setTtsError(false);
      } catch {
        setSpeakingId(null);
        setTtsError(true);
      }
    },
    [isSpeechSupported, speechRate]
  );

  const filteredLetters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RUSSIAN_ALPHABET.filter((item) => {
      const matchesCategory =
        categoryFilter === "all" || item.category === categoryFilter;
      const matchesSearch =
        q === "" ||
        item.upper.toLowerCase().includes(q) ||
        item.lower.toLowerCase().includes(q) ||
        item.latin.toLowerCase().includes(q) ||
        item.viHint.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [categoryFilter, searchQuery]);

  const navigateLetter = useCallback(
    (direction: -1 | 1) => {
      const list = filteredLetters.length > 0 ? filteredLetters : RUSSIAN_ALPHABET;
      const currentIdx = list.findIndex((item) => item.id === selectedLetter.id);
      const nextIdx =
        currentIdx === -1
          ? 0
          : (currentIdx + direction + list.length) % list.length;
      const nextLetter = list[nextIdx];
      speakRussian(nextLetter);
      cardRefs.current.get(nextLetter.id)?.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
    },
    [filteredLetters, selectedLetter.id, speakRussian]
  );

  useEffect(() => {
    if (activeTab !== "alphabet") {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (isEditableElement(event.target) || isEditableElement(document.activeElement)) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigateLetter(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        navigateLetter(1);
      } else if (event.code === "Space" || event.key === " ") {
        event.preventDefault();
        if (!event.repeat) {
          speakRussian(selectedLetter);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTab, navigateLetter, selectedLetter, speakRussian]);

  const startNextQuestion = useCallback(
    (modeOverride?: QuizMode, excludeId?: number) => {
      const nextMode = modeOverride ?? quizMode;
      const nextQuestion = createQuizQuestion(nextMode, excludeId);
      setQuizQuestion(nextQuestion);
      setSelectedOptionId(null);
      if (nextMode === "audio-to-cyrillic") {
        speakRussian(nextQuestion.target);
      }
    },
    [quizMode, speakRussian]
  );

  const handleOpenAlphabetTab = () => {
    setActiveTab("alphabet");
  };

  const handleOpenQuizTab = () => {
    setActiveTab("quiz");
    setShowStickyBar(false);
    if (quizQuestion === null) {
      startNextQuestion(quizMode);
    }
  };

  const handleInstallApp = async () => {
    if (!installPromptEvent) return;
    await installPromptEvent.prompt();
    const result = await installPromptEvent.userChoice;
    if (result.outcome === "accepted") {
      setInstallPromptEvent(null);
    }
  };

  const handleSelectQuizMode = (mode: QuizMode) => {
    setQuizMode(mode);
    setSelectedOptionId(null);
    const next = createQuizQuestion(mode, quizQuestion?.target.id);
    setQuizQuestion(next);
    if (mode === "audio-to-cyrillic") {
      speakRussian(next.target);
    }
  };

  const handleAnswer = (option: RussianLetter) => {
    if (!quizQuestion || selectedOptionId !== null) return;

    setSelectedOptionId(option.id);
    setTotalAnswered((prev) => prev + 1);

    if (option.id === quizQuestion.target.id) {
      setScore((prev) => prev + 1);
      setStreak((prev) => {
        const updated = prev + 1;
        setBestStreak((best) => Math.max(best, updated));
        return updated;
      });
    } else {
      setStreak(0);
    }

    speakRussian(quizQuestion.target);
  };

  const handleResetQuiz = () => {
    setScore(0);
    setTotalAnswered(0);
    setStreak(0);
    startNextQuestion(quizMode);
  };

  const accuracy =
    totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Header */}
        <header className="mb-6 flex flex-col gap-5 rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 sm:mb-8 sm:p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                <span>RU-RU Web Speech</span>
                <span aria-hidden="true">•</span>
                <span>33 chữ cái Cyrillic</span>
              </div>
              {!isOnline && (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  Chế độ Offline
                </div>
              )}
              {installPromptEvent && (
                <button
                  type="button"
                  onClick={handleInstallApp}
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white transition active:scale-95 hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300 cursor-pointer touch-manipulation"
                >
                  + Cài đặt App
                </button>
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              PoraRu
            </h1>
            <p className="mt-1 text-sm font-medium text-indigo-700 dark:text-indigo-300">
              Пора́ учи́ть ру́сский! — Đã đến lúc học tiếng Nga
            </p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Chạm vào bất kỳ đâu trên thẻ để phát âm tiếng Nga (ru-RU) và xem cách đọc Latinh.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex flex-col items-stretch gap-3 md:items-end">
            <div
              role="tablist"
              aria-label="Chế độ học"
              className="grid grid-cols-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800 sm:inline-grid"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "alphabet"}
                onClick={handleOpenAlphabetTab}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all active:scale-95 cursor-pointer touch-manipulation ${
                  activeTab === "alphabet"
                    ? "bg-white text-indigo-600 shadow-sm dark:bg-slate-950 dark:text-indigo-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                Bảng chữ cái (33)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "quiz"}
                onClick={handleOpenQuizTab}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all active:scale-95 cursor-pointer touch-manipulation ${
                  activeTab === "quiz"
                    ? "bg-white text-indigo-600 shadow-sm dark:bg-slate-950 dark:text-indigo-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                Trắc nghiệm nhanh
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 sm:justify-end">
              <span>Tốc độ đọc:</span>
              <div className="flex items-center gap-1.5">
                {[
                  { label: "Chậm", value: 0.7 },
                  { label: "Chuẩn", value: 0.9 },
                  { label: "Nhanh", value: 1.15 },
                ].map((rate) => (
                  <button
                    key={rate.value}
                    type="button"
                    onClick={() => setSpeechRate(rate.value)}
                    className={`rounded-lg px-2.5 py-1 font-medium transition active:scale-95 cursor-pointer touch-manipulation ${
                      speechRate === rate.value
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    }`}
                  >
                    {rate.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {(!isSpeechSupported || ttsError) && (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
            {!isSpeechSupported
              ? "Trình duyệt hiện tại không hỗ trợ Web Speech API. Bạn vẫn có thể xem cách đọc Latinh và làm trắc nghiệm."
              : "Không thể phát âm thanh qua Web Speech API trên thiết bị này."}
          </div>
        )}

        {/* Alphabet Tab */}
        {activeTab === "alphabet" && (
          <main className="space-y-5 sm:space-y-6">
            {/* Selected Letter Banner + Filters */}
            <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
              <div
                ref={bannerRef}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => speakRussian(selectedLetter)}
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-2xl font-bold text-white shadow-sm transition hover:bg-indigo-500 active:scale-95 cursor-pointer touch-manipulation"
                    title="Nghe lại phát âm"
                  >
                    {selectedLetter.upper}
                    {selectedLetter.lower}
                  </button>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-lg font-bold">
                        Chữ {selectedLetter.upper} / {selectedLetter.lower}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          CATEGORY_META[selectedLetter.category].badgeClass
                        }`}
                      >
                        {CATEGORY_META[selectedLetter.category].label}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        Latinh: {selectedLetter.latin}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      Tên gọi:{" "}
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {selectedLetter.ruName}
                      </span>{" "}
                      — Gợi ý đọc: {selectedLetter.viHint}
                    </p>
                    <p className="mt-1 hidden text-xs text-slate-400 dark:text-slate-500 sm:block">
                      Phím tắt: <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">←</kbd>{" "}
                      <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">→</kbd> chuyển chữ
                      {" • "}
                      <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">Space</kbd> phát âm lại
                    </p>
                  </div>
                </div>
                <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => navigateLetter(-1)}
                    aria-label="Chữ cái trước"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer touch-manipulation"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => speakRussian(selectedLetter)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100 active:scale-95 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60 sm:flex-initial cursor-pointer touch-manipulation"
                  >
                    <SpeakerIcon className="h-4 w-4" />
                    Phát âm (ru-RU)
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLetter(1)}
                    aria-label="Chữ cái tiếp theo"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer touch-manipulation"
                  >
                    →
                  </button>
                </div>
              </div>

              {/* Filter & Search — horizontal scroll on mobile */}
              <div className="flex min-w-0 flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-4">
                <div className="no-scrollbar -mx-1 flex flex-nowrap gap-1.5 overflow-x-auto px-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
                  {(
                    [
                      { key: "all", label: "Tất cả (33)" },
                      { key: "vowel", label: "Nguyên âm (10)" },
                      { key: "consonant", label: "Phụ âm (21)" },
                      { key: "sign", label: "Dấu (2)" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setCategoryFilter(item.key)}
                      className={`shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
                        categoryFilter === item.key
                          ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm theo chữ cái hoặc Latinh (vd: zh, sh, я)..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:focus:bg-slate-950"
                />
              </div>
            </div>

            {/* 33 Letter Grid */}
            {filteredLetters.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                Không tìm thấy chữ cái nào khớp với bộ lọc hiện tại.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-6">
                {filteredLetters.map((item) => {
                  const isSpeaking = speakingId === item.id;
                  const isSelected = selectedLetter.id === item.id;
                  const meta = CATEGORY_META[item.category];

                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        if (el) {
                          cardRefs.current.set(item.id, el);
                        } else {
                          cardRefs.current.delete(item.id);
                        }
                      }}
                      type="button"
                      onClick={() => speakRussian(item)}
                      aria-label={`Chữ ${item.upper} ${item.lower}, đọc là ${item.latin}. Chạm để phát âm tiếng Nga`}
                      className={`group relative flex select-none flex-col justify-between rounded-2xl border bg-white p-4 text-left shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-95 active:translate-y-0 dark:bg-slate-900 cursor-pointer touch-manipulation ${
                        isSpeaking
                          ? `${meta.activeBorder} ring-4`
                          : isSelected
                          ? "border-indigo-400 ring-2 ring-indigo-500/15 dark:border-indigo-500"
                          : "border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700"
                      }`}
                    >
                      <div className="pointer-events-none flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          #{item.id}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                      </div>

                      <div className="pointer-events-none my-4 flex items-baseline justify-center gap-2">
                        <span className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                          {item.upper}
                        </span>
                        <span className="text-3xl font-medium text-slate-500 dark:text-slate-400">
                          {item.lower}
                        </span>
                      </div>

                      <div className="pointer-events-none flex items-center justify-between border-t border-slate-100 pt-2.5 dark:border-slate-800">
                        <div>
                          <div className="text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                            Latinh
                          </div>
                          <div className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
                            {item.latin}
                          </div>
                        </div>
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${
                            isSpeaking
                              ? "bg-indigo-600 text-white animate-pulse"
                              : "bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-indigo-950 dark:group-hover:text-indigo-300"
                          }`}
                        >
                          <SpeakerIcon className="h-4 w-4" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </main>
        )}

        {/* Quiz Tab */}
        {activeTab === "quiz" && (
          <main className="mx-auto max-w-2xl space-y-6">
            {/* Scoreboard */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Điểm số
                </div>
                <div className="mt-1 text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {score}/{totalAnswered}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Độ chính xác
                </div>
                <div className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {accuracy}%
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Chuỗi đúng
                </div>
                <div className="mt-1 text-2xl font-bold text-amber-600 dark:text-amber-400">
                  {streak}{" "}
                  <span className="text-xs font-normal text-slate-400">
                    (tối đa {bestStreak})
                  </span>
                </div>
              </div>
            </div>

            {/* Quiz Mode Selector */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto sm:flex-wrap sm:overflow-visible">
                {(
                  [
                    { key: "cyrillic-to-latin", label: "Nhìn Cyrillic → Chọn Latinh" },
                    { key: "latin-to-cyrillic", label: "Nhìn Latinh → Chọn Cyrillic" },
                    { key: "audio-to-cyrillic", label: "Nghe phát âm → Chọn chữ" },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.key}
                    type="button"
                    onClick={() => handleSelectQuizMode(mode.key)}
                    className={`shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
                      quizMode === mode.key
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleResetQuiz}
                className="rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 active:scale-95 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer touch-manipulation"
              >
                Làm mới điểm
              </button>
            </div>

            {/* Question Card */}
            {quizQuestion && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                <div className="flex flex-col items-center text-center">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {quizQuestion.mode === "cyrillic-to-latin" &&
                      "Chữ cái này đọc theo Latinh là gì?"}
                    {quizQuestion.mode === "latin-to-cyrillic" &&
                      "Cách đọc Latinh này tương ứng với chữ cái nào?"}
                    {quizQuestion.mode === "audio-to-cyrillic" &&
                      "Nghe phát âm tiếng Nga và chọn đúng chữ cái"}
                  </span>

                  <div className="my-6 flex flex-col items-center gap-3">
                    {quizQuestion.mode === "cyrillic-to-latin" && (
                      <div className="flex items-baseline gap-3">
                        <span className="text-7xl font-bold tracking-tight">
                          {quizQuestion.target.upper}
                        </span>
                        <span className="text-6xl font-medium text-slate-500 dark:text-slate-400">
                          {quizQuestion.target.lower}
                        </span>
                      </div>
                    )}

                    {quizQuestion.mode === "latin-to-cyrillic" && (
                      <div className="rounded-2xl bg-indigo-50 px-6 py-4 font-mono text-4xl font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                        {quizQuestion.target.latin}
                      </div>
                    )}

                    {quizQuestion.mode === "audio-to-cyrillic" && (
                      <button
                        type="button"
                        onClick={() => speakRussian(quizQuestion.target)}
                        className="flex h-24 w-24 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg transition hover:bg-indigo-500 active:scale-95 cursor-pointer touch-manipulation"
                        aria-label="Phát lại âm thanh câu hỏi"
                      >
                        <SpeakerIcon className="h-10 w-10" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => speakRussian(quizQuestion.target)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 active:scale-95 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer touch-manipulation"
                    >
                      <SpeakerIcon className="h-3.5 w-3.5" />
                      Nghe phát âm (ru-RU)
                    </button>
                  </div>
                </div>

                {/* Options */}
                <div className="grid grid-cols-2 gap-3">
                  {quizQuestion.options.map((option) => {
                    const isAnswered = selectedOptionId !== null;
                    const isCorrect = option.id === quizQuestion.target.id;
                    const isSelected = option.id === selectedOptionId;

                    let buttonStyle =
                      "border-slate-200 bg-slate-50/70 hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/40";
                    if (isAnswered) {
                      if (isCorrect) {
                        buttonStyle =
                          "border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200";
                      } else if (isSelected) {
                        buttonStyle =
                          "border-rose-500 bg-rose-50 text-rose-800 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200";
                      } else {
                        buttonStyle =
                          "border-slate-200 bg-slate-50 opacity-50 dark:border-slate-800 dark:bg-slate-900";
                      }
                    }

                    return (
                      <button
                        key={option.id}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleAnswer(option)}
                        className={`flex flex-col items-center justify-center rounded-2xl border-2 px-4 py-5 transition active:scale-95 cursor-pointer touch-manipulation disabled:cursor-default disabled:active:scale-100 ${buttonStyle}`}
                      >
                        {quizQuestion.mode === "cyrillic-to-latin" ? (
                          <span className="font-mono text-xl font-bold">
                            {option.latin}
                          </span>
                        ) : (
                          <span className="text-3xl font-bold">
                            {option.upper} {option.lower}
                          </span>
                        )}
                        {isAnswered && (
                          <span className="mt-1 text-xs font-medium opacity-80">
                            {option.upper}
                            {option.lower} • {option.latin}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Result & Next */}
                {selectedOptionId !== null && (
                  <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70 sm:flex-row">
                    <div className="text-sm">
                      {selectedOptionId === quizQuestion.target.id ? (
                        <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                          Chính xác! {quizQuestion.target.upper} {quizQuestion.target.lower} đọc là{" "}
                          <span className="font-mono">{quizQuestion.target.latin}</span> ({quizQuestion.target.viHint}).
                        </p>
                      ) : (
                        <p className="font-semibold text-rose-600 dark:text-rose-400">
                          Chưa đúng. Đáp án là {quizQuestion.target.upper} {quizQuestion.target.lower} —{" "}
                          <span className="font-mono">{quizQuestion.target.latin}</span> ({quizQuestion.target.viHint}).
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => startNextQuestion(quizMode, quizQuestion.target.id)}
                      className="w-full shrink-0 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-95 sm:w-auto cursor-pointer touch-manipulation"
                    >
                      Câu tiếp theo →
                    </button>
                  </div>
                )}
              </div>
            )}
          </main>
        )}
      </div>

      {/* Mobile Sticky Bottom Quick-Pronounce Bar */}
      {activeTab === "alphabet" && showStickyBar && (
        <div
          role="region"
          aria-label="Thanh phát âm nhanh"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-white/95 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 sm:hidden"
        >
          <div className="mx-auto flex max-w-md items-center justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => speakRussian(selectedLetter)}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-base font-bold text-white shadow-sm transition active:scale-95 touch-manipulation ${
                  speakingId === selectedLetter.id
                    ? "bg-indigo-500 ring-4 ring-indigo-500/25"
                    : "bg-indigo-600"
                }`}
                aria-label={`Phát âm chữ ${selectedLetter.upper} ${selectedLetter.lower}`}
              >
                {selectedLetter.upper}
                {selectedLetter.lower}
              </button>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
                  {selectedLetter.upper} {selectedLetter.lower}{" "}
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">
                    ({selectedLetter.latin})
                  </span>
                </div>
                <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {selectedLetter.viHint}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => navigateLetter(-1)}
                aria-label="Chữ cái trước"
                className="flex h-10 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-700 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 touch-manipulation"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => speakRussian(selectedLetter)}
                aria-label="Nghe lại phát âm"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 text-xs font-semibold text-white shadow-sm active:scale-95 touch-manipulation"
              >
                <SpeakerIcon className="h-4 w-4" />
                Đọc
              </button>
              <button
                type="button"
                onClick={() => navigateLetter(1)}
                aria-label="Chữ cái tiếp theo"
                className="flex h-10 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-700 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 touch-manipulation"
              >
                →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
