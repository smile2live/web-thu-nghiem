"use client";

import { useCallback, useState } from "react";
import { RUSSIAN_ALPHABET, RussianLetter } from "@/data/alphabet";
import { VOCAB_A1, RussianVocabCard } from "@/data/vocabA1";
import { stripStress } from "@/lib/speech";
import {
  recordStudyActivity,
  STORAGE_KEYS,
  useLocalStorageValue,
} from "@/lib/storage";
import { SpeakerIcon } from "./Icons";

export type QuizModeKey =
  | "cyrillic-recognition"
  | "letter-listening"
  | "vocab-listening";

type BestScores = Record<QuizModeKey, number>;

const DEFAULT_BEST_SCORES: BestScores = {
  "cyrillic-recognition": 0,
  "letter-listening": 0,
  "vocab-listening": 0,
};

type QuizQuestion =
  | {
      kind: "letter";
      mode: "cyrillic-recognition" | "letter-listening";
      target: RussianLetter;
      options: RussianLetter[];
    }
  | {
      kind: "vocab";
      mode: "vocab-listening";
      target: RussianVocabCard;
      options: RussianVocabCard[];
    };

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createQuizQuestion(
  mode: QuizModeKey,
  excludeId?: number
): QuizQuestion {
  if (mode === "vocab-listening") {
    const pool =
      excludeId !== undefined
        ? VOCAB_A1.filter((item) => item.id !== excludeId)
        : VOCAB_A1;
    const target = pool[Math.floor(Math.random() * pool.length)];
    const distractors = shuffleArray(
      VOCAB_A1.filter(
        (item) => item.id !== target.id && item.meaningVi !== target.meaningVi
      )
    ).slice(0, 3);
    return {
      kind: "vocab",
      mode: "vocab-listening",
      target,
      options: shuffleArray([target, ...distractors]),
    };
  }

  const pool =
    excludeId !== undefined
      ? RUSSIAN_ALPHABET.filter((item) => item.id !== excludeId)
      : RUSSIAN_ALPHABET;
  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = shuffleArray(
    RUSSIAN_ALPHABET.filter(
      (item) => item.id !== target.id && item.latin !== target.latin
    )
  ).slice(0, 3);
  return {
    kind: "letter",
    mode,
    target,
    options: shuffleArray([target, ...distractors]),
  };
}

interface QuizTabProps {
  onSpeakRussian: (cleanText: string, speechKey: string) => void;
  initialMode?: QuizModeKey;
}

