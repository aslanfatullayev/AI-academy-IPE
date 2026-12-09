import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Compass,
  Filter,
  Search,
  Sparkles,
} from 'lucide-react';
import { CURRICULUM_DOCS } from '../data/courseLoader';
import type { MonthWithLessons, RouteView } from '../types';
import { MarkdownRenderer } from './MarkdownRenderer';

interface RoadmapViewProps {
  months: MonthWithLessons[];
  completedLessons: number[];
  onNavigate: (view: RouteView) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  months,
  completedLessons,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'syllabus' | 'roadmap' | 'outcomes'>(
    'syllabus',
  );
  const [quarterFilter, setQuarterFilter] = useState<number | 'all'>('all');
  const [wowOnly, setWowOnly] = useState(false);
  const [query, setQuery] = useState('');

  const completedSet = useMemo(
    () => new Set(completedLessons),
    [completedLessons],
  );

  const roadmapDoc = CURRICULUM_DOCS.find((d) => d.slug === 'annual-roadmap');
  const outcomesDoc = CURRICULUM_DOCS.find(
    (d) => d.slug === 'learning-outcomes',
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredMonths = useMemo(() => {
    return months
      .filter((m) => quarterFilter === 'all' || m.quarter === quarterFilter)
      .map((m) => ({
        ...m,
        lessons: m.lessons.filter((l) => {
          if (wowOnly && !l.isWow) return false;
          if (!normalizedQuery) return true;
          return (
            l.title.toLowerCase().includes(normalizedQuery) ||
            l.paddedId.includes(normalizedQuery) ||
            l.shortOutcome.toLowerCase().includes(normalizedQuery)
          );
        }),
      }))
      .filter((m) => m.lessons.length > 0);
  }, [months, quarterFilter, wowOnly, normalizedQuery]);

  const shownCount = filteredMonths.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div className="space-y-8 pb-16">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Compass className="h-3.5 w-3.5" />
              Учебный план AI KIDS ACADEMY
            </div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Маршрут всех 144 уроков и годовая программа
            </h1>
            <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
              Полная интерактивная карта курса по четвертям и месяцам, годовая
              дорожная карта и планируемые результаты обучения выпускника.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 p-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('syllabus')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                activeTab === 'syllabus'
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Все 144 урока
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('roadmap')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                activeTab === 'roadmap'
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Дорожная карта
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('outcomes')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                activeTab === 'outcomes'
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Результаты обучения
            </button>
          </div>
        </div>
      </section>

      {activeTab === 'syllabus' && (
        <div className="space-y-6">
          {/* Filters Toolbar */}
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Найти урок по номеру (например, 042) или теме..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                <Filter className="h-3.5 w-3.5" />
                Четверть:
              </span>
              {(['all', 1, 2, 3, 4] as const).map((q) => (
                <button
                  key={String(q)}
                  type="button"
                  onClick={() => setQuarterFilter(q)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
                    quarterFilter === q
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {q === 'all' ? 'Все' : `${q} ч.`}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setWowOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  wowOnly
                    ? 'bg-amber-400 text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-amber-50'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Только ВАУ (24)
              </button>
            </div>
          </div>

          <div className="text-xs font-semibold text-slate-500">
            Найдено уроков: {shownCount} из 144
          </div>

          {/* Months Syllabus Accordion-like List */}
          <div className="space-y-5">
            {filteredMonths.map((month) => {
              const doneCount = month.lessons.filter((l) =>
                completedSet.has(l.id),
              ).length;
              return (
                <section
                  key={month.monthNumber}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs"
                >
                  <div
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4"
                    style={{ backgroundColor: month.theme.accentBgLight }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="rounded-lg px-2.5 py-1 font-mono text-xs font-bold text-white"
                        style={{ backgroundColor: month.theme.accentHex }}
                      >
                        М{String(month.monthNumber).padStart(2, '0')}
                      </span>
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({
                              type: 'month',
                              monthNumber: month.monthNumber,
                            })
                          }
                          className="font-display text-base font-extrabold text-slate-900 hover:underline"
                        >
                          {month.title}
                        </button>
                        <div className="text-xs text-slate-600">
                          Проект: «{month.projectTitle}»
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-slate-700">
                        {doneCount}/{month.lessons.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            type: 'month',
                            monthNumber: month.monthNumber,
                          })
                        }
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        Открыть месяц →
                      </button>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {month.lessons.map((lesson) => {
                      const isDone = completedSet.has(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() =>
                            onNavigate({
                              type: 'lesson',
                              lessonNumber: lesson.id,
                            })
                          }
                          className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-slate-50"
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0 text-slate-300" />
                          )}
                          <span className="w-9 shrink-0 font-mono text-xs font-bold text-slate-500">
                            {lesson.paddedId}
                          </span>
                          <span className="flex-1 text-sm font-semibold text-slate-800">
                            {lesson.title}
                          </span>
                          {lesson.isWow && (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                              <Sparkles className="h-3 w-3" />
                              ВАУ
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            {filteredMonths.length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                По вашему запросу уроки не найдены. Попробуйте изменить фильтры
                или очистить строку поиска.
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'roadmap' && roadmapDoc && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <MarkdownRenderer
            content={roadmapDoc.markdown}
            onNavigateLesson={(lessonNumber) =>
              onNavigate({ type: 'lesson', lessonNumber })
            }
            onNavigateMonth={(monthNumber) =>
              onNavigate({ type: 'month', monthNumber })
            }
          />
        </section>
      )}

      {activeTab === 'outcomes' && outcomesDoc && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <MarkdownRenderer
            content={outcomesDoc.markdown}
            onNavigateLesson={(lessonNumber) =>
              onNavigate({ type: 'lesson', lessonNumber })
            }
            onNavigateMonth={(monthNumber) =>
              onNavigate({ type: 'month', monthNumber })
            }
          />
        </section>
      )}
    </div>
  );
};
