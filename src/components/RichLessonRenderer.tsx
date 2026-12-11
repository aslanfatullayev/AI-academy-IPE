import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Lightbulb,
  Maximize2,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  Wrench,
} from 'lucide-react';
import type {
  ConceptVisualKind,
  ThinkCheckSpec,
  ToolInterfaceKind,
  TryItMode,
} from '../data/lessonVisuals';
import type { LessonPipelineStep, LessonStoryBlock } from '../types';
import { LessonConceptVisual } from './LessonConceptVisual';
import { LessonCustomDiagram } from './LessonCustomDiagram';
import { ThinkCheckCard } from './LessonExtras';
import { LessonTryItBox } from './LessonTryItBox';
import { MarkdownRenderer } from './MarkdownRenderer';
import { ToolInterfaceVisual } from './ToolInterfaceVisual';

interface RichLessonRendererProps {
  lessonPaddedId: string;
  lessonTitle: string;
  blocks: LessonStoryBlock[];
  accentHex: string;
  accentSoft: string;
  accentBorder: string;
  checkedSteps: Record<string, boolean>;
  thinkCheck: ThinkCheckSpec;
  onTogglePracticeStep: (stepKey: string) => void;
  onZoomImage: (img: { src: string; alt: string; caption: string }) => void;
  onNavigateLesson?: (lessonNumber: number) => void;
  onNavigateMonth?: (monthNumber: number) => void;
}

