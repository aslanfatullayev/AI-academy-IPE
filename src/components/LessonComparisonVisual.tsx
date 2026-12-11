import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { LessonComparisonSpec } from '../data/lessonVisuals';

interface LessonComparisonVisualProps {
  spec: LessonComparisonSpec;
}

export const LessonComparisonVisual: React.FC<LessonComparisonVisualProps> = ({
  spec,
}) => {
  return (
    <figure className="my-5 overflow-hidden rounded-2xl border border-amber-200/90 bg-white shadow-2xs">
      <div className="flex items-center justify-between border-b border-slate-100 bg-amber-50/70 px-4 py-2.5">
        <span className="font-display text-xs font-extrabold text-slate-900 sm:text-sm">
          {spec.heading}
        </span>
        <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 ring-1 ring-amber-200">
          Наглядное сравнение
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
        <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3.5">
          <div className="mb-2.5 flex items-center gap-2 text-xs font-extrabold text-rose-800">
            <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
            {spec.weakTitle}
          </div>
          <ul className="space-y-2">
            {spec.weakItems.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/55 p-3.5">
          <div className="mb-2.5 flex items-center gap-2 text-xs font-extrabold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            {spec.strongTitle}
          </div>
          <ul className="space-y-2">
            {spec.strongItems.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-800"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {spec.previewImage && (
        <div className="border-t border-slate-100 bg-slate-50/50 px-4 py-3.5">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img
              src={spec.previewImage}
              alt={spec.previewImageCaption || spec.heading}
              referrerPolicy="no-referrer"
              className="aspect-16/9 max-h-64 w-full object-cover"
            />
            {spec.previewImageCaption && (
              <div className="border-t border-slate-100 bg-white px-3.5 py-2 text-xs font-medium text-slate-600">
                {spec.previewImageCaption}
              </div>
            )}
          </div>
        </div>
      )}

      <figcaption className="border-t border-slate-100 bg-slate-50/70 px-4 py-2.5 text-xs leading-relaxed text-slate-600">
        {spec.caption}
      </figcaption>
    </figure>
  );
};
