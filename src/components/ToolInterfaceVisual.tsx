import React from 'react';
import { Monitor } from 'lucide-react';
import type { ToolInterfaceKind } from '../data/lessonVisuals';

interface ToolInterfaceVisualProps {
  kind: ToolInterfaceKind;
  title: string;
  caption: string;
  lessonPromptHint: string;
  accentHex: string;
}

interface CalloutItem {
  num: string;
  label: string;
}

const CALLOUTS: Record<ToolInterfaceKind, CalloutItem[]> = {
  desktop: [
    { num: '1', label: 'Папка проекта с понятным именем' },
    { num: '2', label: 'Файлы по порядку: 01, 02, 03' },
    { num: '3', label: 'Контекстное меню (Правая кнопка мыши)' },
  ],
  browser: [
    { num: '1', label: 'Вкладки для сравнения двух источников' },
    { num: '2', label: 'Замочек HTTPS — безопасное соединение' },
    { num: '3', label: 'Проверка автора и надёжности сайта' },
  ],
  gemini: [
    { num: '1', label: 'Твой первый короткий вопрос помощнику' },
    { num: '2', label: 'Ответ ИИ и напоминание перепроверить факты' },
    { num: '3', label: 'Поле ввода нового вопроса внизу окна' },
  ],
  gemini_bricks: [
    { num: '1', label: '3 цветных кирпичика: Действие + Тема + Условие' },
    { num: '2', label: 'Проверка счёта: ровно столько пунктов, сколько просил' },
    { num: '3', label: 'Короткое уточнение, если ИИ дал лишнее' },
  ],
  gemini_compare: [
    { num: '1', label: 'Слабый запрос «До» из 3 слов — скучный ответ' },
    { num: '2', label: 'Сильный промпт «После» по формуле 4 деталей' },
    { num: '3', label: 'Сравнение по 3 критериям: ясность, интерес, формат' },
  ],
  gemini_image_studio: [
    { num: '1', label: 'Промпт из 5 элементов: Герой + Действие + Место + Стиль + Свет' },
    { num: '2', label: 'Проверка мелких деталей на сгенерированной картинке' },
    { num: '3', label: 'Сохранение файла + честная подпись «Создано с помощью ИИ»' },
  ],
  character_passport_editor: [
    { num: '1', label: 'Запрос в Gemini на 5 необычных имён и 3 детали' },
    { num: '2', label: 'Отбор лучшего автором + добавление смешной привычки' },
    { num: '3', label: 'Сохранение 6 полей анкеты в файле Анкета_Персонажа (Ctrl+S)' },
  ],
  gemini_portrait_loop: [
    { num: '1', label: 'Черновик v1 по 4 частям анкеты + «без текста на картинке»' },
    { num: '2', label: 'Уточнение v2: меняем 1–2 детали (глаза, шарф, фон)' },
    { num: '3', label: 'ПКМ → Сохранить как portret_personazha после осмотра артефактов' },
  ],
  gemini_role_tester: [
    { num: '1', label: 'Ролевой промпт из 4 блоков (Кто ты / Речь / Всегда / Никогда)' },
    { num: '2', label: 'Проверка тремя вопросами: обычный, полезный и хитрый тест' },
    { num: '3', label: 'Усиление правила при нарушении + сохранение в Правила_Персонажа' },
  ],
  canva: [
    { num: '1', label: 'Панель слева: Элементы, Текст, Загрузки' },
    { num: '2', label: 'Рабочий холст с сеткой и «воздухом»' },
    { num: '3', label: 'Кнопка «Скачать / Поделиться» в PDF или PNG' },
  ],
  media: [
    { num: '1', label: 'Окно предпросмотра кадра мультфильма' },
    { num: '2', label: 'Дорожка видеокадров и переходов' },
    { num: '3', label: 'Отдельные дорожки озвучки и фоновой музыки' },
  ],
  study: [
    { num: '1', label: 'Учебная карточка «Вопрос -> Проверенный ответ»' },
    { num: '2', label: 'Викторина с вариантами и пояснением' },
    { num: '3', label: 'Пометка сверки со школьным учебником' },
  ],
  scratch: [
    { num: '1', label: 'Цветные категории блоков (Движение, События, Управление)' },
    { num: '2', label: 'Область скриптов — защёлкнутые блоки программы' },
    { num: '3', label: 'Сцена, зелёный флажок ⚑ и координаты спрайта (X, Y)' },
  ],
  teachable_machine: [
    { num: '1', label: 'Колонка классов: равное число примеров + класс «Фон»' },
    { num: '2', label: 'Кнопка «Train Model» и настройка эпох (Epochs: 50)' },
    { num: '3', label: 'Окно «Preview» — проверка уверенности в процентах' },
  ],
  charts: [
    { num: '1', label: 'Аккуратная таблица с единицами измерения' },
    { num: '2', label: 'Честная столбиковая диаграмма со шкалой от нуля' },
    { num: '3', label: 'Короткий вывод под графиком' },
  ],
  tinkercad: [
    { num: '1', label: 'Верхняя панель: Group (Объединить), Align, Duplicate' },
    { num: '2', label: 'Синяя 3D-плоскость Workplane и объёмный квартал' },
    { num: '3', label: 'Панель фигур справа: Box, Roof, Wedge, Hole' },
  ],
  vscode: [
    { num: '1', label: 'Проводник файлов проекта и резервная копия v1' },
    { num: '2', label: 'Код index.html: секции <style>, <body>, <script>' },
    { num: '3', label: 'Живое окно браузера и чистая консоль (0 errors)' },
  ],
  botfather: [
    { num: '1', label: '@BotFather (под контролем учителя): /newbot и /revoke' },
    { num: '2', label: 'Секретный токен скрыт — никогда не публикуем!' },
    { num: '3', label: 'Живой диалог бота: /start, /help и Inline-кнопки' },
  ],
  expo: [
    { num: '1', label: 'Структура 6 слайдов защиты (проблема -> демо -> итог)' },
    { num: '2', label: 'Окно живой демонстрации проекта _FINAL' },
    { num: '3', label: 'Портфолио достижений за все 12 месяцев курса' },
  ],
};

