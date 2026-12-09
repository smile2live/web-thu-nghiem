"use client";

import { useMemo, useState } from "react";
import { DIALOGUES_A1 } from "@/data/dialoguesA1";
import { stripStress } from "@/lib/speech";
import {
  recordStudyActivity,
  STORAGE_KEYS,
  useLocalStorageValue,
} from "@/lib/storage";
import { CheckIcon, SpeakerIcon } from "./Icons";

interface DialogueTabProps {
  onSpeakRussian: (cleanText: string, speechKey: string) => void;
  speakingKey: string | null;
  initialDialogueId?: number;
}

const EMPTY_IDS: number[] = [];

export function DialogueTab({
  onSpeakRussian,
  speakingKey,
  initialDialogueId,
}: DialogueTabProps) {
  const [masteredIds, setMasteredIds] = useLocalStorageValue<number[]>(
    STORAGE_KEYS.dialoguesMastered,
    EMPTY_IDS
  );
  const [selectedId, setSelectedId] = useState<number>(() => {
    if (
      initialDialogueId !== undefined &&
      DIALOGUES_A1.some((d) => d.id === initialDialogueId)
    ) {
      return initialDialogueId;
    }
    return DIALOGUES_A1[0].id;
  });
  const [rolePlayMode, setRolePlayMode] = useState(false);
  const [revealedLineKeys, setRevealedLineKeys] = useState<string[]>([]);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);
  const revealedSet = useMemo(
    () => new Set(revealedLineKeys),
    [revealedLineKeys]
  );

  const activeDialogue = useMemo(
    () =>
      DIALOGUES_A1.find((d) => d.id === selectedId) ?? DIALOGUES_A1[0],
    [selectedId]
  );

  const masteredCount = masteredIds.filter((id) =>
    DIALOGUES_A1.some((d) => d.id === id)
  ).length;
  const progressPercent = Math.round(
    (masteredCount / DIALOGUES_A1.length) * 100
  );

  const handleSelectDialogue = (id: number) => {
    setSelectedId(id);
    setRevealedLineKeys([]);
  };

  const handleToggleMastered = (dialogueId: number) => {
    const isAdding = !masteredSet.has(dialogueId);
    setMasteredIds((prev) =>
      prev.includes(dialogueId)
        ? prev.filter((id) => id !== dialogueId)
        : [...prev, dialogueId]
    );
    if (isAdding) {
      recordStudyActivity();
    }
  };

  const handleToggleRolePlay = () => {
    setRolePlayMode((prev) => !prev);
    setRevealedLineKeys([]);
  };

  const handleRevealLine = (lineKey: string) => {
    setRevealedLineKeys((prev) =>
      prev.includes(lineKey) ? prev : [...prev, lineKey]
    );
  };

  return (
    <main className="mx-auto max-w-4xl space-y-5">
      {/* Progress Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            Tiến độ Hội thoại A1: {masteredCount} / {DIALOGUES_A1.length} tình huống đã luyện xong ({progressPercent}%)
          </div>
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
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {showResetConfirm && (
          <div
            role="alertdialog"
            aria-label="Xác nhận đặt lại tiến độ hội thoại"
            className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs dark:border-rose-900/60 dark:bg-rose-950/40"
          >
            <span className="font-medium text-rose-800 dark:text-rose-200">
              Xóa toàn bộ tiến độ đã luyện của 6 đoạn hội thoại A1?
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

      {/* 6 Situation Selector Cards */}
      <section aria-label="Chọn tình huống hội thoại">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {DIALOGUES_A1.map((dialogue) => {
            const isSelected = dialogue.id === activeDialogue.id;
            const isMastered = masteredSet.has(dialogue.id);

            return (
              <button
                key={dialogue.id}
                type="button"
                onClick={() => handleSelectDialogue(dialogue.id)}
                className={`relative flex flex-col justify-between rounded-2xl border p-3 text-left transition active:scale-95 cursor-pointer touch-manipulation ${
                  isSelected
                    ? "border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/20 dark:border-indigo-500 dark:bg-indigo-950/40"
                    : isMastered
                    ? "border-emerald-300/80 bg-white hover:border-emerald-400 dark:border-emerald-800/80 dark:bg-slate-900"
                    : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                    #{dialogue.id}
                  </span>
                  {isMastered && (
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white"
                      title="Đã luyện xong"
                    >
                      <CheckIcon className="h-3 w-3" />
                    </span>
                  )}
                </div>
                <div className="mt-2">
                  <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
                    {dialogue.titleRu}
                  </div>
                  <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {dialogue.titleVi}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Dialogue Workspace */}
      <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
        {/* Title & Role-Play Toggle */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
                Bài {activeDialogue.id}
              </span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {activeDialogue.titleRu} — {activeDialogue.titleVi}
              </h2>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {activeDialogue.contextVi}
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={rolePlayMode}
            onClick={handleToggleRolePlay}
            className={`inline-flex shrink-0 items-center gap-2.5 rounded-2xl border px-3.5 py-2 text-xs font-semibold transition active:scale-95 cursor-pointer touch-manipulation ${
              rolePlayMode
                ? "border-indigo-500 bg-indigo-600 text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                rolePlayMode ? "bg-emerald-300" : "bg-slate-400"
              }`}
              aria-hidden="true"
            />
            Chế độ Đóng vai (Ẩn lời thoại B)
          </button>
        </div>

        {/* Key Phrases & Grammar/Culture Tip */}
        <div className="grid gap-3.5 md:grid-cols-2">
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              Từ &amp; Cụm từ chìa khóa
            </h3>
            <ul className="mt-2.5 space-y-2">
              {activeDialogue.keyPhrases.map((phrase, idx) => {
                const phraseKey = `dlg-kp-${activeDialogue.id}-${idx}`;
                return (
                  <li
                    key={phraseKey}
                    className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 shadow-2xs dark:bg-slate-900/90"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {phrase.ruWithStress}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {phrase.vi}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onSpeakRussian(
                          stripStress(phrase.ruWithStress),
                          phraseKey
                        )
                      }
                      aria-label={`Nghe cụm từ ${phrase.ruWithStress}`}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition active:scale-95 cursor-pointer touch-manipulation ${
                        speakingKey === phraseKey
                          ? "bg-indigo-600 text-white animate-pulse"
                          : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300"
                      }`}
                    >
                      <SpeakerIcon className="h-4 w-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              Lưu ý ngữ điệu &amp; văn hóa
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-amber-950/90 dark:text-amber-100/90 sm:text-sm">
              {activeDialogue.grammarTipVi}
            </p>
          </div>
        </div>

        {/* Chat Bubbles */}
        <div className="space-y-3.5">
          {activeDialogue.lines.map((line, idx) => {
            const isB = line.speaker === "B";
            const lineKey = `dlg-${activeDialogue.id}-line-${idx}`;
            const isHidden = rolePlayMode && isB && !revealedSet.has(lineKey);

            return (
              <div
                key={lineKey}
                className={`flex ${isB ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`w-full max-w-xl rounded-2xl border p-4 shadow-2xs ${
                    isB
                      ? "border-indigo-200 bg-indigo-50/70 dark:border-indigo-800/80 dark:bg-indigo-950/35"
                      : "border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                        isB
                          ? "text-indigo-700 dark:text-indigo-300"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] text-white ${
                          isB ? "bg-indigo-600" : "bg-slate-600"
                        }`}
                      >
                        {line.speaker}
                      </span>
                      {line.roleName}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {isHidden && (
                        <button
                          type="button"
                          onClick={() => handleRevealLine(lineKey)}
                          className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 shadow-2xs transition hover:bg-indigo-50 active:scale-95 dark:bg-slate-900 dark:text-indigo-300 cursor-pointer touch-manipulation"
                        >
                          Hiện đáp án
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          onSpeakRussian(
                            stripStress(line.ruWithStress),
                            lineKey
                          )
                        }
                        aria-label={`Nghe lượt lời của ${line.roleName}`}
                        className={`flex h-8 w-8 items-center justify-center rounded-xl transition active:scale-95 cursor-pointer touch-manipulation ${
                          speakingKey === lineKey
                            ? "bg-indigo-600 text-white animate-pulse"
                            : "bg-white text-slate-600 shadow-2xs hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-300"
                        }`}
                      >
                        <SpeakerIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {isHidden ? (
                    <div className="mt-2.5 space-y-2">
                      <div
                        aria-hidden="true"
                        className="select-none rounded-xl bg-white/70 px-3 py-2 text-sm text-slate-400 blur-xs dark:bg-slate-900/60"
                      >
                        {line.ruWithStress}
                      </div>
                      <p className="text-sm font-medium text-indigo-900 dark:text-indigo-200">
                        Gợi ý cần nói: {line.vi}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-2 space-y-1">
                      <p className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                        {line.ruWithStress}
                      </p>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {line.transliteration}
                      </p>
                      <p className="pt-0.5 text-sm text-slate-700 dark:text-slate-200">
                        {line.vi}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete / Mastered Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const idx = DIALOGUES_A1.findIndex(
                  (d) => d.id === activeDialogue.id
                );
                const prev =
                  DIALOGUES_A1[
                    (idx - 1 + DIALOGUES_A1.length) % DIALOGUES_A1.length
                  ];
                handleSelectDialogue(prev.id);
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer touch-manipulation"
            >
              ← Bài trước
            </button>
            <button
              type="button"
              onClick={() => {
                const idx = DIALOGUES_A1.findIndex(
                  (d) => d.id === activeDialogue.id
                );
                const next = DIALOGUES_A1[(idx + 1) % DIALOGUES_A1.length];
                handleSelectDialogue(next.id);
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer touch-manipulation"
            >
              Bài tiếp →
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleToggleMastered(activeDialogue.id)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-95 sm:flex-initial cursor-pointer touch-manipulation ${
              masteredSet.has(activeDialogue.id)
                ? "bg-emerald-600 text-white hover:bg-emerald-500"
                : "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
            }`}
          >
            <CheckIcon className="h-4 w-4" />
            {masteredSet.has(activeDialogue.id)
              ? "Đã luyện xong hội thoại này"
              : "Đánh dấu đã luyện xong hội thoại này"}
          </button>
        </div>
      </section>
    </main>
  );
}
