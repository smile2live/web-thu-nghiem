"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  RussianSentenceExercise,
  SENTENCES_A1,
  SENTENCE_LEVELS,
  SentenceLevel,
} from "@/data/sentencesA1";
import { stripStress } from "@/lib/speech";
import {
  recordStudyActivity,
  STORAGE_KEYS,
  useLocalStorageValue,
} from "@/lib/storage";
import { CheckIcon, SpeakerIcon } from "./Icons";

export type SentenceLevelFilter = "all" | SentenceLevel;
export type SentenceStatusFilter = "all" | "unmastered";

interface SentenceBuilderTabProps {
  onSpeakRussian: (cleanText: string, speechKey: string) => void;
  speakingKey: string | null;
  initialLevelFilter?: SentenceLevelFilter;
  initialStatusFilter?: SentenceStatusFilter;
  initialExerciseId?: number;
}

interface TokenItem {
  uid: string;
  text: string;
}

interface CheckFeedback {
  isCorrect: boolean;
  message: string;
  firstMismatchIndex: number | null;
  revealedAnswer: boolean;
}

const EMPTY_IDS: number[] = [];

const LEVEL_BADGE_CLASSES: Record<SentenceLevel, string> = {
  "Cơ bản":
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  "Chia động từ & Sở hữu":
    "bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
  "Số đếm & Biến cách":
    "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
};

