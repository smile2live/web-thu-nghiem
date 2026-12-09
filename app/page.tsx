"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { CheckIcon, SpeakerIcon } from "@/components/Icons";
import {
  CyrillicScriptHandbook,
  CyrillicScriptShowcase,
} from "@/components/CyrillicScriptShowcase";
import {
  DashboardOverview,
  SmartReviewAction,
} from "@/components/DashboardOverview";
import { DialogueTab } from "@/components/DialogueTab";
import { QuizTab } from "@/components/QuizTab";
import {
  SentenceBuilderTab,
  SentenceLevelFilter,
  SentenceStatusFilter,
} from "@/components/SentenceBuilderTab";
import {
  VocabFlashcardTab,
  VocabMasteryFilter,
  VocabTopicFilter,
} from "@/components/VocabFlashcardTab";
import {
  CATEGORY_META,
  LetterCategory,
  RUSSIAN_ALPHABET,
  RussianLetter,
} from "@/data/alphabet";
import { pickRussianVoice, stripStress } from "@/lib/speech";
import {
  recordStudyActivity,
  STORAGE_KEYS,
  useLocalStorageValue,
} from "@/lib/storage";

type ActiveTab = "alphabet" | "vocab" | "quiz" | "sentence" | "dialogue";
type CategoryFilter = "all" | "unmastered" | LetterCategory;

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const EMPTY_IDS: number[] = [];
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
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [selectedLetter, setSelectedLetter] = useState<RussianLetter>(
    RUSSIAN_ALPHABET[0]
  );
  const [speechRate, setSpeechRate] = useState<number>(0.9);
  const [ttsError, setTtsError] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [showAlphaResetConfirm, setShowAlphaResetConfirm] = useState(false);
  const [installPromptEvent, setInstallPromptEvent] =
    useState<BeforeInstallPromptEvent | null>(null);

  const [masteredLetterIds, setMasteredLetterIds] = useLocalStorageValue<
    number[]
  >(STORAGE_KEYS.alphabetMastered, EMPTY_IDS);

  const [vocabLaunch, setVocabLaunch] = useState<{
    session: number;
    topicFilter: VocabTopicFilter;
    masteryFilter: VocabMasteryFilter;
    cardId?: number;
  }>({
    session: 0,
    topicFilter: "all",
    masteryFilter: "all",
  });

  const [sentenceLaunch, setSentenceLaunch] = useState<{
    session: number;
    levelFilter: SentenceLevelFilter;
    statusFilter: SentenceStatusFilter;
    exerciseId?: number;
  }>({
    session: 0,
    levelFilter: "all",
    statusFilter: "all",
  });

  const [dialogueLaunch, setDialogueLaunch] = useState<{
    session: number;
    dialogueId?: number;
  }>({
    session: 0,
  });

  const isSpeechSupported = useSpeechSupported();
  const isOnline = useOnlineStatus();

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Map<number, HTMLButtonElement>>(new Map());

  const masteredLetterSet = useMemo(
    () => new Set(masteredLetterIds),
    [masteredLetterIds]
  );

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
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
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
          setShowStickyBar(
            !entry.isIntersecting && entry.boundingClientRect.top < 0
          );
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

  const speakRussianText = useCallback(
    (rawText: string, key: string) => {
      if (!isSpeechSupported) {
        return;
      }

      const cleanText = stripStress(rawText);

      try {
        const synth = window.speechSynthesis;
        synth.cancel();

        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = "ru-RU";
        utterance.rate = speechRate;

        const voices =
          voicesRef.current.length > 0 ? voicesRef.current : synth.getVoices();
        const ruVoice = pickRussianVoice(voices);
        if (ruVoice) {
          utterance.voice = ruVoice;
        }

        utterance.onstart = () => setSpeakingKey(key);
        utterance.onend = () =>
          setSpeakingKey((prev) => (prev === key ? null : prev));
        utterance.onerror = () => {
          setSpeakingKey((prev) => (prev === key ? null : prev));
        };

        setSpeakingKey(key);
        synth.speak(utterance);
        setTtsError(false);
      } catch {
        setSpeakingKey(null);
        setTtsError(true);
      }
    },
    [isSpeechSupported, speechRate]
  );

  const speakLetter = useCallback(
    (letter: RussianLetter) => {
      setSelectedLetter(letter);
      speakRussianText(letter.speechText, `letter-${letter.id}`);
    },
    [speakRussianText]
  );

  const toggleMasteredLetter = useCallback(
    (letterId: number) => {
      const isAdding = !masteredLetterSet.has(letterId);
      setMasteredLetterIds((prev) =>
        prev.includes(letterId)
          ? prev.filter((id) => id !== letterId)
          : [...prev, letterId]
      );
      if (isAdding) {
        recordStudyActivity();
      }
    },
    [masteredLetterSet, setMasteredLetterIds]
  );

  const handleSmartReview = useCallback((action: SmartReviewAction) => {
    if (action.target === "alphabet") {
      setActiveTab("alphabet");
      setCategoryFilter("unmastered");
      setSearchQuery("");
      const targetLetter = RUSSIAN_ALPHABET.find((l) => l.id === action.itemId);
      if (targetLetter) {
        setSelectedLetter(targetLetter);
      }
      requestAnimationFrame(() => {
        cardRefs.current.get(action.itemId)?.scrollIntoView({
          block: "center",
          behavior: "smooth",
        });
      });
      return;
    }

    setShowStickyBar(false);
    if (action.target === "vocab") {
      setVocabLaunch((prev) => ({
        session: prev.session + 1,
        topicFilter: "all",
        masteryFilter: action.mode === "unmastered" ? "unmastered" : "all",
        cardId: action.itemId,
      }));
      setActiveTab("vocab");
      return;
    }

    if (action.target === "sentence") {
      setSentenceLaunch((prev) => ({
        session: prev.session + 1,
        levelFilter: "all",
        statusFilter: action.mode === "unmastered" ? "unmastered" : "all",
        exerciseId: action.itemId,
      }));
      setActiveTab("sentence");
      return;
    }

    setDialogueLaunch((prev) => ({
      session: prev.session + 1,
      dialogueId: action.itemId,
    }));
    setActiveTab("dialogue");
  }, []);

  const filteredLetters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RUSSIAN_ALPHABET.filter((item) => {
      const matchesCategory =
        categoryFilter === "all"
          ? true
          : categoryFilter === "unmastered"
          ? !masteredLetterSet.has(item.id)
          : item.category === categoryFilter;
      const matchesSearch =
        q === "" ||
        item.upper.toLowerCase().includes(q) ||
        item.lower.toLowerCase().includes(q) ||
        item.latin.toLowerCase().includes(q) ||
        item.viHint.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [categoryFilter, masteredLetterSet, searchQuery]);

  const navigateLetter = useCallback(
    (direction: -1 | 1) => {
      const list =
        filteredLetters.length > 0 ? filteredLetters : RUSSIAN_ALPHABET;
      const currentIdx = list.findIndex(
        (item) => item.id === selectedLetter.id
      );
      const nextIdx =
        currentIdx === -1
          ? 0
          : (currentIdx + direction + list.length) % list.length;
      const nextLetter = list[nextIdx];
      speakLetter(nextLetter);
      cardRefs.current.get(nextLetter.id)?.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
    },
    [filteredLetters, selectedLetter.id, speakLetter]
  );

  useEffect(() => {
    if (activeTab !== "alphabet" || showAlphaResetConfirm) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (
        isEditableElement(event.target) ||
        isEditableElement(document.activeElement)
      ) {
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
          speakLetter(selectedLetter);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    activeTab,
    navigateLetter,
    selectedLetter,
    showAlphaResetConfirm,
    speakLetter,
  ]);

  const handleInstallApp = async () => {
    if (!installPromptEvent) return;
    await installPromptEvent.prompt();
    const result = await installPromptEvent.userChoice;
    if (result.outcome === "accepted") {
      setInstallPromptEvent(null);
    }
  };

  const masteredAlphaCount = masteredLetterIds.filter((id) =>
    RUSSIAN_ALPHABET.some((l) => l.id === id)
  ).length;
  const alphaProgressPercent = Math.round(
    (masteredAlphaCount / RUSSIAN_ALPHABET.length) * 100
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Header */}
        <header className="mb-5 flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                <span>ТРКИ-A1</span>
                <span aria-hidden="true">•</span>
                <span>RU-RU Web Speech</span>
              </div>
              {!isOnline && (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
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
              Học 33 chữ cái Kirin, 84 thẻ từ vựng A1, ghép câu, hội thoại và luyện nghe phản xạ.
            </p>
          </div>

          {/* Speech Rate */}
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
        </header>

        {/* A1 Overview Dashboard (above Tab Switcher) */}
        <DashboardOverview
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            if (tab !== "alphabet") {
              setShowStickyBar(false);
            }
          }}
          onSmartReview={handleSmartReview}
        />

        {/* Tab Switcher */}
        <nav aria-label="Điều hướng chế độ học" className="mb-6">
          <div
            role="tablist"
            aria-label="Chế độ học"
            className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto rounded-2xl border border-slate-200/80 bg-slate-100 p-1.5 shadow-xs dark:border-slate-800 dark:bg-slate-800/90"
          >
            {(
              [
                { key: "alphabet", label: "Bảng chữ cái" },
                { key: "vocab", label: "Từ vựng A1" },
                { key: "quiz", label: "Trắc nghiệm nhanh" },
                { key: "sentence", label: "Ghép câu A1" },
                { key: "dialogue", label: "Hội thoại A1" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  if (tab.key !== "alphabet") {
                    setShowStickyBar(false);
                  }
                }}
                className={`flex-1 shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all active:scale-95 sm:px-4 sm:text-sm cursor-pointer touch-manipulation ${
                  activeTab === tab.key
                    ? "bg-white text-indigo-600 shadow-sm dark:bg-slate-950 dark:text-indigo-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        {(!isSpeechSupported || ttsError) && (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
            {!isSpeechSupported
              ? "Trình duyệt hiện tại không hỗ trợ Web Speech API. Bạn vẫn có thể học chữ cái, thẻ 3D và làm trắc nghiệm."
              : "Không thể phát âm thanh qua Web Speech API trên thiết bị này."}
          </div>
        )}

        {/* Alphabet Tab */}
        {activeTab === "alphabet" && (
          <main className="space-y-5 sm:space-y-6">
            {/* Compact Alphabet Progress Bar */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Tiến độ: {masteredAlphaCount} / {RUSSIAN_ALPHABET.length} chữ cái đã thuộc ({alphaProgressPercent}%)
                </div>
                {masteredAlphaCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowAlphaResetConfirm(true)}
                    className="rounded-xl px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 active:scale-95 dark:text-rose-400 dark:hover:bg-rose-950/40 cursor-pointer touch-manipulation"
                  >
                    Đặt lại tiến độ
                  </button>
                )}
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${alphaProgressPercent}%` }}
                />
              </div>

              {showAlphaResetConfirm && (
                <div
                  role="alertdialog"
                  aria-label="Xác nhận đặt lại tiến độ bảng chữ cái"
                  className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs dark:border-rose-900/60 dark:bg-rose-950/40"
                >
                  <span className="font-medium text-rose-800 dark:text-rose-200">
                    Bạn có chắc muốn đặt lại toàn bộ tiến độ 33 chữ cái?
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAlphaResetConfirm(false)}
                      className="rounded-lg bg-white px-3 py-1 font-semibold text-slate-700 shadow-xs hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMasteredLetterIds([]);
                        setShowAlphaResetConfirm(false);
                      }}
                      className="rounded-lg bg-rose-600 px-3 py-1 font-semibold text-white hover:bg-rose-500 cursor-pointer"
                    >
                      Xác nhận đặt lại
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Selected Letter Banner + Filters */}
            <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
              <div
                ref={bannerRef}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => speakLetter(selectedLetter)}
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
                      {masteredLetterSet.has(selectedLetter.id) && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                          <CheckIcon className="h-3.5 w-3.5" />
                          Đã thuộc
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      Tên gọi:{" "}
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {selectedLetter.ruName}
                      </span>{" "}
                      — Gợi ý đọc: {selectedLetter.viHint}
                    </p>
                    <p className="mt-1 hidden text-xs text-slate-400 dark:text-slate-500 sm:block">
                      Phím tắt:{" "}
                      <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">
                        ←
                      </kbd>{" "}
                      <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">
                        →
                      </kbd>{" "}
                      chuyển chữ •{" "}
                      <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">
                        Space
                      </kbd>{" "}
                      phát âm lại
                    </p>
                  </div>
                </div>
                <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => toggleMasteredLetter(selectedLetter.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
                      masteredLetterSet.has(selectedLetter.id)
                        ? "bg-emerald-600 text-white hover:bg-emerald-500"
                        : "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
                    }`}
                  >
                    <CheckIcon className="h-3.5 w-3.5" />
                    {masteredLetterSet.has(selectedLetter.id)
                      ? "Đã thuộc"
                      : "Đánh dấu thuộc"}
                  </button>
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
                    onClick={() => speakLetter(selectedLetter)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100 active:scale-95 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60 sm:flex-initial cursor-pointer touch-manipulation"
                  >
                    <SpeakerIcon className="h-4 w-4" />
                    Phát âm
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
                      {
                        key: "unmastered",
                        label: `Chưa thuộc (${RUSSIAN_ALPHABET.length - masteredAlphaCount})`,
                      },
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

            {/* 3-Script Comparison & 65° Propisi Showcase */}
            <CyrillicScriptShowcase
              letter={selectedLetter}
              onSpeakSampleWord={speakRussianText}
              speakingKey={speakingKey}
            />

            {/* 33 Letter Grid */}
            {filteredLetters.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                Không có chữ cái nào khớp với bộ lọc hiện tại.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-6">
                {filteredLetters.map((item) => {
                  const isSpeaking = speakingKey === `letter-${item.id}`;
                  const isSelected = selectedLetter.id === item.id;
                  const isMastered = masteredLetterSet.has(item.id);
                  const meta = CATEGORY_META[item.category];

                  return (
                    <div key={item.id} className="relative">
                      <button
                        ref={(el) => {
                          if (el) {
                            cardRefs.current.set(item.id, el);
                          } else {
                            cardRefs.current.delete(item.id);
                          }
                        }}
                        type="button"
                        onClick={() => speakLetter(item)}
                        aria-label={`Chữ ${item.upper} ${item.lower}, đọc là ${item.latin}. Chạm để phát âm tiếng Nga`}
                        className={`group flex h-full w-full select-none flex-col justify-between rounded-2xl border bg-white p-4 text-left shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-95 active:translate-y-0 dark:bg-slate-900 cursor-pointer touch-manipulation ${
                          isSpeaking
                            ? `${meta.activeBorder} ring-4`
                            : isSelected
                            ? "border-indigo-400 ring-2 ring-indigo-500/15 dark:border-indigo-500"
                            : isMastered
                            ? "border-emerald-300/80 dark:border-emerald-800/80"
                            : "border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700"
                        }`}
                      >
                        <div className="pointer-events-none flex items-center justify-between gap-2 pr-8">
                          <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                            #{item.id}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                        </div>

                        <div className="pointer-events-none my-3.5 flex items-baseline justify-center gap-2">
                          <span className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                            {item.upper}
                          </span>
                          <span className="text-3xl font-medium text-slate-500 dark:text-slate-400">
                            {item.lower}
                          </span>
                          <span
                            className="font-handwriting pl-1 text-2xl text-indigo-600/80 dark:text-indigo-400/80"
                            aria-hidden="true"
                          >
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

                      {/* Mastered Toggle Button */}
                      <button
                        type="button"
                        onClick={() => toggleMasteredLetter(item.id)}
                        aria-label={
                          isMastered
                            ? `Bỏ đánh dấu đã thuộc chữ ${item.upper}`
                            : `Đánh dấu đã thuộc chữ ${item.upper}`
                        }
                        title={isMastered ? "Đã thuộc (nhấn để bỏ)" : "Đánh dấu đã thuộc"}
                        className={`absolute right-2.5 top-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full border transition active:scale-90 cursor-pointer touch-manipulation ${
                          isMastered
                            ? "border-emerald-500 bg-emerald-500 text-white shadow-xs"
                            : "border-slate-200 bg-slate-50/90 text-slate-300 hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-600 dark:hover:text-emerald-400"
                        }`}
                      >
                        <CheckIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Script Comparison & Calligraphy Handbook */}
            <CyrillicScriptHandbook />
          </main>
        )}

        {/* Vocab A1 Flashcard 3D Tab */}
        {activeTab === "vocab" && (
          <VocabFlashcardTab
            key={vocabLaunch.session}
            onSpeakRussian={speakRussianText}
            speakingKey={speakingKey}
            initialTopicFilter={vocabLaunch.topicFilter}
            initialMasteryFilter={vocabLaunch.masteryFilter}
            initialCardId={vocabLaunch.cardId}
          />
        )}

        {/* Sentence Builder A1 Tab */}
        {activeTab === "sentence" && (
          <SentenceBuilderTab
            key={sentenceLaunch.session}
            onSpeakRussian={speakRussianText}
            speakingKey={speakingKey}
            initialLevelFilter={sentenceLaunch.levelFilter}
            initialStatusFilter={sentenceLaunch.statusFilter}
            initialExerciseId={sentenceLaunch.exerciseId}
          />
        )}

        {/* Quiz Tab */}
        {activeTab === "quiz" && <QuizTab onSpeakRussian={speakRussianText} />}

        {/* Mini-Dialogues A1 Tab */}
        {activeTab === "dialogue" && (
          <DialogueTab
            key={dialogueLaunch.session}
            onSpeakRussian={speakRussianText}
            speakingKey={speakingKey}
            initialDialogueId={dialogueLaunch.dialogueId}
          />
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
                onClick={() => speakLetter(selectedLetter)}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-base font-bold text-white shadow-sm transition active:scale-95 touch-manipulation ${
                  speakingKey === `letter-${selectedLetter.id}`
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
                onClick={() => speakLetter(selectedLetter)}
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
