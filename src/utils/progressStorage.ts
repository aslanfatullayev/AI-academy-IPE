import type { ProgressState } from '../types';

const STORAGE_KEY = 'ai_kids_academy_progress_v1';

const DEFAULT_STATE: ProgressState = {
  completedLessons: [],
  lastVisitedLesson: null,
  checkedPracticeSteps: {},
  quizResults: {},
};

export function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const cleanQuizResults: ProgressState['quizResults'] = {};
    if (parsed.quizResults && typeof parsed.quizResults === 'object') {
      for (const [k, v] of Object.entries(parsed.quizResults)) {
        const numKey = Number.parseInt(k, 10);
        if (
          numKey >= 1 &&
          numKey <= 144 &&
          v &&
          typeof v === 'object' &&
          typeof v.bestScore === 'number' &&
          typeof v.totalQuestions === 'number' &&
          typeof v.bestPercent === 'number'
        ) {
          cleanQuizResults[numKey] = {
            bestScore: v.bestScore,
            totalQuestions: v.totalQuestions,
            bestPercent: v.bestPercent,
            attempts: typeof v.attempts === 'number' ? v.attempts : 1,
            passed: Boolean(v.passed),
            lastCompletedAt:
              typeof v.lastCompletedAt === 'string'
                ? v.lastCompletedAt
                : new Date().toISOString(),
          };
        }
      }
    }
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
      quizResults: cleanQuizResults,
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
