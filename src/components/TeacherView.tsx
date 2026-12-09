import React, { useState } from 'react';
import { ClipboardCheck, GraduationCap, RotateCcw } from 'lucide-react';
import { TEACHER_DOCS } from '../data/courseLoader';
import type { RouteView } from '../types';
import { MarkdownRenderer } from './MarkdownRenderer';

interface TeacherViewProps {
  completedCount: number;
  onResetProgress: () => void;
  onNavigate: (view: RouteView) => void;
}

export const TeacherView: React.FC<TeacherViewProps> = ({
  completedCount,
  onResetProgress,
  onNavigate,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    TEACHER_DOCS[0]?.slug ?? '',
  );
  const [confirmReset, setConfirmReset] = useState(false);

  const activeDoc =
    TEACHER_DOCS.find((d) => d.slug === selectedSlug) ?? TEACHER_DOCS[0];

  return (
    <div className="space-y-8 pb-16">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <GraduationCap className="h-3.5 w-3.5" />
              Методический раздел преподавателя
            </div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Материалы для учителя и родителей
            </h1>
            <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
              Оригинальные методические материалы репозитория AI KIDS ACADEMY:
              система оценивания, критерии защиты проектов 12 месяцев и ключи к
              заданиям.
            </p>
          </div>

          {/* Local progress reset control */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Локальный прогресс в браузере
            </div>
            <div className="mt-1 font-display text-sm font-bold text-slate-900">
              Отмечено уроков: {completedCount} из 144
            </div>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                disabled={completedCount === 0}
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Сбросить прогресс
              </button>
            ) : (
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                >
                  Подтвердить сброс
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
                >
                  Отмена
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Document Switcher */}
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
          {TEACHER_DOCS.map((doc) => {
            const active = doc.slug === activeDoc?.slug;
            return (
              <button
                key={doc.slug}
                type="button"
                onClick={() => setSelectedSlug(doc.slug)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ClipboardCheck
                    className={`h-4 w-4 ${
                      active ? 'text-emerald-300' : 'text-emerald-600'
                    }`}
                  />
                  <span className="font-display text-sm font-bold">
                    {doc.title}
                  </span>
                </div>
                <p
                  className={`mt-1 text-xs leading-snug ${
                    active ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {doc.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {activeDoc && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <MarkdownRenderer
            content={activeDoc.markdown}
            accentHex="#059669"
            accentSoft="#ECFDF5"
            accentBorder="#A7F3D0"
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
