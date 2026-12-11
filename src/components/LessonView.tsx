import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  FlaskConical,
  Globe,
  Lightbulb,
  Maximize2,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  Wrench,
  X,
} from 'lucide-react';
import { getLessonQuiz } from '../data/lessonQuizzes';
import { getLessonVisualBundle } from '../data/lessonVisuals';
import { getRichLessonFlow } from '../data/richLessonFlows';
import type {
  LessonRecord,
  LessonSectionKind,
  MonthWithLessons,
  QuizResultRecord,
  RouteView,
} from '../types';
import { LessonComparisonVisual } from './LessonComparisonVisual';
import { LessonConceptVisual } from './LessonConceptVisual';
import {
  ExpectedResultCard,
  FunFactCard,
  ThinkCheckCard,
} from './LessonExtras';
import { LessonQuiz } from './LessonQuiz';
import { LessonTryItBox } from './LessonTryItBox';
import { MarkdownRenderer } from './MarkdownRenderer';
import { RichLessonRenderer } from './RichLessonRenderer';
import { ToolInterfaceVisual } from './ToolInterfaceVisual';

interface LessonViewProps {
  lesson: LessonRecord;
  month: MonthWithLessons;
  prevLesson?: LessonRecord;
  nextLesson?: LessonRecord;
  isCompleted: boolean;
  completedLessons: number[];
  checkedSteps: Record<string, boolean>;
  quizResult?: QuizResultRecord;
  quizResults: Record<number, QuizResultRecord>;
  onToggleComplete: (lessonId: number) => void;
  onTogglePracticeStep: (stepKey: string) => void;
  onSaveQuizResult: (lessonId: number, score: number, totalQuestions: number) => void;
  onNavigate: (view: RouteView) => void;
}

const SECTION_STYLES: Record<
  LessonSectionKind,
  {
    icon: React.FC<{ className?: string }>;
    cardClass: string;
    badgeBg: string;
    badgeText: string;
    displayTitle?: string;
  }
