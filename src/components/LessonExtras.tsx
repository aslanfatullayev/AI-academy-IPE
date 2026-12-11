import React, { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type { ExpectedResultSpec, ThinkCheckSpec } from '../data/lessonVisuals';

export const ExpectedResultCard: React.FC<{
  spec: ExpectedResultSpec;
  accentHex: string;
  accentSoft: string;
  accentBorder: string;
}> = ({ spec, accentHex, accentSoft, accentBorder }) => {
  return (
    <section
      id="section-expected-result"
      className="scroll-mt-24 rounded-3xl border border-emerald-200 bg-white p-5 shadow-2xs sm:p-7"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
              Пример ожидаемого результата
            </h2>
            <p className="text-xs font-medium text-slate-500">{spec.title}</p>
          </div>
        </div>
      </div>

      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{ backgroundColor: accentSoft, borderColor: accentBorder }}
      >
        <p className="text-sm font-semibold leading-relaxed text-slate-900 sm:text-base">
          {spec.summary}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {spec.highlights.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700"
            >
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: accentHex }}
              />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-3.5 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-950">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <div>
            <span className="font-bold">Как проверить себя: </span>
            {spec.checkHint}
          </div>
        </div>
      </div>
    </section>
  );
};

export const FunFactCard: React.FC<{ fact: string }> = ({ fact }) => {
  return (
    <section
      id="section-fun-fact"
      className="scroll-mt-24 rounded-3xl border border-amber-200 bg-amber-50/55 p-5 shadow-2xs sm:p-6"
    >
      <div className="flex items-start gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <div className="font-display text-sm font-extrabold text-amber-900 sm:text-base">
            Интересный факт · Знаешь ли ты?
          </div>
          <p className="text-sm leading-relaxed text-slate-800 sm:text-[15px]">
            {fact}
          </p>
        </div>
      </div>
    </section>
  );
};

export const ThinkCheckCard: React.FC<{
  spec: ThinkCheckSpec;
  accentHex: string;
}> = ({ spec, accentHex }) => {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="mt-5 rounded-2xl border border-emerald-200 bg-white p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <HelpCircle className="h-4 w-4" />
        </div>
        <div className="flex-1 space-y-2.5">
          <div className="font-display text-sm font-extrabold text-slate-900">
            Подумай и проверь (критическое мышление)
          </div>
          <p className="text-sm leading-relaxed text-slate-700">
            {spec.question}
          </p>
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-100"
          >
            {showHint ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Скрыть подсказку
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" style={{ color: accentHex }} />
                Проверить свою мысль
              </>
            )}
          </button>

          {showHint && (
            <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950 sm:text-sm">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <span>{spec.hint}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
