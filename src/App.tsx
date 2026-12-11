import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ALL_LESSONS,
  ALL_MONTHS,
  getLessonById,
  getMonthByNumber,
} from './data/courseLoader';
import type { ProgressState, RouteView } from './types';
import {
  clearProgress,
  loadProgress,
  saveProgress,
} from './utils/progressStorage';
import { HomeView } from './components/HomeView';
import { LessonView } from './components/LessonView';
import { MonthView } from './components/MonthView';
import { RoadmapView } from './components/RoadmapView';
import { SearchModal } from './components/SearchModal';
import { TeacherView } from './components/TeacherView';
import { TopBar } from './components/TopBar';

function parseHashToRoute(hash: string): RouteView {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean) return { type: 'home' };

  const monthMatch = clean.match(/^month\/(\d+)$/);
  if (monthMatch) {
    const monthNumber = Number.parseInt(monthMatch[1], 10);
    if (monthNumber >= 1 && monthNumber <= 12) {
      return { type: 'month', monthNumber };
    }
  }

  const lessonMatch = clean.match(/^lesson\/(\d+)$/);
  if (lessonMatch) {
    const lessonNumber = Number.parseInt(lessonMatch[1], 10);
    if (lessonNumber >= 1 && lessonNumber <= 144) {
      return { type: 'lesson', lessonNumber };
    }
  }

  if (clean === 'roadmap') return { type: 'roadmap' };
  if (clean === 'teacher') return { type: 'teacher' };

  return { type: 'home' };
}

function routeToHash(view: RouteView): string {
  switch (view.type) {
    case 'home':
      return '#/';
    case 'month':
      return `#/month/${view.monthNumber}`;
    case 'lesson':
      return `#/lesson/${String(view.lessonNumber).padStart(3, '0')}`;
    case 'roadmap':
      return '#/roadmap';
    case 'teacher':
      return '#/teacher';
    case 'search':
      return '#/';
  }
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteView>(() =>
    parseHashToRoute(window.location.hash),
  );
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((view: RouteView) => {
    if (view.type === 'search') {
      setIsSearchOpen(true);
      return;
    }
    const nextHash = routeToHash(view);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Track last visited lesson in localStorage
  useEffect(() => {
    if (route.type === 'lesson') {
      setProgress((prev) => {
        if (prev.lastVisitedLesson === route.lessonNumber) return prev;
        const next: ProgressState = {
          ...prev,
          lastVisitedLesson: route.lessonNumber,
        };
        saveProgress(next);
        return next;
      });
    }
  }, [route]);

  const handleToggleComplete = useCallback((lessonId: number) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId].sort((a, b) => a - b);
      const next: ProgressState = { ...prev, completedLessons };
      saveProgress(next);
      return next;
    });
  }, []);

  const handleTogglePracticeStep = useCallback((stepKey: string) => {
    setProgress((prev) => {
      const checkedPracticeSteps = {
        ...prev.checkedPracticeSteps,
        [stepKey]: !prev.checkedPracticeSteps[stepKey],
      };
      const next: ProgressState = { ...prev, checkedPracticeSteps };
      saveProgress(next);
      return next;
    });
  }, []);

  const handleSaveQuizResult = useCallback(
    (lessonId: number, score: number, totalQuestions: number) => {
      const percent =
        totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
      const passed = percent >= 70;
      setProgress((prev) => {
        const existing = prev.quizResults[lessonId];
        const nextRecord = {
          bestScore: existing ? Math.max(existing.bestScore, score) : score,
          totalQuestions,
          bestPercent: existing ? Math.max(existing.bestPercent, percent) : percent,
          attempts: (existing?.attempts ?? 0) + 1,
          passed: Boolean(existing?.passed || passed),
          lastCompletedAt: new Date().toISOString(),
        };
        const shouldMarkComplete =
          passed && !prev.completedLessons.includes(lessonId);
        const completedLessons = shouldMarkComplete
          ? [...prev.completedLessons, lessonId].sort((a, b) => a - b)
          : prev.completedLessons;

        const next: ProgressState = {
          ...prev,
          completedLessons,
          quizResults: {
            ...prev.quizResults,
            [lessonId]: nextRecord,
          },
        };
        saveProgress(next);
        return next;
      });
    },
    [],
  );

  const handleResetProgress = useCallback(() => {
    const empty = clearProgress();
    setProgress(empty);
  }, []);

  const lastVisitedLesson = useMemo(() => {
    if (!progress.lastVisitedLesson) return null;
    return getLessonById(progress.lastVisitedLesson) ?? null;
  }, [progress.lastVisitedLesson]);

  const renderPage = () => {
    if (route.type === 'month') {
      const month = getMonthByNumber(route.monthNumber) ?? ALL_MONTHS[0];
      return (
        <MonthView
          month={month}
          completedLessons={progress.completedLessons}
          quizResults={progress.quizResults}
          onNavigate={navigate}
          onToggleComplete={handleToggleComplete}
        />
      );
    }

    if (route.type === 'lesson') {
      const lesson = getLessonById(route.lessonNumber) ?? ALL_LESSONS[0];
      const month = getMonthByNumber(lesson.monthNumber) ?? ALL_MONTHS[0];
      const prevLesson = getLessonById(lesson.id - 1);
      const nextLesson = getLessonById(lesson.id + 1);
      return (
        <LessonView
          lesson={lesson}
          month={month}
          prevLesson={prevLesson}
          nextLesson={nextLesson}
          isCompleted={progress.completedLessons.includes(lesson.id)}
          completedLessons={progress.completedLessons}
          checkedSteps={progress.checkedPracticeSteps}
          quizResult={progress.quizResults[lesson.id]}
          quizResults={progress.quizResults}
          onToggleComplete={handleToggleComplete}
          onTogglePracticeStep={handleTogglePracticeStep}
          onSaveQuizResult={handleSaveQuizResult}
          onNavigate={navigate}
        />
      );
    }

    if (route.type === 'roadmap') {
      return (
        <RoadmapView
          months={ALL_MONTHS}
          completedLessons={progress.completedLessons}
          onNavigate={navigate}
        />
      );
    }

    if (route.type === 'teacher') {
      return (
        <TeacherView
          completedCount={progress.completedLessons.length}
          onResetProgress={handleResetProgress}
          onNavigate={navigate}
        />
      );
    }

    return (
      <HomeView
        months={ALL_MONTHS}
        completedLessons={progress.completedLessons}
        lastVisitedLesson={lastVisitedLesson}
        onNavigate={navigate}
      />
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <TopBar
        route={route}
        completedCount={progress.completedLessons.length}
        totalLessons={ALL_LESSONS.length}
        onNavigate={navigate}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        {renderPage()}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="font-semibold text-slate-700">
            AI KIDS ACADEMY • 12 месяцев • 144 урока • 12 проектов • 24 ВАУ-занятия
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate({ type: 'home' })}
              className="hover:text-slate-900"
            >
              Программа
            </button>
            <button
              type="button"
              onClick={() => navigate({ type: 'roadmap' })}
              className="hover:text-slate-900"
            >
              Маршрут 144
            </button>
            <button
              type="button"
              onClick={() => navigate({ type: 'teacher' })}
              className="hover:text-slate-900"
            >
              Учителю
            </button>
          </div>
        </div>
      </footer>

      <SearchModal
        isOpen={isSearchOpen}
        lessons={ALL_LESSONS}
        completedLessons={progress.completedLessons}
        onClose={() => setIsSearchOpen(false)}
        onSelectLesson={(lessonNumber) =>
          navigate({ type: 'lesson', lessonNumber })
        }
      />
    </div>
  );
};

export default App;