> = {
  goals: {
    icon: Target,
    cardClass: 'border-blue-200/90 bg-blue-50/35',
    badgeBg: 'bg-blue-100',
    badgeText: 'text-blue-700',
    displayTitle: 'Чему ты научишься',
  },
  intro: {
    icon: Globe,
    cardClass: 'border-slate-200 bg-white',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-700',
    displayTitle: 'Что сегодня изучаем',
  },
  concept: {
    icon: Brain,
    cardClass: 'border-slate-200 bg-white',
    badgeBg: 'bg-indigo-100',
    badgeText: 'text-indigo-700',
  },
  example: {
    icon: Lightbulb,
    cardClass: 'border-amber-200/90 bg-amber-50/35',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-800',
  },
  practice: {
    icon: Wrench,
    cardClass: 'border-sky-200 bg-sky-50/30',
    badgeBg: 'bg-sky-100',
    badgeText: 'text-sky-800',
  },
  creative: {
    icon: Rocket,
    cardClass: 'border-violet-200/90 bg-violet-50/30',
    badgeBg: 'bg-violet-100',
    badgeText: 'text-violet-800',
  },
  safety: {
    icon: ShieldCheck,
    cardClass: 'border-emerald-300/90 bg-emerald-50/45',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-800',
  },
  summary: {
    icon: Star,
    cardClass: 'border-amber-200 bg-white',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-800',
  },
  other: {
    icon: BookOpen,
    cardClass: 'border-slate-200 bg-white',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-700',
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
  quizResult,
  quizResults,
  onToggleComplete,
  onTogglePracticeStep,
  onSaveQuizResult,
  onNavigate,
}) => {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const completedSet = useMemo(
    () => new Set(completedLessons),
    [completedLessons],
  );

  const visuals = useMemo(
    () => getLessonVisualBundle(lesson, month),
    [lesson, month],
  );

  const richFlow = useMemo(
    () => getRichLessonFlow(lesson, month, visuals),
    [lesson, month, visuals],
  );

  const quizQuestions = useMemo(
    () => getLessonQuiz(lesson, month),
    [lesson, month],
  );

  // Order sections cleanly into the 13-block textbook flow while preserving 100% of original sections:
  // intro -> goals -> concept -> example -> [TryIt] -> practice -> [ExpectedResult] -> creative -> [FunFact] -> safety (+ThinkCheck) -> summary -> [Quiz]
  const orderedSections = useMemo(() => {
    const priority: Record<LessonSectionKind, number> = {
      intro: 1,
      goals: 2,
      concept: 3,
      example: 4,
      practice: 5,
      creative: 6,
      safety: 7,
      summary: 8,
      other: 9,
    };
    return [...lesson.sections].sort(
      (a, b) => (priority[a.kind] ?? 9) - (priority[b.kind] ?? 9),
    );
  }, [lesson.sections]);

  const scrollToId = (domId: string) => {
    const el = document.getElementById(domId);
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
          <span className="font-mono font-bold text-slate-900 tabular-nums">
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
          {/* Block 1 & 2: Lesson Header + High-Res 3D Hero Illustration */}
          <header className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
            <div className="space-y-2.5">
              {/* Clean unboxed metadata strip */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-slate-500">
                <span
                  className="font-mono font-extrabold tabular-nums"
                  style={{ color: month.theme.accentText }}
                >
                  Урок {lesson.paddedId} из 144
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Месяц {month.monthNumber}, занятие {lesson.lessonInMonth} из 12
                </span>
                {lesson.isWow && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                      <Sparkles className="h-3.5 w-3.5" />
                      ВАУ-урок №{lesson.wowIndex}
                    </span>
                  </>
                )}
                {quizResult && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-bold text-emerald-700 tabular-nums">
                      Тест: {quizResult.bestScore}/{quizResult.totalQuestions} ({quizResult.bestPercent}%)
                    </span>
                  </>
                )}
                {isCompleted && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Пройден
                    </span>
                  </>
                )}
              </div>

              <h1 className="max-w-3xl font-display text-2xl font-extrabold leading-tight tracking-tight text-balance text-slate-900 sm:text-3xl">
                {lesson.title}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5 text-sm text-slate-500">
                <span>
                  Проект месяца:{' '}
                  <span className="font-semibold text-slate-700">
                    «{month.projectTitle}»
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => scrollToId('section-quiz')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold transition-colors hover:underline"
                  style={{ color: month.theme.accentText }}
                >
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  Перейти к тесту ({quizQuestions.length} вопр.)
                </button>
              </div>
            </div>

            {/* Visual #1: High-res 3D Hero Artwork */}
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
                    background:
                      'linear-gradient(180deg, rgba(15,23,42,0.08) 0%, rgba(15,23,42,0.0) 55%, rgba(15,23,42,0.58) 100%)',
                  }}
                />
                <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                  <span
                    className="rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold text-white shadow-xs tabular-nums"
                    style={{ backgroundColor: month.theme.accentHex }}
                  >
                    #{lesson.paddedId}
                  </span>
                  {lesson.isWow && (
                    <span className="rounded-lg bg-amber-400 px-2.5 py-1 text-xs font-extrabold text-slate-950 shadow-xs">
                      ВАУ-УРОК
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: visuals.heroImage,
                      alt: visuals.heroAlt,
                      caption: visuals.heroCaption,
                    })
                  }
                  className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-slate-900"
                  title="Увеличить главную иллюстрацию"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Увеличить</span>
                </button>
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

          {/* Lesson Content: Interleaved Visual Block Flow (when available) or Structured Textbook Sections */}
          {richFlow ? (
            <RichLessonRenderer
              lessonPaddedId={lesson.paddedId}
              lessonTitle={lesson.title}
              blocks={richFlow.blocks}
              accentHex={month.theme.accentHex}
              accentSoft={month.theme.accentSoft}
              accentBorder={month.theme.accentBorder}
              checkedSteps={checkedSteps}
              thinkCheck={visuals.thinkCheck}
              onTogglePracticeStep={onTogglePracticeStep}
              onZoomImage={setLightboxImage}
              onNavigateLesson={(lessonNumber) =>
                onNavigate({ type: 'lesson', lessonNumber })
              }
              onNavigateMonth={(monthNumber) =>
                onNavigate({ type: 'month', monthNumber })
              }
            />
          ) : (
            <div className="space-y-5">
              {orderedSections.map((section) => {
              const style = SECTION_STYLES[section.kind] ?? SECTION_STYLES.other;
              const Icon = style.icon;
              const isIntro = section.kind === 'intro';
              const isGoals = section.kind === 'goals';
              const isConcept = section.kind === 'concept';
              const isExample = section.kind === 'example';
              const isPractice = section.kind === 'practice';
              const isCreative = section.kind === 'creative';
              const isSafety = section.kind === 'safety';
              const isSummary = section.kind === 'summary';

              const headingText = style.displayTitle ?? section.cleanTitle;

              return (
                <React.Fragment key={section.id}>
                  <section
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
                          {headingText}
                        </h2>
                      </div>

                      {isPractice && (
                        <span className="text-xs font-semibold text-sky-700">
                          Отмечай шаги галочками
                        </span>
                      )}
                      {isSafety && (
                        <span className="text-xs font-semibold text-emerald-700">
                          AI Critical Thinking · AI Safety
                        </span>
                      )}
                    </div>

                    {/* Visual #2: Explanatory Infographic directly inside 'Что сегодня изучаем' */}
                    <MarkdownRenderer
                      content={section.body}
                      accentHex={month.theme.accentHex}
                      accentSoft={month.theme.accentSoft}
                      accentBorder={month.theme.accentBorder}
                      sectionStyle={
                        isGoals || isSummary
                          ? 'cards'
                          : isConcept
                            ? 'chunked'
                            : 'default'
                      }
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

                    {/* Visual #4: Side-by-side Result & Comparison Card inside 'Пример из жизни' */}
                    {isExample && (
                      <LessonComparisonVisual spec={visuals.comparison} />
                    )}

                    {/* Visual #5: Annotated Tool Interface Schematic inside 'Практическая работа' */}
                    {isPractice && (
                      <ToolInterfaceVisual
                        kind={visuals.toolKind}
                        title={visuals.toolTitle}
                        caption={visuals.toolCaption}
                        lessonPromptHint={visuals.toolHighlightPrompt}
                        accentHex={month.theme.accentHex}
                      />
                    )}

                    {/* Block 11: Interactive Think & Check inside Safety & Critical Thinking */}
                    {isSafety && (
                      <ThinkCheckCard
                        spec={visuals.thinkCheck}
                        accentHex={month.theme.accentHex}
                      />
                    )}
                  </section>

                  {/* Block 7: Interactive «Попробуй сам» Sandbox right after Example & Comparison */}
                  {isExample && (
                    <LessonTryItBox
                      key={`try-${lesson.id}`}
                      mode={visuals.tryItMode}
                      lessonTitle={lesson.title}
                      accentHex={month.theme.accentHex}
                      accentSoft={month.theme.accentSoft}
                      accentBorder={month.theme.accentBorder}
                    />
                  )}

                  {/* Block 9: Visual Expected Result Preview right after Practice */}
                  {isPractice && (
                    <ExpectedResultCard
                      spec={visuals.expectedResult}
                      accentHex={month.theme.accentHex}
                      accentSoft={month.theme.accentSoft}
                      accentBorder={month.theme.accentBorder}
                    />
                  )}

                  {/* Block 10: Interesting Fact right after Creative Task */}
                  {isCreative && <FunFactCard fact={visuals.funFact} />}
                </React.Fragment>
              );
            })}
            </div>
          )}

          {/* Block 13: Interactive Lesson Quiz (5-7 questions, 5 formats, auto-complete >=70%) */}
          <LessonQuiz
            lessonId={lesson.id}
            lessonPaddedId={lesson.paddedId}
            lessonTitle={lesson.title}
            questions={quizQuestions}
            accentHex={month.theme.accentHex}
            accentSoft={month.theme.accentSoft}
            accentBorder={month.theme.accentBorder}
            savedResult={quizResult}
            nextLesson={
              nextLesson
                ? {
                    id: nextLesson.id,
                    paddedId: nextLesson.paddedId,
                    title: nextLesson.title,
                  }
                : undefined
            }
            onCompleteQuiz={(score, total) =>
              onSaveQuizResult(lesson.id, score, total)
            }
            onNavigateNext={(id) =>
              onNavigate({ type: 'lesson', lessonNumber: id })
            }
          />

          {/* Complete Lesson Manual Override / Status Banner */}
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
                  : 'Отметка прохождения урока'}
              </div>
              <p className="text-sm text-slate-600">
                {isCompleted
                  ? quizResult?.passed
                    ? `Отлично! Тест сдан на ${quizResult.bestPercent}%, прогресс сохранён в браузере.`
                    : 'Прогресс сохранён в браузере — можно переходить к следующему уроку.'
                  : 'Пройди тест выше на 70%+ для автозачёта или отметь урок вручную.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleComplete(lesson.id)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                isCompleted
                  ? 'border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-100/60'
                  : 'bg-slate-900 text-white shadow-xs hover:bg-slate-800'
              }`}
            >
              <CheckCircle2
                className={`h-4 w-4 ${isCompleted ? 'text-emerald-600' : ''}`}
              />
              {isCompleted ? 'Снять отметку' : 'Отметить вручную'}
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
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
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
                  className="inline-flex items-center gap-1.5 text-xs font-bold"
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
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800">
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
          {/* Quick Jump to All Lesson Blocks */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="mb-3 text-xs font-bold text-slate-500">
              Маршрут урока
            </div>
            <ul className="space-y-1">
              {richFlow
                ? richFlow.tocItems.map((item, idx) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToId(item.id)}
                        className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                      >
                        <span className="w-4 shrink-0 font-mono text-[11px] font-bold text-slate-400 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span className="truncate">{item.label}</span>
                      </button>
                    </li>
                  ))
                : orderedSections.map((sec) => {
                    const st = SECTION_STYLES[sec.kind] ?? SECTION_STYLES.other;
                    const Icon = st.icon;
                    const title = st.displayTitle ?? sec.cleanTitle;
                    return (
                      <React.Fragment key={sec.id}>
                        <li>
                          <button
                            type="button"
                            onClick={() => scrollToId(`section-${sec.id}`)}
                            className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            <span className="truncate">{title}</span>
                          </button>
                        </li>
                        {sec.kind === 'example' && (
                          <li>
                            <button
                              type="button"
                              onClick={() => scrollToId('section-try-it')}
                              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                            >
                              <FlaskConical
                                className="h-3.5 w-3.5 shrink-0"
                                style={{ color: month.theme.accentHex }}
                              />
                              <span className="truncate">Попробуй сам</span>
                            </button>
                          </li>
                        )}
                        {sec.kind === 'practice' && (
                          <li>
                            <button
                              type="button"
                              onClick={() => scrollToId('section-expected-result')}
                              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                            >
                              <Trophy className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                              <span className="truncate">Ожидаемый результат</span>
                            </button>
                          </li>
                        )}
                      </React.Fragment>
                    );
                  })}
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId('section-quiz')}
                  className="mt-1 flex w-full items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: month.theme.accentSoft,
                    borderColor: month.theme.accentBorder,
                    color: month.theme.accentText,
                  }}
                >
                  <span className="flex items-center gap-2 truncate">
                    <ClipboardCheck className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">Интерактивный тест</span>
                  </span>
                  <span className="font-mono text-[11px] tabular-nums">
                    {quizResult ? `${quizResult.bestPercent}%` : `${quizQuestions.length} вопр.`}
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* All 12 Lessons of Current Month */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-500">
                Месяц {month.monthNumber}
              </span>
              <span className="font-mono text-[11px] font-bold text-slate-500 tabular-nums">
                {month.lessons.filter((l) => completedSet.has(l.id)).length}/12
              </span>
            </div>
            <ul className="space-y-1">
              {month.lessons.map((item) => {
                const active = item.id === lesson.id;
                const done = completedSet.has(item.id);
                const itemQuiz = quizResults[item.id];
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
                      <span className="font-mono text-[11px] opacity-80 tabular-nums">
                        {item.paddedId}
                      </span>
                      <span className="flex-1 truncate">{item.title}</span>
                      {itemQuiz && (
                        <span
                          className={`font-mono text-[10px] font-bold tabular-nums ${
                            active ? 'text-white/90' : 'text-emerald-700'
                          }`}
                        >
                          {itemQuiz.bestPercent}%
                        </span>
                      )}
                      {item.isWow && !itemQuiz && (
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

      {/* Lightbox Modal for Zooming Hero & Any Inline Illustration */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
        >
          <div
            className="relative max-w-4xl overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-slate-950/80 p-2 text-white transition-colors hover:bg-slate-800"
              aria-label="Закрыть просмотр"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full object-contain"
            />
            <div className="border-t border-slate-800 bg-slate-900 px-5 py-3 text-sm text-slate-200">
              {lightboxImage.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
