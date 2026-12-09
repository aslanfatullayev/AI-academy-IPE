import type { ProgressState } from '../types';

const STORAGE_KEY = 'ai_kids_academy_progress_v1';

const DEFAULT_STATE: ProgressState = {
  completedLessons: [],
  lastVisitedLesson: null,
  checkedPracticeSteps: {},
};

export function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons.filter((n) => typeof n === 'number' && n >= 1 && n <= 144)
        : [],
      lastVisitedLesson:
        typeof parsed.lastVisitedLesson === 'number' &&
        parsed.lastVisitedLesson >= 1 &&
        parsed.lastVisitedLesson <= 144
          ? parsed.lastVisitedLesson
          : null,
      checkedPracticeSteps:
        parsed.checkedPracticeSteps && typeof parsed.checkedPracticeSteps === 'object'
          ? parsed.checkedPracticeSteps
          : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage restriction errors
  }
}

export function clearProgress(): ProgressState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_STATE;
}
