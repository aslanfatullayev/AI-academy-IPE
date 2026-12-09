import React from 'react';
import { ArrowRight, CheckCircle2, FolderKanban, Sparkles } from 'lucide-react';
import type { MonthWithLessons } from '../types';

interface MonthCoverCardProps {
  month: MonthWithLessons;
  completedInMonth: number;
  onSelect: (monthNumber: number) => void;
}

export const MonthCoverCard: React.FC<MonthCoverCardProps> = ({
  month,
  completedInMonth,
  onSelect,
}) => {
  const totalInMonth = month.lessons.length || 12;
  const percent = Math.round((completedInMonth / totalInMonth) * 100);
  const firstId = String((month.monthNumber - 1) * 12 + 1).padStart(3, '0');
  const lastId = String(month.monthNumber * 12).padStart(3, '0');
  const isFinished = completedInMonth >= totalInMonth && totalInMonth > 0;

  return (
    <button
      type="button"
      onClick={() => onSelect(month.monthNumber)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
    >
      {/* Bespoke visual cover header */}
      <div className="relative h-40 w-full overflow-hidden bg-slate-900">
        <img
          src={month.coverImage}
          alt={`Обложка модуля: Месяц ${month.monthNumber} — ${month.title}`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(155deg, ${month.theme.gradientFrom}D9 0%, ${month.theme.gradientTo}88 55%, rgba(15,23,42,0.72) 100%)`,
          }}
        />

        <div className="absolute inset-x-4 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-lg bg-white/95 px-2.5 py-1 font-mono text-xs font-bold text-slate-900 shadow-2xs">
            МЕСЯЦ {String(month.monthNumber).padStart(2, '0')}
          </span>
          <span className="rounded-lg bg-slate-900/65 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-xs">
            Уроки {firstId}–{lastId}
          </span>
        </div>

        <div className="absolute inset-x-4 bottom-3.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-white/85">
            {month.quarter} четверть
          </div>
          <h3 className="mt-0.5 font-display text-lg font-extrabold leading-snug text-white">
            {month.title}
          </h3>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5">
        <div
          className="mb-3 flex items-start gap-2 rounded-xl border px-3 py-2 text-xs font-semibold"
          style={{
            backgroundColor: month.theme.accentSoft,
            borderColor: month.theme.accentBorder,
            color: month.theme.accentText,
          }}
        >
          <FolderKanban className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>Проект: «{month.projectTitle}»</span>
        </div>

        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {month.summary}
        </p>

        <div className="mt-auto space-y-3 border-t border-slate-100 pt-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
              {isFinished ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Модуль пройден!
                </>
              ) : (
                <>
                  <Sparkles
                    className="h-3.5 w-3.5"
                    style={{ color: month.theme.accentHex }}
                  />
                  2 ВАУ-урока • 12 занятий
                </>
              )}
            </span>
            <span className="font-mono font-bold text-slate-900">
              {completedInMonth}/{totalInMonth}
            </span>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${percent}%`,
                backgroundColor: isFinished ? '#10B981' : month.theme.accentHex,
              }}
            />
          </div>

          <div
            className="flex items-center justify-between pt-0.5 text-sm font-bold transition-colors"
            style={{ color: month.theme.accentText }}
          >
            <span>Открыть модуль</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </button>
  );
};