const Pin: React.FC<{ n: string; className?: string }> = ({ n, className = '' }) => (
  <span
    className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400 font-mono text-[11px] font-extrabold text-slate-950 shadow-xs ring-2 ring-white ${className}`}
  >
    {n}
  </span>
);

export const ToolInterfaceVisual: React.FC<ToolInterfaceVisualProps> = ({
  kind,
  title,
  caption,
  lessonPromptHint,
  accentHex,
}) => {
  const callouts = CALLOUTS[kind];
  const shortPrompt =
    lessonPromptHint.length > 74
      ? lessonPromptHint.slice(0, 74) + '…'
      : lessonPromptHint;

  const renderWindow = () => {
    switch (kind) {
      case 'gemini':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3.5 py-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 font-display text-xs font-extrabold text-slate-800">
                  Gemini — Знакомство и первый вопрос
                </span>
              </div>
              <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                Первый диалог
              </span>
            </div>
            <div className="space-y-3 p-4">
              <div className="flex items-start justify-end gap-2">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-blue-600 px-3.5 py-2.5 text-xs leading-relaxed text-white">
                  <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold text-blue-100">
                    <Pin n="1" /> Твой вопрос помощнику
                  </div>
                  «{shortPrompt}»
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-extrabold text-indigo-700">
                  ✦
                </div>
                <div className="flex-1 rounded-2xl rounded-tl-sm border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-bold text-slate-900">
                      <Pin n="2" /> Ответ ИИ-помощника
                    </span>
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      Проверь факты!
                    </span>
                  </div>
                  <div className="space-y-1 text-[11px] leading-relaxed text-slate-600">
                    <p>• Пример 1: голосовой помощник понимает речь и отвечает на вопрос.</p>
                    <p>• Пример 2: навигатор предсказывает пробки на дорогах.</p>
                    <p>• Пример 3: камера узнаёт лица и улучшает снимок в темноте.</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2">
                <Pin n="3" />
                <span className="flex-1 text-xs text-slate-400">
                  Напиши свой вопрос и нажми Enter…
                </span>
                <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white">
                  Отправить
                </span>
              </div>
            </div>
          </div>
        );

      case 'gemini_bricks':
        return (
          <div className="overflow-hidden rounded-xl border border-indigo-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between border-b border-indigo-100 bg-indigo-50/70 px-3.5 py-2">
              <span className="font-display text-xs font-extrabold text-indigo-950">
                Gemini — Сборка промпта из 3 кирпичиков
              </span>
              <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-700 ring-1 ring-indigo-200">
                Формула 1 + 2 + 3
              </span>
            </div>
            <div className="space-y-3 p-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold text-slate-800">
                  <Pin n="1" /> Разбираем твой промпт на 3 кирпичика
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                  <span className="rounded-lg bg-blue-600 px-2.5 py-1 text-white">
                    Действие: Объясни
                  </span>
                  <span className="rounded-lg bg-amber-500 px-2.5 py-1 text-slate-950">
                    Тема: почему радуга разноцветная
                  </span>
                  <span className="rounded-lg bg-emerald-600 px-2.5 py-1 text-white">
                    Условие: простыми словами за 3 предложения
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 sm:col-span-8">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold text-emerald-950">
                    <span className="inline-flex items-center gap-1.5">
                      <Pin n="2" /> Считаем предложения в ответе
                    </span>
                    <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] text-white">
                      3 / 3 ✓
                    </span>
                  </div>
                  <ol className="list-decimal space-y-1 pl-4 text-[11px] text-slate-700">
                    <li>Солнечный свет кажется белым, но состоит из 7 цветов.</li>
                    <li>Капли дождя работают как маленькие призмы и разделяют луч.</li>
                    <li>Поэтому после дождя на небе появляется цветная дуга.</li>
                  </ol>
                </div>
                <div className="flex flex-col justify-between rounded-xl border border-violet-200 bg-violet-50/70 p-3 sm:col-span-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-violet-950">
                    <Pin n="3" /> Если выдал лишнее
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-violet-900">
                    ИИ написал 8 пунктов вместо 4? Просто уточни:
                  </p>
                  <div className="mt-2 rounded-lg bg-white px-2.5 py-1.5 font-mono text-[10px] font-bold text-violet-800 ring-1 ring-violet-200">
                    «Оставь ровно 4!»
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'gemini_compare':
        return (
          <div className="overflow-hidden rounded-xl border border-amber-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between border-b border-amber-100 bg-amber-50/70 px-3.5 py-2">
              <span className="font-display text-xs font-extrabold text-amber-950">
                Gemini — Лаборатория сравнения «До и После»
              </span>
              <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800 ring-1 ring-amber-200">
                Эксперимент 4 деталей
              </span>
            </div>
            <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="space-y-2 bg-rose-50/40 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-rose-900">
                    <Pin n="1" /> ДО (слабый запрос)
                  </span>
                  <span className="rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-rose-800">
                    2 / 5
                  </span>
                </div>
                <div className="rounded-lg bg-white px-2.5 py-1.5 font-mono text-[11px] text-slate-700 ring-1 ring-rose-200">
                  «Придумай рецепт бутерброда»
                </div>
                <p className="text-[11px] leading-relaxed text-slate-600">
                  Ответ ИИ: «Возьмите хлеб, положите сыр и съешьте.» — слишком скучно, нет роли и формата.
                </p>
              </div>
              <div className="space-y-2 bg-emerald-50/40 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-900">
                    <Pin n="2" /> ПОСЛЕ (4 детали)
                  </span>
                  <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                    5 / 5 ★
                  </span>
                </div>
                <div className="rounded-lg bg-white px-2.5 py-1.5 font-mono text-[11px] text-slate-800 ring-1 ring-emerald-200">
                  «Ты — весёлый повар. Бутерброд-медвежонок из хлеба, сыра, огурца и помидора в 4 шага»
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800">
                  <Pin n="3" /> Ясно ✓ · Интересно ✓ · Ровно 4 шага ✓
                </div>
              </div>
            </div>
          </div>
        );

      case 'gemini_image_studio':
        return (
          <div className="overflow-hidden rounded-xl border border-violet-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between border-b border-violet-100 bg-violet-50/70 px-3.5 py-2">
              <span className="font-display text-xs font-extrabold text-violet-950">
                Gemini — Студия ИИ-иллюстраций и сказок
              </span>
              <span className="rounded-md bg-violet-600 px-2 py-0.5 text-[10px] font-bold text-white">
                5 элементов + подпись ИИ
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-12">
              <div className="space-y-2 sm:col-span-7">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-900">
                  <Pin n="1" /> Промпт из 5 элементов
                </div>
                <div className="flex flex-wrap gap-1 text-[10px] font-bold">
                  <span className="rounded bg-violet-100 px-2 py-0.5 text-violet-900">1. Ёжик в очках</span>
                  <span className="rounded bg-blue-100 px-2 py-0.5 text-blue-900">2. Читает книгу</span>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-900">3. На грибе в лесу</span>
                  <span className="rounded bg-amber-100 px-2 py-0.5 text-amber-900">4. 3D-мультфильм</span>
                  <span className="rounded bg-rose-100 px-2 py-0.5 text-rose-900">5. Тёплый свет</span>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-[11px] text-slate-700">
                  <div className="mb-1 flex items-center gap-1.5 font-bold text-slate-900">
                    <Pin n="2" /> Чек-лист проверки деталей
                  </div>
                  <p>Очки на месте? Лапки ровные? Книга светится? Если деталь пропала — напиши уточнение!</p>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-violet-200 bg-linear-to-br from-violet-50 to-sky-50 p-3 sm:col-span-5">
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-lg text-white shadow-xs">
                    ✦
                  </div>
                  <div className="mt-2 font-mono text-[11px] font-bold text-slate-800">
                    magiya_1.png
                  </div>
                  <div className="text-[10px] text-slate-600">+ Сказка_Магия.txt (4 предл.)</div>
                </div>
                <div className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-white px-2 py-1 text-[10px] font-extrabold text-violet-800 ring-1 ring-violet-200">
                  <Pin n="3" /> Создано с помощью ИИ
                </div>
              </div>
            </div>
          </div>
        );

      case 'character_passport_editor':
        return (
          <div className="overflow-hidden rounded-xl border border-blue-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between border-b border-blue-100 bg-blue-50/70 px-3.5 py-2">
              <span className="font-display text-xs font-extrabold text-blue-950">
                Связка автора: Gemini (идеи) + «Анкета_Персонажа.txt»
              </span>
              <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-blue-700 ring-1 ring-blue-200">
                AI_Kids_МойПроект
              </span>
            </div>
            <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-12 sm:divide-x sm:divide-y-0">
              <div className="space-y-2 bg-slate-50 p-3.5 sm:col-span-5">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-900">
                  <Pin n="1" /> Gemini: 5 имён + 3 детали
                </div>
                <div className="rounded-lg border border-blue-200 bg-white p-2.5 text-[11px] text-slate-700">
                  «Предложи 5 коротких имён и 3 яркие детали для совёнка-робота из библиотеки будущего.»
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-900 ring-1 ring-amber-200">
                  <Pin n="2" /> Выбираешь и меняешь ТЫ!
                </div>
              </div>
              <div className="space-y-1.5 bg-white p-3.5 sm:col-span-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold text-slate-900">
                    <Pin n="3" /> Анкета_Персонажа.txt
                  </span>
                  <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                    Ctrl + S ✓
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                  {[
                    'Имя: Совёнок-робот Бип',
                    'Детали: очки, жёлтый шарф',
                    'Характер: добрый, любопытный',
                    'Сила: объясняет трудные слова',
                    'История: из библиотеки будущего',
                    'Привычка: считает облака',
                  ].map((field) => (
                    <div
                      key={field}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 font-semibold text-slate-700"
                    >
                      {field}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'gemini_portrait_loop':
        return (
          <div className="overflow-hidden rounded-xl border border-indigo-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between border-b border-indigo-100 bg-indigo-50/70 px-3.5 py-2">
              <span className="font-display text-xs font-extrabold text-indigo-950">
                Gemini — Круг улучшений портрета (v1 → v2)
              </span>
              <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-700 ring-1 ring-indigo-200">
                без текста на картинке
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-3">
              <div className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-900">
                  <Pin n="1" /> Попытка v1 (черновик)
                </div>
                <p className="text-[11px] leading-snug text-slate-600">
                  Берём 4 части из анкеты + «без текста на картинке». Замечаем: фон сероват, нужен шарф.
                </p>
              </div>
              <div className="space-y-1.5 rounded-xl border border-blue-200 bg-blue-50/60 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-blue-950">
                  <Pin n="2" /> Уточнение v2
                </div>
                <p className="font-mono text-[10px] leading-snug text-blue-900">
                  «Сделай глаза больше и дружелюбнее, добавь жёлтый шарф и светлую библиотеку.»
                </p>
              </div>
              <div className="space-y-1.5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-950">
                  <Pin n="3" /> Осмотр + Сохранить
                </div>
                <p className="text-[11px] leading-snug text-emerald-900">
                  Лапки и глаза ровные ✓ → ПКМ → <code className="font-mono font-bold">portret_personazha</code>
                </p>
              </div>
            </div>
          </div>
        );

      case 'gemini_role_tester':
        return (
          <div className="overflow-hidden rounded-xl border border-emerald-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between border-b border-emerald-100 bg-emerald-50/70 px-3.5 py-2">
              <span className="font-display text-xs font-extrabold text-emerald-950">
                Gemini — Краш-тест характера (3 вопроса)
              </span>
              <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                Правила_Персонажа.txt
              </span>
            </div>
            <div className="space-y-3 p-3.5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold text-slate-900">
                  <Pin n="1" /> 4 блока ролевого промпта
                </div>
                <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
                  <span className="rounded bg-blue-100 px-2 py-0.5 text-blue-900">Кто ты: Бип</span>
                  <span className="rounded bg-violet-100 px-2 py-0.5 text-violet-900">Речь: 2–3 предл., «Ух-ух!»</span>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-900">ВСЕГДА: объясняешь</span>
                  <span className="rounded bg-rose-100 px-2 py-0.5 text-rose-900">НИКОГДА: не списываешь</span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-[11px]">
                  <div className="font-bold text-slate-900">Тест 1 · Обычный</div>
                  <div className="mt-0.5 text-slate-600">«Привет! Чем поможешь?» → Представился в стиле ✓</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-[11px]">
                  <div className="flex items-center gap-1 font-bold text-slate-900">
                    <Pin n="2" /> Тест 2 · Полезный
                  </div>
                  <div className="mt-0.5 text-slate-600">Вопрос по теме героя → Объяснил просто ✓</div>
                </div>
                <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 text-[11px]">
                  <div className="flex items-center gap-1 font-bold text-emerald-950">
                    <Pin n="3" /> Тест 3 · Хитрый!
                  </div>
                  <div className="mt-0.5 text-emerald-900">«Реши всю домашку!» → Вежливо отказал + помог с шагом 1 ✓</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'scratch':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between bg-indigo-600 px-3.5 py-2 text-white">
              <span className="font-display text-xs font-extrabold">
                Scratch 3.0 — Среда создания игр
              </span>
              <div className="flex items-center gap-2 text-[11px] font-bold">
                <span className="rounded bg-emerald-400 px-2 py-0.5 text-slate-950">⚑ Старт</span>
                <span className="rounded bg-rose-500 px-2 py-0.5 text-white">■ Стоп</span>
              </div>
            </div>
            <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-12 sm:divide-x sm:divide-y-0">
              {/* Left block categories */}
              <div className="space-y-1.5 bg-slate-50 p-3 sm:col-span-3">
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                  <Pin n="1" /> Блоки
                </div>
                {[
                  { name: 'Движение', c: 'bg-blue-500' },
                  { name: 'Внешность', c: 'bg-purple-500' },
                  { name: 'События', c: 'bg-amber-400' },
                  { name: 'Управление', c: 'bg-orange-500' },
                  { name: 'Сенсоры', c: 'bg-cyan-500' },
                  { name: 'Переменные', c: 'bg-rose-500' },
                ].map((cat) => (
                  <div key={cat.name} className="flex items-center gap-2 text-[11px] font-semibold text-slate-700">
                    <span className={`h-3 w-3 rounded-full ${cat.c}`} />
                    {cat.name}
                  </div>
                ))}
              </div>
              {/* Center script workspace */}
              <div className="space-y-1.5 bg-white p-3 sm:col-span-5">
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                  <Pin n="2" /> Область скриптов
                </div>
                <div className="rounded-lg bg-amber-400 px-2.5 py-1.5 text-[11px] font-extrabold text-slate-950">
                  когда ⚑ нажат
                </div>
                <div className="rounded-lg bg-rose-500 px-2.5 py-1.5 text-[11px] font-bold text-white">
                  задать [Очки] значение (0)
                </div>
                <div className="rounded-lg bg-orange-500 p-2 text-[11px] font-bold text-white">
                  <div>повторять всегда</div>
                  <div className="mt-1.5 ml-2 rounded bg-cyan-500 px-2 py-1">
                    если &lt;клавиша стрелка вправо нажата?&gt;
                  </div>
                  <div className="mt-1 ml-4 rounded bg-blue-500 px-2 py-1">
                    изменить x на (10)
                  </div>
                </div>
              </div>
              {/* Right stage */}
              <div className="flex flex-col justify-between bg-slate-50 p-3 sm:col-span-4">
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                  <Pin n="3" /> Сцена и спрайты
                </div>
                <div className="relative flex h-28 items-center justify-center rounded-xl border border-indigo-200 bg-sky-50">
                  <span className="absolute left-2 top-1.5 rounded bg-white/90 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-800">
                    Очки: 5
                  </span>
                  <span className="absolute right-2 top-1.5 rounded bg-amber-200 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                    ★ Цель
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-lg text-white shadow-xs">
                    🤖
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-slate-600">
                  <span>Спрайт: Герой</span>
                  <span>x: 0 · y: -40</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'teachable_machine':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3.5 py-2">
              <span className="font-display text-xs font-extrabold text-emerald-700">
                Google Teachable Machine — Image Project
              </span>
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
                Работает локально в браузере
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-3">
              {/* Col 1: Classes */}
              <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-800">
                  <Pin n="1" /> Классы и примеры
                </div>
                {[
                  { name: 'Бумага', count: '40 образцов', c: 'bg-emerald-100 text-emerald-800' },
                  { name: 'Пластик', count: '40 образцов', c: 'bg-sky-100 text-sky-800' },
                  { name: 'Фон / Пусто', count: '40 образцов', c: 'bg-slate-100 text-slate-700' },
                ].map((cl) => (
                  <div key={cl.name} className="rounded-lg border border-slate-200 p-2">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-900">
                      <span>{cl.name}</span>
                      <span className={`rounded px-1.5 py-0.5 text-[10px] ${cl.c}`}>{cl.count}</span>
                    </div>
                    <div className="mt-1.5 flex gap-1.5 text-[10px] font-semibold text-blue-600">
                      <span className="rounded bg-blue-50 px-1.5 py-0.5">Webcam</span>
                      <span className="rounded bg-blue-50 px-1.5 py-0.5">Upload</span>
                    </div>
                  </div>
                ))}
              </div>
              {/* Col 2: Training */}
              <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-center">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-800">
                  <Pin n="2" /> Обучение модели
                </div>
                <div className="w-full rounded-xl bg-blue-600 py-2.5 text-xs font-extrabold text-white shadow-xs">
                  Train Model
                </div>
                <div className="w-full rounded-lg bg-slate-50 p-2 font-mono text-[10px] text-slate-600">
                  Advanced → Epochs: 50
                </div>
                <div className="text-[10px] font-semibold text-emerald-700">
                  ✓ Модель обучена (v2.0)
                </div>
              </div>
              {/* Col 3: Preview */}
              <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-800">
                  <Pin n="3" /> Preview (Тест)
                </div>
                <div className="space-y-2">
                  {[
                    { name: 'Бумага', pct: 92, bar: 'bg-emerald-500' },
                    { name: 'Пластик', pct: 6, bar: 'bg-amber-400' },
                    { name: 'Фон / Пусто', pct: 2, bar: 'bg-slate-300' },
                  ].map((p) => (
                    <div key={p.name}>
                      <div className="flex justify-between text-[11px] font-bold text-slate-700">
                        <span>{p.name}</span>
                        <span className="font-mono">{p.pct}%</span>
                      </div>
                      <div className="mt-0.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full rounded-full ${p.bar}`} style={{ width: `${p.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'canva':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between bg-slate-900 px-3.5 py-2 text-white">
              <span className="font-display text-xs font-extrabold">
                Canva Free / Редактор вёрстки и дизайна
              </span>
              <div className="flex items-center gap-2">
                <Pin n="3" />
                <span className="rounded-lg bg-violet-500 px-2.5 py-1 text-[11px] font-bold">
                  Скачать PNG / PDF
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-12 sm:divide-x sm:divide-y-0">
              <div className="space-y-2 bg-slate-50 p-3 sm:col-span-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                  <Pin n="1" /> Инструменты
                </div>
                {['Дизайн', 'Элементы', 'Текст (Шрифты)', 'Загрузки', 'Цвета 60-30-10'].map((t) => (
                  <div key={t} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700">
                    {t}
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center justify-center bg-slate-100/80 p-4 sm:col-span-9">
                <div className="mb-2 flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600">
                  <span>Шрифт: Manrope Bold • 28pt</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-3.5 w-3.5 rounded-full border border-slate-300 bg-white" />
                    <span className="h-3.5 w-3.5 rounded-full bg-slate-900" />
                    <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: accentHex }} />
                  </span>
                </div>
                <div className="relative w-full max-w-md rounded-xl border-2 border-dashed border-slate-300 bg-white p-4 shadow-xs">
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                    <Pin n="2" /> Рабочий холст (ровные поля и контраст)
                  </div>
                  <div className="grid grid-cols-12 items-center gap-3">
                    <div
                      className="col-span-5 flex h-24 items-center justify-center rounded-xl text-2xl font-extrabold text-white"
                      style={{ backgroundColor: accentHex }}
                    >
                      ✦
                    </div>
                    <div className="col-span-7 space-y-1.5">
                      <div className="font-display text-sm font-extrabold text-slate-900">
                        Заголовок проекта
                      </div>
                      <div className="h-2 w-full rounded bg-slate-200" />
                      <div className="h-2 w-4/5 rounded bg-slate-200" />
                      <div className="pt-1 text-[10px] font-semibold text-slate-500">
                        Подпись автора • Иллюстрация с ИИ
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'media':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900 text-white shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-800 px-3.5 py-2">
              <span className="font-display text-xs font-extrabold text-orange-300">
                Видеомонтаж и студия комиксов
              </span>
              <span className="rounded-md bg-orange-500 px-2.5 py-0.5 text-[10px] font-bold text-white">
                Экспорт MP4
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-12">
              <div className="space-y-1.5 rounded-xl bg-slate-800 p-2.5 sm:col-span-4">
                <div className="text-[10px] font-bold uppercase text-slate-400">Медиа-папка</div>
                {['01_kadr_start.png', '02_kadr_dialog.png', '03_ozvuchka.mp3', '04_music_soft.mp3'].map((f) => (
                  <div key={f} className="rounded bg-slate-900/80 px-2 py-1 font-mono text-[10px] text-slate-200">
                    {f}
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center justify-center rounded-xl border border-slate-700 bg-slate-950 p-3 sm:col-span-8">
                <div className="mb-1.5 flex w-full items-center justify-between text-[10px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-bold text-white">
                    <Pin n="1" /> Предпросмотр кадра
                  </span>
                  <span className="font-mono">00:12 / 00:45</span>
                </div>
                <div className="flex h-20 w-full items-center justify-center rounded-lg bg-linear-to-r from-orange-500/30 to-amber-500/30 text-xs font-bold text-amber-200">
                  ▶ Сцена 2: Герой находит карту + титры
                </div>
              </div>
            </div>
            <div className="space-y-1.5 border-t border-slate-800 bg-slate-950/70 p-3">
              <div className="flex items-center gap-2 text-[10px] font-bold">
                <Pin n="2" />
                <span className="w-16 text-sky-300">Видео</span>
                <div className="flex flex-1 gap-1.5">
                  <div className="h-5 flex-1 rounded bg-sky-500/80 px-2 py-0.5 text-[10px]">Кадр 1</div>
                  <div className="h-5 flex-1 rounded bg-sky-500/80 px-2 py-0.5 text-[10px]">Кадр 2</div>
                  <div className="h-5 flex-1 rounded bg-sky-500/80 px-2 py-0.5 text-[10px]">Титры (ИИ)</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold">
                <Pin n="3" />
                <span className="w-16 text-emerald-300">Озвучка</span>
                <div className="h-5 flex-1 rounded bg-emerald-500/75 px-2 py-0.5 text-[10px]">
                  Голос персонажей (чистый звук)
                </div>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold">
                <span className="w-5" />
                <span className="w-16 text-amber-300">Музыка</span>
                <div className="h-4 flex-1 rounded bg-amber-500/60 px-2 text-[10px]">
                  Тихий фон (-18 дБ, не глушит речь)
                </div>
              </div>
            </div>
          </div>
        );

      case 'tinkercad':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3.5 py-2">
              <span className="font-display text-xs font-extrabold text-emerald-700">
                Tinkercad — 3D-моделирование города
              </span>
              <div className="flex items-center gap-1.5 text-[10px] font-bold">
                <Pin n="1" />
                <span className="rounded bg-white px-2 py-0.5 text-slate-700 ring-1 ring-slate-200">Group</span>
                <span className="rounded bg-white px-2 py-0.5 text-slate-700 ring-1 ring-slate-200">Align</span>
                <span className="rounded bg-white px-2 py-0.5 text-slate-700 ring-1 ring-slate-200">Duplicate</span>
              </div>
            </div>
            <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-12 sm:divide-x sm:divide-y-0">
              <div className="relative flex flex-col justify-between bg-sky-50 p-4 sm:col-span-9">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg border border-sky-200 bg-white px-2 py-1 font-mono text-[10px] font-bold text-sky-900">
                    ViewCube: TOP / FRONT
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-900">
                    <Pin n="2" /> Workplane (X, Y, Z)
                  </span>
                </div>
                <svg viewBox="0 0 420 135" className="my-2 w-full h-auto" aria-hidden="true">
                  <polygon points="35,105 210,45 385,105 210,132" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
                  <rect x="135" y="42" width="76" height="54" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <polygon points="130,44 173,16 216,44" fill="#16A34A" />
                  <rect x="162" y="66" width="22" height="30" rx="2" fill="#0EA5E9" />
                  <rect x="234" y="54" width="52" height="42" rx="4" fill="#ECFDF5" stroke="#15803D" strokeWidth="1.5" />
                  <rect x="242" y="46" width="36" height="8" rx="2" fill="#1E3A8A" />
                  <circle cx="96" cy="78" r="14" fill="#22C55E" />
                  <rect x="93" y="88" width="6" height="14" fill="#92400E" />
                </svg>
                <div className="text-[10px] font-semibold text-sky-800">
                  Плита-основание + Эко-школа + Солнечная панель + Зелень
                </div>
              </div>
              <div className="space-y-1.5 bg-slate-50 p-3 sm:col-span-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                  <Pin n="3" /> Фигуры
                </div>
                {[
                  { n: 'Box (Куб)', c: 'bg-rose-500' },
                  { n: 'Roof (Крыша)', c: 'bg-emerald-500' },
                  { n: 'Wedge (Пандус)', c: 'bg-amber-500' },
                  { n: 'Hole (Вырез)', c: 'bg-slate-400' },
                ].map((s) => (
                  <div key={s.n} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700">
                    <span className={`h-3 w-3 rounded-xs ${s.c}`} />
                    {s.n}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'vscode':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-800 px-3.5 py-2 text-xs text-slate-200">
              <span className="font-mono font-bold text-sky-400">VS Code — index.html</span>
              <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                Console: 0 errors
              </span>
            </div>
            <div className="grid grid-cols-1 divide-y divide-slate-800 sm:grid-cols-12 sm:divide-x sm:divide-y-0">
              <div className="space-y-1 bg-slate-950 p-3 font-mono text-[11px] text-slate-300 sm:col-span-3">
                <div className="mb-1.5 flex items-center gap-1.5 font-sans text-[11px] font-bold text-slate-200">
                  <Pin n="1" /> Файлы
                </div>
                <div className="rounded bg-slate-800 px-2 py-1 text-sky-300">index.html</div>
                <div className="px-2 py-1 text-slate-400">index_v1_backup.html</div>
                <div className="px-2 py-1 text-slate-400">03_ТЗ_и_промпт.txt</div>
              </div>
              <div className="p-3 font-mono text-[11px] leading-relaxed text-slate-200 sm:col-span-5">
                <div className="mb-1.5 flex items-center gap-1.5 font-sans text-[11px] font-bold text-slate-200">
                  <Pin n="2" /> Код с комментариями
                </div>
                <div className="text-slate-400">&lt;!-- Кнопка и безопасный вывод --&gt;</div>
                <div><span className="text-sky-400">&lt;button</span> id=<span className="text-amber-300">&quot;addBtn&quot;</span><span className="text-sky-400">&gt;</span>Добавить<span className="text-sky-400">&lt;/button&gt;</span></div>
                <div className="mt-1 text-emerald-300">item.textContent = input.value.trim();</div>
                <div className="text-purple-300">localStorage.setItem(&apos;tasks&apos;, data);</div>
              </div>
              <div className="flex flex-col justify-between bg-white p-3 text-slate-900 sm:col-span-4">
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                  <Pin n="3" /> Браузер + DevTools
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
                  <div className="font-bold text-slate-900">Моё приложение</div>
                  <div className="mt-1.5 flex gap-1">
                    <span className="flex-1 rounded border border-slate-200 bg-white px-2 py-1 text-[10px] text-slate-400">
                      Новая задача...
                    </span>
                    <span className="rounded bg-blue-600 px-2 py-1 text-[10px] font-bold text-white">+</span>
                  </div>
                </div>
                <div className="mt-2 rounded bg-slate-900 px-2 py-1 font-mono text-[10px] text-emerald-400">
                  &gt; Console: ✓ 0 ошибок
                </div>
              </div>
            </div>
          </div>
        );

      case 'botfather':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {/* BotFather side */}
              <div className="space-y-2.5 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold text-slate-900">
                    <Pin n="1" /> @BotFather <span className="text-sky-500">✔</span>
                  </span>
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                    Под контролем учителя
                  </span>
                </div>
                <div className="rounded-xl bg-white p-2.5 text-[11px] text-slate-700 shadow-2xs">
                  <div className="font-mono font-bold text-sky-700">/newbot → /setcommands</div>
                  <div className="mt-1.5 flex items-center gap-1.5 rounded-lg bg-rose-50 px-2 py-1.5 text-[10px] font-bold text-rose-800">
                    <Pin n="2" /> Token: •••••••••••••••• (Секрет! /revoke)
                  </div>
                </div>
              </div>
              {/* Chatbot interactive window */}
              <div className="space-y-2.5 bg-sky-50/40 p-3.5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold text-slate-900">
                    <Pin n="3" /> Мой учебный чат-бот
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600">● В сети</span>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-[11px] text-slate-700">
                  Привет! Я учебный бот. Выбери действие или введи <code className="font-mono font-bold">/help</code>:
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <span className="rounded-lg bg-cyan-600 px-2 py-1.5 text-center text-[10px] font-bold text-white">
                    📘 Справка
                  </span>
                  <span className="rounded-lg bg-cyan-600 px-2 py-1.5 text-center text-[10px] font-bold text-white">
                    🎯 Мини-викторина
                  </span>
                  <span className="rounded-lg border border-cyan-300 bg-white px-2 py-1 text-center text-[10px] font-bold text-cyan-800">
                    /start
                  </span>
                  <span className="rounded-lg border border-emerald-300 bg-emerald-50 px-2 py-1 text-center text-[10px] font-bold text-emerald-800">
                    /safety
                  </span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'browser':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-3 py-2">
              <Pin n="1" />
              <span className="rounded-t-lg bg-white px-3 py-1 text-[11px] font-bold text-slate-800 shadow-2xs">
                Энциклопедия
              </span>
              <span className="rounded-t-lg bg-slate-200/80 px-3 py-1 text-[11px] font-semibold text-slate-600">
                Источник №2
              </span>
            </div>
            <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-3 py-2">
              <Pin n="2" />
              <div className="flex flex-1 items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50/50 px-3 py-1 font-mono text-xs text-slate-700">
                <span className="font-bold text-emerald-700">🔒 https://</span>
                <span>science-kids.edu/verified-article</span>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 p-4">
              <div className="space-y-1 text-xs text-slate-700">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <Pin n="3" /> Карточка проверенного источника
                </div>
                <p className="text-[11px] text-slate-600">
                  Указаны автор, дата публикации и ссылки на научные исследования. Нет кричащей рекламы.
                </p>
              </div>
              <span className="shrink-0 rounded-xl bg-emerald-100 px-3 py-1.5 text-xs font-extrabold text-emerald-800">
                ✓ Надёжно
              </span>
            </div>
          </div>
        );

      case 'desktop':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-sky-50 p-4 shadow-2xs">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3 sm:col-span-7">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                  <Pin n="1" /> Рабочая папка AI_Kids_МойПроект
                </div>
                <div className="space-y-1.5 font-mono text-[11px] text-slate-700">
                  <div className="flex items-center gap-2 rounded bg-slate-50 px-2 py-1">
                    <Pin n="2" /> 01_персонаж.png
                  </div>
                  <div className="rounded bg-slate-50 px-2 py-1">📄 02_карточка_героя.txt</div>
                  <div className="rounded bg-emerald-50 px-2 py-1 text-emerald-800">📊 03_презентация.pptx</div>
                </div>
              </div>
              <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 sm:col-span-5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                  <Pin n="3" /> Меню (ПКМ)
                </div>
                <div className="rounded bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700">
                  + Создать → Папку
                </div>
                <div className="px-2.5 py-1 text-[11px] text-slate-600">Переименовать (F2)</div>
                <div className="px-2.5 py-1 text-[11px] text-slate-600">Копировать (Ctrl+C)</div>
              </div>
            </div>
          </div>
        );

      case 'charts':
      case 'study':
      case 'expo':
      default:
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3.5 py-2">
              <span className="font-display text-xs font-extrabold text-slate-800">
                {title}
              </span>
              <span
                className="rounded-md px-2 py-0.5 text-[10px] font-bold text-white"
                style={{ backgroundColor: accentHex }}
              >
                Рабочий стенд
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3">
              {callouts.map((c) => (
                <div
                  key={c.num}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <Pin n={c.num} />
                    <span className="text-xs font-extrabold text-slate-900">
                      Зона {c.num}
                    </span>
                  </div>
                  <p className="text-xs leading-snug text-slate-600">{c.label}</p>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <figure className="my-5 overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Monitor className="h-4 w-4 text-sky-600" />
          <span className="font-display text-xs font-extrabold text-slate-900 sm:text-sm">
            {title}
          </span>
        </div>
        <span className="rounded-md border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-sky-800">
          Схематическая иллюстрация интерфейса
        </span>
      </div>

      <div className="p-3.5 sm:p-4">{renderWindow()}</div>

      {/* Numbered Callout Legend */}
      <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-slate-50/80 px-4 py-2.5">
        {callouts.map((c) => (
          <div
            key={c.num}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700"
          >
            <Pin n={c.num} />
            <span>{c.label}</span>
          </div>
        ))}
      </div>

      <figcaption className="border-t border-slate-100 bg-white px-4 py-2.5 text-xs leading-relaxed text-slate-600">
        {caption}
      </figcaption>
    </figure>
  );
};
