import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Circle,
  Globe,
  Lightbulb,
  Maximize2,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import { getLessonVisualBundle } from '../data/lessonVisuals';
import type {
  LessonRecord,
  LessonSectionKind,
  MonthWithLessons,
  RouteView,
} from '../types';
import { LessonComparisonVisual } from './LessonComparisonVisual';
import { LessonConceptVisual } from './LessonConceptVisual';
import { MarkdownRenderer } from './MarkdownRenderer';
import { ToolInterfaceVisual } from './ToolInterfaceVisual';

interface LessonViewProps {
  lesson: LessonRecord;
  month: MonthWithLessons;
  prevLesson?: LessonRecord;
  nextLesson?: LessonRecord;
  isCompleted: boolean;
  completedLessons: number[];
  checkedSteps: Record<string, boolean>;
  onToggleComplete: (lessonId: number) => void;
  onTogglePracticeStep: (stepKey: string) => void;
  onNavigate: (view: RouteView) => void;
}

const SECTION_STYLES: Record<
  LessonSectionKind,
  {
    icon: React.FC<{ className?: string }>;
    cardClass: string;
    badgeBg: string;
    badgeText: string;
    label: string;
  }
> = {
  goals: {
    icon: Target,
    cardClass: 'border-blue-200/90 bg-blue-50/40',
    badgeBg: 'bg-blue-100',
    badgeText: 'text-blue-700',
    label: 'Цели урока',
  },
  intro: {
    icon: Globe,
    cardClass: 'border-slate-200 bg-white',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-700',
    label: 'Введение',
  },
  concept: {
    icon: Brain,
    cardClass: 'border-slate-200 bg-white',
    badgeBg: 'bg-indigo-100',
    badgeText: 'text-indigo-700',
    label: 'Теория и схема',
  },
  example: {
    icon: Lightbulb,
    cardClass: 'border-amber-200/90 bg-amber-50/40',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-800',
    label: 'Пример',
  },
  practice: {
    icon: Wrench,
    cardClass: 'border-sky-200 bg-sky-50/35',
    badgeBg: 'bg-sky-100',
    badgeText: 'text-sky-800',
    label: 'Практика',
  },
  creative: {
    icon: Rocket,
    cardClass: 'border-violet-200/90 bg-violet-50/35',
    badgeBg: 'bg-violet-100',
    badgeText: 'text-violet-800',
    label: 'Творчество',
  },
  safety: {
    icon: ShieldCheck,
    cardClass: 'border-emerald-300/90 bg-emerald-50/55',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-800',
    label: 'Безопасность',
  },
  summary: {
    icon: Star,
    cardClass: 'border-amber-300/80 bg-linear-to-br from-amber-50/60 to-white',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-800',
    label: 'Итог',
  },
  other: {
    icon: BookOpen,
    cardClass: 'border-slate-200 bg-white',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-700',
    label: 'Раздел',
  },
};

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  month,
  prevLesson,
  nextLesson,
  isCompleted,
  completedLessons,
  checkedSteps,
  onToggleComplete,
  onTogglePracticeStep,
  onNavigate,
}) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const completedSet = useMemo(
    () => new Set(completedLessons),
    [completedLessons],
  );

  const visuals = useMemo(
    () => getLessonVisualBundle(lesson, month),
    [lesson, month],
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(`section-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="font-semibold text-slate-500 transition-colors hover:text-slate-900"
          >
            Главная
          </button>
          <span className="text-slate-300">/</span>
          <button
            type="button"
            onClick={() =>
              onNavigate({ type: 'month', monthNumber: month.monthNumber })
            }
            className="font-semibold text-slate-600 transition-colors hover:text-slate-900"
          >
            Месяц {month.monthNumber}: {month.shortTitle}
          </button>
          <span className="text-slate-300">/</span>
          <span className="font-mono font-bold text-slate-900">
            Урок {lesson.paddedId}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            onNavigate({ type: 'month', monthNumber: month.monthNumber })
          }
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          К списку уроков месяца
        </button>
      </div>

      {/* Main 2-column textbook layout */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Primary lesson column */}
        <article className="space-y-6 lg:col-span-8 xl:col-span-9">
          {/* Lesson Title + Visual #1: Main 3D Hero Illustration */}
          <header className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-lg px-2.5 py-1 font-mono text-xs font-bold"
                  style={{
                    backgroundColor: month.theme.accentSoft,
                    color: month.theme.accentText,
                  }}
                >
                  УРОК {lesson.paddedId} ИЗ 144
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  Месяц {month.monthNumber} • Занятие {lesson.lessonInMonth} из 12
                </span>
                {lesson.isWow && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
                    <Sparkles className="h-3.5 w-3.5" />
                    ВАУ-УРОК №{lesson.wowIndex}
                  </span>
                )}
                {isCompleted && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Пройден
                  </span>
                )}
              </div>

              <h1 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl">
                {lesson.title}
              </h1>

              <p className="text-sm text-slate-500">
                Проект месяца:{' '}
                <span className="font-semibold text-slate-700">
                  «{month.projectTitle}»
                </span>
              </p>
            </div>

            {/* Visual #1: High-res 3D Hero Artwork right after Lesson Title */}
            <figure className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
              <div className="group relative aspect-16/9 w-full overflow-hidden bg-slate-900">
                <img
                  src={visuals.heroImage}
                  alt={visuals.heroAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, rgba(15,23,42,0.08) 0%, rgba(15,23,42,0.0) 55%, rgba(15,23,42,0.52) 100%)`,
                  }}
                />
                <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                  <span
                    className="rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold text-white shadow-xs"
                    style={{ backgroundColor: month.theme.accentHex }}
                  >
                    #{lesson.paddedId}
                  </span>
                  {lesson.isWow && (
                    <span className="rounded-lg bg-amber-400 px-2.5 py-1 text-xs font-extrabold text-slate-950 shadow-xs">
                      ★ ВАУ-УРОК
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-slate-900"
                  title="Увеличить главную иллюстрацию"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Увеличить</span>
                </button>
                {/* Lesson progress dots strip along bottom */}
                <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 12 }).map((_, idx) => (
                      <span
                        key={idx}
                        className="h-1.5 rounded-full transition-all"
                        style={{
                          width: idx + 1 === lesson.lessonInMonth ? '22px' : '7px',
                          backgroundColor:
                            idx + 1 <= lesson.lessonInMonth
                              ? '#FFFFFF'
                              : 'rgba(255,255,255,0.38)',
                        }}
                      />
                    ))}
                  </div>
                  <span className="rounded-md bg-slate-900/65 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
                    Главная иллюстрация урока
                  </span>
                </div>
              </div>
              <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs leading-relaxed text-slate-600">
                {visuals.heroCaption}
              </figcaption>
            </figure>
          </header>

          {/* All 8 Structured Lesson Sections with Distributed Visual Aids (#2, #3 Mermaid, #4 Comparison, #5 Tool Interface) */}
          <div className="space-y-5">
            {lesson.sections.map((section) => {
              const style = SECTION_STYLES[section.kind] ?? SECTION_STYLES.other;
              const Icon = style.icon;
              const isPractice = section.kind === 'practice';
              const isIntro = section.kind === 'intro';
              const isExample = section.kind === 'example';

              return (
                <section
                  key={section.id}
                  id={`section-${section.id}`}
                  className={`scroll-mt-24 rounded-3xl border p-5 shadow-2xs sm:p-7 ${style.cardClass}`}
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.badgeBg} ${style.badgeText}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                        {section.cleanTitle}
                      </h2>
                    </div>

                    {isPractice && (
                      <span className="rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-sky-700 ring-1 ring-sky-200">
                        Отмечай выполненные шаги галочками
                      </span>
                    )}
                  </div>

                  {/* Original / authored Markdown body (including Visual #3: Mermaid diagram inside 'concept') */}
                  <MarkdownRenderer
                    content={section.body}
                    accentHex={month.theme.accentHex}
                    accentSoft={month.theme.accentSoft}
                    accentBorder={month.theme.accentBorder}
                    interactiveChecklistPrefix={
                      isPractice ? `lesson-${lesson.paddedId}` : undefined
                    }
                    checkedSteps={checkedSteps}
                    onToggleStep={onTogglePracticeStep}
                    onNavigateLesson={(lessonNumber) =>
                      onNavigate({ type: 'lesson', lessonNumber })
                    }
                    onNavigateMonth={(monthNumber) =>
                      onNavigate({ type: 'month', monthNumber })
                    }
                  />

                  {/* Visual #2: Explanatory Infographic Scene right inside 'Знакомство с темой' */}
                  {isIntro && (
                    <LessonConceptVisual
                      kind={visuals.conceptKind}
                      title={visuals.conceptTitle}
                      caption={visuals.conceptCaption}
                      accentHex={month.theme.accentHex}
                      accentSoft={month.theme.accentSoft}
                      accentBorder={month.theme.accentBorder}
                    />
                  )}

                  {/* Visual #4: Side-by-side Result & Comparison Card right inside 'Пример из жизни' */}
                  {isExample && (
                    <LessonComparisonVisual spec={visuals.comparison} />
                  )}

                  {/* Visual #5: Annotated Tool Interface Schematic right inside 'Практическая работа' */}
                  {isPractice && (
                    <ToolInterfaceVisual
                      kind={visuals.toolKind}
                      title={visuals.toolTitle}
                      caption={visuals.toolCaption}
                      lessonPromptHint={visuals.toolHighlightPrompt}
                      accentHex={month.theme.accentHex}
                    />
                  )}
                </section>
              );
            })}
          </div>

          {/* Complete Lesson Action Banner */}
          <div
            className={`flex flex-col items-start justify-between gap-4 rounded-3xl border p-6 sm:flex-row sm:items-center ${
              isCompleted
                ? 'border-emerald-200 bg-emerald-50/70'
                : 'border-slate-200 bg-white'
            }`}
          >
            <div className="space-y-1">
              <div className="font-display text-lg font-extrabold text-slate-900">
                {isCompleted
                  ? `Урок ${lesson.paddedId} успешно пройден!`
                  : 'Завершил изучение и практику?'}
              </div>
              <p className="text-sm text-slate-600">
                {isCompleted
                  ? 'Отличная работа! Твой прогресс сохранён в браузере — можно переходить к следующему уроку.'
                  : 'Отметь урок пройденным, чтобы обновить шкалу прогресса модуля и всей академии.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleComplete(lesson.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all ${
                isCompleted
                  ? 'border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-100/60'
                  : 'bg-slate-900 text-white shadow-xs hover:bg-slate-800'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Снять отметку
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Отметить урок пройденным
                </>
              )}
            </button>
          </div>

          {/* Prev / Next Lesson Navigation */}
          <nav
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            aria-label="Переход между уроками"
          >
            {prevLesson ? (
              <button
                type="button"
                onClick={() =>
                  onNavigate({ type: 'lesson', lessonNumber: prevLesson.id })
                }
                className="group flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-slate-300 hover:shadow-sm"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  Предыдущий урок ({prevLesson.paddedId})
                </span>
                <span className="mt-1.5 line-clamp-2 font-display text-sm font-bold text-slate-900 group-hover:text-blue-700">
                  {prevLesson.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <button
                type="button"
                onClick={() =>
                  onNavigate({ type: 'lesson', lessonNumber: nextLesson.id })
                }
                className="group flex flex-col items-end rounded-2xl border border-slate-200 bg-white p-4 text-right transition-all hover:border-slate-300 hover:shadow-sm"
              >
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                  style={{ color: month.theme.accentText }}
                >
                  Следующий урок ({nextLesson.paddedId})
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-1.5 line-clamp-2 font-display text-sm font-bold text-slate-900 group-hover:text-blue-700">
                  {nextLesson.title}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate({ type: 'home' })}
                className="group flex flex-col items-end rounded-2xl border border-amber-300 bg-amber-50 p-4 text-right transition-all hover:shadow-sm"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">
                  Финал курса!
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1.5 font-display text-sm font-bold text-slate-900">
                  Вернуться на главную AI KIDS ACADEMY
                </span>
              </button>
            )}
          </nav>
        </article>

        {/* Sticky Sidebar: Sections TOC + Month 12-Lesson Switcher */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4 xl:col-span-3">
          {/* Quick Jump to Lesson Sections */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Разделы урока
            </div>
            <ul className="space-y-1">
              {lesson.sections.map((sec) => {
                const st = SECTION_STYLES[sec.kind] ?? SECTION_STYLES.other;
                const Icon = st.icon;
                return (
                  <li key={sec.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="truncate">{sec.cleanTitle}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* All 12 Lessons of Current Month */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Месяц {month.monthNumber}
              </span>
              <span className="font-mono text-[11px] font-bold text-slate-500">
                {month.lessons.filter((l) => completedSet.has(l.id)).length}/12
              </span>
            </div>
            <ul className="space-y-1">
              {month.lessons.map((item) => {
                const active = item.id === lesson.id;
                const done = completedSet.has(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ type: 'lesson', lessonNumber: item.id })
                      }
                      className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                        active
                          ? 'font-bold text-white shadow-2xs'
                          : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                      style={
                        active
                          ? { backgroundColor: month.theme.accentHex }
                          : undefined
                      }
                    >
                      {done ? (
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? 'text-white' : 'text-emerald-500'
                          }`}
                        />
                      ) : (
                        <Circle
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? 'text-white/75' : 'text-slate-300'
                          }`}
                        />
                      )}
                      <span className="font-mono text-[11px] opacity-80">
                        {item.paddedId}
                      </span>
                      <span className="flex-1 truncate">{item.title}</span>
                      {item.isWow && (
                        <Sparkles
                          className={`h-3 w-3 shrink-0 ${
                            active ? 'text-amber-300' : 'text-amber-500'
                          }`}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>

      {/* Clean Lightbox Modal for Zooming Hero Illustration */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={visuals.heroAlt}
        >
          <div
            className="relative max-w-4xl overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-3 top-3 z-10 rounded-full bg-slate-950/80 p-2 text-white transition-colors hover:bg-slate-800"
              aria-label="Закрыть просмотр"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={visuals.heroImage}
              alt={visuals.heroAlt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full object-contain"
            />
            <div className="border-t border-slate-800 bg-slate-900 px-5 py-3 text-sm text-slate-200">
              {visuals.heroCaption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