function shuffleTokens(exercise: RussianSentenceExercise): TokenItem[] {
  const combined = [...exercise.correctTokens, ...exercise.distractors].map(
    (text, idx) => ({
      uid: `${exercise.id}-${idx}-${text}`,
      text,
    })
  );
  for (let i = combined.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [combined[i], combined[j]] = [combined[j], combined[i]];
  }
  return combined;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export function SentenceBuilderTab({
  onSpeakRussian,
  speakingKey,
  initialLevelFilter = "all",
  initialStatusFilter = "all",
  initialExerciseId,
}: SentenceBuilderTabProps) {
  const [masteredIds, setMasteredIds] = useLocalStorageValue<number[]>(
    STORAGE_KEYS.sentencesMastered,
    EMPTY_IDS
  );
  const [levelFilter, setLevelFilter] =
    useState<SentenceLevelFilter>(initialLevelFilter);
  const [statusFilter, setStatusFilter] =
    useState<SentenceStatusFilter>(initialStatusFilter);
  const [currentIndex, setCurrentIndex] = useState(() => {
    if (initialExerciseId === undefined) return 0;
    const initialSet = new Set(
      typeof window !== "undefined"
        ? (() => {
            try {
              const raw = window.localStorage.getItem(
                STORAGE_KEYS.sentencesMastered
              );
              return raw ? (JSON.parse(raw) as number[]) : [];
            } catch {
              return [];
            }
          })()
        : []
    );
    const list = SENTENCES_A1.filter((ex) => {
      const matchesLevel =
        initialLevelFilter === "all" || ex.level === initialLevelFilter;
      const matchesStatus =
        initialStatusFilter === "all" || !initialSet.has(ex.id);
      return matchesLevel && matchesStatus;
    });
    const idx = list.findIndex((ex) => ex.id === initialExerciseId);
    return idx >= 0 ? idx : 0;
  });
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const [bankState, setBankState] = useState<{
    exerciseId: number;
    tokens: TokenItem[];
  }>(() => {
    const startExercise =
      (initialExerciseId !== undefined
        ? SENTENCES_A1.find((ex) => ex.id === initialExerciseId)
        : undefined) ?? SENTENCES_A1[0];
    return {
      exerciseId: startExercise.id,
      tokens: shuffleTokens(startExercise),
    };
  });

  const [selectedUids, setSelectedUids] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<CheckFeedback | null>(null);

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);

  const filteredExercises = useMemo(() => {
    return SENTENCES_A1.filter((ex) => {
      const matchesLevel = levelFilter === "all" || ex.level === levelFilter;
      const matchesStatus =
        statusFilter === "all" || !masteredSet.has(ex.id);
      return matchesLevel && matchesStatus;
    });
  }, [levelFilter, statusFilter, masteredSet]);

  const safeIndex =
    filteredExercises.length === 0
      ? 0
      : Math.min(currentIndex, filteredExercises.length - 1);
  const currentExercise = filteredExercises[safeIndex] ?? null;

  const activeBankTokens = useMemo(() => {
    if (!currentExercise) return [];
    if (bankState.exerciseId === currentExercise.id) {
      return bankState.tokens;
    }
    // Fallback deterministic order if bankState hasn't been synchronized yet
    return [...currentExercise.correctTokens, ...currentExercise.distractors].map(
      (text, idx) => ({
        uid: `${currentExercise.id}-${idx}-${text}`,
        text,
      })
    );
  }, [bankState, currentExercise]);

  const selectedTokens = useMemo(() => {
    const tokenMap = new Map(activeBankTokens.map((t) => [t.uid, t]));
    return selectedUids
      .map((uid) => tokenMap.get(uid))
      .filter((item): item is TokenItem => Boolean(item));
  }, [activeBankTokens, selectedUids]);

  const selectedUidSet = useMemo(() => new Set(selectedUids), [selectedUids]);

  const loadExercise = useCallback((exercise: RussianSentenceExercise | null) => {
    setSelectedUids([]);
    setFeedback(null);
    if (exercise) {
      setBankState({
        exerciseId: exercise.id,
        tokens: shuffleTokens(exercise),
      });
    }
  }, []);

  const moveExercise = useCallback(
    (direction: -1 | 1) => {
      if (filteredExercises.length === 0) return;
      const nextIndex =
        (safeIndex + direction + filteredExercises.length) %
        filteredExercises.length;
      setCurrentIndex(nextIndex);
      loadExercise(filteredExercises[nextIndex]);
    },
    [filteredExercises, loadExercise, safeIndex]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (showResetConfirm || filteredExercises.length === 0) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (
        isEditableElement(event.target) ||
        isEditableElement(document.activeElement)
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveExercise(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveExercise(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filteredExercises.length, moveExercise, showResetConfirm]);

  const handleSelectToken = (uid: string) => {
    if (selectedUidSet.has(uid)) return;
    if (currentExercise && bankState.exerciseId !== currentExercise.id) {
      setBankState({
        exerciseId: currentExercise.id,
        tokens: activeBankTokens,
      });
    }
    setSelectedUids((prev) => [...prev, uid]);
    setFeedback(null);
  };

  const handleRemoveToken = (uid: string) => {
    setSelectedUids((prev) => prev.filter((id) => id !== uid));
    setFeedback(null);
  };

  const handleClearAnswer = () => {
    setSelectedUids([]);
    setFeedback(null);
  };

  const handleCheckAnswer = () => {
    if (!currentExercise) return;

    const chosen = selectedTokens.map((t) => t.text);
    const expected = currentExercise.correctTokens;

    if (chosen.length === 0) {
      setFeedback({
        isCorrect: false,
        message: "Hãy chọn các thẻ từ bên dưới để ghép thành câu tiếng Nga.",
        firstMismatchIndex: null,
        revealedAnswer: false,
      });
      return;
    }

    let firstMismatch: number | null = null;
    const minLen = Math.min(chosen.length, expected.length);
    for (let i = 0; i < minLen; i += 1) {
      if (chosen[i] !== expected[i]) {
        firstMismatch = i;
        break;
      }
    }

    if (firstMismatch === null && chosen.length === expected.length) {
      setFeedback({
        isCorrect: true,
        message: "Chính xác! Câu tiếng Nga hoàn chỉnh đã được phát âm.",
        firstMismatchIndex: null,
        revealedAnswer: false,
      });
      const isNewMastered = !masteredSet.has(currentExercise.id);
      setMasteredIds((prev) =>
        prev.includes(currentExercise.id) ? prev : [...prev, currentExercise.id]
      );
      if (isNewMastered) {
        recordStudyActivity();
      }
      onSpeakRussian(
        stripStress(expected.join(" ")),
        `sentence-correct-${currentExercise.id}`
      );
      return;
    }

    if (firstMismatch !== null) {
      setFeedback({
        isCorrect: false,
        message: `Chưa đúng ở vị trí #${firstMismatch + 1} ("${chosen[firstMismatch]}"). Hãy kiểm tra lại giống, ngôi động từ hoặc biến cách nhé!`,
        firstMismatchIndex: firstMismatch,
        revealedAnswer: false,
      });
    } else if (chosen.length < expected.length) {
      setFeedback({
        isCorrect: false,
        message: `Câu vẫn còn thiếu ${expected.length - chosen.length} từ nữa. Hãy chọn thêm từ phù hợp!`,
        firstMismatchIndex: null,
        revealedAnswer: false,
      });
    } else {
      setFeedback({
        isCorrect: false,
        message: `Câu đang dư ${chosen.length - expected.length} từ gây nhiễu ở cuối. Hãy chạm vào thẻ thừa để bỏ ra!`,
        firstMismatchIndex: expected.length,
        revealedAnswer: false,
      });
    }
  };

  const handleRevealAnswer = () => {
    if (!currentExercise) return;
    setFeedback({
      isCorrect: false,
      message: `Đáp án đúng: ${currentExercise.correctTokens.join(" ")}`,
      firstMismatchIndex: null,
      revealedAnswer: true,
    });
    onSpeakRussian(
      stripStress(currentExercise.correctTokens.join(" ")),
      `sentence-reveal-${currentExercise.id}`
    );
  };

  const masteredCount = masteredIds.filter((id) =>
    SENTENCES_A1.some((s) => s.id === id)
  ).length;
  const progressPercent = Math.round(
    (masteredCount / SENTENCES_A1.length) * 100
  );

  return (
    <main className="mx-auto max-w-3xl space-y-5">
      {/* Progress & Filter Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              Tiến độ Ghép câu A1: {masteredCount} / {SENTENCES_A1.length} câu đã hoàn thành ({progressPercent}%)
            </div>
            <div className="mt-1 hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
              Phím tắt:{" "}
              <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">
                ←
              </kbd>{" "}
              <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">
                →
              </kbd>{" "}
              chuyển câu
            </div>
          </div>

          <div className="flex items-center gap-2">
            {(
              [
                { key: "all", label: "Tất cả" },
                {
                  key: "unmastered",
                  label: `Chưa xong (${SENTENCES_A1.length - masteredCount})`,
                },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setStatusFilter(item.key);
                  setCurrentIndex(0);
                  const nextList = SENTENCES_A1.filter((ex) => {
                    const matchesLevel =
                      levelFilter === "all" || ex.level === levelFilter;
                    const matchesStatus =
                      item.key === "all" || !masteredSet.has(ex.id);
                    return matchesLevel && matchesStatus;
                  });
                  loadExercise(nextList[0] ?? null);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
                  statusFilter === item.key
                    ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                {item.label}
              </button>
            ))}

            {masteredCount > 0 && (
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="rounded-xl px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 active:scale-95 dark:text-rose-400 dark:hover:bg-rose-950/40 cursor-pointer touch-manipulation"
              >
                Đặt lại
              </button>
            )}
          </div>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {showResetConfirm && (
          <div
            role="alertdialog"
            aria-label="Xác nhận đặt lại tiến độ ghép câu"
            className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs dark:border-rose-900/60 dark:bg-rose-950/40"
          >
            <span className="font-medium text-rose-800 dark:text-rose-200">
              Xóa toàn bộ tiến độ đã hoàn thành của 30 câu ghép?
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="rounded-lg bg-white px-3 py-1 font-semibold text-slate-700 shadow-xs hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  setMasteredIds([]);
                  setCurrentIndex(0);
                  setShowResetConfirm(false);
                  loadExercise(SENTENCES_A1[0]);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1 font-semibold text-white hover:bg-rose-500 cursor-pointer"
              >
                Xác nhận đặt lại
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Level Filter Pills */}
      <section className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
          <button
            type="button"
            onClick={() => {
              setLevelFilter("all");
              setCurrentIndex(0);
              const nextList = SENTENCES_A1.filter(
                (ex) => statusFilter === "all" || !masteredSet.has(ex.id)
              );
              loadExercise(nextList[0] ?? null);
            }}
            className={`shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
              levelFilter === "all"
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            Tất cả (30)
          </button>
          {SENTENCE_LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                setCurrentIndex(0);
                const nextList = SENTENCES_A1.filter(
                  (ex) =>
                    ex.level === lvl &&
                    (statusFilter === "all" || !masteredSet.has(ex.id))
                );
                loadExercise(nextList[0] ?? null);
              }}
              className={`shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
                levelFilter === lvl
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </section>

      {/* Exercise Card */}
      {!currentExercise ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
            Bạn đã hoàn thành toàn bộ câu trong bộ lọc này!
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Chuyển sang chế độ &ldquo;Tất cả&rdquo; để luyện ghép lại cả 30 câu A1.
          </p>
          <button
            type="button"
            onClick={() => {
              setLevelFilter("all");
              setStatusFilter("all");
              setCurrentIndex(0);
              loadExercise(SENTENCES_A1[0]);
            }}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 cursor-pointer"
          >
            Xem tất cả 30 câu
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
            {/* Prompt Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                    LEVEL_BADGE_CLASSES[currentExercise.level]
                  }`}
                >
                  {currentExercise.level}
                </span>
                {masteredSet.has(currentExercise.id) && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                    <CheckIcon className="h-3.5 w-3.5" />
                    Đã hoàn thành
                  </span>
                )}
              </div>
              <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                #{String(currentExercise.id).padStart(2, "0")} •{" "}
                {safeIndex + 1}/{filteredExercises.length}
              </span>
            </div>

            <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Ghép sang tiếng Nga
                </div>
                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                  {currentExercise.meaningVi}
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSpeakRussian(
                    stripStress(currentExercise.correctTokens.join(" ")),
                    `sentence-hint-${currentExercise.id}`
                  )
                }
                className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
                  speakingKey === `sentence-hint-${currentExercise.id}`
                    ? "border-indigo-500 bg-indigo-600 text-white"
                    : "border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
                }`}
              >
                <SpeakerIcon className="h-4 w-4" />
                Gợi ý nghe trước
              </button>
            </div>

            {/* Answer Zone */}
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Câu của bạn (chạm vào từ để trả lại):</span>
                <span>
                  {selectedTokens.length} / {currentExercise.correctTokens.length} từ
                </span>
              </div>
              <div
                aria-label="Khu vực lắp ghép câu"
                className={`flex min-h-[84px] flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-3.5 transition ${
                  feedback?.isCorrect
                    ? "border-emerald-400 bg-emerald-50/60 dark:border-emerald-600 dark:bg-emerald-950/20"
                    : feedback && !feedback.isCorrect
                    ? "border-rose-300 bg-rose-50/40 dark:border-rose-800 dark:bg-rose-950/20"
                    : "border-slate-300 bg-slate-50/80 dark:border-slate-700 dark:bg-slate-800/40"
                }`}
              >
                {selectedTokens.length === 0 ? (
                  <span className="mx-auto text-sm text-slate-400 dark:text-slate-500">
                    Chạm vào các thẻ từ bên dưới để xếp thành câu đúng...
                  </span>
                ) : (
                  selectedTokens.map((token, idx) => {
                    const isMismatched =
                      feedback &&
                      !feedback.isCorrect &&
                      feedback.firstMismatchIndex !== null &&
                      idx >= feedback.firstMismatchIndex;

                    return (
                      <button
                        key={token.uid}
                        type="button"
                        onClick={() => handleRemoveToken(token.uid)}
                        className={`min-h-[44px] rounded-xl border px-4 py-2 text-base font-bold shadow-xs transition active:scale-95 cursor-pointer touch-manipulation ${
                          feedback?.isCorrect
                            ? "border-emerald-500 bg-white text-emerald-700 dark:bg-slate-900 dark:text-emerald-300"
                            : isMismatched
                            ? "border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200"
                            : "border-indigo-300 bg-white text-slate-900 hover:border-rose-300 hover:bg-rose-50/50 dark:border-indigo-700 dark:bg-slate-900 dark:text-white"
                        }`}
                      >
                        {token.text}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Word Bank */}
            <div className="mt-5">
              <div className="mb-2 text-xs text-slate-500 dark:text-slate-400">
                Kho thẻ từ (gồm cả từ gây nhiễu):
              </div>
              <div className="flex flex-wrap gap-2.5">
                {activeBankTokens.map((token) => {
                  const isUsed = selectedUidSet.has(token.uid);
                  return (
                    <button
                      key={token.uid}
                      type="button"
                      disabled={isUsed}
                      onClick={() => handleSelectToken(token.uid)}
                      className={`min-h-[46px] rounded-xl border-2 px-4 py-2.5 text-base font-bold transition active:scale-95 touch-manipulation ${
                        isUsed
                          ? "cursor-default border-dashed border-slate-200 bg-slate-100 text-transparent select-none dark:border-slate-800 dark:bg-slate-800/40"
                          : "cursor-pointer border-slate-200 bg-white text-slate-900 shadow-xs hover:border-indigo-400 hover:bg-indigo-50/60 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-indigo-500 dark:hover:bg-indigo-950/40"
                      }`}
                    >
                      {token.text}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleClearAnswer}
                  disabled={selectedTokens.length === 0 && !feedback}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer touch-manipulation disabled:cursor-default"
                >
                  Xóa làm lại
                </button>
                {feedback && !feedback.isCorrect && !feedback.revealedAnswer && (
                  <button
                    type="button"
                    onClick={handleRevealAnswer}
                    className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-800 transition hover:bg-amber-100 active:scale-95 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-200 cursor-pointer touch-manipulation"
                  >
                    Xem đáp án
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleCheckAnswer}
                className="w-full rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 active:scale-95 sm:w-auto cursor-pointer touch-manipulation"
              >
                Kiểm tra đáp án
              </button>
            </div>

            {/* Feedback & Grammar Explanation */}
            {feedback && (
              <div
                className={`mt-5 space-y-2.5 rounded-2xl border p-4 text-sm ${
                  feedback.isCorrect
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
                    : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold">{feedback.message}</p>
                  {(feedback.isCorrect || feedback.revealedAnswer) && (
                    <button
                      type="button"
                      onClick={() =>
                        onSpeakRussian(
                          stripStress(currentExercise.correctTokens.join(" ")),
                          `sentence-replay-${currentExercise.id}`
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-xs transition hover:bg-white active:scale-95 dark:bg-slate-900 dark:text-slate-100 cursor-pointer touch-manipulation"
                    >
                      <SpeakerIcon className="h-3.5 w-3.5" />
                      Nghe lại cả câu
                    </button>
                  )}
                </div>

                {(feedback.isCorrect || feedback.revealedAnswer) && (
                  <p className="text-xs leading-relaxed opacity-90 sm:text-sm">
                    <span className="font-bold">Giải thích ngữ pháp: </span>
                    {currentExercise.explanation}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Prev / Next Exercise Navigation */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => moveExercise(-1)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer touch-manipulation"
            >
              ← Câu trước
            </button>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Câu {safeIndex + 1} / {filteredExercises.length}
            </span>
            <button
              type="button"
              onClick={() => moveExercise(1)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer touch-manipulation"
            >
              Câu tiếp →
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
