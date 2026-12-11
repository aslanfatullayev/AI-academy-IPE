import React, { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  FolderKanban,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { MonthWithLessons, QuizResultRecord, RouteView } from '../types';
import { LessonIllustration } from './LessonIllustration';
import { MermaidDiagram } from './MermaidDiagram';

interface MonthViewProps {
  month: MonthWithLessons;
  completedLessons: number[];
  quizResults: Record<number, QuizResultRecord>;
  onNavigate: (view: RouteView) => void;
  onToggleComplete: (lessonId: number) => void;
}

export const MonthView: React.FC<MonthViewProps> = ({
  month,
  completedLessons,
  quizResults,
  onNavigate,
  onToggleComplete,
}) => {
  const completedSet = useMemo(
    () => new Set(completedLessons),
    [completedLessons],
  );

  const completedInMonth = month.lessons.filter((l) =>
    completedSet.has(l.id),
  ).length;
  const totalInMonth = month.lessons.length || 12;
  const percent = Math.round((completedInMonth / totalInMonth) * 100);

  const nextLessonInMonth =
    month.lessons.find((l) => !completedSet.has(l.id)) ?? month.lessons[0];

  return (
    <div className="space-y-8 pb-16">
      {/* Breadcrumb + month switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Все 12 месяцев
        </button>

        <div className="flex items-center gap-2">
          {month.monthNumber > 1 && (
            <button
              type="button"
              onClick={() =>
                onNavigate({ type: 'month', monthNumber: month.monthNumber - 1 })
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              ← Месяц {month.monthNumber - 1}
            </button>
          )}
          {month.monthNumber < 12 && (
            <button
              type="button"
              onClick={() =>
                onNavigate({ type: 'month', monthNumber: month.monthNumber + 1 })
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Месяц {month.monthNumber + 1} →
            </button>
          )}
        </div>
      </div>

      {/* Month Cover Hero */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
        <div className="relative min-h-[240px] w-full overflow-hidden bg-slate-900">
          <img
            src={month.coverImage}
            alt={`Обложка: Месяц ${month.monthNumber} — ${month.title}`}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(125deg, ${month.theme.gradientFrom}EE 0%, ${month.theme.gradientTo}B8 55%, rgba(15,23,42,0.82) 100%)`,
            }}
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 p-6 sm:p-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-white/95 px-3 py-1 font-mono text-xs font-bold text-slate-900">
                  МЕСЯЦ {String(month.monthNumber).padStart(2, '0')} •{' '}
                  {month.quarter} ЧЕТВЕРТЬ
                </span>
                <span className="rounded-lg bg-slate-900/55 px-3 py-1 font-mono text-xs font-semibold text-white backdrop-blur-xs">
                  Уроки {month.lessons[0]?.paddedId ?? '001'}–
                  {month.lessons[month.lessons.length - 1]?.paddedId ?? '012'}
                </span>
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {month.title}
              </h1>
              <p className="text-sm leading-relaxed text-white/90 sm:text-base">
                {month.summary}
              </p>
            </div>

            {nextLessonInMonth && (
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    type: 'lesson',
                    lessonNumber: nextLessonInMonth.id,
                  })
                }
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-slate-900 shadow-sm transition-transform hover:scale-[1.02]"
              >
                {completedInMonth === 0
                  ? `Начать с Урока ${nextLessonInMonth.paddedId}`
                  : `Открыть Урок ${nextLessonInMonth.paddedId}`}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Info & Progress Strip */}
        <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-3 sm:p-8">
          <div
            className="rounded-2xl border p-4"
            style={{
              backgroundColor: month.theme.accentSoft,
              borderColor: month.theme.accentBorder,
            }}
          >
            <div
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
              style={{ color: month.theme.accentText }}
            >
              <FolderKanban className="h-4 w-4" />
              Главный проект месяца
            </div>
            <div className="mt-1.5 font-display text-base font-extrabold text-slate-900">
              «{month.projectTitle}»
            </div>
            <div className="mt-1 font-mono text-xs text-slate-600">
              Папка проекта: {month.projectFolder}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
              <Wrench className="h-4 w-4" />
              Инструменты модуля
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {month.tools.map((tool, i) => (
                <span
                  key={i}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
              <ShieldCheck className="h-4 w-4" />
              Фокус безопасности
            </div>
            <p className="mt-1.5 text-sm leading-snug text-emerald-950">
              {month.safetyFocus}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4 sm:px-8">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>Прогресс прохождения месяца</span>
            <span className="font-mono">
              {completedInMonth} / {totalInMonth} уроков ({percent}%)
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${percent}%`,
                backgroundColor:
                  percent === 100 ? '#10B981' : month.theme.accentHex,
              }}
            />
          </div>
        </div>
      </section>

      {/* Month Mermaid Route Diagram */}
      {month.readmeMermaid && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
          <h2 className="font-display text-lg font-extrabold text-slate-900">
            Маршрут обучения в этом месяце
          </h2>
          <MermaidDiagram
            code={month.readmeMermaid}
            accentHex={month.theme.accentHex}
            accentSoft={month.theme.accentSoft}
            accentBorder={month.theme.accentBorder}
          />
        </section>
      )}

      {/* All 12 Lessons Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
            Все 12 уроков месяца {month.monthNumber}
          </h2>
          <span className="text-sm text-slate-500">
            Уроки №6 и №12 — особенные ВАУ-занятия
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {month.lessons.map((lesson) => {
            const isDone = completedSet.has(lesson.id);
            return (
              <div
                key={lesson.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all hover:-translate-y-0.5 hover:shadow-md ${
                  lesson.isWow
                    ? 'border-amber-300 ring-1 ring-amber-200/70'
                    : isDone
                      ? 'border-emerald-200'
                      : 'border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ type: 'lesson', lessonNumber: lesson.id })
                  }
                  className="block w-full p-3 pb-0 text-left"
                >
                  <LessonIllustration
                    lessonId={lesson.id}
                    lessonInMonth={lesson.lessonInMonth}
                    isWow={lesson.isWow}
                    month={month}
                    compact
                  />
                </button>

                <div className="flex flex-1 flex-col p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="rounded-md px-2 py-0.5 font-mono text-xs font-bold"
                        style={{
                          backgroundColor: month.theme.accentSoft,
                          color: month.theme.accentText,
                        }}
                      >
                        #{lesson.paddedId}
                      </span>
                      {lesson.isWow && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                          <Sparkles className="h-3 w-3" />
                          ВАУ-УРОК №{lesson.wowIndex}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleComplete(lesson.id);
                      }}
                      title={
                        isDone
                          ? 'Отмечен как пройденный (нажми, чтобы снять)'
                          : 'Отметить урок пройденным'
                      }
                      className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-emerald-600"
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ type: 'lesson', lessonNumber: lesson.id })
                    }
                    className="flex flex-1 flex-col text-left"
                  >
                    <h3 className="font-display text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
                      {lesson.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {lesson.shortOutcome}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs font-bold">
                      <span
                        className="inline-flex items-center gap-1.5"
                        style={{ color: month.theme.accentText }}
                      >
                        <span>Открыть урок</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                      {quizResults[lesson.id] && (
                        <span className="font-mono text-[11px] font-bold text-emerald-700 tabular-nums">
                          Тест {quizResults[lesson.id].bestPercent}%
                        </span>
                      )}
                    </div>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
