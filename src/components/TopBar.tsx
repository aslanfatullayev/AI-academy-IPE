import React from 'react';
import {
  BookOpen,
  GraduationCap,
  Map as MapIcon,
  Search,
  Sparkles,
} from 'lucide-react';
import type { RouteView } from '../types';

interface TopBarProps {
  route: RouteView;
  completedCount: number;
  totalLessons: number;
  onNavigate: (view: RouteView) => void;
  onOpenSearch: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  route,
  completedCount,
  totalLessons,
  onNavigate,
  onOpenSearch,
}) => {
  const percent =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const navItemClass = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
      active
        ? 'bg-slate-900 text-white'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="group flex items-center gap-2.5 text-left"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-2xs transition-transform group-hover:scale-105">
            <Sparkles className="h-5 w-5 text-amber-300" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
              AI KIDS ACADEMY
            </div>
            <div className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Учебная платформа • 12 месяцев
            </div>
          </div>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Основная навигация">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className={navItemClass(
              route.type === 'home' ||
                route.type === 'month' ||
                route.type === 'lesson',
            )}
          >
            <BookOpen className="h-4 w-4" />
            Программа
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'roadmap' })}
            className={navItemClass(route.type === 'roadmap')}
          >
            <MapIcon className="h-4 w-4" />
            Маршрут 144
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'teacher' })}
            className={navItemClass(route.type === 'teacher')}
          >
            <GraduationCap className="h-4 w-4" />
            Учителю
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900"
            title="Поиск по всем 144 урокам (Ctrl+K)"
          >
            <Search className="h-4 w-4 text-slate-500" />
            <span className="hidden sm:inline">Поиск урока...</span>
            <kbd className="hidden rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-400 lg:inline">
              Ctrl K
            </kbd>
          </button>

          <div
            className="hidden items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 sm:flex"
            title={`Пройдено ${completedCount} из ${totalLessons} уроков`}
          >
            <div className="text-right leading-none">
              <div className="font-mono text-xs font-bold text-slate-900">
                {completedCount}/{totalLessons}
              </div>
              <div className="mt-0.5 text-[10px] font-medium text-slate-500">
                {percent}% курса
              </div>
            </div>
            <div className="h-2 w-14 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile secondary nav bar */}
      <div className="flex items-center justify-around border-t border-slate-100 bg-white px-2 py-1.5 md:hidden">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className={navItemClass(
            route.type === 'home' ||
              route.type === 'month' ||
              route.type === 'lesson',
          )}
        >
          <BookOpen className="h-4 w-4" />
          Курс
        </button>
        <button
          type="button"
          onClick={() => onNavigate({ type: 'roadmap' })}
          className={navItemClass(route.type === 'roadmap')}
        >
          <MapIcon className="h-4 w-4" />
          144 урока
        </button>
        <button
          type="button"
          onClick={() => onNavigate({ type: 'teacher' })}
          className={navItemClass(route.type === 'teacher')}
        >
          <GraduationCap className="h-4 w-4" />
          Учителю
        </button>
      </div>
    </header>
  );
};
