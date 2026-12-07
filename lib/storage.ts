"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

export const STORAGE_KEYS = {
  alphabetMastered: "poraru_alphabet_mastered",
  vocabMastered: "poraru_vocab_a1_mastered",
  sentencesMastered: "poraru_sentences_a1_mastered",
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

function sanitizeNumberArray(input: unknown, maxId: number): number[] {
  if (!Array.isArray(input)) return [];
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

export function restorePoraruBackup(rawJson: string): {
  ok: boolean;
  message: string;
} {
  try {
    const parsed = JSON.parse(rawJson) as Partial<PoraruBackupPayload> & {
      data?: Record<string, unknown>;
    };
    const sourceData =
      parsed && typeof parsed === "object" && parsed.data && typeof parsed.data === "object"
        ? parsed.data
        : (parsed as Record<string, unknown>);

    if (!sourceData || typeof sourceData !== "object") {
      return { ok: false, message: "Định dạng tệp JSON không hợp lệ." };
    }

    const hasAnyKey = Object.values(STORAGE_KEYS).some(
      (key) => key in sourceData
    );
    if (!hasAnyKey) {
      return {
        ok: false,
        message: "Tệp JSON không chứa dữ liệu tiến độ của PoraRu.",
      };
    }

    if (STORAGE_KEYS.alphabetMastered in sourceData) {
      writeJsonToStorage(
        STORAGE_KEYS.alphabetMastered,
        sanitizeNumberArray(sourceData[STORAGE_KEYS.alphabetMastered], 33)
      );
    }

    if (STORAGE_KEYS.vocabMastered in sourceData) {
      writeJsonToStorage(
        STORAGE_KEYS.vocabMastered,
        sanitizeNumberArray(sourceData[STORAGE_KEYS.vocabMastered], 60)
      );
    }

    if (STORAGE_KEYS.sentencesMastered in sourceData) {
      writeJsonToStorage(
        STORAGE_KEYS.sentencesMastered,
        sanitizeNumberArray(sourceData[STORAGE_KEYS.sentencesMastered], 30)
      );
    }

    if (STORAGE_KEYS.quizBestScores in sourceData) {
      const rawScores = sourceData[STORAGE_KEYS.quizBestScores];
      if (rawScores && typeof rawScores === "object" && !Array.isArray(rawScores)) {
        const cleanScores: Record<string, number> = {
          "cyrillic-recognition": 0,
          "letter-listening": 0,
          "vocab-listening": 0,
        };
        for (const key of Object.keys(cleanScores)) {
          const val = (rawScores as Record<string, unknown>)[key];
          if (typeof val === "number" && Number.isFinite(val) && val >= 0) {
            cleanScores[key] = Math.floor(val);
          }
        }
        writeJsonToStorage(STORAGE_KEYS.quizBestScores, cleanScores);
      }
    }

    if (STORAGE_KEYS.studyStreak in sourceData) {
      const rawStreak = sourceData[STORAGE_KEYS.studyStreak] as
        | Partial<StudyStreakData>
        | undefined;
      if (rawStreak && typeof rawStreak === "object") {
        const count =
          typeof rawStreak.count === "number" &&
          Number.isFinite(rawStreak.count) &&
          rawStreak.count >= 0
            ? Math.floor(rawStreak.count)
            : 0;
        const lastActiveDate =
          typeof rawStreak.lastActiveDate === "string"
            ? rawStreak.lastActiveDate
            : null;
        writeJsonToStorage(STORAGE_KEYS.studyStreak, {
          count,
          lastActiveDate,
        });
      }
    }

    return {
      ok: true,
      message: "Đã khôi phục toàn bộ tiến độ học tập thành công!",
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
      message:
        "Mã đồng bộ không chứa dữ liệu PoraRu hợp lệ. Vui lòng kiểm tra lại.",
    };
  }

  return {
    ok: true,
    message: "Đã nạp mã đồng bộ và cập nhật toàn bộ tiến độ thành công!",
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
