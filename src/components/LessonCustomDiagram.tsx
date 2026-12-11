import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  FileText,
  Folder,
  FolderOpen,
  Globe,
  Lock,
  Palette,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import type { CustomDiagramKind } from '../types';

interface LessonCustomDiagramProps {
  kind: CustomDiagramKind;
  title?: string;
  caption?: string;
  accentHex?: string;
  compact?: boolean;
}

export const LessonCustomDiagram: React.FC<LessonCustomDiagramProps> = ({
  kind,
  title,
  caption,
  accentHex = '#2563EB',
  compact = false,
}) => {
  const [activeBrowserPart, setActiveBrowserPart] = useState<
    'tabs' | 'nav' | 'url' | 'page'
  >('tabs');
  const [l004Preset, setL004Preset] = useState<'mars' | 'rainbow' | 'soccer'>(
    'mars',
  );
  const [l005Flags, setL005Flags] = useState({
    role: true,
    hero: true,
    details: true,
    format: true,
  });
  const [l006Style, setL006Style] = useState<
    '3d' | 'watercolor' | 'pixel' | 'paper'
  >('3d');
  const [l007Part, setL007Part] = useState<
    'name' | 'look' | 'trait' | 'power' | 'story'
  >('name');
  const [l008Stage, setL008Stage] = useState<number>(0);
  const [l009RulesOn, setL009RulesOn] = useState<boolean>(true);

  const renderInner = () => {
    switch (kind) {
      case 'l002_folder_tree':
        return (
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {/* Level 1: Desktop */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-blue-600 font-mono text-white">
                    1
                  </span>
                  Уровень 1 · Главный экран
                </div>
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50/60 p-3">
                  <FolderOpen className="h-7 w-7 shrink-0 text-blue-600" />
                  <div>
                    <div className="font-display text-sm font-extrabold text-slate-900">
                      Рабочий стол
                    </div>
                    <div className="text-xs text-slate-600">
                      Как твой письменный стол
                    </div>
                  </div>
                </div>
              </div>

              {/* Level 2: Project Folder */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-amber-500 font-mono text-white">
                    2
                  </span>
                  Уровень 2 · Папка курса
                </div>
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3">
                  <Folder className="h-7 w-7 shrink-0 text-amber-600" />
                  <div className="min-w-0">
                    <div className="truncate font-mono text-xs font-extrabold text-slate-900">
                      AI_Kids_МойПроект
                    </div>
                    <div className="text-xs text-slate-600">
                      Коробка для порядка (без фамилии!)
                    </div>
                  </div>
                </div>
              </div>

              {/* Level 3: Files inside */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-600 font-mono text-white">
                    3
                  </span>
                  Уровень 3 · Твои файлы
                </div>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2">
                    <FileText className="h-5 w-5 shrink-0 text-emerald-700" />
                    <span className="font-mono text-xs font-bold text-slate-900">
                      Заметки.txt
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
                    <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                    <span>Картинки и будущие проекты</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'l002_classroom_safety':
        return (
          <div className="flex h-full flex-col justify-between gap-3 bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <span className="font-display text-sm font-extrabold">
                  Правила общего компьютера
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                Класс · Урок 002
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div className="text-xs leading-relaxed text-emerald-100">
                  <strong className="text-white">Работай только в своей папке</strong>{' '}
                  (`AI_Kids_МойПроект`) и сохраняй файл через `Ctrl + S`.
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <div className="text-xs leading-relaxed text-rose-100">
                  <strong className="text-white">Не удаляй чужие папки</strong> и не
                  открывай незнакомые файлы на рабочем столе.
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <div className="text-xs leading-relaxed text-amber-100">
                  <strong className="text-white">Не клей пароль на монитор</strong> —
                  храни его в секрете (знают только родители и учитель).
                </div>
              </div>
            </div>
          </div>
        );

      case 'l003_browser_anatomy': {
        const partDescriptions: Record<
          'tabs' | 'nav' | 'url' | 'page',
          { label: string; desc: string }
        > = {
          tabs: {
            label: '1. Вкладки браузера (+ и ×)',
            desc: 'Позволяют держать открытыми сразу два сайта (например, про осьминога и про Юпитер) и легко сравнивать факты. Кнопка + открывает новую вкладку, а × закрывает лишнюю.',
          },
          nav: {
            label: '2. Кнопки навигации (← → ↻)',
            desc: 'Стрелка «Назад» возвращает на прошлую страницу, «Вперёд» переходит обратно, а круглая стрелка «Обновить» перезагружает сайт.',
          },
          url: {
            label: '3. Адресная строка и замочек HTTPS',
            desc: 'Здесь написан точный адрес сайта (URL). Значок замочка и https:// показывают, что соединение с сайтом защищено — но адрес всё равно нужно читать внимательно!',
          },
          page: {
            label: '4. Окно самого сайта',
            desc: 'Основная область экрана, где отображаются статьи, фотографии, схемы и кнопки выбранной страницы.',
          },
        };

        return (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xs">
              {/* Top Tabs Strip */}
              <div
                onClick={() => setActiveBrowserPart('tabs')}
                className={`flex cursor-pointer flex-wrap items-center gap-2 border-b px-3 pt-2.5 transition-colors ${
                  activeBrowserPart === 'tabs'
                    ? 'border-blue-300 bg-blue-50/80'
                    : 'border-slate-200 bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2 rounded-t-xl border border-b-0 border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-900">
                  <Globe className="h-3.5 w-3.5 text-sky-600" />
                  <span>Осьминоги · Энциклопедия</span>
                  <X className="h-3 w-3 text-slate-400" />
                </div>
                <div className="flex items-center gap-2 rounded-t-xl border border-b-0 border-slate-200 bg-slate-200/70 px-3 py-1.5 text-xs font-semibold text-slate-600">
                  <span>Юпитер · Планеты</span>
                  <X className="h-3 w-3 text-slate-400" />
                </div>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white text-slate-700 shadow-2xs">
                  <Plus className="h-3.5 w-3.5" />
                </span>
                <span className="ml-auto font-mono text-[11px] font-bold text-blue-700">
                  [1] Вкладки
                </span>
              </div>

              {/* Navigation & URL Bar */}
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-3 py-2.5">
                <button
                  type="button"
                  onClick={() => setActiveBrowserPart('nav')}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                    activeBrowserPart === 'nav'
                      ? 'border-violet-400 bg-violet-50 text-violet-900'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>←</span>
                  <span>→</span>
                  <RefreshCw className="h-3 w-3" />
                  <span className="font-mono text-[10px]">[2]</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveBrowserPart('url')}
                  className={`flex min-w-[200px] flex-1 items-center gap-2 rounded-lg border px-3 py-1.5 text-left font-mono text-xs transition-colors ${
                    activeBrowserPart === 'url'
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span className="truncate">
                    https://encyclopedia.kids/octopus
                  </span>
                  <span className="ml-auto shrink-0 font-bold text-emerald-700">
                    [3] URL
                  </span>
                </button>
              </div>

              {/* Page Canvas */}
              <button
                type="button"
                onClick={() => setActiveBrowserPart('page')}
                className={`block w-full p-5 text-left transition-colors ${
                  activeBrowserPart === 'page' ? 'bg-amber-50/40' : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-extrabold text-slate-900">
                    Удивительный факт: сколько сердец у осьминога?
                  </span>
                  <span className="font-mono text-[11px] font-bold text-amber-700">
                    [4] Окно сайта
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-600">
                  У осьминога целых <strong>3 сердца</strong> и голубая кровь.
                  Открой вторую вкладку, чтобы перепроверить этот факт на другом
                  сайте!
                </p>
              </button>
            </div>

            {/* Interactive Zone Switcher & Explanation */}
            <div className="flex flex-wrap gap-2">
              {(['tabs', 'nav', 'url', 'page'] as const).map((key, idx) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveBrowserPart(key)}
                  className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                    activeBrowserPart === key
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {idx + 1}.{' '}
                  {key === 'tabs'
                    ? 'Вкладки'
                    : key === 'nav'
                      ? 'Навигация'
                      : key === 'url'
                        ? 'Адрес и HTTPS'
                        : 'Окно сайта'}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
              <div className="font-display text-sm font-extrabold text-slate-900">
                {partDescriptions[activeBrowserPart].label}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {partDescriptions[activeBrowserPart].desc}
              </p>
            </div>
          </div>
        );
      }

      case 'l003_keyword_search':
        return (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
              <div className="text-xs font-bold text-slate-500">
                Слишком длинный запрос (сложнее искать)
              </div>
              <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600">
                <Search className="h-4 w-4 shrink-0 text-slate-400" />
                <span>
                  «Мне нужно узнать сколько весит синий кит пожалуйста расскажи»
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
                Лишние слова «мне нужно», «пожалуйста» не помогают поисковику
                найти точную энциклопедию.
              </p>
            </div>

            <div
              className="rounded-2xl border p-4"
              style={{
                borderColor: `${accentHex}44`,
                backgroundColor: `${accentHex}0D`,
              }}
            >
              <div className="text-xs font-bold" style={{ color: accentHex }}>
                2–4 ключевых слова (быстро и точно!)
              </div>
              <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm font-bold text-slate-900">
                <Search
                  className="h-4 w-4 shrink-0"
                  style={{ color: accentHex }}
                />
                <span>вес синего кита</span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                Поисковик сразу выдаёт проверенные научные статьи и энциклопедии
                с точными цифрами.
              </p>
            </div>
          </div>
        );

      case 'l003_url_safety_card':
        return (
          <div className="flex h-full flex-col justify-between gap-3 bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <span className="font-display text-sm font-extrabold">
                  Чек-лист проверки ссылки
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                URL · Урок 003
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-emerald-300">
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  <span>https://wikipedia.org</span>
                </div>
                <p className="mt-1 text-xs text-emerald-100">
                  Чистый адрес без опечаток + замочек — можно читать статью.
                </p>
              </div>

              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-rose-300">
                  <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                  <span>http://g00gle-priz.xyz</span>
                </div>
                <p className="mt-1 text-xs text-rose-100">
                  Подмена букв (`0` вместо `o`) и слово «priz» — НЕ нажимай!
                </p>
              </div>
            </div>
          </div>
        );

      /* ==================== LESSON 004 DIAGRAMS ==================== */
      case 'l004_three_bricks': {
        const presets = {
          mars: {
            tab: 'Про Марс',
            weak: 'Космос',
            action: 'Расскажи 3 удивительных факта',
            topic: 'о планете Марс',
            condition: 'простыми словами для школьника',
            full: 'Расскажи 3 удивительных факта о планете Марс простыми словами для школьника.',
          },
          rainbow: {
            tab: 'Про радугу',
            weak: 'Радуга',
            action: 'Объясни',
            topic: 'почему радуга разноцветная',
            condition: 'простыми словами за 3 предложения',
            full: 'Объясни простыми словами за 3 предложения, почему радуга разноцветная.',
          },
          soccer: {
            tab: 'Футбольная команда',
            weak: 'Футбол',
            action: 'Придумай',
            topic: 'названия для школьной футбольной команды',
            condition: '4 весёлых варианта списком',
            full: 'Придумай 4 весёлых названия для школьной футбольной команды.',
          },
        } as const;
        const current = presets[l004Preset];

        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {(['mars', 'rainbow', 'soccer'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setL004Preset(k)}
                  className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    l004Preset === k
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Пример: {presets[k].tab}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-700">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-blue-600 font-mono text-white">
                    1
                  </span>
                  Действие (что сделать?)
                </div>
                <p className="mt-2.5 font-display text-sm font-extrabold text-slate-900">
                  {current.action}
                </p>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-800">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-amber-500 font-mono text-white">
                    2
                  </span>
                  Тема (про что именно?)
                </div>
                <p className="mt-2.5 font-display text-sm font-extrabold text-slate-900">
                  {current.topic}
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-600 font-mono text-white">
                    3
                  </span>
                  Условие (для кого и как?)
                </div>
                <p className="mt-2.5 font-display text-sm font-extrabold text-slate-900">
                  {current.condition}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 md:col-span-4">
                <div className="text-xs font-bold text-slate-500">
                  Просто слово (ИИ гадает)
                </div>
                <p className="mt-1.5 font-mono text-sm font-bold text-slate-700">
                  «{current.weak}»
                </p>
              </div>
              <div className="rounded-2xl border border-slate-900 bg-slate-900 p-4 text-white md:col-span-8">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Собранный промпт из 3 кирпичиков:
                </div>
                <p className="mt-1.5 font-mono text-sm leading-relaxed text-white">
                  {current.full}
                </p>
              </div>
            </div>
          </div>
        );
      }

      case 'l004_gemini_rainbow_result':
        return (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <span className="font-display text-sm font-extrabold text-slate-900">
                  Промпт №1 · Объяснение (ровно 3 предложения)
                </span>
                <span className="font-mono text-[11px] font-bold text-emerald-700">
                  3 / 3 ✓
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-700">
                1. Белый солнечный свет состоит из всех цветов сразу. 2. Когда
                луч попадает в капельки дождя, они разделяют его как маленькие
                призмы. 3. Поэтому на небе мы видим красивую разноцветную дугу!
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <span className="font-display text-sm font-extrabold text-slate-900">
                  Промпт №2 · Список (ровно 4 названия)
                </span>
                <span className="font-mono text-[11px] font-bold text-emerald-700">
                  4 / 4 ✓
                </span>
              </div>
              <ol className="mt-3 grid grid-cols-2 gap-2 text-xs font-semibold text-slate-800">
                <li className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                  1. Молния-Гол
                </li>
                <li className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                  2. Космический Мяч
                </li>
                <li className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                  3. Турбо-Кеды
                </li>
                <li className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                  4. Звёздные Дриблёры
                </li>
              </ol>
            </div>
          </div>
        );

      case 'l004_privacy_stop':
        return (
          <div className="flex h-full flex-col justify-between gap-3 bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-rose-400" />
                <span className="font-display text-sm font-extrabold">
                  Стоп-лист: нельзя писать в ИИ
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                Приватность · 004
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-100">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>Фамилию, домашний адрес, номер телефона и школы</span>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-100">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>Пароли и фотографии личных документов</span>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-xs text-emerald-100">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  <strong className="text-white">Безопасная замена:</strong>{' '}
                  придумай вымышленное имя (например, «Костя» или «Лиза»).
                </span>
              </div>
            </div>
          </div>
        );

      /* ==================== LESSON 005 DIAGRAMS ==================== */
      case 'l005_four_details': {
        const activeCount = Object.values(l005Flags).filter(Boolean).length;
        const parts: string[] = [];
        if (l005Flags.role) parts.push('Ты — детский сказочник.');
        if (l005Flags.hero) {
          parts.push('Придумай историю про весёлого робота-пекаря,');
        } else {
          parts.push('Придумай историю про робота.');
        }
        if (l005Flags.details) {
          parts.push('который испек торт-ракету с ягодами для школьного праздника.');
        }
        if (l005Flags.format) {
          parts.push('Оформи ответ ровно в 5 коротких предложений.');
        }

        const toggles: {
          key: keyof typeof l005Flags;
          num: number;
          label: string;
          sample: string;
        }[] = [
          {
            key: 'role',
            num: 1,
            label: 'Роль (кто отвечает?)',
            sample: 'Ты — детский сказочник',
          },
          {
            key: 'hero',
            num: 2,
            label: 'Герой и тема (о ком?)',
            sample: 'Весёлый робот-пекарь',
          },
          {
            key: 'details',
            num: 3,
            label: 'Детали (что и зачем?)',
            sample: 'Испёк торт-ракету для школьного праздника',
          },
          {
            key: 'format',
            num: 4,
            label: 'Формат (какой объём?)',
            sample: 'Ровно 5 коротких предложений',
          },
        ];

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {toggles.map((item) => {
                const on = l005Flags[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      setL005Flags((prev) => ({
                        ...prev,
                        [item.key]: !prev[item.key],
                      }))
                    }
                    className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                      on
                        ? 'border-blue-500 bg-blue-50/70 text-slate-900'
                        : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-xs font-extrabold ${
                          on
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="font-mono text-[11px] font-bold">
                        {on ? 'ВКЛ' : 'ВЫКЛ'}
                      </span>
                    </div>
                    <div className="mt-2.5 font-display text-xs font-extrabold">
                      {item.label}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug opacity-85">
                      {item.sample}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-slate-900 bg-slate-900 p-4 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-300">
                  Итоговый промпт (нажимай на карточки выше, чтобы сравнить):
                </span>
                <span
                  className={`font-mono text-xs font-extrabold ${
                    activeCount === 4
                      ? 'text-emerald-400'
                      : activeCount >= 2
                        ? 'text-amber-300'
                        : 'text-rose-300'
                  }`}
                >
                  Сила промпта: {activeCount} / 4
                </span>
              </div>
              <p className="mt-2 font-mono text-sm leading-relaxed text-white">
                {parts.join(' ')}
              </p>
            </div>
          </div>
        );
      }

      case 'l005_hallucination_check':
        return (
          <div className="flex h-full flex-col justify-between gap-3 bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-400" />
                <span className="font-display text-sm font-extrabold">
                  Галлюцинации ИИ: пример ошибки
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                Фактчекинг · 005
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3">
                <div className="text-[11px] font-bold text-rose-300">
                  Уверенный, но ложный ответ ИИ:
                </div>
                <p className="mt-1 text-xs font-semibold text-white">
                  «Пингвины живут на Северном полюсе вместе с белыми медведями.»
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Проверка по энциклопедии:
                </div>
                <p className="mt-1 text-xs text-emerald-100">
                  Неправда! Пингвины живут в Южном полушарии (Антарктида), а
                  белые медведи — в Арктике на Севере.
                </p>
              </div>
            </div>
          </div>
        );

      /* ==================== LESSON 006 DIAGRAMS ==================== */
      case 'l006_five_elements': {
        const styleOptions = {
          '3d': {
            name: '3D-мультфильм',
            phrase: 'в стиле доброго 3D-мультфильма',
            mood: 'Объёмный свет, мягкие тени, как кадр из современного кино',
          },
          watercolor: {
            name: 'Акварель',
            phrase: 'в стиле нежной акварельной иллюстрации',
            mood: 'Мягкие переливы красок, как на страницах детской книги',
          },
          pixel: {
            name: 'Пиксель-арт',
            phrase: 'в стиле пиксель-арт как в ретро-игре',
            mood: 'Чёткие разноцветные квадратики-пиксели и яркая палитра',
          },
          paper: {
            name: 'Бумажный коллаж',
            phrase: 'в стиле объёмной бумажной аппликации',
            mood: 'Многослойные вырезанные детали из цветного картона',
          },
        } as const;
        const picked = styleOptions[l006Style];

        const elements = [
          { num: 1, title: 'Кто или что?', val: 'Кот в скафандре' },
          { num: 2, title: 'Что делает?', val: 'Пьёт горячее какао' },
          { num: 3, title: 'Где?', val: 'На светящемся острове в небе' },
          { num: 4, title: 'Стиль', val: picked.name },
          { num: 5, title: 'Цвета и свет', val: 'Тёплый закат, яркие звёзды' },
        ];

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {elements.map((el) => (
                <div
                  key={el.num}
                  className={`rounded-2xl border p-3.5 ${
                    el.num === 4
                      ? 'border-violet-400 bg-violet-50/80'
                      : 'border-slate-200 bg-slate-50/80'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-xs font-extrabold text-white"
                      style={{
                        backgroundColor:
                          el.num === 4 ? '#7C3AED' : accentHex,
                      }}
                    >
                      {el.num}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">
                      {el.title}
                    </span>
                  </div>
                  <div className="mt-2 font-display text-xs font-extrabold text-slate-900">
                    {el.val}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600">
                <Palette className="h-4 w-4 text-violet-600" />
                Поменяй стиль (элемент 4):
              </span>
              {(['3d', 'watercolor', 'pixel', 'paper'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setL006Style(k)}
                  className={`min-h-[36px] rounded-xl border px-3 py-1 text-xs font-bold transition-colors ${
                    l006Style === k
                      ? 'border-violet-600 bg-violet-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {styleOptions[k].name}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-900 bg-slate-900 p-4 text-white">
              <div className="text-xs font-semibold text-violet-300">
                Готовый 5-элементный промпт для генерации картинки:
              </div>
              <p className="mt-1.5 font-mono text-sm leading-relaxed text-white">
                Кот в скафандре пьёт горячее какао на светящемся острове в небе,{' '}
                <span className="font-bold text-amber-300">
                  {picked.phrase}
                </span>
                , тёплый закат, яркие звёзды.
              </p>
              <p className="mt-2 text-xs text-slate-300">{picked.mood}</p>
            </div>
          </div>
        );
      }

      case 'l006_deepfake_check':
        return (
          <div className="flex h-full flex-col justify-between gap-3 bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-sky-400" />
                <span className="font-display text-sm font-extrabold">
                  3 шага проверки ИИ-фото
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                Детектор фейков · 006
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-start gap-2.5 rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 text-xs text-sky-100">
                <span className="font-mono font-bold text-sky-300">1.</span>
                <span>
                  <strong className="text-white">Мелкие детали:</strong> проверь
                  пальцы, глаза, тени и надписи на фоне.
                </span>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs text-amber-100">
                <span className="font-mono font-bold text-amber-300">2.</span>
                <span>
                  <strong className="text-white">Здравый смысл:</strong> может ли
                  такое вообще случиться в реальности?
                </span>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-xs text-emerald-100">
                <span className="font-mono font-bold text-emerald-300">3.</span>
                <span>
                  <strong className="text-white">Честная подпись:</strong> всегда
                  подписывай свои работы: «Создано с помощью ИИ».
                </span>
              </div>
            </div>
          </div>
        );

      /* ==================== LESSON 007 DIAGRAMS ==================== */
      case 'l007_five_parts_mindmap': {
        const parts = {
          name: {
            num: '1',
            label: 'Имя и вид',
            color: 'bg-blue-600',
            questions: 'Кто он (робот, зверёк, дух знаний) и какое у него короткое запоминающееся имя?',
            example: 'Совёнок-робот Бип · Дракончик Тучка · Лисёнок Искра',
          },
          look: {
            num: '2',
            label: 'Внешность',
            color: 'bg-amber-500',
            questions: 'Какие 2–3 главных цвета и какая узнаваемая деталь сразу бросается в глаза?',
            example: 'Бело-синий корпус, круглые очки, жёлтый шарф и мини-рюкзак',
          },
          trait: {
            num: '3',
            label: 'Характер',
            color: 'bg-rose-500',
            questions: 'Какие 3 главных слова описывают его поведение и смешную привычку?',
            example: 'Любопытный, добрый, терпеливый; обожает считать облака',
          },
          power: {
            num: '4',
            label: 'Способность',
            color: 'bg-emerald-600',
            questions: 'Какую реальную пользу герой приносит детям или миру?',
            example: 'Объясняет сложные слова простыми картинками и примерами',
          },
          story: {
            num: '5',
            label: 'История и мечта',
            color: 'bg-violet-600',
            questions: 'Откуда он появился, где живёт и о чём больше всего мечтает?',
            example: 'Родился в библиотеке будущего и мечтает собрать атлас всех открытий',
          },
        } as const;
        const active = parts[l007Part];

        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(parts) as Array<keyof typeof parts>).map((k) => {
                const p = parts[k];
                const isSel = l007Part === k;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setL007Part(k)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                      isSel
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-md font-mono text-[11px] text-white ${p.color}`}
                    >
                      {p.num}
                    </span>
                    {p.label}
                  </button>
                );
              })}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-xs font-extrabold text-white ${active.color}`}
                >
                  {active.num}
                </span>
                <span className="font-display text-sm font-extrabold text-slate-900">
                  Часть {active.num} из 5 · {active.label}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {active.questions}
              </p>
              <div className="mt-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800">
                <span className="text-slate-500">Пример для анкеты: </span>
                {active.example}
              </div>
            </div>
          </div>
        );
      }

      case 'l007_originality_shield':
        return (
          <div className="flex h-full flex-col justify-between gap-3 bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-400" />
                <span className="font-display text-sm font-extrabold">
                  Кодекс автора персонажа
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                Урок 007 · Приватность
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-100">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>
                  <strong className="text-white">Без личных данных:</strong> не
                  давай герою свою фамилию, адрес дома, номер школы и имена
                  одноклассников.
                </span>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs text-amber-100">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  <strong className="text-white">Не копируй вслепую:</strong>{' '}
                  если ИИ выдал героя, слишком похожего на известного мультяшку,
                  измени детали сам.
                </span>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-xs text-emerald-100">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  <strong className="text-white">Ты — главный автор:</strong>{' '}
                  выбирай из 3–5 вариантов ИИ лучшее и добавляй свою смешную
                  привычку!
                </span>
              </div>
            </div>
          </div>
        );

      /* ==================== LESSON 008 DIAGRAMS ==================== */
      case 'l008_refinement_cycle': {
        const stages = [
          {
            title: '1. Берём анкету',
            badge: 'Старт',
            text: 'Выписываем из `Анкета_Персонажа` цвета корпуса, очки, шарф, рюкзак и место обитания героя.',
            tip: 'Чем точнее перенесены детали, тем узнаваемее первый портрет.',
          },
          {
            title: '2. Промпт v1',
            badge: '4 части',
            text: 'Собираем запрос: Кто и поза + Главные детали + Фон + Стиль и обязательная фраза «без текста на картинке».',
            tip: '«без текста на картинке» защищает портрет от странных выдуманных букв!',
          },
          {
            title: '3. Осмотр детектива',
            badge: 'Проверка',
            text: 'Внимательно смотрим на первую картинку: нет ли лишних лап, кривых глаз или неверного цвета?',
            tip: 'Редко портрет получается идеальным с 1-й попытки — это нормально!',
          },
          {
            title: '4. Уточнение v2',
            badge: 'Апгрейд',
            text: 'Пишем точечную правку: «Сделай глаза больше и дружелюбнее, добавь жёлтый шарф и светлую библиотеку».',
            tip: 'Меняй 1–2 конкретные детали за раз, чтобы не потерять удачную основу.',
          },
          {
            title: '5. Сохраняем финал',
            badge: 'Готово',
            text: 'Правая кнопка мыши по лучшему портрету → Сохранить изображение как → `portret_personazha`.',
            tip: 'Сохраняй строго в свою папку `AI_Kids_МойПроект`!',
          },
        ];
        const cur = stages[l008Stage];

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {stages.map((st, idx) => (
                <button
                  key={st.title}
                  type="button"
                  onClick={() => setL008Stage(idx)}
                  className={`rounded-xl border p-2.5 text-left transition-colors ${
                    l008Stage === idx
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-mono text-[10px] font-bold opacity-80">
                    {st.badge}
                  </div>
                  <div className="mt-0.5 text-xs font-extrabold">{st.title}</div>
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-extrabold text-slate-900">
                  {cur.title}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-blue-700 ring-1 ring-blue-200">
                  <RefreshCw className="h-3 w-3" /> Круг улучшений
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {cur.text}
              </p>
              <div className="mt-2.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-blue-900">
                Подсказка дизайнера: {cur.tip}
              </div>
            </div>
          </div>
        );
      }

      case 'l008_photo_privacy_shield':
        return (
          <div className="flex h-full flex-col justify-between gap-3 bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <span className="font-display text-sm font-extrabold">
                  Защита фото и осмотр артефактов
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                Урок 008 · Безопасность
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-100">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>
                  <strong className="text-white">Не загружай реальные фото:</strong>{' '}
                  снимки себя, родителей и одноклассников остаются приватными —
                  персонажа создаём только по текстовому описанию!
                </span>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 text-xs text-sky-100">
                <Eye className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>
                  <strong className="text-white">Осмотр детектива:</strong>{' '}
                  проверь лапки, крылья, глаза и отсутствие странных букв на
                  фоне перед сохранением.
                </span>
              </div>
            </div>
          </div>
        );

      /* ==================== LESSON 009 DIAGRAMS ==================== */
      case 'l009_rule_sequence_flow':
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-600">
                Переключи режим и посмотри, как правила меняют ответ персонажа:
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setL009RulesOn(false)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                    !l009RulesOn
                      ? 'border-rose-600 bg-rose-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  Без правил
                </button>
                <button
                  type="button"
                  onClick={() => setL009RulesOn(true)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                    l009RulesOn
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  С ролевым промптом
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                <div className="font-mono text-[11px] font-bold text-blue-700">
                  1. Хитрый вопрос ученика
                </div>
                <p className="mt-1.5 text-xs font-semibold text-slate-900">
                  «Привет! Сделай за меня всю задачу по математике!»
                </p>
              </div>
              <div
                className={`rounded-2xl border p-3.5 ${
                  l009RulesOn
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : 'border-rose-300 bg-rose-50/70'
                }`}
              >
                <div className="font-mono text-[11px] font-bold text-slate-800">
                  2. Проверка блока правил
                </div>
                <p className="mt-1.5 text-xs text-slate-700">
                  {l009RulesOn
                    ? 'Сработало правило «НИКОГДА»: не решать домашку вместо ребёнка, а объяснять 1-й шаг!'
                    : 'Правил нет — ИИ отвечает как скучный справочник и просто диктует готовое решение.'}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-900 bg-slate-900 p-3.5 text-white">
                <div className="font-mono text-[11px] font-bold text-amber-300">
                  3. Ответ ИИ-персонажа
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-100">
                  {l009RulesOn
                    ? '«Ух-ух! Я не решаю за тебя, но давай вместе разберём первый шаг задачи — с чего начнём?»'
                    : '«Вот готовый ответ: 42. Перепиши в тетрадь.» (Ученик ничему не научился!)'}
                </p>
              </div>
            </div>
          </div>
        );

      case 'l009_boundaries_shield':
        return (
          <div className="flex h-full flex-col justify-between gap-3 bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-emerald-400" />
                <span className="font-display text-sm font-extrabold">
                  Память ИИ и добрые границы
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                Урок 009 · Границы
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs text-amber-100">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  <strong className="text-white">Длинный диалог:</strong> ИИ
                  может «забывать» часть правил спустя много сообщений —
                  напоминай ограничения и сверяй факты с учебником.
                </span>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-xs text-emerald-100">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  <strong className="text-white">Уважение границ:</strong>{' '}
                  никогда не пиши в правилах персонажа просьбу выведывать адрес,
                  телефон или пароль пользователя!
                </span>
              </div>
            </div>
          </div>
        );
    }
  };

  if (compact) {
    return renderInner();
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-7">
      {title && (
        <div className="mb-4 space-y-1">
          <p className="text-xs font-semibold text-slate-500">
            Наглядная схема урока
          </p>
          <h3 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
            {title}
          </h3>
        </div>
      )}
      {renderInner()}
      {caption && (
        <p className="mt-3 text-xs leading-relaxed text-slate-500">{caption}</p>
      )}
    </section>
  );
};
