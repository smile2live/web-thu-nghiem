"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

export const STORAGE_KEYS = {
  alphabetMastered: "poraru_alphabet_mastered",
  vocabMastered: "poraru_vocab_a1_mastered",
  sentencesMastered: "poraru_sentences_a1_mastered",
  dialoguesMastered: "poraru_dialogues_a1_mastered",
  quizBestScores: "poraru_quiz_best_scores",
  studyStreak: "poraru_study_streak",
} as const;

export interface StudyStreakData {
  count: number;
  lastActiveDate: string | null;
}

export const DEFAULT_STUDY_STREAK: StudyStreakData = {
  count: 0,
  lastActiveDate: null,
};

export interface PoraruBackupPayload {
  app: "PoraRu";
  version: 1;
  exportedAt: string;
  data: {
    [STORAGE_KEYS.alphabetMastered]: number[];
    [STORAGE_KEYS.vocabMastered]: number[];
    [STORAGE_KEYS.sentencesMastered]: number[];
    [STORAGE_KEYS.dialoguesMastered]: number[];
    [STORAGE_KEYS.quizBestScores]: Record<string, number>;
    [STORAGE_KEYS.studyStreak]: StudyStreakData;
  };
}

const STORAGE_EVENT_NAME = "poraru-local-storage";

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getYesterdayDateKey(date: Date = new Date()): string {
  const prev = new Date(date);
  prev.setDate(prev.getDate() - 1);
  return getLocalDateKey(prev);
}

export function getEffectiveStreakCount(
  streak: StudyStreakData,
  today: Date = new Date()
): number {
  if (!streak.lastActiveDate || streak.count <= 0) {
    return 0;
  }
  const todayKey = getLocalDateKey(today);
  const yesterdayKey = getYesterdayDateKey(today);
  if (
    streak.lastActiveDate === todayKey ||
    streak.lastActiveDate === yesterdayKey
  ) {
    return streak.count;
  }
  return 0;
}

function readJsonFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonToStorage<T>(key: string, value: T): void {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(
    new CustomEvent(STORAGE_EVENT_NAME, { detail: { key } })
  );
}

export function recordStudyActivity(): void {
  if (typeof window === "undefined") return;
  try {
    const now = new Date();
    const todayKey = getLocalDateKey(now);
    const yesterdayKey = getYesterdayDateKey(now);
    const current = readJsonFromStorage<StudyStreakData>(
      STORAGE_KEYS.studyStreak,
      DEFAULT_STUDY_STREAK
    );

    if (current.lastActiveDate === todayKey) {
      if (current.count < 1) {
        writeJsonToStorage<StudyStreakData>(STORAGE_KEYS.studyStreak, {
          count: 1,
          lastActiveDate: todayKey,
        });
      }
      return;
    }

    const nextCount =
      current.lastActiveDate === yesterdayKey
        ? Math.max(1, (current.count || 0) + 1)
        : 1;

    writeJsonToStorage<StudyStreakData>(STORAGE_KEYS.studyStreak, {
      count: nextCount,
      lastActiveDate: todayKey,
    });
  } catch {
    // Ignore storage errors
  }
}

export function createPoraruBackup(): PoraruBackupPayload {
  return {
    app: "PoraRu",
    version: 1,
    exportedAt: new Date().toISOString(),
    data: {
      [STORAGE_KEYS.alphabetMastered]: readJsonFromStorage<number[]>(
        STORAGE_KEYS.alphabetMastered,
        []
      ),
      [STORAGE_KEYS.vocabMastered]: readJsonFromStorage<number[]>(
        STORAGE_KEYS.vocabMastered,
        []
      ),
      [STORAGE_KEYS.sentencesMastered]: readJsonFromStorage<number[]>(
        STORAGE_KEYS.sentencesMastered,
        []
      ),
      [STORAGE_KEYS.dialoguesMastered]: readJsonFromStorage<number[]>(
        STORAGE_KEYS.dialoguesMastered,
        []
      ),
      [STORAGE_KEYS.quizBestScores]: readJsonFromStorage<
        Record<string, number>
      >(STORAGE_KEYS.quizBestScores, {}),
      [STORAGE_KEYS.studyStreak]: readJsonFromStorage<StudyStreakData>(
        STORAGE_KEYS.studyStreak,
        DEFAULT_STUDY_STREAK
      ),
    },
  };
}

export const MAX_PORARU_IMPORT_BYTES = 50 * 1024; // 50 KB

const WHITELISTED_QUIZ_MODES = [
  "cyrillic-recognition",
  "letter-listening",
  "vocab-listening",
] as const;

function getUtf8ByteLength(text: string): number {
  if (typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(text).length;
  }
  return text.length * 2;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.getPrototypeOf(value) === Object.prototype
  );
}

