import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ACADEMY_IMAGES, QUARTERS } from '../data/courseMeta';
import type { LessonRecord, MonthWithLessons, RouteView } from '../types';
import { MonthCoverCard } from './MonthCoverCard';

interface HomeViewProps {
  months: MonthWithLessons[];
  completedLessons: number[];
  lastVisitedLesson: LessonRecord | null;
  onNavigate: (view: RouteView) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  months,
  completedLessons,
  lastVisitedLesson,
  onNavigate,
}) => {
  const [selectedQuarter, setSelectedQuarter] = useState<number | 'all'>('all');

  const completedSet = useMemo(
    () => new Set(completedLessons),
    [completedLessons],
  );

  const nextLessonId = useMemo(() => {
    if (lastVisitedLesson) return lastVisitedLesson.id;
    for (let i = 1; i <= 144; i++) {
      if (!completedSet.has(i)) return i;
    }
    return 1;
  }, [completedSet, lastVisitedLesson]);

  const filteredMonths = useMemo(() => {
    if (selectedQuarter === 'all') return months;
    return months.filter((m) => m.quarter === selectedQuarter);
  }, [months, selectedQuarter]);

  const completedCount = completedLessons.length;
  const totalLessons = 144;

  return (
    <div className="space-y-12 pb-16">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
        <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              Годовая программа для школьников 3–7 классов
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
                AI KIDS ACADEMY — учебная лаборатория искусственного интеллекта
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                От первых шагов за компьютером и точных промптов — к собственной
                иллюстрированной книге, бренду, мультфильму, игре в Scratch,
                обучению моделей ИИ, 3D-городу будущего, веб-приложению и
                чат-боту.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  onNavigate({ type: 'lesson', lessonNumber: nextLessonId })
                }
                className="inline-flex items-center gap-2.5 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-xs transition-all hover:bg-slate-800"
              >
                <Play className="h-4 w-4 fill-current" />
                {lastVisitedLesson
                  ? `Продолжить: Урок ${lastVisitedLesson.paddedId}`
                  : completedCount > 0
                    ? `Следующий урок ${String(nextLessonId).padStart(3, '0')}`
                    : 'Начать с Урока 001'}
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ type: 'roadmap' })}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <Compass className="h-4 w-4 text-slate-500" />
                Маршрут всех 144 уроков
              </button>
            </div>

            {/* Clean Academy Metrics Strip */}
            <div className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-6 sm:gap-5">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:p-4">
                <div className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  144
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-600 sm:text-sm">
                  уроков в учебнике
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:p-4">
                <div className="font-display text-2xl font-extrabold text-blue-600 sm:text-3xl">
                  12
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-600 sm:text-sm">
                  итоговых проектов
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:p-4">
                <div className="font-display text-2xl font-extrabold text-amber-600 sm:text-3xl">
                  24
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-600 sm:text-sm">
                  ВАУ-занятия
                </div>
              </div>
            </div>
          </div>

          {/* Hero Artwork */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
              <img
                src={ACADEMY_IMAGES.heroLab}
                alt="Светлая учебная лаборатория AI KIDS ACADEMY"
                referrerPolicy="no-referrer"
                className="aspect-4/3 w-full object-cover"
              />
              <div className="border-t border-slate-200 bg-white/95 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Твой прогресс по курсу
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-slate-900">
                      Пройдено {completedCount} из {totalLessons} уроков
                    </div>
                  </div>
                  <span className="rounded-xl bg-emerald-50 px-3 py-1 font-mono text-sm font-bold text-emerald-700">
                    {Math.round((completedCount / totalLessons) * 100)}%
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{
                      width: `${Math.round((completedCount / totalLessons) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Quarters Track Overview */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
              Четыре четверти большого путешествия
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Выбери четверть, чтобы сфокусироваться на нужном этапе, или
              просматривай все 12 модулей сразу.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <button
            type="button"
            onClick={() => setSelectedQuarter('all')}
            className={`rounded-2xl border p-4 text-left transition-all ${
              selectedQuarter === 'all'
                ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
            }`}
          >
            <div
              className={`font-mono text-xs font-bold ${
                selectedQuarter === 'all' ? 'text-amber-300' : 'text-slate-500'
              }`}
            >
              ВЕСЬ ГОД
            </div>
            <div className="mt-1 font-display text-base font-extrabold">
              Все 12 месяцев
            </div>
            <div
              className={`mt-1 text-xs leading-snug ${
                selectedQuarter === 'all' ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              Полная программа из 144 уроков
            </div>
          </button>

          {QUARTERS.map((q) => {
            const active = selectedQuarter === q.id;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setSelectedQuarter(q.id)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                <div
                  className={`font-mono text-xs font-bold ${
                    active ? 'text-amber-300' : 'text-blue-600'
                  }`}
                >
                  {q.name.toUpperCase()} • М{q.months[0]}–М{q.months[2]}
                </div>
                <div className="mt-1 font-display text-sm font-extrabold leading-snug">
                  {q.title}
                </div>
                <div
                  className={`mt-1 line-clamp-2 text-xs leading-snug ${
                    active ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {q.description}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 12 Months Grid */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
            {selectedQuarter === 'all'
              ? 'Все 12 месяцев программы'
              : `Модули ${selectedQuarter}-й четверти`}
          </h2>
          <span className="text-sm font-medium text-slate-500">
            Показано модулей: {filteredMonths.length}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMonths.map((month) => {
            const completedInMonth = month.lessons.filter((l) =>
              completedSet.has(l.id),
            ).length;
            return (
              <MonthCoverCard
                key={month.monthNumber}
                month={month}
                completedInMonth={completedInMonth}
                onSelect={(monthNumber) =>
                  onNavigate({ type: 'month', monthNumber })
                }
              />
            );
          })}
        </div>
      </section>

      {/* Pedagogical Pillars Footer Strip */}
      <section className="grid grid-cols-1 gap-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 md:grid-cols-3">
        <div className="space-y-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <BookOpen className="h-5 w-5" />
          </div>
          <h3 className="font-display text-base font-bold text-slate-900">
            Единая структура каждого урока
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            Все 144 урока включают цели, понятную теорию со схемой и таблицей,
            пример из жизни, пошаговую практику с альтернативой без регистрации
            и творческое задание.
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h3 className="font-display text-base font-bold text-slate-900">
            Безопасность и критическое мышление
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            В каждом уроке есть отдельный блок цифровой безопасности: защита
            личных данных, проверка фактов, распознавание галлюцинаций ИИ и
            честное авторство.
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Award className="h-5 w-5" />
          </div>
          <h3 className="font-display text-base font-bold text-slate-900">
            Материалы для учителя и родителей
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            В разделе преподавателя доступны критерии оценивания проектов,
            методические ориентиры и ключи к заданиям из репозитория курса.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'teacher' })}
            className="inline-flex items-center gap-1.5 pt-1 text-sm font-bold text-slate-900 hover:text-blue-600"
          >
            Открыть раздел учителя
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
