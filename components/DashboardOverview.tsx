"use client";

import { ChangeEvent, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { RUSSIAN_ALPHABET } from "@/data/alphabet";
import { DIALOGUES_A1 } from "@/data/dialoguesA1";
import { SENTENCES_A1 } from "@/data/sentencesA1";
import { VOCAB_A1 } from "@/data/vocabA1";
import {
  createPoraruBackup,
  DEFAULT_STUDY_STREAK,
  encodePoraruSyncCode,
  getEffectiveStreakCount,
  getLocalDateKey,
  MAX_PORARU_IMPORT_BYTES,
  restorePoraruBackup,
  restorePoraruFromSyncCode,
  STORAGE_KEYS,
  StudyStreakData,
  useLocalStorageValue,
} from "@/lib/storage";
import { SettingsIcon, SparklesIcon } from "./Icons";

export type DashboardTabTarget = "alphabet" | "vocab" | "sentence" | "dialogue";

export interface SmartReviewAction {
  target: DashboardTabTarget;
  mode: "unmastered" | "random";
  itemId: number;
}

interface DashboardOverviewProps {
  activeTab: "alphabet" | "vocab" | "sentence" | "dialogue" | "quiz";
  onSelectTab: (tab: DashboardTabTarget) => void;
  onSmartReview: (action: SmartReviewAction) => void;
}

const EMPTY_IDS: number[] = [];
const emptySubscribe = () => () => {};

function useClientTodayDate(): Date | null {
  const dateKey = useSyncExternalStore(
    emptySubscribe,
    () => getLocalDateKey(new Date()),
    () => ""
  );
  return useMemo(() => {
    if (!dateKey) return null;
    const [y, m, d] = dateKey.split("-").map(Number);
    return new Date(y, m - 1, d);
  }, [dateKey]);
}

export function DashboardOverview({
  activeTab,
  onSelectTab,
  onSmartReview,
}: DashboardOverviewProps) {
  const [alphaIds] = useLocalStorageValue<number[]>(
    STORAGE_KEYS.alphabetMastered,
    EMPTY_IDS
  );
  const [vocabIds] = useLocalStorageValue<number[]>(
    STORAGE_KEYS.vocabMastered,
    EMPTY_IDS
  );
  const [sentenceIds] = useLocalStorageValue<number[]>(
    STORAGE_KEYS.sentencesMastered,
    EMPTY_IDS
  );
  const [dialogueIds] = useLocalStorageValue<number[]>(
    STORAGE_KEYS.dialoguesMastered,
    EMPTY_IDS
  );
  const [streakData] = useLocalStorageValue<StudyStreakData>(
    STORAGE_KEYS.studyStreak,
    DEFAULT_STUDY_STREAK
  );

  const clientToday = useClientTodayDate();
  const [showBackupPanel, setShowBackupPanel] = useState(false);
  const [syncCodeInput, setSyncCodeInput] = useState("");
  const [syncMessage, setSyncMessage] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [backupMessage, setBackupMessage] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const alphaSet = useMemo(() => new Set(alphaIds), [alphaIds]);
  const vocabSet = useMemo(() => new Set(vocabIds), [vocabIds]);
  const sentenceSet = useMemo(() => new Set(sentenceIds), [sentenceIds]);
  const dialogueSet = useMemo(() => new Set(dialogueIds), [dialogueIds]);

  const alphaCount = useMemo(
    () => RUSSIAN_ALPHABET.filter((l) => alphaSet.has(l.id)).length,
    [alphaSet]
  );
  const vocabCount = useMemo(
    () => VOCAB_A1.filter((v) => vocabSet.has(v.id)).length,
    [vocabSet]
  );
  const sentenceCount = useMemo(
    () => SENTENCES_A1.filter((s) => sentenceSet.has(s.id)).length,
    [sentenceSet]
  );
  const dialogueCount = useMemo(
    () => DIALOGUES_A1.filter((d) => dialogueSet.has(d.id)).length,
    [dialogueSet]
  );

  const totalItems =
    RUSSIAN_ALPHABET.length +
    VOCAB_A1.length +
    SENTENCES_A1.length +
    DIALOGUES_A1.length; // 153
  const totalMastered =
    alphaCount + vocabCount + sentenceCount + dialogueCount;
  const remainingCount = totalItems - totalMastered;
  const totalPercent = Math.round((totalMastered / totalItems) * 100);

  const streakDays = useMemo(() => {
    if (!clientToday) return 0;
    return getEffectiveStreakCount(streakData, clientToday);
  }, [clientToday, streakData]);

  const handleSmartReviewClick = () => {
    const firstUnmasteredLetter = RUSSIAN_ALPHABET.find(
      (l) => !alphaSet.has(l.id)
    );
    if (firstUnmasteredLetter) {
      onSmartReview({
        target: "alphabet",
        mode: "unmastered",
        itemId: firstUnmasteredLetter.id,
      });
      return;
    }

    const firstUnmasteredVocab = VOCAB_A1.find((v) => !vocabSet.has(v.id));
    if (firstUnmasteredVocab) {
      onSmartReview({
        target: "vocab",
        mode: "unmastered",
        itemId: firstUnmasteredVocab.id,
      });
      return;
    }

    const firstUnmasteredSentence = SENTENCES_A1.find(
      (s) => !sentenceSet.has(s.id)
    );
    if (firstUnmasteredSentence) {
      onSmartReview({
        target: "sentence",
        mode: "unmastered",
        itemId: firstUnmasteredSentence.id,
      });
      return;
    }

    const firstUnmasteredDialogue = DIALOGUES_A1.find(
      (d) => !dialogueSet.has(d.id)
    );
    if (firstUnmasteredDialogue) {
      onSmartReview({
        target: "dialogue",
        mode: "unmastered",
        itemId: firstUnmasteredDialogue.id,
      });
      return;
    }

    // 100% mastered: random review across Vocab A1, Sentence Builder, or Dialogue A1
    const roll = Math.random();
    if (roll < 0.34) {
      const randomCard =
        VOCAB_A1[Math.floor(Math.random() * VOCAB_A1.length)];
      onSmartReview({
        target: "vocab",
        mode: "random",
        itemId: randomCard.id,
      });
    } else if (roll < 0.67) {
      const randomSentence =
        SENTENCES_A1[Math.floor(Math.random() * SENTENCES_A1.length)];
      onSmartReview({
        target: "sentence",
        mode: "random",
        itemId: randomSentence.id,
      });
    } else {
      const randomDialogue =
        DIALOGUES_A1[Math.floor(Math.random() * DIALOGUES_A1.length)];
      onSmartReview({
        target: "dialogue",
        mode: "random",
        itemId: randomDialogue.id,
      });
    }
  };

  const handleCopySyncCode = async () => {
    try {
      const payload = createPoraruBackup();
      const code = encodePoraruSyncCode(payload);

      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const temp = document.createElement("textarea");
        temp.value = code;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }

      setSyncMessage({
        ok: true,
        text: "Đã sao chép mã đồng bộ!",
      });
    } catch {
      setSyncMessage({
        ok: false,
        text: "Không thể sao chép tự động vào Clipboard trên trình duyệt này.",
      });
    }
  };

  const handleApplySyncCode = () => {
    const result = restorePoraruFromSyncCode(syncCodeInput);
    setSyncMessage({ ok: result.ok, text: result.message });
    if (result.ok) {
      setSyncCodeInput("");
    }
  };

  const handleExportBackup = () => {
    const payload = createPoraruBackup();
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `poraru-backup-${getLocalDateKey()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setBackupMessage({
      ok: true,
      text: "Đã tải tệp sao lưu tiến độ (.json).",
    });
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_PORARU_IMPORT_BYTES) {
      setBackupMessage({
        ok: false,
        text: "Tệp sao lưu vượt quá giới hạn cho phép (tối đa 50 KB).",
      });
      event.target.value = "";
      return;
    }
    try {
      const text = await file.text();
      const result = restorePoraruBackup(text);
      setBackupMessage({ ok: result.ok, text: result.message });
    } catch {
      setBackupMessage({
        ok: false,
        text: "Không thể đọc tệp đã chọn.",
      });
    } finally {
      event.target.value = "";
    }
  };

  return (
    <section
      aria-label="Bảng điều khiển Tổng quan A1"
      className="mb-5 rounded-3xl border border-slate-200/90 bg-white/95 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 sm:mb-6 sm:p-5"
    >
      {/* Top Row: Title + Streak + Backup/Restore Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
            Tổng tiến độ trình độ A1 (ТЭУ):{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              {totalMastered} / {totalItems} mục ({totalPercent}%)
            </span>
          </h2>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              streakDays > 0
                ? "bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
            }`}
            title="Chuỗi ngày học liên tiếp"
          >
            <span aria-hidden="true">🔥</span>
            {streakDays > 0
              ? `${streakDays} ngày liên tiếp`
              : "0 ngày liên tiếp"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowBackupPanel((prev) => !prev);
            setSyncMessage(null);
            setBackupMessage(null);
          }}
          aria-expanded={showBackupPanel}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer touch-manipulation"
        >
          <SettingsIcon className="h-3.5 w-3.5" />
          Sao lưu / Khôi phục
        </button>
      </div>

      {/* Overall A1 Progress Bar */}
      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 transition-all duration-500"
          style={{ width: `${totalPercent}%` }}
        />
      </div>

      {/* Backup / Restore Panel */}
      {showBackupPanel && (
        <div
          role="region"
          aria-label="Sao lưu và Khôi phục tiến độ"
          className="mt-3.5 grid gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/90 p-3.5 dark:border-slate-700 dark:bg-slate-800/70 md:grid-cols-2"
        >
          {/* Khu vực A: Đồng bộ nhanh qua văn bản (Sync Code) */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Khu vực A • Đồng bộ nhanh (Sync Code)
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Sao chép/dán mã văn bản giữa điện thoại và máy tính.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopySyncCode}
                  className="shrink-0 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-500 active:scale-95 cursor-pointer touch-manipulation"
                >
                  Sao chép mã đồng bộ
                </button>
              </div>

              <textarea
                rows={3}
                value={syncCodeInput}
                onChange={(e) => {
                  setSyncCodeInput(e.target.value);
                  if (syncMessage) setSyncMessage(null);
                }}
                placeholder="Dán mã đồng bộ từ thiết bị khác vào đây..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-800 outline-none transition focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-950"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-h-[16px] flex-1">
                {syncMessage && (
                  <p
                    className={`text-xs font-semibold ${
                      syncMessage.ok
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {syncMessage.text}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={handleApplySyncCode}
                className="shrink-0 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 active:scale-95 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60 cursor-pointer touch-manipulation"
              >
                Nạp mã đồng bộ
              </button>
            </div>
          </div>

          {/* Khu vực B: Lưu trữ tệp tin (Backup File) */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Khu vực B • Lưu trữ tệp tin (.json)
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Tải xuống tệp <code className="font-mono">.json</code> để lưu trữ lâu dài hoặc chọn tệp sao lưu cũ để khôi phục toàn bộ chữ cái, từ vựng A1, câu ghép, chuỗi ngày học và kỷ lục trắc nghiệm.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportBackup}
                  className="flex-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-700 active:scale-95 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300 cursor-pointer touch-manipulation"
                >
                  Tải tệp sao lưu (.json)
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer touch-manipulation"
                >
                  Chọn tệp khôi phục (.json)
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImportFile}
                  className="hidden"
                />
              </div>

              {backupMessage && (
                <p
                  className={`text-xs font-semibold ${
                    backupMessage.ok
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {backupMessage.text}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Row: 4 Compact Stat Cards + 1-Tap Smart Review CTA */}
      <div className="mt-4 grid gap-3 lg:grid-cols-[1fr_auto] lg:items-stretch">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          {(
            [
              {
                key: "alphabet",
                label: "Chữ cái",
                done: alphaCount,
                total: RUSSIAN_ALPHABET.length,
                accent: "text-indigo-600 dark:text-indigo-400",
              },
              {
                key: "vocab",
                label: "Từ vựng A1",
                done: vocabCount,
                total: VOCAB_A1.length,
                accent: "text-sky-600 dark:text-sky-400",
              },
              {
                key: "sentence",
                label: "Ghép câu A1",
                done: sentenceCount,
                total: SENTENCES_A1.length,
                accent: "text-emerald-600 dark:text-emerald-400",
              },
              {
                key: "dialogue",
                label: "Hội thoại A1",
                done: dialogueCount,
                total: DIALOGUES_A1.length,
                accent: "text-violet-600 dark:text-violet-400",
              },
            ] as const
          ).map((stat) => {
            const isCurrent = activeTab === stat.key;
            return (
              <button
                key={stat.key}
                type="button"
                onClick={() => onSelectTab(stat.key)}
                className={`flex flex-col justify-between rounded-2xl border px-3 py-2.5 text-left transition active:scale-95 sm:px-4 sm:py-3 cursor-pointer touch-manipulation ${
                  isCurrent
                    ? "border-indigo-300 bg-indigo-50/50 dark:border-indigo-700 dark:bg-indigo-950/30"
                    : "border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-slate-700"
                }`}
              >
                <span className="truncate text-[11px] font-semibold text-slate-500 dark:text-slate-400 sm:text-xs">
                  {stat.label}
                </span>
                <span
                  className={`mt-0.5 text-base font-extrabold tracking-tight sm:text-lg ${stat.accent}`}
                >
                  {stat.done}{" "}
                  <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                    / {stat.total}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Smart Review CTA */}
        <button
          type="button"
          onClick={handleSmartReviewClick}
          className={`flex items-center justify-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-sm transition active:scale-95 cursor-pointer touch-manipulation ${
            remainingCount === 0
              ? "bg-emerald-600 hover:bg-emerald-500"
              : "bg-indigo-600 hover:bg-indigo-500"
          }`}
        >
          <SparklesIcon className="h-4 w-4 shrink-0" />
          <span className="text-left leading-tight">
            {remainingCount > 0 ? (
              <>
                <span className="block">Ôn tập nhanh mục chưa thuộc</span>
                <span className="block text-[11px] font-medium text-indigo-100">
                  Còn {remainingCount} mục chưa thuộc
                </span>
              </>
            ) : (
              <span>Chúc mừng! Đã hoàn thành A1 — Ôn tập ngẫu nhiên</span>
            )}
          </span>
        </button>
      </div>
    </section>
  );
}