export function QuizTab({
  onSpeakRussian,
  initialMode = "cyrillic-recognition",
}: QuizTabProps) {
  const [bestScores, setBestScores] = useLocalStorageValue<BestScores>(
    STORAGE_KEYS.quizBestScores,
    DEFAULT_BEST_SCORES
  );
  const [quizMode, setQuizMode] = useState<QuizModeKey>(initialMode);
  const [quizQuestion, setQuizQuestion] = useState<QuizQuestion>(() =>
    createQuizQuestion(initialMode)
  );
  const [selectedOptionId, setSelectedOptionId] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [streak, setStreak] = useState(0);

  const speakQuestionTarget = useCallback(
    (q: QuizQuestion) => {
      if (q.kind === "vocab") {
        onSpeakRussian(
          stripStress(q.target.wordWithStress),
          `quiz-vocab-${q.target.id}`
        );
      } else {
        onSpeakRussian(
          stripStress(q.target.speechText),
          `quiz-letter-${q.target.id}`
        );
      }
    },
    [onSpeakRussian]
  );

  const startNextQuestion = useCallback(
    (modeOverride?: QuizModeKey, excludeId?: number) => {
      const nextMode = modeOverride ?? quizMode;
      const nextQuestion = createQuizQuestion(nextMode, excludeId);
      setQuizQuestion(nextQuestion);
      setSelectedOptionId(null);
      if (nextMode === "letter-listening" || nextMode === "vocab-listening") {
        speakQuestionTarget(nextQuestion);
      }
    },
    [quizMode, speakQuestionTarget]
  );

  const handleSelectMode = (mode: QuizModeKey) => {
    setQuizMode(mode);
    setScore(0);
    setTotalAnswered(0);
    setStreak(0);
    startNextQuestion(mode);
  };

  const handleResetRun = () => {
    setScore(0);
    setTotalAnswered(0);
    setStreak(0);
    startNextQuestion(quizMode);
  };

  const handleAnswer = (optionId: number) => {
    if (selectedOptionId !== null) return;
    setSelectedOptionId(optionId);
    setTotalAnswered((prev) => prev + 1);

    const isRight = optionId === quizQuestion.target.id;
    recordStudyActivity();
    if (isRight) {
      const nextScore = score + 1;
      setScore(nextScore);
      setStreak((prev) => prev + 1);
      setBestScores((prev) => {
        const currentBest = prev[quizMode] ?? 0;
        if (nextScore > currentBest) {
          return { ...prev, [quizMode]: nextScore };
        }
        return prev;
      });
    } else {
      setStreak(0);
    }

    speakQuestionTarget(quizQuestion);
  };

  const accuracy =
    totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;
  const currentBestScore = bestScores[quizMode] ?? 0;

  return (
    <main className="mx-auto max-w-2xl space-y-5">
      {/* Scoreboard */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Điểm hiện tại
          </div>
          <div className="mt-1 text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            {score}/{totalAnswered}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Kỷ lục chế độ
          </div>
          <div className="mt-1 text-2xl font-bold text-violet-600 dark:text-violet-400">
            {currentBestScore}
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
            {streak}
          </div>
        </div>
      </div>

      {/* Mode Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto sm:flex-wrap sm:overflow-visible">
          {(
            [
              {
                key: "cyrillic-recognition",
                label: "1. Nhận diện chữ cái Kirin",
              },
              {
                key: "letter-listening",
                label: "2. Luyện nghe Chữ cái",
              },
              {
                key: "vocab-listening",
                label: "3. Luyện nghe Từ vựng A1",
              },
            ] as const
          ).map((mode) => (
            <button
              key={mode.key}
              type="button"
              onClick={() => handleSelectMode(mode.key)}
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
          onClick={handleResetRun}
          className="rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 active:scale-95 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer touch-manipulation"
        >
          Làm mới lượt
        </button>
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-col items-center text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {quizQuestion.mode === "cyrillic-recognition" &&
              "Chữ cái Kirin này đọc theo Latinh là gì?"}
            {quizQuestion.mode === "letter-listening" &&
              "Nghe phát âm tiếng Nga và chọn đúng mặt chữ Kirin"}
            {quizQuestion.mode === "vocab-listening" &&
              "Nghe phát âm từ vựng A1 và chọn nghĩa tiếng Việt đúng"}
          </span>

          <div className="my-6 flex flex-col items-center gap-3">
            {quizQuestion.kind === "letter" &&
              quizQuestion.mode === "cyrillic-recognition" && (
                <div className="flex items-baseline gap-3">
                  <span className="text-7xl font-bold tracking-tight">
                    {quizQuestion.target.upper}
                  </span>
                  <span className="text-6xl font-medium text-slate-500 dark:text-slate-400">
                    {quizQuestion.target.lower}
                  </span>
                </div>
              )}

            {(quizQuestion.mode === "letter-listening" ||
              quizQuestion.mode === "vocab-listening") && (
              <button
                type="button"
                onClick={() => speakQuestionTarget(quizQuestion)}
                className="flex h-24 w-24 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg transition hover:bg-indigo-500 active:scale-95 cursor-pointer touch-manipulation"
                aria-label="Phát âm thanh câu hỏi"
              >
                <SpeakerIcon className="h-10 w-10" />
              </button>
            )}

            <button
              type="button"
              onClick={() => speakQuestionTarget(quizQuestion)}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 active:scale-95 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer touch-manipulation"
            >
              <SpeakerIcon className="h-3.5 w-3.5" />
              Nghe phát âm (ru-RU)
            </button>
          </div>
        </div>

        {/* Options */}
        <div
          className={`grid gap-3 ${
            quizQuestion.kind === "vocab"
              ? "grid-cols-1 sm:grid-cols-2"
              : "grid-cols-2"
          }`}
        >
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
                  "border-slate-200 bg-slate-50 opacity-55 dark:border-slate-800 dark:bg-slate-900";
              }
            }

            if (quizQuestion.kind === "vocab") {
              const vocabOption = option as RussianVocabCard;
              return (
                <button
                  key={vocabOption.id}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleAnswer(vocabOption.id)}
                  className={`flex flex-col items-center justify-center rounded-2xl border-2 px-4 py-4 text-center transition active:scale-95 cursor-pointer touch-manipulation disabled:cursor-default disabled:active:scale-100 ${buttonStyle}`}
                >
                  <span className="text-base font-bold">
                    {vocabOption.meaningVi}
                  </span>
                  {isAnswered && (
                    <span className="mt-1 text-xs font-medium opacity-85">
                      {vocabOption.wordWithStress} • {vocabOption.transliteration}
                    </span>
                  )}
                </button>
              );
            }

            const letterOption = option as RussianLetter;
            return (
              <button
                key={letterOption.id}
                type="button"
                disabled={isAnswered}
                onClick={() => handleAnswer(letterOption.id)}
                className={`flex flex-col items-center justify-center rounded-2xl border-2 px-4 py-5 transition active:scale-95 cursor-pointer touch-manipulation disabled:cursor-default disabled:active:scale-100 ${buttonStyle}`}
              >
                {quizQuestion.mode === "cyrillic-recognition" ? (
                  <span className="font-mono text-xl font-bold">
                    {letterOption.latin}
                  </span>
                ) : (
                  <span className="text-3xl font-bold">
                    {letterOption.upper} {letterOption.lower}
                  </span>
                )}
                {isAnswered && (
                  <span className="mt-1 text-xs font-medium opacity-80">
                    {letterOption.upper}
                    {letterOption.lower} • {letterOption.latin}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Result & Reveal */}
        {selectedOptionId !== null && (
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70 sm:flex-row sm:items-center">
            <div className="space-y-1 text-sm">
              {quizQuestion.kind === "vocab" ? (
                <>
                  <p
                    className={`font-semibold ${
                      selectedOptionId === quizQuestion.target.id
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {selectedOptionId === quizQuestion.target.id
                      ? "Chính xác!"
                      : "Chưa đúng."}{" "}
                    Từ tiếng Nga:{" "}
                    <span className="text-base font-bold text-slate-900 dark:text-white">
                      {quizQuestion.target.wordWithStress}
                    </span>
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-mono">{quizQuestion.target.transliteration}</span> —{" "}
                    {quizQuestion.target.meaningVi} ({quizQuestion.target.grammarMeta})
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Ví dụ: {quizQuestion.target.exampleRu} — {quizQuestion.target.exampleVi}
                  </p>
                </>
              ) : (
                <p
                  className={`font-semibold ${
                    selectedOptionId === quizQuestion.target.id
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {selectedOptionId === quizQuestion.target.id
                    ? "Chính xác!"
                    : "Chưa đúng."}{" "}
                  {quizQuestion.target.upper} {quizQuestion.target.lower} đọc là{" "}
                  <span className="font-mono">{quizQuestion.target.latin}</span> (
                  {quizQuestion.target.viHint}).
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                startNextQuestion(quizMode, quizQuestion.target.id)
              }
              className="w-full shrink-0 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-95 sm:w-auto cursor-pointer touch-manipulation"
            >
              Câu tiếp theo →
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
