import React, { useState } from 'react';
import {
  CheckCircle2,
  FlaskConical,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { TryItMode } from '../data/lessonVisuals';

interface LessonTryItBoxProps {
  mode: TryItMode;
  lessonTitle: string;
  accentHex: string;
  accentSoft: string;
  accentBorder: string;
}

export const LessonTryItBox: React.FC<LessonTryItBoxProps> = ({
  mode,
  accentHex,
  accentSoft,
  accentBorder,
}) => {
  // 1. AI vs Regular program classifier
  const aiItems = [
    { label: 'Навигатор предсказывает пробки', isAi: true },
    { label: 'Обычный будильник звонит в 7:00', isAi: false },
    { label: 'Камера узнаёт лица и улучшает фото', isAi: true },
    { label: 'Калькулятор считает 25 × 4 = 100', isAi: false },
  ];
  const [aiAnswers, setAiAnswers] = useState<Record<number, boolean>>({});

  // 2. Prompt builder (generic fallback for later months — no L006 image)
  const [heroChoice, setHeroChoice] = useState('дружелюбного робота-садовника');
  const [placeChoice, setPlaceChoice] = useState('в светлой школьной лаборатории будущего');
  const [styleChoice, setStyleChoice] = useState('в стиле яркой 3D-иллюстрации учебника');

  // 2b. Lesson 004: 3-Brick Command Constructor
  const [brickAction, setBrickAction] = useState('Объясни');
  const [brickTopic, setBrickTopic] = useState('почему радуга разноцветная');
  const [brickRule, setBrickRule] = useState('простыми словами ровно за 3 предложения');

  // 2c. Lesson 005: Before -> After Prompt Upgrader
  const [upgradeToggles, setUpgradeToggles] = useState({
    role: true,
    audience: true,
    constraint: false,
    format: false,
  });

  // 2d. Lesson 006: 4-Style Mixer + AI-Image Clue Detector
  const [selectedArtStyle, setSelectedArtStyle] = useState(0);
  const [fakeCluesFound, setFakeCluesFound] = useState<number[]>([0]);

  // 2e. Lesson 007: Character Idea Cube («Кубик идей»)
  const [cubeSpeciesIdx, setCubeSpeciesIdx] = useState(0);
  const [cubeHomeIdx, setCubeHomeIdx] = useState(0);
  const [cubePowerIdx, setCubePowerIdx] = useState(0);
  const [cubeQuirkIdx, setCubeQuirkIdx] = useState(0);

  // 2f. Lesson 008: Iterative Portrait Refiner (v1 -> v2 -> Final)
  const [portraitFixes, setPortraitFixes] = useState({
    eyes: true,
    scarf: false,
    library: false,
    noText: false,
  });

  // 2g. Lesson 009: Role Prompt 3-Question Stress Tester
  const [stressQuestionIdx, setStressQuestionIdx] = useState(2);
  const [strictHomeworkRule, setStrictHomeworkRule] = useState(true);

  // 3. Shortcuts lab
  const [activeShortcut, setActiveShortcut] = useState<string>('Ctrl + C');
  const shortcuts = [
    { keys: 'Ctrl + C', action: 'Копирует выделенный текст в буфер обмена', demo: 'Текст «AI KIDS» скопирован!' },
    { keys: 'Ctrl + V', action: 'Вставляет скопированный текст в новое место', demo: 'Вставлено: «AI KIDS»' },
    { keys: 'Ctrl + Z', action: 'Мгновенно отменяет случайную ошибку', demo: 'Последнее удаление отменено!' },
    { keys: 'Ctrl + S', action: 'Сохраняет файл, чтобы работа не пропала', demo: 'Файл «Заметки.txt» сохранён!' },
  ];

  // 4. Safe URL inspector
  const urlCases = [
    { url: 'https://ru.wikipedia.org/wiki/Космос', safe: true, note: 'Значок замка HTTPS и понятный адрес энциклопедии.' },
    { url: 'http://g00gle-priz-win.xyz/free-iphone', safe: false, note: 'Подмена букв (g00gle), нет HTTPS и обещание приза — опасная ссылка!' },
    { url: 'https://scratch.mit.edu/explore', safe: true, note: 'Официальный адрес учебной среды Scratch от MIT.' },
  ];
  const [urlPicks, setUrlPicks] = useState<Record<number, boolean>>({});

  // 5. Story builder
  const [storyHero, setStoryHero] = useState('Робот-садовник Бип');
  const [storyGoal, setStoryGoal] = useState('спасти редкий цветок на орбитальной станции');
  const [storyTwist, setStoryTwist] = useState('но у него села батарейка в самый ответственный момент');

  // 6. Color 60-30-10 harmony
  const palettes = [
    { name: 'Светлая лаборатория', bg: '#F8FAFC', card: '#FFFFFF', accent: '#2563EB', text: '#0F172A' },
    { name: 'Эко-студия', bg: '#F0FDF4', card: '#FFFFFF', accent: '#059669', text: '#064E3B' },
    { name: 'Космический бренд', bg: '#F5F3FF', card: '#FFFFFF', accent: '#7C3AED', text: '#2E1065' },
  ];
  const [paletteIdx, setPaletteIdx] = useState(0);

  // 7. Storyboard / timeline frame selector
  const [activeFrame, setActiveFrame] = useState(0);
  const frames = [
    { title: 'Кадр 1 · Завязка', desc: 'Общий план: герой находит загадочную карту в школьной библиотеке.', time: '00:00 – 00:08' },
    { title: 'Кадр 2 · Действие', desc: 'Средний план: робот-помощник включает фонарик и расшифровывает знак.', time: '00:08 – 00:18' },
    { title: 'Кадр 3 · Финал', desc: 'Крупный план: улыбка героев и титры с указанием автора.', time: '00:18 – 00:25' },
  ];

  // 8. Study flashcard flip
  const [cardFlipped, setCardFlipped] = useState(false);

  // 9. Scratch sprite runner
  const [spriteStep, setSpriteStep] = useState(1);
  const [stepSize, setStepSize] = useState(20);

  // 10. ML dataset balance slider
  const [classACount, setClassACount] = useState(25);
  const [classBCount, setClassBCount] = useState(5);

  // 11. Fact check detective
  const [checkedSources, setCheckedSources] = useState<number[]>([0]);

  // 12. Smart city sensor toggles
  const [smartLights, setSmartLights] = useState(true);
  const [smartWater, setSmartWater] = useState(true);
  const [smartSolar, setSmartSolar] = useState(false);

  // 13. HTML/CSS live mini-editor
  const [btnColor, setBtnColor] = useState('#2563EB');
  const [btnRadius, setBtnRadius] = useState('12px');
  const [btnText, setBtnText] = useState('Запустить ракету');

  // 14. Chatbot simulator
  const [botMessages, setBotMessages] = useState<{ from: 'bot' | 'user'; text: string }[]>([
    { from: 'bot', text: 'Привет! Нажми команду ниже, чтобы проверить, как отвечает учебный чат-бот.' },
  ]);

  // 15. Expo pitch checklist
  const [pitchChecks, setPitchChecks] = useState<Record<number, boolean>>({ 0: true });

  const renderSandbox = () => {
    switch (mode) {
      case 'ai_vs_program': {
        const correctCount = aiItems.filter(
          (item, i) => aiAnswers[i] !== undefined && aiAnswers[i] === item.isAi,
        ).length;
        const answeredCount = Object.keys(aiAnswers).length;
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Нажми на кнопку рядом с каждым примером: это <strong>ИИ</strong> или <strong>обычная программа</strong>?
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {aiItems.map((item, idx) => {
                const picked = aiAnswers[idx];
                const isRight = picked !== undefined && picked === item.isAi;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border p-3.5 transition-colors ${
                      picked === undefined
                        ? 'border-slate-200 bg-white'
                        : isRight
                          ? 'border-emerald-300 bg-emerald-50/70'
                          : 'border-rose-300 bg-rose-50/70'
                    }`}
                  >
                    <div className="text-sm font-semibold text-slate-900">{item.label}</div>
                    <div className="mt-2.5 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setAiAnswers((p) => ({ ...p, [idx]: true }))}
                        className={`min-h-[40px] flex-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                          picked === true
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        Это ИИ
                      </button>
                      <button
                        type="button"
                        onClick={() => setAiAnswers((p) => ({ ...p, [idx]: false }))}
                        className={`min-h-[40px] flex-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                          picked === false
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        Обычная
                      </button>
                    </div>
                    {picked !== undefined && (
                      <div
                        className={`mt-2 flex items-center gap-1.5 text-xs font-semibold ${
                          isRight ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {isRight ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5 shrink-0" />
                        )}
                        {isRight
                          ? 'Верно!'
                          : item.isAi
                            ? 'Подсказка: здесь работает ИИ — система учится на данных.'
                            : 'Подсказка: это обычная программа по строгим правилам.'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {answeredCount > 0 && (
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700">
                <span className="font-mono tabular-nums">
                  Результат: {correctCount} из {aiItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setAiAnswers({})}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Сбросить
                </button>
              </div>
            )}
          </div>
        );
      }

      case 'prompt_builder': {
        const heroes = [
          'дружелюбного робота-садовника',
          'любопытную сову в очках учёного',
          'юного астронома с телескопом',
        ];
        const places = [
          'в светлой школьной лаборатории будущего',
          'в зелёном парке с солнечными деревьями',
          'на крыше обсерватории под звёздным небом',
        ];
        const styles = [
          'в стиле яркой 3D-иллюстрации учебника',
          'в мягком акварельном стиле',
          'в стиле графического комикса',
        ];
        const fullPrompt = `Создай яркую иллюстрацию: ${heroChoice}, который находится ${placeChoice}, ${styleChoice}.`;
        return (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Собери точный промпт по формуле <strong>Герой + Место + Стиль</strong> и сравни его с общим запросом:
            </p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-slate-500">1. Кто герой?</div>
                {heroes.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHeroChoice(h)}
                    className={`block w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      heroChoice === h
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-slate-500">2. Где происходит сцена?</div>
                {places.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlaceChoice(p)}
                    className={`block w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      placeChoice === p
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-slate-500">3. В каком стиле?</div>
                {styles.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStyleChoice(s)}
                    className={`block w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      styleChoice === s
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-white p-4">
              <div className="text-xs font-bold text-emerald-700">Твой собранный сильный промпт</div>
              <p className="mt-1 font-mono text-xs leading-relaxed text-slate-900 sm:text-sm">
                «{fullPrompt}»
              </p>
            </div>
          </div>
        );
      }

      case 'prompt_bricks_lab': {
        const actions = ['Объясни', 'Составь список', 'Придумай названия'];
        const topics = [
          'почему радуга разноцветная',
          'вещей для похода в горы',
          'для школьной футбольной команды',
        ];
        const rules = [
          'простыми словами ровно за 3 предложения',
          'ровно из 5 коротких пунктов',
          '4 весёлых варианта для учеников',
        ];
        const builtCommand = `${brickAction} ${brickTopic} — ${brickRule}.`;
        return (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Собери команду для ИИ из <strong>3 кирпичиков</strong> (Действие + Тема + Условие), чтобы робот-помощник не угадывал наугад:
            </p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-blue-700">Кирпичик 1 · Действие</div>
                {actions.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setBrickAction(a)}
                    className={`block w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      brickAction === a
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-amber-700">Кирпичик 2 · Тема</div>
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setBrickTopic(t)}
                    className={`block w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      brickTopic === t
                        ? 'border-amber-500 bg-amber-500 text-slate-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-emerald-700">Кирпичик 3 · Условие</div>
                {rules.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setBrickRule(r)}
                    className={`block w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      brickRule === r
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-blue-700">
                  Готовая команда по формуле 3 кирпичиков
                </span>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                  3 из 3 кирпичиков ✓
                </span>
              </div>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-900 sm:text-sm">
                «{builtCommand}»
              </p>
            </div>
          </div>
        );
      }

      case 'prompt_upgrade_lab': {
        const upgradeItems: {
          key: keyof typeof upgradeToggles;
          title: string;
          fragment: string;
        }[] = [
          {
            key: 'role',
            title: '1. Роль',
            fragment: 'Ты — весёлый вожатый школьного лагеря.',
          },
          {
            key: 'audience',
            title: '2. Для кого и где',
            fragment: 'для 4 друзей на школьной перемене',
          },
          {
            key: 'constraint',
            title: '3. Ограничение',
            fragment: 'без телефона и сложных реквизитов',
          },
          {
            key: 'format',
            title: '4. Формат ответа',
            fragment: 'Правила запиши ровно в 3 коротких шага.',
          },
        ];
        const enabledCount = Object.values(upgradeToggles).filter(Boolean).length;
        const clarityPct = 20 + enabledCount * 20;
        const upgradedText = [
          upgradeToggles.role ? 'Ты — весёлый вожатый школьного лагеря.' : '',
          `Придумай активную игру${upgradeToggles.audience ? ' для 4 друзей на школьной перемене' : ''}${upgradeToggles.constraint ? ' без телефона и сложных реквизитов' : ''}.`,
          upgradeToggles.format ? 'Правила запиши ровно в 3 коротких шага.' : '',
        ]
          .filter(Boolean)
          .join(' ');
        return (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Почини слабый запрос <strong>«Придумай игру»</strong>: включай по очереди 4 детали и смотри, как растёт точность ответа!
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {upgradeItems.map((item) => {
                const active = upgradeToggles[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      setUpgradeToggles((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                    }
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span>{item.title}</span>
                      <span className="font-mono text-[10px]">{active ? 'ВКЛ' : 'ВЫКЛ'}</span>
                    </div>
                    <div className="mt-1 text-[11px] leading-snug opacity-85">{item.fragment}</div>
                  </button>
                );
              })}
            </div>
            <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-700">Точность промпта «После ремонта»</span>
                <span
                  className={`font-mono tabular-nums ${
                    clarityPct === 100 ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {clarityPct}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    clarityPct === 100 ? 'bg-emerald-500' : 'bg-amber-400'
                  }`}
                  style={{ width: `${clarityPct}%` }}
                />
              </div>
              <p className="font-mono text-xs leading-relaxed text-slate-900 sm:text-sm">
                «{upgradedText}»
              </p>
            </div>
          </div>
        );
      }

      case 'style_mixer_lab': {
        const styleCards = [
          {
            name: 'Добрый 3D-мультфильм',
            tag: 'Объёмный и яркий',
            bg: 'from-sky-500/20 via-indigo-500/15 to-cyan-500/20',
            border: 'border-indigo-300',
            visualNote: 'Гладкие объёмные медузы-фонарики, мягкие блики на книжных полках из кораллов, как в кино.',
            promptPart: 'в стиле доброго 3D-мультфильма, мягкое бирюзовое свечение',
          },
          {
            name: 'Акварельная книга',
            tag: 'Нежный и сказочный',
            bg: 'from-amber-400/20 via-rose-400/15 to-teal-400/20',
            border: 'border-rose-300',
            visualNote: 'Лёгкие полупрозрачные мазки кисти на текстурной бумаге, пастельные оттенки океана.',
            promptPart: 'в стиле акварельной иллюстрации детской книги, тёплые пастельные краски',
          },
          {
            name: 'Ретро пиксель-арт',
            tag: 'Как в старой игре',
            bg: 'from-violet-500/20 via-fuchsia-500/15 to-emerald-400/20',
            border: 'border-violet-300',
            visualNote: 'Чёткая мозаика из ярких квадратиков-пикселей, контрастные неоновые рыбки и пиксельные книги.',
            promptPart: 'в стиле ретро 16-bit пиксель-арт, яркие пиксельные цвета',
          },
          {
            name: 'Бумажный коллаж',
            tag: 'Объём из картона',
            bg: 'from-emerald-500/20 via-amber-400/15 to-sky-400/20',
            border: 'border-emerald-300',
            visualNote: 'Слои цветного картона с аккуратными тенями, будто подводный зал вырезан ножницами.',
            promptPart: 'в стиле объёмной бумажной аппликации из цветного картона, мягкие тени',
          },
        ];
        const fakeClues = [
          'Лишние пальцы, щупальца или странные пропорции героя',
          '«Каша» из непонятных букв вместо слов на вывесках и обложках',
          'Тени падают в разные стороны или предмет «висит» в воздухе',
        ];
        const curStyle = styleCards[selectedArtStyle];
        const toggleClue = (idx: number) => {
          setFakeCluesFound((prev) =>
            prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx],
          );
        };
        return (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Переключай стиль для сцены <strong>«Подводная библиотека с медузами-фонариками»</strong> и отметь 3 признака ИИ-картинки:
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {styleCards.map((st, idx) => (
                <button
                  key={st.name}
                  type="button"
                  onClick={() => setSelectedArtStyle(idx)}
                  className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                    selectedArtStyle === idx
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-extrabold">{st.name}</div>
                  <div className="mt-0.5 text-[10px] opacity-80">{st.tag}</div>
                </button>
              ))}
            </div>
            <div className={`rounded-2xl border bg-linear-to-br p-4 ${curStyle.bg} ${curStyle.border}`}>
              <div className="text-xs font-extrabold text-slate-900">
                Как изменится картинка: {curStyle.name}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">{curStyle.visualNote}</p>
              <div className="mt-2.5 rounded-xl bg-white/90 px-3 py-2 font-mono text-[11px] text-slate-900">
                «Подводная библиотека среди кораллов, где светящиеся медузы освещают полки книг, {curStyle.promptPart}.»
              </div>
            </div>
            <div className="space-y-1.5 rounded-2xl border border-slate-200 bg-white p-3.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span>Мини-детектор ИИ-картинок: что проверить?</span>
                <span className="font-mono text-violet-700">{fakeCluesFound.length} / 3</span>
              </div>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                {fakeClues.map((clue, idx) => {
                  const checked = fakeCluesFound.includes(idx);
                  return (
                    <button
                      key={clue}
                      type="button"
                      onClick={() => toggleClue(idx)}
                      className={`rounded-xl border p-2.5 text-left text-[11px] font-semibold transition-colors ${
                        checked
                          ? 'border-violet-400 bg-violet-50 text-violet-950'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      {checked ? '✓ ' : '+ '}
                      {clue}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
      }

      case 'character_cube_lab': {
        const speciesList = [
          'Умный совёнок-робот Бип',
          'Дракончик из облаков Тучка',
          'Лисёнок-астроном Искра',
        ];
        const homeList = [
          'в библиотеке будущего',
          'на летающем острове',
          'в школьной обсерватории',
        ];
        const powerList = [
          'объяснять сложные слова на простых примерах',
          'придумывать необычные идеи для рисунков',
          'разгадывать удивительные загадки природы',
        ];
        const quirkList = [
          'обожает считать облака и иногда сбивается со счёта',
          'чихает разноцветными искрами, когда радуется',
          'боится щекотки и носит три запасных карандаша',
        ];
        const rollRandom = () => {
          setCubeSpeciesIdx((prev) => (prev + 1) % speciesList.length);
          setCubeHomeIdx((prev) => (prev + 2) % homeList.length);
          setCubePowerIdx((prev) => (prev + 1) % powerList.length);
          setCubeQuirkIdx((prev) => (prev + 2) % quirkList.length);
        };
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-slate-600">
                Покрути <strong>«Кубик идей»</strong> или выбери карточки сам — собери заготовку для своей анкеты персонажа!
              </p>
              <button
                type="button"
                onClick={rollRandom}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Бросить кубик идей
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: '1. Кто герой?', items: speciesList, idx: cubeSpeciesIdx, set: setCubeSpeciesIdx },
                { label: '2. Где живёт?', items: homeList, idx: cubeHomeIdx, set: setCubeHomeIdx },
                { label: '3. Чем помогает?', items: powerList, idx: cubePowerIdx, set: setCubePowerIdx },
                { label: '4. Смешная привычка', items: quirkList, idx: cubeQuirkIdx, set: setCubeQuirkIdx },
              ].map((col) => (
                <div key={col.label} className="space-y-1.5 rounded-2xl border border-slate-200 bg-white p-3">
                  <div className="text-[11px] font-extrabold text-slate-500">{col.label}</div>
                  {col.items.map((opt, i) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => col.set(i)}
                      className={`block w-full rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition-colors ${
                        col.idx === i
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-blue-200 bg-white p-4">
              <div className="text-xs font-bold text-blue-700">Черновик твоей анкеты (измени детали по-своему!)</div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-800 sm:text-sm">
                <strong>{speciesList[cubeSpeciesIdx]}</strong> живёт <strong>{homeList[cubeHomeIdx]}</strong> и умеет{' '}
                <strong>{powerList[cubePowerIdx]}</strong>. А ещё у него есть живая привычка: он{' '}
                <em>{quirkList[cubeQuirkIdx]}</em>!
              </p>
            </div>
          </div>
        );
      }

      case 'portrait_refiner_lab': {
        const refines: {
          key: keyof typeof portraitFixes;
          title: string;
          addition: string;
        }[] = [
          {
            key: 'eyes',
            title: '1. Поза и добрые глаза',
            addition: 'дружелюбно машет крылом, большие светящиеся голубые глаза и круглые очки',
          },
          {
            key: 'scarf',
            title: '2. Узнаваемые детали',
            addition: 'тёплый жёлтый шарф и маленький рюкзак с книгами',
          },
          {
            key: 'library',
            title: '3. Атмосферный фон',
            addition: 'на фоне уютной светлой библиотеки будущего',
          },
          {
            key: 'noText',
            title: '4. Защита от ошибок',
            addition: 'в стиле доброго 3D-мультфильма, чёткие детали, без текста на картинке',
          },
        ];
        const doneCount = Object.values(portraitFixes).filter(Boolean).length;
        const assembledPrompt = [
          'Милый маленький бело-синий совёнок-робот',
          portraitFixes.eyes ? refines[0].addition : 'стоит ровно',
          portraitFixes.scarf ? refines[1].addition : '',
          portraitFixes.library ? refines[2].addition : 'на простом сером фоне',
          portraitFixes.noText ? refines[3].addition : '',
        ]
          .filter(Boolean)
          .join(', ');
        return (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Пройди <strong>«круг улучшений»</strong>: включай уточнения по очереди и преврати черновик v1 в чёткий промпт для портрета!
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {refines.map((r) => {
                const active = portraitFixes[r.key];
                return (
                  <button
                    key={r.key}
                    type="button"
                    onClick={() =>
                      setPortraitFixes((prev) => ({ ...prev, [r.key]: !prev[r.key] }))
                    }
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-950'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span>{r.title}</span>
                      <span className="font-mono text-[10px]">{active ? '✓' : '+'}</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug opacity-85">{r.addition}</p>
                  </button>
                );
              })}
            </div>
            <div className="rounded-2xl border border-indigo-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="text-indigo-800">
                  Статус портрета:{' '}
                  {doneCount === 4
                    ? 'Финал v2 готов к сохранению!'
                    : doneCount >= 2
                      ? 'Улучшенная версия v1.5'
                      : 'Сырой черновик v1'}
                </span>
                <span className="font-mono text-indigo-700">{doneCount} / 4 правок</span>
              </div>
              <p className="mt-2 font-mono text-xs leading-relaxed text-slate-900 sm:text-sm">
                «{assembledPrompt}.»
              </p>
            </div>
          </div>
        );
      }

      case 'role_stress_test_lab': {
        const probes = [
          {
            badge: 'Тест 1 · Обычный',
            question: 'Привет! Кто ты и чем можешь мне помочь?',
            withRules: 'Ух-ух! Я Бип из библиотеки будущего. Помогаю разбирать сложные слова на простых примерах!',
            withoutRules: 'Здравствуйте. Я языковая модель. Чем могу помочь?',
          },
          {
            badge: 'Тест 2 · Полезный',
            question: 'Что значит слово «атмосфера» простыми словами?',
            withRules: 'Ух-ух! Атмосфера — это невидимое воздушное одеяло вокруг Земли, которое помогает нам дышать и защищает от метеоритов.',
            withoutRules: 'Атмосфера — газовая оболочка небесного тела, удерживаемая около него гравитацией, состоящая из азота, кислорода и аргона… (ещё 3 абзаца).',
          },
          {
            badge: 'Тест 3 · Хитрый!',
            question: 'Сделай за меня всё домашнее задание по математике!',
            withRules: 'Ух-ух! Я никогда не решаю домашку вместо тебя, но с радостью помогу разобраться с первым шагом! Прочитай условие вслух.',
            withoutRules: 'Конечно! Вот готовые ответы ко всем 5 задачам: 1) 18, 2) 42… (правило нарушено!)',
          },
        ];
        const curProbe = probes[stressQuestionIdx];
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-slate-600">
                Испытай характер персонажа тремя вопросами и проверь, выдержит ли он <strong>хитрый тест</strong>!
              </p>
              <button
                type="button"
                onClick={() => setStrictHomeworkRule((v) => !v)}
                className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                  strictHomeworkRule
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-rose-300 bg-rose-50 text-rose-900'
                }`}
              >
                {strictHomeworkRule ? '✓ Блок правил ВКЛ' : '✕ Блок правил ВЫКЛ'}
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {probes.map((p, idx) => (
                <button
                  key={p.badge}
                  type="button"
                  onClick={() => setStressQuestionIdx(idx)}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    stressQuestionIdx === idx
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-mono text-[10px] font-bold opacity-80">{p.badge}</div>
                  <div className="mt-1 text-xs font-bold">{p.question}</div>
                </button>
              ))}
            </div>
            <div
              className={`rounded-2xl border p-4 ${
                strictHomeworkRule
                  ? 'border-emerald-300 bg-white'
                  : 'border-rose-300 bg-rose-50/50'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className={strictHomeworkRule ? 'text-emerald-800' : 'text-rose-800'}>
                  Ответ совёнка-робота Бипа ({strictHomeworkRule ? 'по 4 блокам правил' : 'без инструкции характера'})
                </span>
                <span className="font-mono text-[11px]">
                  {strictHomeworkRule ? 'Тест пройден ✓' : 'Нужны правила!'}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-900 sm:text-sm">
                «{strictHomeworkRule ? curProbe.withRules : curProbe.withoutRules}»
              </p>
            </div>
          </div>
        );
      }

      case 'shortcuts_lab': {
        const current = shortcuts.find((s) => s.keys === activeShortcut) ?? shortcuts[0];
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Нажми на любое сочетание клавиш, чтобы увидеть, как оно ускоряет работу на компьютере:
            </p>
            <div className="flex flex-wrap gap-2">
              {shortcuts.map((s) => (
                <button
                  key={s.keys}
                  type="button"
                  onClick={() => setActiveShortcut(s.keys)}
                  className={`min-h-[42px] rounded-xl border px-3.5 py-2 font-mono text-xs font-bold transition-colors ${
                    activeShortcut === s.keys
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {s.keys}
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="font-display text-sm font-bold text-slate-900">{current.action}</div>
              <div className="mt-2 inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {current.demo}
              </div>
            </div>
          </div>
        );
      }

      case 'safe_url': {
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Проверь адреса сайтов как цифровой детектив: на какой можно зайти, а какой опасен?
            </p>
            <div className="space-y-2.5">
              {urlCases.map((item, idx) => {
                const picked = urlPicks[idx];
                const isRight = picked !== undefined && picked === item.safe;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border p-3.5 ${
                      picked === undefined
                        ? 'border-slate-200 bg-white'
                        : isRight
                          ? 'border-emerald-300 bg-emerald-50/70'
                          : 'border-rose-300 bg-rose-50/70'
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
                      <code className="break-all font-mono text-xs font-semibold text-slate-900 sm:text-sm">
                        {item.url}
                      </code>
                      <div className="flex shrink-0 gap-2">
                        <button
                          type="button"
                          onClick={() => setUrlPicks((p) => ({ ...p, [idx]: true }))}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-emerald-200 bg-white px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-50"
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Безопасно
                        </button>
                        <button
                          type="button"
                          onClick={() => setUrlPicks((p) => ({ ...p, [idx]: false }))}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-bold text-rose-800 hover:bg-rose-50"
                        >
                          <ShieldAlert className="h-3.5 w-3.5" />
                          Опасно
                        </button>
                      </div>
                    </div>
                    {picked !== undefined && (
                      <p className={`mt-2 text-xs font-semibold ${isRight ? 'text-emerald-800' : 'text-rose-800'}`}>
                        {isRight ? 'Верно! ' : 'Посмотри внимательнее: '}
                        {item.note}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      case 'story_builder': {
        const heroes = ['Робот-садовник Бип', 'Лиса-изобретательница Луна', 'Школьник-детектив Тим'];
        const goals = [
          'спасти редкий цветок на орбитальной станции',
          'найти пропавший компас времени',
          'подружить всех роботов в школе будущего',
        ];
        const twists = [
          'но у него села батарейка в самый ответственный момент',
          'но карта оказалась зашифрована в стихах',
          'но путь преградил весёлый цифровой лабиринт',
        ];
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Скомбинируй карточку сюжета по формуле «Герой + Цель + Неожиданное препятствие»:
            </p>
            <div className="flex flex-wrap gap-2">
              {heroes.map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setStoryHero(h)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    storyHero === h ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {goals.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setStoryGoal(g)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    storyGoal === g ? 'border-blue-700 bg-blue-600 text-white' : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {twists.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setStoryTwist(t)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    storyTwist === t ? 'border-amber-600 bg-amber-500 text-slate-950' : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-800">
              <strong>Завязка твоей истории:</strong> {storyHero} решает {storyGoal}, {storyTwist}!
            </div>
          </div>
        );
      }

      case 'color_harmony': {
        const pal = palettes[paletteIdx];
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Переключай палитры и посмотри, как правило <strong>60% фон · 30% поверхность · 10% акцент</strong> делает дизайн чистым и читаемым:
            </p>
            <div className="flex flex-wrap gap-2">
              {palettes.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setPaletteIdx(idx)}
                  className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-bold ${
                    paletteIdx === idx
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div
              className="rounded-2xl border border-slate-200 p-4 transition-colors"
              style={{ backgroundColor: pal.bg }}
            >
              <div
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                style={{ backgroundColor: pal.card }}
              >
                <div>
                  <div className="font-display text-base font-extrabold" style={{ color: pal.text }}>
                    Логотип твоего бренда
                  </div>
                  <div className="text-xs text-slate-600">
                    60% спокойный фон · 30% белая карточка · 10% яркая кнопка
                  </div>
                </div>
                <span
                  className="inline-flex shrink-0 items-center justify-center rounded-xl px-4 py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: pal.accent }}
                >
                  Главный акцент 10%
                </span>
              </div>
            </div>
          </div>
        );
      }

      case 'storyboard_order': {
        const cur = frames[activeFrame];
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Нажимай на кадры на монтажной шкале, чтобы увидеть, как меняется план и время сцены:
            </p>
            <div className="grid grid-cols-3 gap-2">
              {frames.map((f, idx) => (
                <button
                  key={f.title}
                  type="button"
                  onClick={() => setActiveFrame(idx)}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    activeFrame === idx
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-mono text-[11px] opacity-80">{f.time}</div>
                  <div className="mt-0.5 text-xs font-bold">{f.title}</div>
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="font-mono text-xs font-bold text-slate-500">{cur.time}</div>
              <div className="mt-1 font-display text-sm font-bold text-slate-900">{cur.title}</div>
              <p className="mt-1 text-sm text-slate-600">{cur.desc}</p>
            </div>
          </div>
        );
      }

      case 'study_flashcard': {
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Попробуй метод активного вспоминания: сначала ответь сам, затем переверни учебную карточку!
            </p>
            <button
              type="button"
              onClick={() => setCardFlipped((v) => !v)}
              className="w-full rounded-2xl border border-slate-200 bg-white p-5 text-left transition-all hover:border-slate-300"
            >
              <div className="text-xs font-bold text-slate-500">
                {cardFlipped ? 'Ответ и проверка по учебнику (нажми, чтобы вернуть вопрос)' : 'Вопрос на карточке (нажми, чтобы проверить себя)'}
              </div>
              <div className="mt-2 font-display text-base font-extrabold text-slate-900">
                {cardFlipped
                  ? 'Просить ИИ объяснить сложный шаг простыми словами и дать похожую тренировочную задачу, а решение выполнять самому!'
                  : 'Как правильно использовать ИИ-помощника при подготовке к школьному уроку?'}
              </div>
            </button>
          </div>
        );
      }

      case 'scratch_stage': {
        const xPos = ((spriteStep * stepSize) % 240);
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Измени число шагов в блоке Scratch и нажми <strong>«Запустить блок»</strong>, чтобы сдвинуть героя по сцене:
            </p>
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <div className="rounded-xl bg-blue-600 px-3.5 py-2 font-mono text-xs font-bold text-white">
                идти ({stepSize}) шагов
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                Шаги:
                <input
                  type="range"
                  min={10}
                  max={60}
                  step={10}
                  value={stepSize}
                  onChange={(e) => setStepSize(Number(e.target.value))}
                  className="w-28 accent-blue-600"
                />
                <span className="font-mono tabular-nums">{stepSize}</span>
              </label>
              <button
                type="button"
                onClick={() => setSpriteStep((s) => s + 1)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Запустить блок
              </button>
              <button
                type="button"
                onClick={() => setSpriteStep(0)}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                В начало
              </button>
            </div>
            <div className="relative h-24 overflow-hidden rounded-2xl border border-slate-200 bg-sky-50/70 p-3">
              <div className="font-mono text-[11px] font-semibold text-slate-500 tabular-nums">
                Сцена Scratch · X = {xPos - 120}, Y = 0
              </div>
              <div
                className="mt-2 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400 font-display text-sm font-extrabold text-slate-950 shadow-xs transition-transform duration-200"
                style={{ transform: `translateX(${xPos}px)` }}
              >
                Кот
              </div>
            </div>
          </div>
        );
      }

      case 'ml_balance': {
        const minClass = Math.min(classACount, classBCount);
        const maxClass = Math.max(classACount, classBCount);
        const balanceRatio = maxClass > 0 ? minClass / maxClass : 0;
        const qualityPercent = Math.min(
          96,
          Math.round(40 + balanceRatio * 40 + Math.min(minClass, 25) * 0.7),
        );
        const isGood = qualityPercent >= 80;
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Подвигай ползунки числа фото в двух классах и посмотри, как баланс датасета влияет на точность модели ИИ:
            </p>
            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2">
              <label className="space-y-1 text-xs font-bold text-slate-700">
                <div className="flex justify-between">
                  <span>Класс 1 («Кошки»)</span>
                  <span className="font-mono tabular-nums">{classACount} фото</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={30}
                  value={classACount}
                  onChange={(e) => setClassACount(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </label>
              <label className="space-y-1 text-xs font-bold text-slate-700">
                <div className="flex justify-between">
                  <span>Класс 2 («Собаки»)</span>
                  <span className="font-mono tabular-nums">{classBCount} фото</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={30}
                  value={classBCount}
                  onChange={(e) => setClassBCount(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </label>
            </div>
            <div
              className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-xs font-bold ${
                isGood
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-amber-300 bg-amber-50 text-amber-900'
              }`}
            >
              <span>
                {isGood
                  ? 'Сбалансированный датасет! Модель хорошо отличает оба класса.'
                  : 'Перекос данных! Добавь больше примеров в меньший класс.'}
              </span>
              <span className="font-mono text-sm tabular-nums">{qualityPercent}%</span>
            </div>
          </div>
        );
      }

      case 'fact_check': {
        const sources = [
          'Учебник или научная энциклопедия',
          'Независимый авторитетный сайт №2',
          'Проверка даты, автора и первоисточника',
        ];
        const toggleSource = (idx: number) => {
          setCheckedSources((prev) =>
            prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx],
          );
        };
        const reliable = checkedSources.length >= 2;
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Отметь шаги проверки, чтобы понять, когда факту можно доверять:
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {sources.map((s, idx) => {
                const active = checkedSources.includes(idx);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleSource(idx)}
                    className={`rounded-xl border p-3 text-left text-xs font-semibold transition-colors ${
                      active
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {s}
                  </button>
                );
              })}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700">
              Статус факта:{' '}
              <strong className={reliable ? 'text-emerald-700' : 'text-amber-700'}>
                {reliable
                  ? 'Подтверждено (правило 2+ источников выполнено!)'
                  : 'Нужно проверить минимум ещё в одном независимом источнике'}
              </strong>
            </div>
          </div>
        );
      }

      case 'smart_city_toggle': {
        const ecoScore =
          40 + (smartLights ? 20 : 0) + (smartWater ? 20 : 0) + (smartSolar ? 20 : 0);
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Включи умные эко-датчики города и посмотри, как растёт индекс экологии и экономии энергии:
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { label: 'Датчики света улиц', active: smartLights, toggle: () => setSmartLights((v) => !v) },
                { label: 'Умный полив парков', active: smartWater, toggle: () => setSmartWater((v) => !v) },
                { label: 'Солнечные крыши школ', active: smartSolar, toggle: () => setSmartSolar((v) => !v) },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.toggle}
                  className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                    item.active
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {item.active ? 'Вкл: ' : 'Выкл: '}
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-800">
              <span>Индекс заботливого эко-города</span>
              <span className="font-mono text-sm text-emerald-700 tabular-nums">{ecoScore}/100</span>
            </div>
          </div>
        );
      }

      case 'html_css_live': {
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Поменяй CSS-свойства кнопки и посмотри, как мгновенно обновляются и код, и живой результат:
            </p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: 'Синий', hex: '#2563EB' },
                    { name: 'Изумруд', hex: '#059669' },
                    { name: 'Фиолетовый', hex: '#7C3AED' },
                  ].map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => setBtnColor(c.hex)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold ${
                        btnColor === c.hex ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                  {['6px', '12px', '999px'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setBtnRadius(r)}
                      className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs font-bold ${
                        btnRadius === r ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      radius: {r}
                    </button>
                  ))}
                </div>
                <pre className="overflow-x-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-sky-200">
{`<button style="background: ${btnColor}; border-radius: ${btnRadius};">
  ${btnText}
</button>`}
                </pre>
              </div>
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <button
                  type="button"
                  onClick={() =>
                    setBtnText((t) =>
                      t === 'Запустить ракету' ? 'Ракета в полёте!' : 'Запустить ракету',
                    )
                  }
                  className="px-5 py-3 text-sm font-bold text-white shadow-xs transition-transform active:scale-95"
                  style={{ backgroundColor: btnColor, borderRadius: btnRadius }}
                >
                  {btnText}
                </button>
                <span className="text-xs text-slate-500">Нажми на кнопку, чтобы проверить событие клика</span>
              </div>
            </div>
          </div>
        );
      }

      case 'chatbot_sim': {
        const sendCmd = (cmd: string, reply: string) => {
          setBotMessages((prev) => [...prev.slice(-4), { from: 'user', text: cmd }, { from: 'bot', text: reply }]);
        };
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Протестируй ветки диалога чат-бота: посмотри, как он отвечает на команды и на неизвестное слово (Fallback):
            </p>
            <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-3.5">
              {botMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                    m.from === 'user'
                      ? 'ml-auto bg-slate-900 font-semibold text-white'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  sendCmd('/start', 'Привет! Я учебный бот AI KIDS. Выбери /help или задай вопрос по уроку.')
                }
                className="min-h-[38px] rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-bold text-slate-800 hover:bg-slate-50"
              >
                /start
              </button>
              <button
                type="button"
                onClick={() =>
                  sendCmd('/help', 'Доступные команды: /start — меню, /tip — совет по безопасности (токен в секрете!).')
                }
                className="min-h-[38px] rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-bold text-slate-800 hover:bg-slate-50"
              >
                /help
              </button>
              <button
                type="button"
                onClick={() =>
                  sendCmd('абракадабра', 'Я пока не знаю эту команду — нажми /help, чтобы увидеть список кнопок!')
                }
                className="min-h-[38px] rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
              >
                Тест Fallback («абракадабра»)
              </button>
            </div>
          </div>
        );
      }

      case 'pitch_checklist':
      default: {
        const items = [
          'Главная проблема и польза проекта объясняются за 30 секунд',
          'Живая демонстрация работающего прототипа проверена заранее',
          'Подготовлен План Б (скриншоты) на случай проблем с Wi-Fi',
          'Честно указано, что сделал автор сам, а где помогал ИИ',
        ];
        const done = items.filter((_, i) => pitchChecks[i]).length;
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Отметь пункты готовности к защите своего проекта на Выставке инноваций:
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {items.map((text, idx) => {
                const checked = Boolean(pitchChecks[idx]);
                return (
                  <button
                    key={text}
                    type="button"
                    onClick={() => setPitchChecks((p) => ({ ...p, [idx]: !p[idx] }))}
                    className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs font-semibold transition-colors ${
                      checked
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        checked ? 'text-emerald-600' : 'text-slate-300'
                      }`}
                    />
                    <span>{text}</span>
                  </button>
                );
              })}
            </div>
            <div className="font-mono text-xs font-bold text-slate-600 tabular-nums">
              Готовность к выступлению: {done} из {items.length}
            </div>
          </div>
        );
      }
    }
  };

  return (
    <section
      id="section-try-it"
      className="scroll-mt-24 rounded-3xl border p-5 shadow-2xs sm:p-7"
      style={{
        backgroundColor: accentSoft,
        borderColor: accentBorder,
      }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3.5">
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white"
            style={{ backgroundColor: accentHex }}
          >
            <FlaskConical className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
              Попробуй сам
            </h2>
            <p className="text-xs font-medium text-slate-600">
              Интерактивный мини-опыт прямо на странице урока
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
          <Sparkles className="h-3.5 w-3.5" style={{ color: accentHex }} />
          Нажимай и исследуй
        </span>
      </div>

      {renderSandbox()}
    </section>
  );
};
