import React from 'react';
import type { MonthConfig } from '../types';

interface LessonIllustrationProps {
  lessonId: number;
  lessonInMonth: number;
  isWow: boolean;
  month: MonthConfig;
  compact?: boolean;
}

export const LessonIllustration: React.FC<LessonIllustrationProps> = ({
  lessonId,
  lessonInMonth,
  isWow,
  month,
  compact = false,
}) => {
  const { accentHex, gradientFrom, gradientTo, accentSoft } = month.theme;
  // Deterministic subtle geometry shift unique to each of the 144 lessons
  const seed = (lessonId * 37 + lessonInMonth * 13) % 100;
  const orbitShift = (seed % 28) - 14;
  const dotY = 38 + (seed % 34);
  const gradId = `lesson-grad-${lessonId}-${compact ? 'c' : 'f'}`;
  const patId = `lesson-dots-${lessonId}-${compact ? 'c' : 'f'}`;

  const renderMotif = () => {
    switch (month.coverMotif) {
      case 'robot':
        return (
          <g transform="translate(215, 38)">
            <line x1="65" y1="0" x2="65" y2="20" stroke="white" strokeWidth="4" strokeLinecap="round" />
            <circle cx="65" cy="0" r="7" fill="#FDE047" />
            <rect x="20" y="20" width="90" height="72" rx="20" fill="white" fillOpacity="0.96" />
            <rect x="34" y="38" width="62" height="32" rx="12" fill="#0F172A" />
            <circle cx="52" cy="54" r="6" fill="#38BDF8" />
            <circle cx="78" cy="54" r="6" fill="#38BDF8" />
            <path d="M54 78 Q65 86 76 78" stroke={accentHex} strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <rect x="6" y="46" width="12" height="22" rx="6" fill="#E0F2FE" />
            <rect x="112" y="46" width="12" height="22" rx="6" fill="#E0F2FE" />
          </g>
        );
      case 'storybook':
        return (
          <g transform="translate(198, 42)">
            <path d="M12 22 Q50 10 82 26 L82 96 Q50 82 12 94 Z" fill="white" fillOpacity="0.95" />
            <path d="M152 22 Q114 10 82 26 L82 96 Q114 82 152 94 Z" fill="#F5F3FF" />
            <line x1="82" y1="26" x2="82" y2="96" stroke={accentHex} strokeWidth="3" />
            <line x1="26" y1="42" x2="66" y2="45" stroke={accentHex} strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
            <line x1="26" y1="56" x2="62" y2="59" stroke={accentHex} strokeOpacity="0.3" strokeWidth="4" strokeLinecap="round" />
            <circle cx="118" cy="56" r="16" fill="#FDE047" />
            <path d="M118 28 L121 36 L129 39 L121 42 L118 50 L115 42 L107 39 L115 36 Z" fill={accentHex} />
          </g>
        );
      case 'design':
        return (
          <g transform="translate(205, 36)">
            <rect x="10" y="18" width="126" height="84" rx="16" fill="white" fillOpacity="0.96" />
            <circle cx="48" cy="58" r="22" fill={accentHex} fillOpacity="0.88" />
            <polygon points="96,36 120,78 72,78" fill="#F59E0B" fillOpacity="0.92" />
            <rect x="78" y="28" width="44" height="10" rx="5" fill="#E2E8F0" />
            <circle cx="28" cy="30" r="4" fill="#FB7185" />
            <circle cx="40" cy="30" r="4" fill="#FBBF24" />
            <circle cx="52" cy="30" r="4" fill="#34D399" />
          </g>
        );
      case 'media':
        return (
          <g transform="translate(202, 38)">
            <rect x="10" y="24" width="132" height="78" rx="14" fill="white" fillOpacity="0.96" />
            <rect x="10" y="10" width="132" height="18" rx="6" fill="#0F172A" />
            <path d="M26 10 L38 28 M56 10 L68 28 M86 10 L98 28 M116 10 L128 28" stroke="white" strokeWidth="5" />
            <circle cx="76" cy="63" r="22" fill={accentSoft} />
            <polygon points="70,51 92,63 70,75" fill={accentHex} />
          </g>
        );
      case 'study':
        return (
          <g transform="translate(204, 34)">
            <polygon points="74,10 144,42 74,72 4,42" fill="white" fillOpacity="0.96" />
            <path d="M32 54 L32 84 Q74 104 116 84 L116 54" fill="#CCFBF1" fillOpacity="0.92" />
            <line x1="138" y1="45" x2="138" y2="82" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
            <circle cx="138" cy="85" r="6" fill="#FDE047" />
            <circle cx="74" cy="42" r="8" fill={accentHex} />
          </g>
        );
      case 'game':
        return (
          <g transform="translate(198, 42)">
            <rect x="12" y="20" width="138" height="74" rx="34" fill="white" fillOpacity="0.96" />
            <rect x="44" y="44" width="10" height="28" rx="3" fill="#0F172A" />
            <rect x="35" y="53" width="28" height="10" rx="3" fill="#0F172A" />
            <circle cx="112" cy="46" r="7" fill="#F43F5E" />
            <circle cx="126" cy="60" r="7" fill="#3B82F6" />
            <circle cx="98" cy="60" r="7" fill="#F59E0B" />
            <circle cx="112" cy="74" r="7" fill="#10B981" />
          </g>
        );
      case 'ml':
        return (
          <g transform="translate(200, 34)">
            <line x1="28" y1="28" x2="78" y2="20" stroke="white" strokeWidth="3" strokeOpacity="0.8" />
            <line x1="28" y1="28" x2="78" y2="56" stroke="white" strokeWidth="3" strokeOpacity="0.8" />
            <line x1="28" y1="78" x2="78" y2="56" stroke="white" strokeWidth="3" strokeOpacity="0.8" />
            <line x1="28" y1="78" x2="78" y2="92" stroke="white" strokeWidth="3" strokeOpacity="0.8" />
            <line x1="78" y1="20" x2="132" y2="56" stroke="#FDE047" strokeWidth="3.5" />
            <line x1="78" y1="56" x2="132" y2="56" stroke="#FDE047" strokeWidth="3.5" />
            <line x1="78" y1="92" x2="132" y2="56" stroke="#FDE047" strokeWidth="3.5" />
            <circle cx="28" cy="28" r="11" fill="white" />
            <circle cx="28" cy="78" r="11" fill="white" />
            <circle cx="78" cy="20" r="12" fill="#D1FAE5" />
            <circle cx="78" cy="56" r="12" fill="white" />
            <circle cx="78" cy="92" r="12" fill="#D1FAE5" />
            <circle cx="132" cy="56" r="15" fill="#FDE047" />
          </g>
        );
      case 'detective':
        return (
          <g transform="translate(206, 34)">
            <rect x="10" y="18" width="90" height="86" rx="12" fill="white" fillOpacity="0.95" />
            <line x1="26" y1="38" x2="78" y2="38" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
            <line x1="26" y1="56" x2="66" y2="56" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
            <line x1="26" y1="74" x2="54" y2="74" stroke={accentHex} strokeWidth="6" strokeLinecap="round" />
            <circle cx="102" cy="58" r="24" fill="#E0F2FE" stroke="#0F172A" strokeWidth="6" />
            <line x1="120" y1="76" x2="138" y2="96" stroke="#0F172A" strokeWidth="8" strokeLinecap="round" />
            <path d="M92 58 L99 65 L113 50" stroke="#10B981" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        );
      case 'city':
        return (
          <g transform="translate(198, 34)">
            <rect x="14" y="42" width="32" height="62" rx="6" fill="white" fillOpacity="0.92" />
            <rect x="54" y="20" width="40" height="84" rx="8" fill="white" />
            <rect x="102" y="48" width="34" height="56" rx="6" fill="#DCFCE7" />
            <rect x="64" y="32" width="8" height="10" rx="2" fill={accentHex} />
            <rect x="78" y="32" width="8" height="10" rx="2" fill={accentHex} />
            <rect x="64" y="50" width="8" height="10" rx="2" fill={accentHex} />
            <rect x="78" y="50" width="8" height="10" rx="2" fill={accentHex} />
            <circle cx="122" cy="24" r="14" fill="#FDE047" />
            <path d="M6 104 L144 104" stroke="white" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'code':
        return (
          <g transform="translate(200, 36)">
            <rect x="8" y="14" width="136" height="88" rx="14" fill="#0F172A" stroke="white" strokeWidth="3" />
            <circle cx="24" cy="28" r="4" fill="#F43F5E" />
            <circle cx="38" cy="28" r="4" fill="#FBBF24" />
            <circle cx="52" cy="28" r="4" fill="#34D399" />
            <path d="M46 54 L32 66 L46 78" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M104 54 L118 66 L104 78" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <line x1="82" y1="48" x2="68" y2="84" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
          </g>
        );
      case 'chatbot':
        return (
          <g transform="translate(200, 36)">
            <rect x="10" y="14" width="96" height="46" rx="16" fill="white" fillOpacity="0.96" />
            <polygon points="24,58 38,58 22,72" fill="white" fillOpacity="0.96" />
            <circle cx="40" cy="37" r="5" fill={accentHex} />
            <circle cx="58" cy="37" r="5" fill={accentHex} />
            <circle cx="76" cy="37" r="5" fill={accentHex} />
            <rect x="52" y="64" width="88" height="36" rx="14" fill="#0F172A" />
            <line x1="68" y1="82" x2="122" y2="82" stroke="#22D3EE" strokeWidth="5" strokeLinecap="round" />
          </g>
        );
      case 'expo':
      default:
        return (
          <g transform="translate(206, 32)">
            <path d="M40 24 L104 24 L98 62 Q72 82 46 62 Z" fill="#FDE047" />
            <path d="M40 30 Q20 32 22 48 Q24 62 44 58" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M104 30 Q124 32 122 48 Q120 62 100 58" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" />
            <rect x="64" y="70" width="16" height="22" fill="white" />
            <rect x="44" y="90" width="56" height="12" rx="6" fill="white" />
            <polygon points="72,34 76,45 88,45 78,52 82,63 72,56 62,63 66,52 56,45 68,45" fill={accentHex} />
          </g>
        );
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-200/80 shadow-xs ${
        compact ? 'h-28' : 'h-44 sm:h-52'
      }`}
    >
      <svg
        viewBox="0 0 560 180"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`Иллюстрация урока ${String(lessonId).padStart(3, '0')}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradientFrom} />
            <stop offset="100%" stopColor={gradientTo} />
          </linearGradient>
          <pattern id={patId} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.4" fill="white" fillOpacity="0.18" />
          </pattern>
        </defs>

        <rect width="560" height="180" fill={`url(#${gradId})`} />
        <rect width="560" height="180" fill={`url(#${patId})`} />

        {/* Soft decorative geometric orbits unique per lesson */}
        <circle
          cx={95 + orbitShift}
          cy={dotY}
          r={58}
          fill="white"
          fillOpacity="0.09"
        />
        <circle
          cx={470 - orbitShift}
          cy={142 - (seed % 24)}
          r={72}
          fill="white"
          fillOpacity="0.1"
        />
        <rect
          x={42}
          y={114}
          width={86}
          height={34}
          rx={12}
          fill="white"
          fillOpacity="0.14"
        />

        {/* Lesson number badge inside artwork */}
        <g transform="translate(26, 26)">
          <rect width="114" height="32" rx="10" fill="white" fillOpacity="0.18" />
          <text
            x="16"
            y="21"
            fill="white"
            fontSize="13"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            УРОК {String(lessonId).padStart(3, '0')}
          </text>
        </g>

        {/* Lesson step indicator bar */}
        <g transform="translate(26, 136)">
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x={i * 11}
              y={0}
              width={7}
              height={7}
              rx={2}
              fill="white"
              fillOpacity={i + 1 === lessonInMonth ? 1 : i + 1 < lessonInMonth ? 0.55 : 0.2}
            />
          ))}
        </g>

        {/* WOW star accent for lessons #6 and #12 */}
        {isWow && (
          <g transform="translate(422, 24)">
            <rect width="112" height="30" rx="10" fill="#FDE047" />
            <text
              x="56"
              y="20"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="12"
              fontWeight="800"
              fontFamily="Manrope, sans-serif"
            >
              ★ ВАУ-УРОК
            </text>
          </g>
        )}

        {/* Central thematic motif */}
        {renderMotif()}
      </svg>
    </div>
  );
};