function isValidDateKey(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

function sanitizeIdArray(
  input: unknown,
  maxId: number
): number[] | null {
  if (!Array.isArray(input)) {
    return null;
  }
  const valid = new Set<number>();
  for (const item of input) {
    if (
      typeof item === "number" &&
      Number.isInteger(item) &&
      item >= 1 &&
      item <= maxId
    ) {
      valid.add(item);
    }
  }
  return Array.from(valid);
}

function sanitizeQuizScores(input: unknown): Record<string, number> | null {
  if (!isPlainObject(input)) {
    return null;
  }
  const cleanScores: Record<string, number> = {
    "cyrillic-recognition": 0,
    "letter-listening": 0,
    "vocab-listening": 0,
  };
  for (const mode of WHITELISTED_QUIZ_MODES) {
    if (Object.prototype.hasOwnProperty.call(input, mode)) {
      const val = input[mode];
      if (typeof val === "number" && Number.isFinite(val) && val >= 0) {
        cleanScores[mode] = Math.min(1000000, Math.floor(val));
      }
    }
  }
  return cleanScores;
}

function sanitizeStudyStreak(input: unknown): StudyStreakData | null {
  if (!isPlainObject(input)) {
    return null;
  }
  const rawCount = Object.prototype.hasOwnProperty.call(input, "count")
    ? input.count
    : 0;
  const count =
    typeof rawCount === "number" &&
    Number.isFinite(rawCount) &&
    rawCount >= 0
      ? Math.min(36500, Math.floor(rawCount))
      : 0;

  const rawDate = Object.prototype.hasOwnProperty.call(input, "lastActiveDate")
    ? input.lastActiveDate
    : null;
  const lastActiveDate = isValidDateKey(rawDate) ? rawDate : null;

  return {
    count,
    lastActiveDate,
  };
}

export function restorePoraruBackup(rawJson: string): {
  ok: boolean;
  message: string;
} {
  if (getUtf8ByteLength(rawJson) > MAX_PORARU_IMPORT_BYTES) {
    return {
      ok: false,
      message: "Dữ liệu khôi phục vượt quá giới hạn cho phép (tối đa 50 KB).",
    };
  }

  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!isPlainObject(parsed)) {
      return { ok: false, message: "Định dạng tệp JSON không hợp lệ." };
    }

    if (
      Object.prototype.hasOwnProperty.call(parsed, "app") &&
      parsed.app !== "PoraRu"
    ) {
      return {
        ok: false,
        message: "Tệp JSON không phải dữ liệu sao lưu của PoraRu.",
      };
    }

    if (
      Object.prototype.hasOwnProperty.call(parsed, "version") &&
      parsed.version !== 1
    ) {
      return {
        ok: false,
        message: "Phiên bản tệp sao lưu không được hỗ trợ.",
      };
    }

    const sourceData = Object.prototype.hasOwnProperty.call(parsed, "data")
      ? parsed.data
      : parsed;

    if (!isPlainObject(sourceData)) {
      return { ok: false, message: "Cấu trúc dữ liệu bên trong không hợp lệ." };
    }

    const hasOwn = (k: string) =>
      Object.prototype.hasOwnProperty.call(sourceData, k);

    const hasAnyWhitelistedKey = Object.values(STORAGE_KEYS).some((key) =>
      hasOwn(key)
    );
    if (!hasAnyWhitelistedKey) {
      return {
        ok: false,
        message: "Tệp JSON không chứa dữ liệu tiến độ hợp lệ của PoraRu.",
      };
    }

    const stagedWrites: Array<{ key: string; value: unknown }> = [];

    if (hasOwn(STORAGE_KEYS.alphabetMastered)) {
      const cleanAlpha = sanitizeIdArray(
        sourceData[STORAGE_KEYS.alphabetMastered],
        33
      );
      if (cleanAlpha === null) {
        return {
          ok: false,
          message: "Dữ liệu bảng chữ cái không hợp lệ.",
        };
      }
      stagedWrites.push({
        key: STORAGE_KEYS.alphabetMastered,
        value: cleanAlpha,
      });
    }

    if (hasOwn(STORAGE_KEYS.vocabMastered)) {
      const cleanVocab = sanitizeIdArray(
        sourceData[STORAGE_KEYS.vocabMastered],
        84
      );
      if (cleanVocab === null) {
        return {
          ok: false,
          message: "Dữ liệu từ vựng A1 không hợp lệ.",
        };
      }
      stagedWrites.push({
        key: STORAGE_KEYS.vocabMastered,
        value: cleanVocab,
      });
    }

    if (hasOwn(STORAGE_KEYS.sentencesMastered)) {
      const cleanSentences = sanitizeIdArray(
        sourceData[STORAGE_KEYS.sentencesMastered],
        30
      );
      if (cleanSentences === null) {
        return {
          ok: false,
          message: "Dữ liệu ghép câu A1 không hợp lệ.",
        };
      }
      stagedWrites.push({
        key: STORAGE_KEYS.sentencesMastered,
        value: cleanSentences,
      });
    }

    if (hasOwn(STORAGE_KEYS.dialoguesMastered)) {
      const cleanDialogues = sanitizeIdArray(
        sourceData[STORAGE_KEYS.dialoguesMastered],
        6
      );
      if (cleanDialogues === null) {
        return {
          ok: false,
          message: "Dữ liệu hội thoại A1 không hợp lệ.",
        };
      }
      stagedWrites.push({
        key: STORAGE_KEYS.dialoguesMastered,
        value: cleanDialogues,
      });
    }

    if (hasOwn(STORAGE_KEYS.quizBestScores)) {
      const cleanScores = sanitizeQuizScores(
        sourceData[STORAGE_KEYS.quizBestScores]
      );
      if (cleanScores === null) {
        return {
          ok: false,
          message: "Dữ liệu điểm kỷ lục trắc nghiệm không hợp lệ.",
        };
      }
      stagedWrites.push({
        key: STORAGE_KEYS.quizBestScores,
        value: cleanScores,
      });
    }

    if (hasOwn(STORAGE_KEYS.studyStreak)) {
      const cleanStreak = sanitizeStudyStreak(
        sourceData[STORAGE_KEYS.studyStreak]
      );
      if (cleanStreak === null) {
        return {
          ok: false,
          message: "Dữ liệu chuỗi ngày học không hợp lệ.",
        };
      }
      stagedWrites.push({
        key: STORAGE_KEYS.studyStreak,
        value: cleanStreak,
      });
    }

    for (const entry of stagedWrites) {
      writeJsonToStorage(entry.key, entry.value);
    }

    return {
      ok: true,
      message: "Đã khôi phục toàn bộ tiến độ học tập an toàn!",
    };
  } catch {
    return {
      ok: false,
      message: "Không thể đọc tệp JSON. Vui lòng kiểm tra lại tệp sao lưu.",
    };
  }
}

