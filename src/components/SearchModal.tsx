import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { getMonthConfig } from '../data/courseMeta';
import type { LessonRecord } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  lessons: LessonRecord[];
  completedLessons: number[];
  onClose: () => void;
  onSelectLesson: (lessonNumber: number) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  lessons,
  completedLessons,
  onClose,
  onSelectLesson,
}) => {
  const [query, setQuery] = useState('');
  const [wowOnly, setWowOnly] = useState(false);
  const [quarterFilter, setQuarterFilter] = useState<number | 'all'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  const completedSet = useMemo(
    () => new Set(completedLessons),
    [completedLessons],
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lessons
      .filter((l) => {
        if (wowOnly && !l.isWow) return false;
        if (quarterFilter !== 'all' && l.quarter !== quarterFilter) return false;
        if (!q) return true;
        return l.searchText.includes(q);
      })
      .slice(0, 30);
  }, [lessons, query, wowOnly, quarterFilter]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 p-4 pt-14 backdrop-blur-xs sm:pt-20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Поиск по урокам AI KIDS ACADEMY"
    >
      <div
        className="flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Искать среди 144 уроков (промпт, Scratch, Teachable Machine, 085)..."
            className="w-full bg-transparent text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-2 py-1 font-mono text-xs text-slate-500 hover:bg-slate-50"
          >
            Esc
          </button>
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-2.5">
          {(['all', 1, 2, 3, 4] as const).map((q) => (
            <button
              key={String(q)}
              type="button"
              onClick={() => setQuarterFilter(q)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                quarterFilter === q
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
              }`}
            >
              {q === 'all' ? 'Все четверти' : `${q} четверть`}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setWowOnly((v) => !v)}
            className={`ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
              wowOnly
                ? 'bg-amber-400 text-slate-950'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-amber-50'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            Только ВАУ
          </button>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
          {results.map((lesson) => {
            const month = getMonthConfig(lesson.monthNumber);
            const done = completedSet.has(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => {
                  onSelectLesson(lesson.id);
                  onClose();
                }}
                className="group flex w-full items-center gap-3.5 px-5 py-3.5 text-left transition-colors hover:bg-slate-50"
              >
                <span
                  className="flex h-9 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold"
                  style={{
                    backgroundColor: month.theme.accentSoft,
                    color: month.theme.accentText,
                  }}
                >
                  {lesson.paddedId}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-display text-sm font-bold text-slate-900 group-hover:text-blue-700">
                      {lesson.title}
                    </span>
                    {lesson.isWow && (
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                    )}
                    {done && (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    )}
                  </div>
                  <div className="mt-0.5 truncate text-xs text-slate-500">
                    Месяц {month.monthNumber}: {month.shortTitle} •{' '}
                    {lesson.shortOutcome}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-600" />
              </button>
            );
          })}

          {results.length === 0 && (
            <div className="px-6 py-12 text-center text-sm text-slate-500">
              Ничего не найдено по запросу «{query}». Попробуйте ввести номер
              урока или ключевое слово (например: «логотип», «Scratch», «бот»).
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
