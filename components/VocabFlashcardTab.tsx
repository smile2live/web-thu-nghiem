"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { VOCAB_A1, VOCAB_A1_TOPICS } from "@/data/vocabA1";
import { stripStress } from "@/lib/speech";
import {
  recordStudyActivity,
  STORAGE_KEYS,
  useLocalStorageValue,
} from "@/lib/storage";
import { CheckIcon, FlipIcon, SpeakerIcon } from "./Icons";

export type VocabTopicFilter = "all" | (typeof VOCAB_A1_TOPICS)[number];
export type VocabMasteryFilter = "all" | "unmastered";

interface VocabFlashcardTabProps {
  onSpeakRussian: (cleanText: string, speechKey: string) => void;
  speakingKey: string | null;
  initialTopicFilter?: VocabTopicFilter;
  initialMasteryFilter?: VocabMasteryFilter;
  initialCardId?: number;
}

const EMPTY_IDS: number[] = [];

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

export function VocabFlashcardTab({
  onSpeakRussian,
  speakingKey,
  initialTopicFilter = "all",
  initialMasteryFilter = "all",
  initialCardId,
}: VocabFlashcardTabProps) {
  const [masteredIds, setMasteredIds] = useLocalStorageValue<number[]>(
    STORAGE_KEYS.vocabMastered,
    EMPTY_IDS
  );
  const [topicFilter, setTopicFilter] =
    useState<VocabTopicFilter>(initialTopicFilter);
  const [masteryFilter, setMasteryFilter] =
    useState<VocabMasteryFilter>(initialMasteryFilter);
  const [currentIndex, setCurrentIndex] = useState(() => {
    if (initialCardId === undefined) return 0;
    const initialSet = new Set(
      typeof window !== "undefined"
        ? (() => {
            try {
              const raw = window.localStorage.getItem(STORAGE_KEYS.vocabMastered);
              return raw ? (JSON.parse(raw) as number[]) : [];
            } catch {
              return [];
            }
          })()
        : []
    );
    const list = VOCAB_A1.filter((card) => {
      const matchesTopic =
        initialTopicFilter === "all" || card.topic === initialTopicFilter;
      const matchesMastery =
        initialMasteryFilter === "all" || !initialSet.has(card.id);
      return matchesTopic && matchesMastery;
    });
    const idx = list.findIndex((c) => c.id === initialCardId);
    return idx >= 0 ? idx : 0;
  });
  const [isFlipped, setIsFlipped] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);

  const filteredCards = useMemo(() => {
    return VOCAB_A1.filter((card) => {
      const matchesTopic =
        topicFilter === "all" || card.topic === topicFilter;
      const matchesMastery =
        masteryFilter === "all" || !masteredSet.has(card.id);
      return matchesTopic && matchesMastery;
    });
  }, [topicFilter, masteryFilter, masteredSet]);

  const safeIndex =
    filteredCards.length === 0
      ? 0
      : Math.min(currentIndex, filteredCards.length - 1);
  const currentCard = filteredCards[safeIndex] ?? null;

  const moveCard = useCallback(
    (direction: -1 | 1) => {
      if (filteredCards.length === 0) return;
      setIsFlipped(false);
      setCurrentIndex(
        (prev) =>
          (Math.min(prev, filteredCards.length - 1) +
            direction +
            filteredCards.length) %
          filteredCards.length
      );
    },
    [filteredCards.length]
  );

  const toggleMastered = useCallback(
    (cardId: number) => {
      const isAdding = !masteredSet.has(cardId);
      setMasteredIds((prev) =>
        prev.includes(cardId)
          ? prev.filter((id) => id !== cardId)
          : [...prev, cardId]
      );
      if (isAdding) {
        recordStudyActivity();
      }
    },
    [masteredSet, setMasteredIds]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (showResetConfirm || filteredCards.length === 0) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableElement(event.target) || isEditableElement(document.activeElement)) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveCard(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveCard(1);
      } else if (event.code === "Space" || event.key === " ") {
        event.preventDefault();
        if (
          document.activeElement instanceof HTMLElement &&
          document.activeElement.tagName === "BUTTON" &&
          document.activeElement.dataset.flipCard !== "true"
        ) {
          document.activeElement.blur();
        }
        if (!event.repeat) {
          setIsFlipped((prev) => !prev);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filteredCards.length, moveCard, showResetConfirm]);

  const masteredCount = masteredIds.filter((id) =>
    VOCAB_A1.some((c) => c.id === id)
  ).length;
  const progressPercent = Math.round((masteredCount / VOCAB_A1.length) * 100);

  return (
    <main className="mx-auto max-w-3xl space-y-5">
      {/* Progress Bar & Mastery Controls */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              Tiến độ ТРКИ-A1: {masteredCount} / {VOCAB_A1.length} thẻ đã thuộc ({progressPercent}%)
            </div>
            <div className="mt-1 hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
              Phím tắt: <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">Space</kbd> lật thẻ
              {" • "}
              <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">←</kbd>{" "}
              <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">→</kbd> chuyển thẻ
            </div>
          </div>

          <div className="flex items-center gap-2">
            {(
              [
                { key: "all", label: "Tất cả" },
                { key: "unmastered", label: `Chưa thuộc (${VOCAB_A1.length - masteredCount})` },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setMasteryFilter(item.key);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
                  masteryFilter === item.key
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
            aria-label="Xác nhận đặt lại tiến độ từ vựng"
            className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs dark:border-rose-900/60 dark:bg-rose-950/40"
          >
            <span className="font-medium text-rose-800 dark:text-rose-200">
              Xóa toàn bộ tiến độ đã thuộc của {VOCAB_A1.length} thẻ A1?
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
                  setIsFlipped(false);
                  setShowResetConfirm(false);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1 font-semibold text-white hover:bg-rose-500 cursor-pointer"
              >
                Xác nhận đặt lại
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Topic Filter Pills (Horizontal Scroll on Mobile) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
          <button
            type="button"
            onClick={() => {
              setTopicFilter("all");
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
              topicFilter === "all"
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            Tất cả ({VOCAB_A1.length})
          </button>
          {VOCAB_A1_TOPICS.map((topic, idx) => (
            <button
              key={topic}
              type="button"
              onClick={() => {
                setTopicFilter(topic);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
                topicFilter === topic
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {idx + 1}. {topic}
            </button>
          ))}
        </div>
      </section>

      {/* 3D Flashcard Area */}
      {!currentCard ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
            Bạn đã thuộc hết tất cả thẻ trong bộ lọc này!
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Chuyển sang chế độ &ldquo;Tất cả&rdquo; để ôn lại toàn bộ {VOCAB_A1.length} thẻ A1.
          </p>
          <button
            type="button"
            onClick={() => {
              setMasteryFilter("all");
              setTopicFilter("all");
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 cursor-pointer"
          >
            Xem tất cả {VOCAB_A1.length} thẻ
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="perspective-1200">
            <div
              role="button"
              tabIndex={0}
              data-flip-card="true"
              aria-label={`Thẻ từ vựng ${currentCard.wordWithStress}. Chạm hoặc nhấn Space để lật thẻ`}
              onClick={() => setIsFlipped((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              className={`preserve-3d relative min-h-[380px] w-full cursor-pointer select-none transition-transform duration-500 ease-out sm:min-h-[410px] touch-manipulation ${
                isFlipped ? "rotate-y-180" : ""
              }`}
            >
              {/* Front Face */}
              <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
                      {currentCard.level}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {currentCard.topic}
                    </span>
                    {masteredSet.has(currentCard.id) && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                        <CheckIcon className="h-3.5 w-3.5" />
                        Đã thuộc
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                    #{String(currentCard.id).padStart(2, "0")} • {safeIndex + 1}/{filteredCards.length}
                  </span>
                </div>

                <div className="my-auto flex flex-col items-center py-6 text-center">
                  <div className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                    {currentCard.wordWithStress}
                  </div>
                  <div className="mt-4 rounded-2xl bg-slate-100 px-4 py-1.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300 sm:text-sm">
                    {currentCard.grammarMeta}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeakRussian(
                        stripStress(currentCard.wordWithStress),
                        `vocab-word-${currentCard.id}`
                      );
                    }}
                    className={`mt-6 inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-semibold shadow-sm transition active:scale-95 cursor-pointer touch-manipulation ${
                      speakingKey === `vocab-word-${currentCard.id}`
                        ? "bg-indigo-500 text-white ring-4 ring-indigo-500/25"
                        : "bg-indigo-600 text-white hover:bg-indigo-500"
                    }`}
                  >
                    <SpeakerIcon className="h-4 w-4" />
                    Phát âm từ (ru-RU)
                  </button>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                  <FlipIcon className="h-3.5 w-3.5" />
                  <span>Chạm vào thẻ hoặc nhấn Space để xem nghĩa & ví dụ</span>
                </div>
              </div>

              {/* Back Face */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-3xl border-2 border-indigo-300 bg-gradient-to-br from-white via-indigo-50/40 to-white p-6 shadow-md dark:border-indigo-700 dark:from-slate-900 dark:via-indigo-950/30 dark:to-slate-900 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {currentCard.wordWithStress}
                    </span>
                    {masteredSet.has(currentCard.id) && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                        <CheckIcon className="h-3.5 w-3.5" />
                        Đã thuộc
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
                    <FlipIcon className="h-3.5 w-3.5" />
                    Lật lại
                  </span>
                </div>

                <div className="my-4 space-y-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Nghĩa tiếng Việt
                    </div>
                    <div className="mt-1 text-2xl font-bold text-indigo-700 dark:text-indigo-300 sm:text-3xl">
                      {currentCard.meaningVi}
                    </div>
                    <div className="mt-1.5 font-mono text-sm font-medium text-slate-700 dark:text-slate-300">
                      Phiên âm: {currentCard.transliteration}
                    </div>
                  </div>

                  {/* Bilingual Example Box */}
                  <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 dark:border-slate-700/80 dark:bg-slate-800/70">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          Ví dụ trong câu
                        </div>
                        <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                          {currentCard.exampleRu}
                        </p>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                          {currentCard.exampleVi}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSpeakRussian(
                            stripStress(currentCard.exampleRu),
                            `vocab-ex-${currentCard.id}`
                          );
                        }}
                        aria-label="Nghe câu ví dụ tiếng Nga"
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition active:scale-95 cursor-pointer touch-manipulation ${
                          speakingKey === `vocab-ex-${currentCard.id}`
                            ? "bg-indigo-600 text-white animate-pulse"
                            : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-950/70 dark:text-indigo-300 dark:hover:bg-indigo-900/70"
                        }`}
                      >
                        <SpeakerIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Grammar Note */}
                  {currentCard.grammarNote && (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-xs leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200 sm:text-sm">
                      <span className="font-bold">Lưu ý ngữ pháp: </span>
                      {currentCard.grammarNote}
                    </div>
                  )}
                </div>

                <div className="text-center text-xs text-slate-400 dark:text-slate-500">
                  {currentCard.grammarMeta}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation & Mastered Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => moveCard(-1)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer touch-manipulation"
              >
                ← Trước
              </button>
              <button
                type="button"
                onClick={() => moveCard(1)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer touch-manipulation"
              >
                Sau →
              </button>
            </div>

            <button
              type="button"
              onClick={() => toggleMastered(currentCard.id)}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-95 sm:flex-initial cursor-pointer touch-manipulation ${
                masteredSet.has(currentCard.id)
                  ? "bg-emerald-600 text-white hover:bg-emerald-500"
                  : "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
              }`}
            >
              <CheckIcon className="h-4 w-4" />
              {masteredSet.has(currentCard.id)
                ? "Đã thuộc thẻ này"
                : "Đánh dấu đã thuộc"}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