/** Renders lightweight inline Markdown (**bold**, `code`, *italic*) cleanly without raw symbols */
function renderRichInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (match[2] !== undefined) {
      parts.push(
        <code
          key={keyIdx++}
          className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[0.88em] text-slate-800"
        >
          {match[2]}
        </code>,
      );
    } else if (match[3] !== undefined) {
      parts.push(
        <strong key={keyIdx++} className="font-semibold text-slate-900">
          {match[3]}
        </strong>,
      );
    } else if (match[4] !== undefined) {
      parts.push(
        <em key={keyIdx++} className="italic text-slate-700">
          {match[4]}
        </em>,
      );
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

const ResilientFigureImage: React.FC<{
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
  onZoom: () => void;
}> = ({ src, alt, caption, aspectClass = 'aspect-16/9', onZoom }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group relative ${aspectClass} w-full overflow-hidden bg-slate-100`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 p-6 text-center text-slate-500">
          <Sparkles className="mb-2 h-8 w-8 text-slate-400" />
          <p className="text-sm font-semibold text-slate-700">{alt}</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      )}

      {!failed && (
        <button
          type="button"
          onClick={onZoom}
          className="absolute right-3 top-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-slate-900/75 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-slate-900"
          aria-label={`Увеличить: ${alt}`}
          title={caption}
        >
          <Maximize2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Увеличить</span>
        </button>
      )}
    </div>
  );
};

const InteractivePipelineBlock: React.FC<{
  id: string;
  title: string;
  intro: string;
  steps: LessonPipelineStep[];
  caption: string;
}> = ({ id, title, intro, steps, caption }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];

  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-7"
    >
      <div className="space-y-2">
        <p className="text-xs font-semibold text-slate-500">
          Интерактивная инфографика · нажми на любой шаг
        </p>
        <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
          {title}
        </h2>
        <p className="max-w-3xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
          {renderRichInline(intro)}
        </p>
      </div>

      {/* 4-Stage Visual Flow Row */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div key={s.step} className="relative flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex min-h-[116px] w-full flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50/80 text-slate-800 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-extrabold text-white tabular-nums"
                    style={{ backgroundColor: s.accentHex }}
                  >
                    {s.step}
                  </span>
                  {idx < steps.length - 1 && (
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-white/70' : 'text-slate-400'
                      }`}
                    />
                  )}
                </div>

                <div className="mt-3">
                  <div className="font-display text-base font-extrabold leading-snug">
                    {s.label}
                  </div>
                  <div
                    className={`mt-1 text-xs leading-relaxed ${
                      isActive ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {s.shortDesc}
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Live Step Explanation Panel */}
      {activeStep && (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-extrabold text-white tabular-nums"
                style={{ backgroundColor: activeStep.accentHex }}
              >
                {activeStep.step}
              </span>
              <h3 className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
                Шаг {activeStep.step}: {activeStep.label}
              </h3>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev > 0 ? prev - 1 : steps.length - 1,
                  )
                }
                className="min-h-[36px] rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                Назад
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % steps.length)
                }
                className="min-h-[36px] rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Дальше
              </button>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
            {renderRichInline(activeStep.detail)}
          </p>

          <div className="mt-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700">
            <span className="font-bold text-slate-900">Пример: </span>
            {renderRichInline(activeStep.example)}
          </div>
        </div>
      )}

      <p className="mt-3 text-xs leading-relaxed text-slate-500">{caption}</p>
    </section>
  );
};

const PromptCopyBox: React.FC<{ prompt: string; accentHex: string }> = ({
  prompt,
  accentHex,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-white">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/60 px-4 py-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
          <Sparkles className="h-3.5 w-3.5" style={{ color: accentHex }} />
          Готовый пример запроса / команды
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-100 transition-colors hover:bg-slate-700"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              Скопировано
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Копировать
            </>
          )}
        </button>
      </div>
      <p className="px-4 py-3.5 font-mono text-sm leading-relaxed text-slate-100 whitespace-pre-wrap">
        {prompt}
      </p>
    </div>
  );
};

export const RichLessonRenderer: React.FC<RichLessonRendererProps> = ({
  lessonPaddedId,
  lessonTitle,
  blocks,
  accentHex,
  accentSoft,
  accentBorder,
  checkedSteps,
  thinkCheck,
  onTogglePracticeStep,
  onZoomImage,
  onNavigateLesson,
  onNavigateMonth,
}) => {
  return (
    <div className="space-y-6">
      {blocks.map((block) => {
        switch (block.type) {
          case 'goals':
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 rounded-3xl border border-blue-200/80 bg-blue-50/35 p-5 sm:p-7"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Target className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                    {block.title}
                  </h2>
                </div>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {block.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex flex-col gap-2.5 rounded-2xl border border-slate-200/90 bg-white p-4"
                    >
                      <span
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-extrabold text-white tabular-nums"
                        style={{ backgroundColor: accentHex }}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-sm leading-relaxed text-slate-700">
                        {renderRichInline(item)}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            );

          case 'narrative':
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 space-y-3 pt-2"
              >
                {block.kicker && (
                  <p className="text-xs font-semibold text-slate-500">
                    {block.kicker}
                  </p>
                )}
                <h2 className="font-display text-xl font-extrabold tracking-tight text-balance text-slate-900 sm:text-2xl">
                  {block.title}
                </h2>
                <div className="max-w-3xl space-y-2.5 text-[15px] leading-7 text-slate-700 sm:text-base">
                  {block.paragraphs.map((p, idx) => (
                    <p key={idx}>{renderRichInline(p)}</p>
                  ))}
                </div>
              </section>
            );

          case 'illustration':
            return (
              <figure
                key={block.id}
                id={block.id}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xs"
              >
                <ResilientFigureImage
                  src={block.src}
                  alt={block.alt}
                  caption={block.caption}
                  aspectClass={
                    block.aspect === '4/3' ? 'aspect-4/3' : 'aspect-16/9'
                  }
                  onZoom={() =>
                    onZoomImage({
                      src: block.src,
                      alt: block.alt,
                      caption: block.caption,
                    })
                  }
                />
                <figcaption className="border-t border-slate-200 bg-white px-5 py-3.5 text-sm leading-relaxed text-slate-600">
                  {renderRichInline(block.caption)}
                </figcaption>
              </figure>
            );

          case 'conceptGraphic':
            return (
              <div key={block.id} id={block.id} className="scroll-mt-24">
                <LessonConceptVisual
                  kind={block.kind as ConceptVisualKind}
                  title={block.title}
                  caption={block.caption}
                  accentHex={accentHex}
                  accentSoft={accentSoft}
                  accentBorder={accentBorder}
                />
              </div>
            );

          case 'customDiagram':
            return (
              <div key={block.id} id={block.id} className="scroll-mt-24">
                <LessonCustomDiagram
                  kind={block.kind}
                  title={block.title}
                  caption={block.caption}
                  accentHex={accentHex}
                />
              </div>
            );

          case 'markdownExtras':
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-7"
              >
                {block.title && (
                  <div className="mb-3 space-y-1">
                    <h3 className="font-display text-lg font-extrabold text-slate-900">
                      {block.title}
                    </h3>
                    {block.subtitle && (
                      <p className="text-xs text-slate-500">{block.subtitle}</p>
                    )}
                  </div>
                )}
                <MarkdownRenderer
                  content={block.markdown}
                  accentHex={accentHex}
                  accentSoft={accentSoft}
                  accentBorder={accentBorder}
                  onNavigateLesson={onNavigateLesson}
                  onNavigateMonth={onNavigateMonth}
                />
              </section>
            );

          case 'gallery':
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 space-y-4"
              >
                {(block.title || block.subtitle) && (
                  <div className="space-y-1.5">
                    {block.title && (
                      <h3 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                        {block.title}
                      </h3>
                    )}
                    {block.subtitle && (
                      <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                        {renderRichInline(block.subtitle)}
                      </p>
                    )}
                  </div>
                )}

                <div
                  className={`grid grid-cols-1 gap-4 ${
                    block.columns === 2 ? 'sm:grid-cols-2' : 'md:grid-cols-3'
                  }`}
                >
                  {block.items.map((item, idx) => (
                    <figure
                      key={idx}
                      className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs"
                    >
                      <ResilientFigureImage
                        src={item.image}
                        alt={item.alt}
                        caption={`${item.title} — ${item.caption}`}
                        aspectClass="aspect-4/3"
                        onZoom={() =>
                          onZoomImage({
                            src: item.image,
                            alt: item.alt,
                            caption: `${item.title}: ${item.caption}`,
                          })
                        }
                      />
                      <figcaption className="flex flex-1 flex-col gap-1.5 border-t border-slate-200 p-4">
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-extrabold text-white tabular-nums"
                            style={{ backgroundColor: accentHex }}
                          >
                            {idx + 1}
                          </span>
                          <span className="font-display text-base font-extrabold text-slate-900">
                            {item.title}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600">
                          {renderRichInline(item.caption)}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            );

          case 'visualComparison':
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-7"
              >
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500">
                    Наглядное сравнение
                  </p>
                  <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                    {block.title}
                  </h2>
                  <p className="max-w-3xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
                    {renderRichInline(block.intro)}
                  </p>
                </div>

                <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  <ResilientFigureImage
                    src={block.image}
                    alt={block.imageAlt}
                    caption={block.imageCaption}
                    aspectClass="aspect-16/9"
                    onZoom={() =>
                      onZoomImage({
                        src: block.image,
                        alt: block.imageAlt,
                        caption: block.imageCaption,
                      })
                    }
                  />
                  <figcaption className="border-t border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {renderRichInline(block.imageCaption)}
                  </figcaption>
                </figure>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5">
                    <div className="font-display text-base font-extrabold text-slate-900">
                      {block.leftTitle}
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-slate-500">
                      {block.leftSubtitle}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-700">
                      {block.leftItems.map((it, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                          <span className="leading-relaxed">
                            {renderRichInline(it)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="rounded-2xl border p-4 sm:p-5"
                    style={{
                      backgroundColor: accentSoft,
                      borderColor: accentBorder,
                    }}
                  >
                    <div className="font-display text-base font-extrabold text-slate-900">
                      {block.rightTitle}
                    </div>
                    <p
                      className="mt-0.5 text-xs font-semibold"
                      style={{ color: accentHex }}
                    >
                      {block.rightSubtitle}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-800">
                      {block.rightItems.map((it, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: accentHex }}
                          />
                          <span className="leading-relaxed">
                            {renderRichInline(it)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            );

          case 'pipeline':
            return (
              <InteractivePipelineBlock
                key={block.id}
                id={block.id}
                title={block.title}
                intro={block.intro}
                steps={block.steps}
                caption={block.caption}
              />
            );

          case 'tryIt':
            return (
              <div key={block.id} id={block.id} className="scroll-mt-24">
                <LessonTryItBox
                  key={`try-${lessonPaddedId}-${block.mode}`}
                  mode={block.mode as TryItMode}
                  lessonTitle={lessonTitle}
                  accentHex={accentHex}
                  accentSoft={accentSoft}
                  accentBorder={accentBorder}
                />
              </div>
            );

          case 'practiceSteps':
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 rounded-3xl border border-sky-200 bg-sky-50/35 p-5 shadow-2xs sm:p-7"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-sky-200/70 pb-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-800">
                      <Wrench className="h-5 w-5" />
                    </div>
                    <h2 className="font-display text-xl font-extrabold text-slate-900">
                      {block.title}
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-sky-800">
                    Отмечай шаги галочками
                  </span>
                </div>

                <p className="text-[15px] leading-relaxed text-slate-700 sm:text-base">
                  {renderRichInline(block.intro)}
                </p>

                <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
                  <span className="font-bold text-slate-900">
                    Инструмент — {block.toolName}:{' '}
                  </span>
                  {renderRichInline(block.toolNote)}
                  {block.alternativeNote && (
                    <p className="mt-2 text-xs text-slate-500">
                      {renderRichInline(block.alternativeNote)}
                    </p>
                  )}
                </div>

                {block.promptToCopy && (
                  <PromptCopyBox
                    prompt={block.promptToCopy}
                    accentHex={accentHex}
                  />
                )}

                <ul className="mt-4 space-y-2.5">
                  {block.steps.map((step, idx) => {
                    const key = `lesson-${lessonPaddedId}-step-${idx}`;
                    const isChecked = Boolean(checkedSteps[key]);
                    return (
                      <li key={key}>
                        <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-slate-300">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => onTogglePracticeStep(key)}
                            className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-blue-600"
                          />
                          <span className="pt-0.5 font-mono text-xs font-bold text-slate-400 tabular-nums">
                            {idx + 1}.
                          </span>
                          <span
                            className={`flex-1 text-sm leading-relaxed transition-colors ${
                              isChecked
                                ? 'text-slate-400 line-through'
                                : 'text-slate-800'
                            }`}
                          >
                            {renderRichInline(step)}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-4 text-xs leading-relaxed text-slate-600">
                  <span className="font-bold text-slate-800">
                    Как проверить себя:{' '}
                  </span>
                  {renderRichInline(block.checkHint)}
                </p>
              </section>
            );

          case 'toolScreenshot':
            return (
              <div key={block.id} id={block.id} className="scroll-mt-24">
                <ToolInterfaceVisual
                  kind={block.kind as ToolInterfaceKind}
                  title={block.title}
                  caption={block.caption}
                  lessonPromptHint={block.promptHint}
                  accentHex={accentHex}
                />
              </div>
            );

          case 'expectedOutcome':
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-2xs"
              >
                <div className="flex items-center gap-3 border-b border-emerald-100 bg-emerald-50/50 px-5 py-4 sm:px-7">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-slate-900">
                      {block.title}
                    </h3>
                    <p className="text-xs text-slate-600">{block.subtitle}</p>
                  </div>
                </div>

                {block.customDiagramKind ? (
                  <div className="p-4 sm:p-5">
                    <LessonCustomDiagram
                      kind={block.customDiagramKind}
                      accentHex={accentHex}
                      compact
                    />
                  </div>
                ) : block.image ? (
                  <ResilientFigureImage
                    src={block.image}
                    alt={block.imageAlt || block.title}
                    caption={block.imageCaption}
                    aspectClass="aspect-16/9"
                    onZoom={() =>
                      onZoomImage({
                        src: block.image!,
                        alt: block.imageAlt || block.title,
                        caption: block.imageCaption,
                      })
                    }
                  />
                ) : null}

                <div className="space-y-3 border-t border-slate-200 p-5 sm:p-6">
                  <p className="text-sm leading-relaxed text-slate-600">
                    {renderRichInline(block.imageCaption)}
                  </p>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {block.checklist.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 rounded-xl border border-emerald-100 bg-emerald-50/40 p-3 text-xs font-medium leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{renderRichInline(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );

          case 'creative':
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 space-y-4 rounded-3xl border border-violet-200 bg-violet-50/35 p-5 shadow-2xs sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-800">
                    <Rocket className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                    {block.title}
                  </h2>
                </div>

                <p className="text-[15px] leading-relaxed text-slate-700 sm:text-base">
                  {renderRichInline(block.prompt)}
                </p>

                {block.bullets && block.bullets.length > 0 && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {block.bullets.map((b, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-violet-200/80 bg-white p-4 text-sm leading-relaxed text-slate-700"
                      >
                        {renderRichInline(b)}
                      </div>
                    ))}
                  </div>
                )}

                {block.funFact && (
                  <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                    <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                    <div className="text-sm leading-relaxed text-slate-700">
                      <span className="font-bold text-slate-900">
                        Интересный факт:{' '}
                      </span>
                      {renderRichInline(block.funFact)}
                    </div>
                  </div>
                )}
              </section>
            );

          case 'safety':
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 space-y-5 rounded-3xl border border-emerald-200 bg-emerald-50/40 p-5 shadow-2xs sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                      {block.title}
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-emerald-800">
                    AI Critical Thinking · AI Safety
                  </span>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-12">
                  <figure className="overflow-hidden rounded-2xl border border-emerald-200 bg-white md:col-span-5">
                    {block.customDiagramKind ? (
                      <LessonCustomDiagram
                        kind={block.customDiagramKind}
                        accentHex={accentHex}
                        compact
                      />
                    ) : block.image ? (
                      <ResilientFigureImage
                        src={block.image}
                        alt={block.imageAlt || block.title}
                        caption={block.imageCaption || block.title}
                        aspectClass="aspect-16/9 md:h-full md:aspect-auto"
                        onZoom={() =>
                          onZoomImage({
                            src: block.image!,
                            alt: block.imageAlt || block.title,
                            caption: block.imageCaption || block.title,
                          })
                        }
                      />
                    ) : null}
                  </figure>

                  <div className="flex flex-col justify-between gap-3 md:col-span-7">
                    <div className="space-y-2.5 text-[15px] leading-relaxed text-slate-700">
                      {block.paragraphs.map((p, idx) => (
                        <p key={idx}>{renderRichInline(p)}</p>
                      ))}
                    </div>
                    <div className="rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-sm font-semibold text-emerald-900">
                      {renderRichInline(block.ruleHighlight)}
                    </div>
                  </div>
                </div>

                <ThinkCheckCard spec={thinkCheck} accentHex={accentHex} />
              </section>
            );

          case 'summary':
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 rounded-3xl border border-amber-200 bg-white p-5 shadow-2xs sm:p-7"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                    <Star className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                    {block.title}
                  </h2>
                </div>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {block.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-2xl border border-amber-100 bg-amber-50/40 p-4 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <span>{renderRichInline(item)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );

          default:
            return null;
        }
      })}
    </div>
  );
};
