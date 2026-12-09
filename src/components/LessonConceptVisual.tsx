import React from 'react';
import type { ConceptVisualKind } from '../data/lessonVisuals';

interface LessonConceptVisualProps {
  kind: ConceptVisualKind;
  title: string;
  caption: string;
  accentHex: string;
  accentSoft: string;
  accentBorder: string;
}

export const LessonConceptVisual: React.FC<LessonConceptVisualProps> = ({
  kind,
  title,
  caption,
  accentHex,
  accentSoft,
  accentBorder,
}) => {
  const renderScene = () => {
    switch (kind) {
      case 'ai_everyday':
        return (
          <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="220" rx="16" fill="#F8FAFC" />
            <circle cx="320" cy="110" r="46" fill={accentHex} />
            <text x="320" y="106" textAnchor="middle" fill="white" fontSize="20" fontWeight="800">ИИ</text>
            <text x="320" y="126" textAnchor="middle" fill="#DBEAFE" fontSize="10" fontWeight="600">рядом с нами</text>
            {[
              { x: 52, y: 24, t: 'Голосовой помощник', s: 'Понимает речь' },
              { x: 438, y: 24, t: 'Умный навигатор', s: 'Обходит пробки' },
              { x: 52, y: 136, t: 'Онлайн-переводчик', s: 'Переводит языки' },
              { x: 438, y: 136, t: 'Рекомендации', s: 'Подбирает книги и кино' },
            ].map((item, i) => (
              <g key={i}>
                <line
                  x1={i % 2 === 0 ? item.x + 150 : item.x}
                  y1={item.y + 30}
                  x2={i % 2 === 0 ? 274 : 366}
                  y2={110}
                  stroke={accentBorder}
                  strokeWidth="3"
                  strokeDasharray="6 4"
                />
                <rect x={item.x} y={item.y} width="150" height="60" rx="14" fill="white" stroke={accentBorder} strokeWidth="2" />
                <text x={item.x + 75} y={item.y + 26} textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">{item.t}</text>
                <text x={item.x + 75} y={item.y + 44} textAnchor="middle" fill="#64748B" fontSize="10">{item.s}</text>
              </g>
            ))}
          </svg>
        );

      case 'desktop_mouse':
        return (
          <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="220" rx="16" fill="#F8FAFC" />
            <rect x="28" y="24" width="275" height="172" rx="14" fill="white" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="28" y="24" width="275" height="28" rx="14" fill="#EFF6FF" />
            <text x="44" y="42" fill="#1D4ED8" fontSize="11" fontWeight="700">Дерево папок проекта</text>
            <g transform="translate(46, 66)">
              <rect width="180" height="26" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
              <text x="12" y="17" fill="#92400E" fontSize="11" fontWeight="700">📁 AI_Kids_МойПроект</text>
              <line x1="16" y1="26" x2="16" y2="104" stroke="#CBD5E1" strokeWidth="2" />
              <line x1="16" y1="50" x2="36" y2="50" stroke="#CBD5E1" strokeWidth="2" />
              <rect x="38" y="38" width="160" height="24" rx="6" fill="#F1F5F9" />
              <text x="48" y="54" fill="#334155" fontSize="10" fontWeight="600">🖼️ 01_персонаж.png</text>
              <line x1="16" y1="80" x2="36" y2="80" stroke="#CBD5E1" strokeWidth="2" />
              <rect x="38" y="68" width="160" height="24" rx="6" fill="#F1F5F9" />
              <text x="48" y="84" fill="#334155" fontSize="10" fontWeight="600">📄 02_описание.txt</text>
              <line x1="16" y1="104" x2="36" y2="104" stroke="#CBD5E1" strokeWidth="2" />
              <rect x="38" y="96" width="160" height="22" rx="6" fill="#ECFDF5" />
              <text x="48" y="110" fill="#047857" fontSize="10" fontWeight="600">📊 03_презентация.pptx</text>
            </g>
            <rect x="330" y="24" width="282" height="172" rx="14" fill="white" stroke="#CBD5E1" strokeWidth="2" />
            <text x="471" y="48" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Горячие клавиши и мышь</text>
            {[
              { k: 'Ctrl + C / Ctrl + V', d: 'Скопировать и вставить' },
              { k: 'Ctrl + S', d: 'Сохранить работу' },
              { k: 'Ctrl + Z', d: 'Отменить шаг назад' },
              { k: 'ЛКМ / ПКМ', d: 'Выбор / Меню действий' },
            ].map((row, idx) => (
              <g key={idx} transform={`translate(348, ${64 + idx * 31})`}>
                <rect width="108" height="24" rx="6" fill={accentSoft} stroke={accentBorder} />
                <text x="54" y="16" textAnchor="middle" fill={accentHex} fontSize="10" fontWeight="700">{row.k}</text>
                <text x="120" y="16" fill="#334155" fontSize="11" fontWeight="600">{row.d}</text>
              </g>
            ))}
          </svg>
        );

      case 'browser_safety':
        return (
          <svg viewBox="0 0 640 210" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="210" rx="16" fill="#F0F9FF" />
            <rect x="30" y="24" width="580" height="52" rx="12" fill="white" stroke="#BAE6FD" strokeWidth="2" />
            <rect x="46" y="36" width="88" height="28" rx="8" fill="#DCFCE7" stroke="#22C55E" />
            <text x="90" y="54" textAnchor="middle" fill="#15803D" fontSize="11" fontWeight="800">🔒 HTTPS</text>
            <text x="150" y="54" fill="#0F172A" fontSize="12" fontWeight="600">encyclopedia.edu / проверенный-сайт</text>
            {[
              { x: 30, t: '1. Проверь адрес', d: 'Есть замочек и нет странных букв', bg: '#ECFDF5', bc: '#6EE7B7', tc: '#047857' },
              { x: 230, t: '2. Кто автор?', d: 'Музей, учёные, учебник или энциклопедия', bg: '#EFF6FF', bc: '#93C5FD', tc: '#1D4ED8' },
              { x: 430, t: '3. Береги данные', d: 'Никаких паролей, адреса и телефона', bg: '#FEF3C7', bc: '#FCD34D', tc: '#B45309' },
            ].map((b, i) => (
              <g key={i} transform={`translate(${b.x}, 98)`}>
                <rect width="180" height="88" rx="14" fill={b.bg} stroke={b.bc} strokeWidth="2" />
                <text x="90" y="30" textAnchor="middle" fill={b.tc} fontSize="12" fontWeight="800">{b.t}</text>
                <text x="90" y="54" textAnchor="middle" fill="#334155" fontSize="10">{b.d.slice(0, 22)}</text>
                <text x="90" y="70" textAnchor="middle" fill="#334155" fontSize="10">{b.d.slice(22).trim()}</text>
              </g>
            ))}
          </svg>
        );

      case 'prompt_anatomy':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#F8FAFC" />
            {[
              { x: 22, n: '1. КТО?', ex: 'Дружелюбный робот-учёный', c: '#2563EB', bg: '#EFF6FF' },
              { x: 174, n: '2. ЧТО ДЕЛАЕТ?', ex: 'Изучает звёзды в телескоп', c: '#7C3AED', bg: '#F5F3FF' },
              { x: 326, n: '3. ГДЕ?', ex: 'На крыше зелёной школы', c: '#059669', bg: '#ECFDF5' },
              { x: 478, n: '4. СТИЛЬ', ex: 'Яркая 3D-иллюстрация', c: '#EA580C', bg: '#FFF7ED' },
            ].map((p, i) => (
              <g key={i} transform={`translate(${p.x}, 26)`}>
                <rect width="140" height="104" rx="14" fill={p.bg} stroke={p.c} strokeWidth="2" />
                <rect x="14" y="14" width="112" height="24" rx="8" fill={p.c} />
                <text x="70" y="30" textAnchor="middle" fill="white" fontSize="11" fontWeight="800">{p.n}</text>
                <text x="70" y="64" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600">{p.ex.split(' ').slice(0, 2).join(' ')}</text>
                <text x="70" y="82" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600">{p.ex.split(' ').slice(2).join(' ')}</text>
                {i < 3 && <text x="146" y="60" fill="#94A3B8" fontSize="18" fontWeight="800">+</text>}
              </g>
            ))}
            <rect x="44" y="152" width="552" height="42" rx="12" fill="#0F172A" />
            <text x="320" y="178" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">
              = Точный промпт, который ИИ понимает с первого раза!
            </text>
          </svg>
        );

      case 'character_card':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#EFF6FF" />
            <rect x="34" y="24" width="170" height="168" rx="18" fill="white" stroke="#93C5FD" strokeWidth="2" />
            <circle cx="119" cy="86" r="38" fill="#DBEAFE" />
            <circle cx="105" cy="80" r="6" fill="#1D4ED8" />
            <circle cx="133" cy="80" r="6" fill="#1D4ED8" />
            <path d="M106 98 Q119 108 132 98" stroke="#1D4ED8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <rect x="64" y="140" width="110" height="26" rx="8" fill="#2563EB" />
            <text x="119" y="157" textAnchor="middle" fill="white" fontSize="11" fontWeight="800">РОБО-ИСКРА</text>
            <g transform="translate(226, 26)">
              {[
                { k: 'Имя и роль', v: 'Помощник юного изобретателя' },
                { k: 'Характер', v: 'Добрый, любознательный, терпеливый' },
                { k: 'Суперсила', v: 'Объясняет сложные слова примерами' },
                { k: 'Правила безопасности', v: 'Всегда честен и бережёт личные данные' },
              ].map((r, i) => (
                <g key={i} transform={`translate(0, ${i * 42})`}>
                  <rect width="380" height="34" rx="10" fill="white" stroke="#BFDBFE" />
                  <text x="14" y="21" fill="#1D4ED8" fontSize="11" fontWeight="800">{r.k}:</text>
                  <text x="155" y="21" fill="#334155" fontSize="11" fontWeight="600">{r.v}</text>
                </g>
              ))}
            </g>
          </svg>
        );

      case 'story_arc':
        return (
          <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="220" rx="16" fill="#FAF5FF" />
            <path d="M 60 165 Q 190 155 320 55 Q 450 155 580 150" fill="none" stroke="#7C3AED" strokeWidth="5" strokeLinecap="round" />
            {[
              { x: 64, y: 164, l: '1. Начало', d: 'Герой и мир' },
              { x: 192, y: 120, l: '2. Завязка', d: 'Главная задача' },
              { x: 320, y: 56, l: '3. Кульминация', d: 'Главное испытание!' },
              { x: 452, y: 124, l: '4. Решение', d: 'Герой находит путь' },
              { x: 576, y: 150, l: '5. Финал', d: 'Вывод истории' },
            ].map((pt, i) => (
              <g key={i}>
                <circle cx={pt.x} cy={pt.y} r="10" fill="#7C3AED" stroke="white" strokeWidth="3" />
                <text x={pt.x} y={pt.y - 18} textAnchor="middle" fill="#4C1D95" fontSize="11" fontWeight="800">{pt.l}</text>
                <text x={pt.x} y={pt.y + 26} textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="600">{pt.d}</text>
              </g>
            ))}
          </svg>
        );

      case 'book_layout':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#F5F3FF" />
            <rect x="60" y="24" width="256" height="168" rx="12" fill="white" stroke="#C4B5FD" strokeWidth="2" />
            <rect x="324" y="24" width="256" height="168" rx="12" fill="white" stroke="#C4B5FD" strokeWidth="2" />
            <rect x="82" y="44" width="212" height="114" rx="10" fill="#EDE9FE" />
            <circle cx="188" cy="96" r="28" fill="#7C3AED" fillOpacity="0.22" />
            <text x="188" y="101" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="800">Иллюстрация в едином стиле</text>
            <text x="188" y="176" textAnchor="middle" fill="#64748B" fontSize="10">Страница 4 • Поля и «воздух»</text>
            <text x="348" y="56" fill="#4C1D95" fontSize="13" fontWeight="800">Глава 2. Тайна компаса</text>
            <rect x="348" y="72" width="206" height="9" rx="4" fill="#CBD5E1" />
            <rect x="348" y="90" width="188" height="9" rx="4" fill="#CBD5E1" />
            <rect x="348" y="108" width="198" height="9" rx="4" fill="#CBD5E1" />
            <rect x="348" y="126" width="150" height="9" rx="4" fill="#E2E8F0" />
            <rect x="348" y="152" width="142" height="22" rx="6" fill="#F5F3FF" />
            <text x="358" y="167" fill="#6D28D9" fontSize="10" fontWeight="700">Крупный читаемый шрифт</text>
          </svg>
        );

      case 'logo_design':
      case 'brand_showcase':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#FFF1F2" />
            <rect x="32" y="26" width="176" height="164" rx="16" fill="white" stroke="#FECDD3" strokeWidth="2" />
            <circle cx="120" cy="92" r="38" fill="#E11D48" />
            <polygon points="120,68 140,108 100,108" fill="white" />
            <text x="120" y="152" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Главный логотип</text>
            <text x="120" y="170" textAnchor="middle" fill="#64748B" fontSize="10">Простая чистая форма</text>
            <rect x="232" y="26" width="176" height="164" rx="16" fill="white" stroke="#FECDD3" strokeWidth="2" />
            <rect x="256" y="48" width="128" height="72" rx="10" fill="#0F172A" />
            <circle cx="282" cy="84" r="14" fill="#FB7185" />
            <rect x="306" y="72" width="60" height="8" rx="4" fill="white" />
            <rect x="306" y="88" width="44" height="6" rx="3" fill="#94A3B8" />
            <text x="320" y="152" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Визитка бренда</text>
            <text x="320" y="170" textAnchor="middle" fill="#64748B" fontSize="10">Вымышленные контакты</text>
            <rect x="432" y="26" width="176" height="164" rx="16" fill="white" stroke="#FECDD3" strokeWidth="2" />
            <rect x="466" y="42" width="108" height="90" rx="10" fill="#FFF7ED" stroke="#FDBA74" />
            <circle cx="520" cy="76" r="16" fill="#E11D48" />
            <rect x="484" y="102" width="72" height="8" rx="4" fill="#0F172A" />
            <text x="520" y="152" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Плакат и брендбук</text>
            <text x="520" y="170" textAnchor="middle" fill="#64748B" fontSize="10">Единый стиль везде</text>
          </svg>
        );

      case 'color_603010':
        return (
          <svg viewBox="0 0 640 210" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="210" rx="16" fill="#F8FAFC" />
            <rect x="34" y="34" width="336" height="110" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <text x="202" y="84" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="800">60%</text>
            <text x="202" y="108" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600">Основной спокойный фон</text>
            <rect x="382" y="34" width="152" height="110" rx="14" fill="#0F172A" />
            <text x="458" y="84" textAnchor="middle" fill="white" fontSize="22" fontWeight="800">30%</text>
            <text x="458" y="108" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="600">Текст и блоки</text>
            <rect x="546" y="34" width="60" height="110" rx="14" fill="#E11D48" />
            <text x="576" y="88" textAnchor="middle" fill="white" fontSize="16" fontWeight="800">10%</text>
            <text x="576" y="108" textAnchor="middle" fill="#FFE4E6" fontSize="9" fontWeight="700">Акцент</text>
            <text x="320" y="178" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">
              Формула 60–30–10: глаза не устают, а главная кнопка видна сразу!
            </text>
          </svg>
        );

      case 'storyboard_comic':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#FFF7ED" />
            {[
              { x: 26, n: 'Кадр 1 • Общий план', b: 'Показываем мир и героев', c: '#FED7AA' },
              { x: 228, n: 'Кадр 2 • Средний план', b: 'Диалог и начало события', c: '#FDBA74' },
              { x: 430, n: 'Кадр 3 • Крупный план', b: 'Эмоция и важное решение!', c: '#FB923C' },
            ].map((f, i) => (
              <g key={i} transform={`translate(${f.x}, 24)`}>
                <rect width="184" height="166" rx="14" fill="white" stroke="#F97316" strokeWidth="2" />
                <rect x="12" y="12" width="160" height="92" rx="10" fill={f.c} fillOpacity="0.45" />
                <rect x="26" y="24" width="110" height="26" rx="10" fill="white" />
                <text x="81" y="41" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="700">«Вперёд к цели!»</text>
                <text x="92" y="128" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">{f.n}</text>
                <text x="92" y="148" textAnchor="middle" fill="#64748B" fontSize="10">{f.b}</text>
              </g>
            ))}
          </svg>
        );

      case 'video_audio_edit':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#0F172A" />
            <text x="32" y="34" fill="#F8FAFC" fontSize="12" fontWeight="800">Многодорожечная монтажная шкала мультфильма</text>
            {[
              { y: 52, label: 'Видео', c: '#38BDF8', w: [150, 140, 160] },
              { y: 98, label: 'Голос', c: '#34D399', w: [110, 180, 120] },
              { y: 144, label: 'Музыка', c: '#FBBF24', w: [460] },
            ].map((track, idx) => (
              <g key={idx} transform={`translate(32, ${track.y})`}>
                <rect width="84" height="32" rx="8" fill="#1E293B" />
                <text x="42" y="20" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="700">{track.label}</text>
                {track.w.map((width, wi) => {
                  const offset = 96 + track.w.slice(0, wi).reduce((a, b) => a + b + 10, 0);
                  return (
                    <rect key={wi} x={offset} y="0" width={width} height="32" rx="8" fill={track.c} fillOpacity="0.88" />
                  );
                })}
              </g>
            ))}
            <line x1="278" y1="44" x2="278" y2="190" stroke="#F43F5E" strokeWidth="3" />
            <polygon points="270,40 286,40 278,52" fill="#F43F5E" />
          </svg>
        );

      case 'study_flashcards':
      case 'study_quiz_podcast':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#F0FDFA" />
            <rect x="34" y="30" width="240" height="154" rx="16" fill="white" stroke="#5EEAD4" strokeWidth="2" />
            <rect x="54" y="48" width="90" height="22" rx="6" fill="#CCFBF1" />
            <text x="99" y="63" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="800">ВОПРОС</text>
            <text x="154" y="106" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">Что такое фотосинтез?</text>
            <text x="154" y="132" textAnchor="middle" fill="#64748B" fontSize="10">Попробуй ответить своими словами!</text>
            <text x="320" y="114" textAnchor="middle" fill="#0D9488" fontSize="24" fontWeight="800">⇄</text>
            <rect x="366" y="30" width="240" height="154" rx="16" fill="#0F766E" />
            <rect x="386" y="48" width="110" height="22" rx="6" fill="#14B8A6" />
            <text x="441" y="63" textAnchor="middle" fill="white" fontSize="10" fontWeight="800">ПРОВЕРКА</text>
            <text x="486" y="102" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Растения превращают свет,</text>
            <text x="486" y="122" textAnchor="middle" fill="#CCFBF1" fontSize="12" fontWeight="700">воду и CO₂ в кислород!</text>
            <text x="486" y="156" textAnchor="middle" fill="#99F6E4" fontSize="10">Сверено со школьным учебником ✓</text>
          </svg>
        );

      case 'scratch_blocks':
      case 'game_coords_loop':
        return (
          <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="220" rx="16" fill="#EEF2FF" />
            <rect x="28" y="22" width="276" height="176" rx="14" fill="white" stroke="#C7D2FE" strokeWidth="2" />
            <text x="166" y="42" textAnchor="middle" fill="#3730A3" fontSize="11" fontWeight="800">Координаты сцены Scratch (X и Y)</text>
            <line x1="166" y1="54" x2="166" y2="184" stroke="#94A3B8" strokeWidth="2" />
            <line x1="48" y1="119" x2="284" y2="119" stroke="#94A3B8" strokeWidth="2" />
            <text x="174" y="64" fill="#4F46E5" fontSize="10" fontWeight="800">Y (+180)</text>
            <text x="242" y="112" fill="#4F46E5" fontSize="10" fontWeight="800">X (+240)</text>
            <text x="52" y="112" fill="#64748B" fontSize="10">X (-240)</text>
            <circle cx="166" cy="119" r="6" fill="#EF4444" />
            <text x="176" y="135" fill="#0F172A" fontSize="10" fontWeight="700">Центр (0; 0)</text>
            <g transform="translate(328, 28)">
              <rect width="278" height="32" rx="10" fill="#F59E0B" />
              <text x="14" y="20" fill="white" fontSize="11" fontWeight="800">⚑ когда зелёный флажок нажат</text>
              <rect x="0" y="38" width="278" height="32" rx="10" fill="#F97316" />
              <text x="14" y="58" fill="white" fontSize="11" fontWeight="800">↻ повторять всегда:</text>
              <rect x="18" y="76" width="260" height="32" rx="10" fill="#06B6D4" />
              <text x="32" y="96" fill="white" fontSize="11" fontWeight="800">если клавиша [стрелка вправо] нажата?</text>
              <rect x="36" y="114" width="242" height="32" rx="10" fill="#3B82F6" />
              <text x="50" y="134" fill="white" fontSize="11" fontWeight="800">изменить X на (10)</text>
              <rect x="36" y="152" width="242" height="28" rx="10" fill="#10B981" />
              <text x="50" y="170" fill="white" fontSize="10" fontWeight="700">если касается [Звезда] → очки +1!</text>
            </g>
          </svg>
        );

      case 'ml_dataset':
      case 'ml_bias_card':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#ECFDF5" />
            <rect x="26" y="28" width="166" height="158" rx="14" fill="white" stroke="#6EE7B7" strokeWidth="2" />
            <text x="109" y="52" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800">1. Датасет (80%)</text>
            <rect x="44" y="68" width="130" height="28" rx="8" fill="#D1FAE5" />
            <text x="109" y="86" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700">Класс А: 40 примеров</text>
            <rect x="44" y="104" width="130" height="28" rx="8" fill="#FEF3C7" />
            <text x="109" y="122" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="700">Класс Б: 40 примеров</text>
            <rect x="44" y="140" width="130" height="28" rx="8" fill="#E2E8F0" />
            <text x="109" y="158" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">Фон / Пусто: 40 фото</text>
            <text x="212" y="114" textAnchor="middle" fill="#059669" fontSize="22" fontWeight="800">→</text>
            <rect x="232" y="50" width="150" height="114" rx="16" fill="#059669" />
            <text x="307" y="96" textAnchor="middle" fill="white" fontSize="14" fontWeight="800">Обучение ИИ</text>
            <text x="307" y="118" textAnchor="middle" fill="#A7F3D0" fontSize="11">Ищет признаки формы,</text>
            <text x="307" y="135" textAnchor="middle" fill="#A7F3D0" fontSize="11">а не случайный фон</text>
            <text x="402" y="114" textAnchor="middle" fill="#059669" fontSize="22" fontWeight="800">→</text>
            <rect x="422" y="28" width="192" height="158" rx="14" fill="white" stroke="#6EE7B7" strokeWidth="2" />
            <text x="518" y="52" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800">2. Тест и уверенность</text>
            <text x="438" y="84" fill="#0F172A" fontSize="10" fontWeight="700">Бумага — 92%</text>
            <rect x="438" y="90" width="154" height="12" rx="6" fill="#E2E8F0" />
            <rect x="438" y="90" width="142" height="12" rx="6" fill="#10B981" />
            <text x="438" y="124" fill="#0F172A" fontSize="10" fontWeight="700">Пластик — 6%</text>
            <rect x="438" y="130" width="154" height="12" rx="6" fill="#E2E8F0" />
            <rect x="438" y="130" width="16" height="12" rx="6" fill="#F59E0B" />
            <text x="518" y="168" textAnchor="middle" fill="#64748B" fontSize="10">Проверяем на новых фото (20%)</text>
          </svg>
        );

      case 'fact_triangle':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#F0F9FF" />
            <rect x="210" y="20" width="220" height="44" rx="12" fill="#0284C7" />
            <text x="320" y="47" textAnchor="middle" fill="white" fontSize="12" fontWeight="800">Ответ ИИ [Нужно проверить!]</text>
            <line x1="260" y1="64" x2="145" y2="114" stroke="#0284C7" strokeWidth="3" />
            <line x1="380" y1="64" x2="495" y2="114" stroke="#0284C7" strokeWidth="3" />
            <rect x="44" y="114" width="202" height="74" rx="14" fill="white" stroke="#7DD3FC" strokeWidth="2" />
            <text x="145" y="142" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="800">Источник №1</text>
            <text x="145" y="164" textAnchor="middle" fill="#475569" fontSize="10">Учебник или энциклопедия</text>
            <rect x="394" y="114" width="202" height="74" rx="14" fill="white" stroke="#7DD3FC" strokeWidth="2" />
            <text x="495" y="142" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="800">Источник №2</text>
            <text x="495" y="164" textAnchor="middle" fill="#475569" fontSize="10">Музей / научный сайт</text>
            <rect x="262" y="128" width="116" height="46" rx="12" fill="#10B981" />
            <text x="320" y="148" textAnchor="middle" fill="white" fontSize="11" fontWeight="800">Совпало?</text>
            <text x="320" y="164" textAnchor="middle" fill="#D1FAE5" fontSize="10" fontWeight="700">✓ ФАКТ ДОКАЗАН</text>
          </svg>
        );

      case 'charts_infographic':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#F8FAFC" />
            <g transform="translate(32, 24)">
              <rect width="176" height="166" rx="14" fill="white" stroke="#BAE6FD" strokeWidth="2" />
              <rect x="30" y="88" width="24" height="40" rx="4" fill="#38BDF8" />
              <rect x="68" y="54" width="24" height="74" rx="4" fill="#0284C7" />
              <rect x="106" y="70" width="24" height="58" rx="4" fill="#0EA5E9" />
              <line x1="20" y1="128" x2="150" y2="128" stroke="#64748B" strokeWidth="2" />
              <text x="88" y="150" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">Столбиковая (Сравнение)</text>
            </g>
            <g transform="translate(232, 24)">
              <rect width="176" height="166" rx="14" fill="white" stroke="#BAE6FD" strokeWidth="2" />
              <circle cx="88" cy="76" r="40" fill="#E0F2FE" />
              <path d="M88 76 L88 36 A40 40 0 1 1 52 94 Z" fill="#0284C7" />
              <path d="M88 76 L52 94 A40 40 0 0 1 88 36 Z" fill="#34D399" />
              <text x="88" y="150" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">Круговая (Доли 100%)</text>
            </g>
            <g transform="translate(432, 24)">
              <rect width="176" height="166" rx="14" fill="white" stroke="#BAE6FD" strokeWidth="2" />
              <polyline points="28,112 62,92 98,98 134,56 154,48" fill="none" stroke="#10B981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="20" y1="128" x2="156" y2="128" stroke="#64748B" strokeWidth="2" />
              <text x="88" y="150" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">Линейная (По времени)</text>
            </g>
          </svg>
        );

      case 'smart_sensors':
      case 'city_3d_model':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#F0FDF4" />
            {[
              { x: 26, n: '1. ДАТЧИК', d: 'Свет, воздух, влажность', bg: '#DCFCE7', c: '#15803D' },
              { x: 230, n: '2. АНАЛИЗ ИИ', d: 'Ищет лучшее решение', bg: '#DBEAFE', c: '#1D4ED8' },
              { x: 434, n: '3. ПОЛЬЗА', d: 'Чистый воздух и свет', bg: '#FEF3C7', c: '#B45309' },
            ].map((s, i) => (
              <g key={i} transform={`translate(${s.x}, 32)`}>
                <rect width="180" height="114" rx="16" fill="white" stroke={s.c} strokeWidth="2" />
                <rect x="20" y="18" width="140" height="28" rx="8" fill={s.bg} />
                <text x="90" y="37" textAnchor="middle" fill={s.c} fontSize="12" fontWeight="800">{s.n}</text>
                <text x="90" y="78" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">{s.d}</text>
                {i < 2 && <text x="192" y="76" textAnchor="middle" fill="#16A34A" fontSize="22" fontWeight="800">→</text>}
              </g>
            ))}
            <rect x="70" y="164" width="500" height="32" rx="10" fill="#15803D" />
            <text x="320" y="184" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">
              Главное правило: умные технологии помогают людям и берегут приватность!
            </text>
          </svg>
        );

      case 'html_css_js':
      case 'debugging_cycle':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#EFF6FF" />
            {[
              { x: 28, tag: 'HTML', role: 'Скелет страницы', ex: '<h1>, <button>, <input>', bg: '#FFEDD5', c: '#C2410C' },
              { x: 232, tag: 'CSS', role: 'Красота и стиль', ex: 'цвета, шрифты, сетка', bg: '#DBEAFE', c: '#1D4ED8' },
              { x: 436, tag: 'JavaScript', role: 'Мозг и действия', ex: 'клики, счёт, localStorage', bg: '#FEF9C3', c: '#A16207' },
            ].map((b, i) => (
              <g key={i} transform={`translate(${b.x}, 28)`}>
                <rect width="176" height="156" rx="16" fill="white" stroke={b.c} strokeWidth="2" />
                <rect x="18" y="18" width="140" height="32" rx="10" fill={b.bg} />
                <text x="88" y="39" textAnchor="middle" fill={b.c} fontSize="14" fontWeight="800">{b.tag}</text>
                <text x="88" y="82" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">{b.role}</text>
                <text x="88" y="114" textAnchor="middle" fill="#475569" fontSize="11">{b.ex}</text>
              </g>
            ))}
          </svg>
        );

      case 'chatbot_tree':
      case 'token_shield':
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#ECFEFF" />
            <rect x="28" y="24" width="276" height="166" rx="14" fill="white" stroke="#67E8F9" strokeWidth="2" />
            <text x="166" y="48" textAnchor="middle" fill="#0E7490" fontSize="12" fontWeight="800">Логика диалога без тупиков</text>
            <rect x="96" y="60" width="140" height="26" rx="8" fill="#0891B2" />
            <text x="166" y="77" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">/start → Главное меню</text>
            <rect x="44" y="106" width="112" height="28" rx="8" fill="#CFFAFE" />
            <text x="100" y="124" textAnchor="middle" fill="#0E7490" fontSize="10" fontWeight="700">Кнопки + Викторина</text>
            <rect x="176" y="106" width="112" height="28" rx="8" fill="#FEF3C7" />
            <text x="232" y="124" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="700">Fallback (помощь)</text>
            <rect x="82" y="148" width="168" height="26" rx="8" fill="#F1F5F9" />
            <text x="166" y="165" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">↩ Кнопка «В главное меню»</text>

            <rect x="332" y="24" width="280" height="166" rx="14" fill="#064E3B" />
            <text x="472" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="12" fontWeight="800">🛡️ 4 щита безопасности бота</text>
            {[
              '1. Токен в секрете (при утечке — /revoke)',
              '2. Ноль личных данных пользователей',
              '3. Бот честно представляется программой',
              '4. Безопасный вывод (textContent)',
            ].map((line, i) => (
              <text key={i} x="352" y={82 + i * 26} fill="white" fontSize="11" fontWeight="600">{line}</text>
            ))}
          </svg>
        );

      case 'expo_innovation':
      default:
        return (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="215" rx="16" fill="#FFFBEB" />
            {[
              { x: 22, step: '1. Идея', d: 'Польза людям' },
              { x: 144, step: '2. ТЗ', d: 'Чёткий план' },
              { x: 266, step: '3. MVP', d: 'Работает!' },
              { x: 388, step: '4. Тесты', d: '0 ошибок' },
              { x: 510, step: '5. Выставка', d: 'Защита 3 мин' },
            ].map((st, i) => (
              <g key={i} transform={`translate(${st.x}, 46)`}>
                <rect width="108" height="96" rx="14" fill={i === 4 ? '#D97706' : 'white'} stroke="#F59E0B" strokeWidth="2" />
                <text x="54" y="42" textAnchor="middle" fill={i === 4 ? 'white' : '#B45309'} fontSize="12" fontWeight="800">{st.step}</text>
                <text x="54" y="68" textAnchor="middle" fill={i === 4 ? '#FEF3C7' : '#475569'} fontSize="10" fontWeight="600">{st.d}</text>
              </g>
            ))}
            <text x="320" y="182" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="800">
              12 месяцев • 144 урока • 12 проектов • Портфолио выпускника AI KIDS ACADEMY!
            </text>
          </svg>
        );
    }
  };

  return (
    <figure className="my-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <span className="font-display text-xs font-extrabold text-slate-800 sm:text-sm">
          {title}
        </span>
        <span
          className="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
          style={{ backgroundColor: accentSoft, color: accentHex }}
        >
          Объясняющая схема
        </span>
      </div>
      <div className="p-3 sm:p-4">{renderScene()}</div>
      <figcaption className="border-t border-slate-100 bg-slate-50/60 px-4 py-2.5 text-xs leading-relaxed text-slate-600">
        {caption}
      </figcaption>
    </figure>
  );
};