export function encodePoraruSyncCode(payload: PoraruBackupPayload): string {
  const json = JSON.stringify(payload);
  return btoa(unescape(encodeURIComponent(json)));
}

export function restorePoraruFromSyncCode(rawCode: string): {
  ok: boolean;
  message: string;
} {
  const trimmed = rawCode.trim();
  if (!trimmed) {
    return {
      ok: false,
      message: "Vui lòng dán mã đồng bộ vào ô văn bản trước khi nạp.",
    };
  }

  if (getUtf8ByteLength(trimmed) > MAX_PORARU_IMPORT_BYTES) {
    return {
      ok: false,
      message: "Mã đồng bộ vượt quá kích thước cho phép (tối đa 50 KB).",
    };
  }

  let decodedJson: string;
  try {
    decodedJson = decodeURIComponent(escape(atob(trimmed)));
  } catch {
    return {
      ok: false,
      message:
        "Mã đồng bộ không đúng định dạng Base64 hoặc bị thiếu ký tự. Vui lòng sao chép lại đầy đủ.",
    };
  }

  const result = restorePoraruBackup(decodedJson);
  if (!result.ok) {
    return {
      ok: false,
      message: result.message,
    };
  }

  return {
    ok: true,
    message: "Đã nạp mã đồng bộ và cập nhật toàn bộ tiến độ an toàn!",
  };
}

function subscribeStorage(key: string, callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === key) {
      callback();
    }
  };
  const onCustom = (event: Event) => {
    const detail = (event as CustomEvent<{ key?: string }>).detail;
    if (!detail?.key || detail.key === key) {
      callback();
    }
  };

  window.addEventListener("storage", onStorage);
  window.addEventListener(STORAGE_EVENT_NAME, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORAGE_EVENT_NAME, onCustom);
  };
}

export function useLocalStorageValue<T>(
  key: string,
  defaultValue: T
): [T, (next: T | ((prev: T) => T)) => void] {
  const defaultSerialized = useMemo(
    () => JSON.stringify(defaultValue),
    [defaultValue]
  );

  const subscribe = useCallback(
    (callback: () => void) => subscribeStorage(key, callback),
    [key]
  );

  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(key) ?? defaultSerialized;
    } catch {
      return defaultSerialized;
    }
  }, [key, defaultSerialized]);

  const getServerSnapshot = useCallback(
    () => defaultSerialized,
    [defaultSerialized]
  );

  const rawValue = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const value = useMemo<T>(() => {
    try {
      return JSON.parse(rawValue) as T;
    } catch {
      return defaultValue;
    }
  }, [rawValue, defaultValue]);

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      try {
        const currentRaw = window.localStorage.getItem(key);
        let currentValue = defaultValue;
        if (currentRaw !== null) {
          try {
            currentValue = JSON.parse(currentRaw) as T;
          } catch {
            currentValue = defaultValue;
          }
        }
        const resolved =
          typeof next === "function"
            ? (next as (prev: T) => T)(currentValue)
            : next;
        writeJsonToStorage(key, resolved);
      } catch {
        // Ignore storage quota or private mode errors
      }
    },
    [key, defaultValue]
  );

  return [value, setValue];
}
