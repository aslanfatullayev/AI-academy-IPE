import type { LessonRecord, MonthConfig } from '../types';
import { ACADEMY_IMAGES } from './courseMeta';
import { getDedicatedHeroImage } from './lessonMediaRegistry';

export type ConceptVisualKind =
  | 'ai_everyday'
  | 'desktop_mouse'
  | 'browser_safety'
  | 'prompt_anatomy'
  | 'character_card'
  | 'story_arc'
  | 'book_layout'
  | 'logo_design'
  | 'color_603010'
  | 'brand_showcase'
  | 'storyboard_comic'
  | 'video_audio_edit'
  | 'study_flashcards'
  | 'study_quiz_podcast'
  | 'scratch_blocks'
  | 'game_coords_loop'
  | 'ml_dataset'
  | 'ml_bias_card'
  | 'fact_triangle'
  | 'charts_infographic'
  | 'smart_sensors'
  | 'city_3d_model'
  | 'html_css_js'
  | 'debugging_cycle'
  | 'chatbot_tree'
  | 'token_shield'
  | 'expo_innovation';

export type ToolInterfaceKind =
  | 'desktop'
  | 'browser'
  | 'gemini'
  | 'gemini_bricks'
  | 'gemini_compare'
  | 'gemini_image_studio'
  | 'character_passport_editor'
  | 'gemini_portrait_loop'
  | 'gemini_role_tester'
  | 'canva'
  | 'media'
  | 'study'
  | 'scratch'
  | 'teachable_machine'
  | 'charts'
  | 'tinkercad'
  | 'vscode'
  | 'botfather'
  | 'expo';

export type TryItMode =
  | 'ai_vs_program'
  | 'shortcuts_lab'
  | 'safe_url'
  | 'prompt_builder'
  | 'prompt_bricks_lab'
  | 'prompt_upgrade_lab'
  | 'style_mixer_lab'
  | 'character_cube_lab'
  | 'portrait_refiner_lab'
  | 'role_stress_test_lab'
  | 'story_builder'
  | 'color_harmony'
  | 'storyboard_order'
  | 'study_flashcard'
  | 'scratch_stage'
  | 'ml_balance'
  | 'fact_check'
  | 'smart_city_toggle'
  | 'html_css_live'
  | 'chatbot_sim'
  | 'pitch_checklist';

export interface LessonComparisonSpec {
  heading: string;
  caption: string;
  weakTitle: string;
  weakItems: string[];
  strongTitle: string;
  strongItems: string[];
  previewImage?: string;
  previewImageCaption?: string;
}

export interface ExpectedResultSpec {
  title: string;
  summary: string;
  highlights: string[];
  checkHint: string;
}

export interface ThinkCheckSpec {
  question: string;
  hint: string;
}

export interface LessonVisualBundle {
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  conceptKind: ConceptVisualKind;
  conceptTitle: string;
  conceptCaption: string;
  comparison: LessonComparisonSpec;
  toolKind: ToolInterfaceKind;
  toolTitle: string;
  toolCaption: string;
  toolHighlightPrompt: string;
  tryItMode: TryItMode;
  funFact: string;
  thinkCheck: ThinkCheckSpec;
  expectedResult: ExpectedResultSpec;
}

function detectConceptKind(lesson: LessonRecord): ConceptVisualKind {
  const id = lesson.id;
  const m = lesson.monthNumber;
  const text = `${lesson.title} ${lesson.shortOutcome}`.toLowerCase();

  // Month 1 (001-012)
  if (id === 1) return 'ai_everyday';
  if (id === 2 || id === 11) return 'desktop_mouse';
  if (id === 3) return 'browser_safety';
  if (id === 4 || id === 5 || id === 6) return 'prompt_anatomy';
  if (m === 1) return 'character_card';

  // Month 2 (013-024)
  if (m === 2) {
    if (id <= 16 || id === 18 || id === 19) return 'story_arc';
    return 'book_layout';
  }

  // Month 3 (025-036)
  if (m === 3) {
    if (id === 29 || id === 32) return 'color_603010';
    if (id >= 33) return 'brand_showcase';
    return 'logo_design';
  }

  // Month 4 (037-048)
  if (m === 4) {
    if (id <= 44) return 'storyboard_comic';
    return 'video_audio_edit';
  }

  // Month 5 (049-060)
  if (m === 5) {
    if (id <= 53) return 'study_flashcards';
    return 'study_quiz_podcast';
  }

  // Month 6 (061-072)
  if (m === 6) {
    if (id === 64 || id === 65 || id === 69 || id === 70) return 'game_coords_loop';
    return 'scratch_blocks';
  }

  // Month 7 (073-084)
  if (m === 7) {
    if (id >= 80) return 'ml_bias_card';
    return 'ml_dataset';
  }

  // Month 8 (085-096)
  if (m === 8) {
    if (id >= 93) return 'charts_infographic';
    if (text.includes('интернет') || text.includes('источник')) return 'browser_safety';
    return 'fact_triangle';
  }

  // Month 9 (097-108)
  if (m === 9) {
    if (id >= 104 && id <= 106) return 'city_3d_model';
    return 'smart_sensors';
  }

  // Month 10 (109-120)
  if (m === 10) {
    if (id >= 116 && id <= 119) return 'debugging_cycle';
    return 'html_css_js';
  }

  // Month 11 (121-132)
  if (m === 11) {
    if (id === 125 || id === 129 || id === 131) return 'token_shield';
    return 'chatbot_tree';
  }

  // Month 12 (133-144)
  return 'expo_innovation';
}

function detectToolKind(lesson: LessonRecord): ToolInterfaceKind {
  const id = lesson.id;
  const m = lesson.monthNumber;
  const practiceSec = lesson.sections.find((s) => s.kind === 'practice');
  const practiceText = (practiceSec?.body ?? lesson.rawMarkdown).toLowerCase();

  if (id === 2 || id === 11) return 'desktop';
  if (id === 3 || id === 87) return 'browser';
  if (id === 4) return 'gemini_bricks';
  if (id === 5) return 'gemini_compare';
  if (id === 6) return 'gemini_image_studio';
  if (id === 7) return 'character_passport_editor';
  if (id === 8) return 'gemini_portrait_loop';
  if (id === 9) return 'gemini_role_tester';

  if (m === 1) {
    if (id === 10 || id === 12) return 'canva';
    return 'gemini';
  }
  if (m === 2) {
    if (id === 21 || id === 22 || id === 23 || id === 24) return 'canva';
    return 'gemini';
  }
  if (m === 3) {
    if (id === 25 || id === 29 || id >= 31) return 'canva';
    return 'gemini';
  }
  if (m === 4) {
    if (id === 41 || id === 42 || id >= 45) return 'media';
    if (id === 40 || id === 43 || id === 44) return 'canva';
    return 'gemini';
  }
  if (m === 5) {
    if (id === 51 || id === 52) return 'gemini';
    return 'study';
  }
  if (m === 6) {
    if (id === 67) return 'gemini';
    return 'scratch';
  }
  if (m === 7) {
    if (id >= 76 && id <= 84) return 'teachable_machine';
    return 'charts';
  }
  if (m === 8) {
    if (id === 86) return 'gemini';
    if (id === 94 || id === 95 || id === 96) return 'canva';
    if (id === 93) return 'charts';
    return 'browser';
  }
  if (m === 9) {
    if (id === 99 || id === 100) return 'gemini';
    if (id === 103) return 'canva';
    if (id >= 104) return 'tinkercad';
    return 'charts';
  }
  if (m === 10) {
    if (id === 111) return 'canva';
    if (id === 112) return 'gemini';
    return 'vscode';
  }
  if (m === 11) {
    if (id === 124) return 'gemini';
    return 'botfather';
  }

  // Month 12
  if (practiceText.includes('teachable')) return 'teachable_machine';
  if (practiceText.includes('scratch')) return 'scratch';
  if (id === 137 || id === 139 || id === 140) return 'vscode';
  if (id === 136) return 'canva';
  return 'expo';
}

const CONCEPT_META: Record<
  ConceptVisualKind,
  { title: string; caption: string }
> = {
  ai_everyday: {
    title: 'Где искусственный интеллект помогает нам каждый день',
    caption:
      'ИИ окружает нас в привычных устройствах: от голосовых помощников и переводчиков до навигаторов и умных рекомендаций.',
  },
  desktop_mouse: {
    title: 'Организация рабочего стола, файлов и папок проекта',
    caption:
      'Чистая структура папок и понятные имена файлов помогают быстро находить материалы и не терять выполненную работу.',
  },
  browser_safety: {
    title: 'Навигация в браузере и знаки безопасного интернета',
    caption:
      'Замочек HTTPS, проверка адреса сайта и правило «не делиться личными данными» защищают юного исследователя в сети.',
  },
  prompt_anatomy: {
    title: 'Формула сильного промпта: 4 главных кирпичика',
    caption:
      'Чем точнее указаны роль, герой, детали и стиль, тем ближе результат нейросети к твоей задумке.',
  },
  character_card: {
    title: 'Устройство карточки ИИ-персонажа',
    caption:
      'Портрет, имя, характер, суперсила и правила поведения превращают случайную картинку в цельного героя.',
  },
  story_arc: {
    title: 'Классическая дуга увлекательной истории',
    caption:
      'Каждая сильная сказка проходит путь от знакомства с героем и завязки через испытание к развязке и выводу.',
  },
  book_layout: {
    title: 'Композиция разворота и обложки электронной книги',
    caption:
      'Крупная иллюстрация, короткий читаемый текст и свободный «воздух» на странице делают книгу похожей на настоящее издание.',
  },
  logo_design: {
    title: 'Секрет запоминающегося логотипа',
    caption:
      'Простая геометрия, высокий контраст и читаемость даже в маленьком размере — главные признаки профессионального знака.',
  },
  color_603010: {
    title: 'Правило цветовой гармонии 60–30–10 и подбор шрифтов',
    caption:
      '60% спокойного фона, 30% поддерживающего цвета и 10% яркого акцента создают чистый и гармоничный дизайн.',
  },
  brand_showcase: {
    title: 'Экосистема фирменного стиля бренда',
    caption:
      'Логотип, палитра и шрифты объединяют визитку, рекламный плакат и мини-брендбук в один узнаваемый стиль.',
  },
  storyboard_comic: {
    title: 'Раскадровка и ритм визуальной истории',
    caption:
      'Смена планов (общий -> средний -> крупный) и короткие реплики в пузырьках оживляют комикс и сценарий мультфильма.',
  },
  video_audio_edit: {
    title: 'Слои мультфильма: кадры, голос, эффекты и титры',
    caption:
      'На монтажной шкале изображение, озвучка и фоновая музыка работают вместе, создавая цельное кино.',
  },
  study_flashcards: {
    title: 'Умное повторение: конспект и карточки «Вопрос -> Ответ»',
    caption:
      'Разделение сложной темы на короткие карточки помогает мозгу запоминать материал осознанно, без зубрёжки и списывания.',
  },
  study_quiz_podcast: {
    title: 'Учебный продукт: викторина, аудиоподкаст и слайды',
    caption:
      'Когда ты объясняешь тему в вопросах, голосом и на слайдах, знания закрепляются в разы глубже.',
  },
  scratch_blocks: {
    title: 'Сборка программы из цветных блоков Scratch',
    caption:
      'Блоки событий, движения, условий и циклов защёлкиваются как конструктор, превращая алгоритм в живую игру.',
  },
  game_coords_loop: {
    title: 'Координатная сетка X / Y и игровой цикл',
    caption:
      'Сцена Scratch устроена как карта с осями X и Y: в центре точка (0; 0), а игровой цикл проверяет нажатия и столкновения 30 раз в секунду.',
  },
  ml_dataset: {
    title: 'Как компьютер учится на примерах (Датасет -> Модель)',
    caption:
      'Разнообразные и сбалансированные примеры в каждом классе помогают нейросети отличать объекты на новых фотографиях.',
  },
  ml_bias_card: {
    title: 'Диагностика ошибок, предвзятость и Паспорт модели',
    caption:
      'Проверка точности на новых тестах выявляет эффект фона и перекос данных, позволяя поднять качество от v1.0 к v2.0.',
  },
  fact_triangle: {
    title: 'Правило двух независимых источников (Триангуляция фактов)',
    caption:
      'Утверждение ИИ становится проверенным фактом только после сверки минимум с двумя надёжными независимыми источниками.',
  },
  charts_infographic: {
    title: 'Язык науки: честные диаграммы и структура плаката',
    caption:
      'Правильный выбор диаграммы (столбиковая, круговая, линейная) и шкала от нуля делают числа понятными за 3 секунды.',
  },
  smart_sensors: {
    title: 'Формула умного города: Датчик -> Анализ -> Польза',
    caption:
      'Безличные датчики света, воздуха и трафика помогают экономить ресурсы и беречь природу, не нарушая приватность жителей.',
  },
  city_3d_model: {
    title: 'Трёхмерное пространство X, Y, Z и сборка 3D-зданий',
    caption:
      'Из простых примитивов (куб, крыша, клин, отверстие) с помощью операций Group и Align рождается макет квартала будущего.',
  },
  html_css_js: {
    title: 'Три кита веб-приложения: HTML + CSS + JavaScript',
    caption:
      'HTML задаёт кнопки и структуру, CSS отвечает за красоту и цвета, а JavaScript оживляет интерфейс при каждом клике.',
  },
  debugging_cycle: {
    title: 'Инженерный цикл тестирования и отладки (QA -> Fix)',
    caption:
      'Воспроизведи ошибку, найди причину в Console, исправь код безопасно (`textContent`) и перепроверь все тест-кейсы.',
  },
  chatbot_tree: {
    title: 'Дерево сценариев чат-бота без тупиков',
    caption:
      'От `/start` пользователь попадает в понятное меню с кнопками, интерактивными ветками, Fallback-ответом и возвратом назад.',
  },
  token_shield: {
    title: 'Четыре щита безопасности чат-бота и защита токена',
    caption:
      'Секретный токен никогда не попадает в открытый код или скриншот; при случайной утечке его мгновенно отзывают командой `/revoke`.',
  },
  expo_innovation: {
    title: 'Путь выпускного проекта: от мировой задачи до Выставки ИИ',
    caption:
      'Выбор полезной идеи, ТЗ, рабочий прототип MVP, проверка качества, портфолио и уверенная 3-минутная защита.',
  },
};

const TOOL_TITLES: Record<ToolInterfaceKind, { title: string; caption: string }> = {
  desktop: {
    title: 'Рабочий стол, папки проекта и основные действия',
    caption:
      'Учебная схема интерфейса операционной системы: обрати внимание на выделенные зоны для создания папки и аккуратного сохранения файлов.',
  },
  browser: {
    title: 'Интерфейс браузера и проверка надёжности сайта',
    caption:
      'Учебная иллюстрация браузера: выделены вкладки, значок безопасного соединения HTTPS, строка поиска и признаки надёжного источника.',
  },
  gemini: {
    title: 'Рабочее окно Gemini: первый вопрос и проверка ответа',
    caption:
      'Учебная иллюстрация первого диалога в Gemini: поле ввода вопроса, ответ помощника и напоминание проверять факты.',
  },
  gemini_bricks: {
    title: 'Конструктор 3 кирпичиков в окне Gemini',
    caption:
      'Учебная схема сборки промпта из трёх блоков (Действие + Тема + Условие) и подсчёта точного числа пунктов в ответе.',
  },
  gemini_compare: {
    title: 'Окно сравнения «До и После» в Gemini',
    caption:
      'Учебная схема эксперимента: слева ответ на короткий запрос из 3 слов, справа — яркий структурированный ответ на промпт с 4 деталями.',
  },
  gemini_image_studio: {
    title: 'Студия создания ИИ-картинок и сказок в Gemini',
    caption:
      'Учебная схема 5-элементного промпта для генерации иллюстрации, проверки мелких деталей и добавления честной подписи «Создано с помощью ИИ».',
  },
  character_passport_editor: {
    title: 'Рабочий стол автора: Gemini для идей + «Анкета_Персонажа»',
    caption:
      'Учебная схема связки двух окон: слева мозговой штурм имён в Gemini, справа — собственная «библия персонажа» с 6 полями в Блокноте.',
  },
  gemini_portrait_loop: {
    title: 'Окно портретной студии: Черновик v1 → Уточнение v2 → Сохранение',
    caption:
      'Учебная схема круга улучшений: первый портрет по анкете, точечный уточняющий запрос с «без текста на картинке» и сохранение `portret_personazha`.',
  },
  gemini_role_tester: {
    title: 'Испытательный стенд ролевого промпта в Gemini',
    caption:
      'Учебная схема проверки характера персонажа: 4 блока правил сверху и прохождение трёх тестовых вопросов (обычный, полезный и хитрый).',
  },
  canva: {
    title: 'Редактор дизайна Canva / Вёрстка страницы',
    caption:
      'Учебная иллюстрация графического редактора: слева панель элементов и текста, в центре холст, наверху настройки шрифта и цвета, справа экспорт.',
  },
  media: {
    title: 'Рабочая область видеомонтажа и комикс-студии',
    caption:
      'Учебная иллюстрация монтажного редактора: экран предпросмотра кадра, библиотека медиафайлов и многодорожечная шкала времени (видео, голос, музыка).',
  },
  study: {
    title: 'Студия учебных карточек, викторин и презентаций',
    caption:
      'Учебная иллюстрация рабочего пространства для подготовки карточек запоминания, тестов и образовательных слайдов.',
  },
  scratch: {
    title: 'Рабочая среда Scratch: блоки, область скриптов и сцена',
    caption:
      'Учебная иллюстрация интерфейса Scratch 3.0: цветная палитра блоков слева, сборка программы в центре, сцена с флажком ⚑ и координатами справа.',
  },
  teachable_machine: {
    title: 'Интерфейс Google Teachable Machine: классы, обучение и тест',
    caption:
      'Учебная иллюстрация трёхколоночного окна Teachable Machine: загрузка примеров (классы), кнопка Train Model и шкала уверенности Preview.',
  },
  charts: {
    title: 'Таблицы данных, чек-листы и построение диаграмм',
    caption:
      'Учебная иллюстрация табличного редактора: структурированные колонки данных и автоматически построенная честная столбиковая диаграмма.',
  },
  tinkercad: {
    title: '3D-редактор Tinkercad: рабочая плоскость и фигуры',
    caption:
      'Учебная иллюстрация интерфейса Tinkercad: видовой куб, кнопки Group/Align, синяя 3D-плоскость Workplane и библиотека примитивов справа.',
  },
  vscode: {
    title: 'Редактор кода VS Code и предпросмотр в браузере (DevTools)',
    caption:
      'Учебная иллюстрация связки VS Code + браузер: структура файлов проекта, подсветка HTML/CSS/JS, живой экран приложения и чистая консоль Console.',
  },
  botfather: {
    title: 'Telegram @BotFather и диалоговое окно чат-бота',
    caption:
      'Учебная иллюстрация настройки бота под контролем учителя: команды @BotFather, скрытый токен и интерактивный диалог с `/start`, `/help` и кнопками.',
  },
  expo: {
    title: 'Стенд выпускного проекта и портфолио AI KIDS ACADEMY',
    caption:
      'Учебная иллюстрация структуры выпускной презентации, живого окна демонстрации и годового портфолио из 12 проектов.',
  },
};

function getComparisonForLesson(
  lesson: LessonRecord,
  conceptKind: ConceptVisualKind,
): LessonComparisonSpec {
  switch (conceptKind) {
    case 'prompt_anatomy':
      return {
        heading: 'Сравнение: плохой и хороший промпт',
        caption:
          'Чем точнее указаны герой, место действия, фон и стиль, тем ближе результат ИИ к твоей задумке.',
        weakTitle: 'Плохой промпт (слишком общий)',
        weakItems: [
          '«Нарисуй животное» — непонятно, какое животное, где оно и в каком стиле',
          'ИИ приходится угадывать наугад, результат выходит скучным и случайным',
          'Ответ принимается без уточнения деталей и проверки',
        ],
        strongTitle: 'Хороший промпт (точный и яркий)',
        strongItems: [
          '«Ты — весёлый экскурсовод. Объясни школьнику за 3 предложения, как работают вулканы, и приведи 1 понятное сравнение»',
          'Чётко заданы роль, тема, аудитория и точный формат ответа',
          'Результат проверен, а при желании доработан уточняющим запросом',
        ],
      };

    case 'ai_everyday':
      return {
        heading: 'Обычная программа vs Искусственный интеллект',
        caption:
          'Наглядная разница между программой со строгими правилами и системой ИИ, которая учится на примерах.',
        weakTitle: 'Обычная программа (жёсткие правила)',
        weakItems: [
          'Работает только по заранее записанной формуле (калькулятор, будильник)',
          'Не умеет узнавать новые картинки или подстраиваться под твой голос',
          'Всегда делает строго одно и то же действие без обучения',
        ],
        strongTitle: 'Искусственный интеллект (обучение на примерах)',
        strongItems: [
          'Изучает тысячи примеров и сам находит похожие закономерности',
          'Узнаёт лица в камере, переводит вывески, предсказывает пробки в навигаторе',
          'Может ошибаться — поэтому человек всегда проверяет его подсказки',
        ],
      };

    case 'desktop_mouse':
    case 'browser_safety':
      return {
        heading: 'Порядок и безопасность за компьютером',
        caption:
          'Как отличить хаотичную и небезопасную работу в сети от аккуратных привычек цифрового исследователя.',
        weakTitle: 'Опасные и неудобные привычки',
        weakItems: [
          'Все файлы свалены на рабочий стол с именами `Безымянный1`',
          'Переход по мигающим баннерам «Вы выиграли приз!»',
          'Ввод настоящего телефона, адреса или пароля на незнакомом сайте',
        ],
        strongTitle: 'Привычки профи AI KIDS',
        strongItems: [
          'Отдельная папка проекта и понятные имена (`01_персонаж.png`)',
          'Проверка адреса сайта и значка замочка HTTPS в адресной строке',
          'Личные данные под замком; при сомнениях спрашиваем взрослых',
        ],
      };

    case 'character_card':
    case 'story_arc':
    case 'book_layout':
      return {
        heading: 'Обычный черновик vs Настоящая иллюстрированная книга',
        caption:
          'Соблюдение единого стиля героя и аккуратной вёрстки превращает разрозненные слайды в цельное произведение.',
        weakTitle: 'Частые ошибки новичков',
        weakItems: [
          'На каждой странице герой выглядит по-разному',
          'Слишком длинный мелкий текст наползает прямо на картинку',
          'В сюжете нет главной проблемы и логичной концовки',
        ],
        strongTitle: 'Профессиональный результат',
        strongItems: [
          'Опорное описание героя сохраняет один и тот же облик на всех страницах',
          'Крупная иллюстрация, короткий абзац и свободные поля вокруг текста',
          'Чёткая структура: завязка -> испытание -> развязка + подпись автора',
        ],
      };

    case 'logo_design':
    case 'color_603010':
    case 'brand_showcase':
      return {
        heading: 'Перегруженный рисунок vs Сильный дизайн бренда',
        caption:
          'Хороший логотип и плакат мгновенно считываются с расстояния и остаются чёткими даже на маленькой визитке.',
        weakTitle: 'Сложно читать и запомнить',
        weakItems: [
          '7 ярких кричащих цветов и 4 разных шрифта на одном листе',
          'Мелкие детали в логотипе сливаются в пятно при уменьшении',
          'Низкий контраст: светлые буквы на светлом фоне',
        ],
        strongTitle: 'Чистый фирменный стиль',
        strongItems: [
          'Палитра 60–30–10 и максимум 2 сочетающихся шрифта',
          'Простая геометрическая форма знака, узнаваемая даже в иконке',
          'Высокий контраст, ровное выравнивание и честные вымышленные контакты',
        ],
      };

    case 'storyboard_comic':
    case 'video_audio_edit':
      return {
        heading: 'Разрозненные кадры vs Живой комикс и мультфильм',
        caption:
          'Продуманная раскадровка, короткие реплики и чистый звук удерживают внимание зрителя от первого кадра до титров.',
        weakTitle: 'Почему зритель теряет интерес',
        weakItems: [
          'Все 6 кадров сняты одинаковым планом без смены ракурса',
          'Огромные текстовые облачка закрывают лица персонажей',
          'Громкая музыка заглушает голос, нет титров о роли ИИ',
        ],
        strongTitle: 'Уровень студии ИИ-медиа',
        strongItems: [
          'Чередование общих и крупных планов по заранее нарисованной раскадровке',
          'Короткие живые диалоги и аккуратные плавные переходы',
          'Голос звучит чётко, музыка мягко дополняет, есть финальные титры',
        ],
      };

    case 'study_flashcards':
    case 'study_quiz_podcast':
      return {
        heading: 'Списывание у ИИ vs Честная учёба с ИИ-репетитором',
        caption:
          'Главная цель учебного помощника — помочь тебе понять тему своими словами, а не бездумно скопировать ответ.',
        weakTitle: 'Нечестный и бесполезный путь',
        weakItems: [
          '«Реши за меня всю домашку» — знания не остаются в голове',
          'Копирование ответа ИИ без сверки с учебником (риск ошибок!)',
          'Сплошной длинный конспект, который невозможно повторить',
        ],
        strongTitle: 'Умный помощник для учёбы',
        strongItems: [
          '«Объясни правило простыми словами и задай мне 3 вопроса для проверки»',
          'Все формулы, даты и термины сверены со школьным учебником',
          'Короткие карточки, викторина с пояснениями и понятная презентация',
        ],
      };

    case 'scratch_blocks':
    case 'game_coords_loop':
      return {
        heading: 'Сырой прототип vs Продуманная игра в Scratch',
        caption:
          'Наглядная разница между случайным набором скриптов и сбалансированной игрой с понятными правилами и тестированием.',
        weakTitle: 'Типичные баги первой игры',
        weakItems: [
          'При нажатии зелёного флажка счёт и позиция героя не сбрасываются',
          'Слишком быстрые препятствия — уровень невозможно пройти',
          'Спрайт улетает за край сцены и пропадает из вида',
        ],
        strongTitle: 'Отполированная игра на Арене',
        strongItems: [
          'Чёткий блок старта: сброс очков, таймера и координат `(x: 0, y: 0)`',
          'Плавное управление, честный баланс сложности и понятный экран победы',
          'Проверена друзьями-тестировщиками, все найденные баги исправлены',
        ],
      };

    case 'ml_dataset':
    case 'ml_bias_card':
      return {
        heading: 'Слабый датасет (ошибки ИИ) vs Сильный сбалансированный датасет',
        caption:
          'Качество модели машинного обучения в Teachable Machine напрямую зависит от разнообразия и чистоты примеров.',
        weakTitle: 'Почему модель ошибается (v1.0)',
        weakItems: [
          'Дисбаланс: 60 фото в одном классе и только 8 в другом',
          'Все фото сняты под одним углом на одном и том же столе (эффект фона)',
          'Нет служебного класса «Фон / Пусто» и нет отдельного теста',
        ],
        strongTitle: 'Надёжная модель (v2.0)',
        strongItems: [
          'Равное число примеров (по 40–55) и отдельный класс «Фон / Пусто»',
          'Разные ракурсы, расстояния, освещение и чистка смазанных кадров',
          'Честная проверка на новых тестах и открытый Паспорт модели (Model Card)',
        ],
      };

    case 'fact_triangle':
    case 'charts_infographic':
      return {
        heading: 'Непроверенный слух vs Доказательное научное расследование',
        caption:
          'Детектив ИИ никогда не верит первому заголовку и проверяет как текст, так и оси на каждой диаграмме.',
        weakTitle: 'Ловушки фейков и галлюцинаций',
        weakItems: [
          'Вера уверенному ответу нейросети без проверки цифр и дат',
          'Кликбейтный заголовок из анонимного блога без указания автора',
          'Хитрый график с обрезанной осью, искажающий реальную разницу',
        ],
        strongTitle: 'Стандарт юного учёного',
        strongItems: [
          'Каждый факт подтверждён минимум в 2 независимых надёжных источниках',
          'Чёткое разделение: проверенный факт / личное мнение / разоблачённый миф',
          'Честная диаграмма от нуля, точный список источников и маркировка ИИ',
        ],
      };

    case 'smart_sensors':
    case 'city_3d_model':
      return {
        heading: 'Фантастический набросок vs Реалистичный умный город',
        caption:
          'Настоящий город будущего решает реальные проблемы людей и природы, сохраняя уважение к приватности.',
        weakTitle: 'Непродуманные решения',
        weakItems: [
          'Летающие башни без опор и шумная трасса прямо через школьный парк',
          'Камеры распознавания лиц на каждом углу без заботы о приватности',
          'В 3D-модели крыши висят в воздухе, нет входов и пандусов',
        ],
        strongTitle: 'Умный и заботливый город',
        strongItems: [
          '15-минутное зонирование: тихие дворы, велодорожки, чистая энергия',
          'Безличные датчики света, воздуха и трафика по схеме «Датчик -> Анализ -> Польза»',
          'Аккуратная 3D-модель с плитой-основанием, Align, зеленью и доступной средой',
        ],
      };

    case 'html_css_js':
    case 'debugging_cycle':
      return {
        heading: 'Слепое копирование кода vs Осознанная веб-разработка',
        caption:
          'Настоящий юный программист понимает свой файл `index.html`, проверяет крайние случаи и защищает ввод.',
        weakTitle: 'Рискованный подход',
        weakItems: [
          'Запуск непонятного кода с чужими внешними скриптами и `alert()`',
          'Вывод текста пользователя через небезопасный `innerHTML`',
          'Нет проверки пустого ввода и узкого экрана, не заглянули в Console',
        ],
        strongTitle: 'Чистый и безопасный код',
        strongItems: [
          'Понятная структура HTML + CSS + JS с русскими комментариями и копией v1',
          'Безопасный вывод через `textContent` и хранение только в `localStorage`',
          'Пройдены 6 тест-кейсов, в Console 0 ошибок, удобно на телефоне и ПК',
        ],
      };

    case 'chatbot_tree':
    case 'token_shield':
      return {
        heading: 'Уязвимый бот с тупиками vs Безопасный умный чат-бот',
        caption:
          'Соблюдение 4 щитов безопасности и продуманное меню делают бота полезным и защищённым.',
        weakTitle: 'Опасные ошибки в ботах',
        weakItems: [
          'Секретный токен или API-ключ вставлен прямо в код или виден на скриншоте',
          'Нет кнопки возврата в меню и нет реакции на неизвестное слово',
          'Бот спрашивает телефон/адрес или даёт сомнительные советы о здоровье',
        ],
        strongTitle: 'Безопасный учебный чат-бот',
        strongItems: [
          'Токен хранится строго в секрете (`.env`, при утечке — `/revoke`)',
          'Работают `/start`, `/help`, кнопки меню, база знаний и вежливый Fallback',
          'Чёткие границы, ноль личных данных и честное представление программой',
        ],
      };

    case 'expo_innovation':
    default:
      return {
        heading: 'Сырая идея vs Сильный выпускной проект на Выставке ИИ',
        caption:
          'Сочетание реальной пользы, рабочего прототипа, проверки качества и отрепетированного показа гарантирует успех.',
        weakTitle: 'Что ослабляет защиту',
        weakItems: [
          'Слишком гигантская задумка — к выставке ничего не запускается',
          'Сплошной текст на слайдах, чтение с листа и отсутствие живого показа',
          'Не указано, какие части сделал автор, а где помогал ИИ',
        ],
        strongTitle: 'Уровень выпускника AI KIDS ACADEMY',
        strongItems: [
          'Работающий `_FINAL`-прототип + живой показ за 90 секунд + План Б',
          'Пройдены тесты, аудит безопасности и собрано Портфолио за все 12 месяцев',
          'Уверенный 3-минутный рассказ и честные ответы на вопросы жюри',
        ],
      };
  }
}

function selectHeroImageForLesson(
  lesson: LessonRecord,
  month: MonthConfig,
  conceptKind: ConceptVisualKind,
  toolKind: ToolInterfaceKind,
): string {
  const id = lesson.id;
  if (id === 1) return ACADEMY_IMAGES.heroLab;
  if (id === 2 || id === 11) return ACADEMY_IMAGES.computerBasics;
  if (id === 3 || conceptKind === 'browser_safety' || conceptKind === 'token_shield') {
    return ACADEMY_IMAGES.aiSafetyShield;
  }
  if (conceptKind === 'prompt_anatomy') return ACADEMY_IMAGES.q1Creativity;
  if (conceptKind === 'video_audio_edit' || conceptKind === 'storyboard_comic') {
    return id % 2 === 0 ? ACADEMY_IMAGES.comicVideoEdit : ACADEMY_IMAGES.q2MediaGames;
  }
  if (conceptKind === 'city_3d_model' || toolKind === 'tinkercad') {
    return ACADEMY_IMAGES.city3dTinkercad;
  }
  if (conceptKind === 'html_css_js' || conceptKind === 'debugging_cycle' || toolKind === 'vscode') {
    return id % 2 === 0 ? ACADEMY_IMAGES.webCodeEditor : ACADEMY_IMAGES.q4CodeExpo;
  }
  if (conceptKind === 'ml_bias_card' || conceptKind === 'fact_triangle') {
    return id % 2 === 0 ? ACADEMY_IMAGES.aiSafetyShield : ACADEMY_IMAGES.factDetective;
  }

  // Rotate within month across closely related artworks so adjacent lessons never feel repetitive
  const monthPool: Record<number, string[]> = {
    1: [ACADEMY_IMAGES.q1Creativity, ACADEMY_IMAGES.designStudio, ACADEMY_IMAGES.studyHelper, ACADEMY_IMAGES.aiChatbot],
    2: [ACADEMY_IMAGES.q1Creativity, ACADEMY_IMAGES.designStudio, ACADEMY_IMAGES.comicVideoEdit],
    3: [ACADEMY_IMAGES.designStudio, ACADEMY_IMAGES.q1Creativity, ACADEMY_IMAGES.comicVideoEdit],
    4: [ACADEMY_IMAGES.comicVideoEdit, ACADEMY_IMAGES.q2MediaGames, ACADEMY_IMAGES.designStudio],
    5: [ACADEMY_IMAGES.studyHelper, ACADEMY_IMAGES.computerBasics, ACADEMY_IMAGES.heroLab],
    6: [ACADEMY_IMAGES.scratchGame, ACADEMY_IMAGES.webCodeEditor, ACADEMY_IMAGES.q2MediaGames],
    7: [ACADEMY_IMAGES.machineLearning, ACADEMY_IMAGES.heroLab, ACADEMY_IMAGES.aiSafetyShield],
    8: [ACADEMY_IMAGES.factDetective, ACADEMY_IMAGES.aiSafetyShield, ACADEMY_IMAGES.studyHelper],
    9: [ACADEMY_IMAGES.city3dTinkercad, ACADEMY_IMAGES.q3ScienceCity, ACADEMY_IMAGES.designStudio],
    10: [ACADEMY_IMAGES.webCodeEditor, ACADEMY_IMAGES.q4CodeExpo, ACADEMY_IMAGES.computerBasics],
    11: [ACADEMY_IMAGES.aiChatbot, ACADEMY_IMAGES.aiSafetyShield, ACADEMY_IMAGES.webCodeEditor],
    12: [ACADEMY_IMAGES.innovationExpo, ACADEMY_IMAGES.q4CodeExpo, ACADEMY_IMAGES.heroLab],
  };

  const pool = monthPool[month.monthNumber];
  if (pool && pool.length > 0) {
    return pool[(lesson.lessonInMonth - 1) % pool.length];
  }
  return month.coverImage;
}

function selectTryItMode(
  lesson: LessonRecord,
  conceptKind: ConceptVisualKind,
  toolKind: ToolInterfaceKind,
): TryItMode {
  if (lesson.id === 1) return 'ai_vs_program';
  if (lesson.id === 4) return 'prompt_bricks_lab';
  if (lesson.id === 5) return 'prompt_upgrade_lab';
  if (lesson.id === 6) return 'style_mixer_lab';
  if (lesson.id === 7) return 'character_cube_lab';
  if (lesson.id === 8) return 'portrait_refiner_lab';
  if (lesson.id === 9) return 'role_stress_test_lab';
  if (conceptKind === 'desktop_mouse' || toolKind === 'desktop') return 'shortcuts_lab';
  if (conceptKind === 'browser_safety' || toolKind === 'browser') return 'safe_url';
  if (conceptKind === 'prompt_anatomy') return 'prompt_builder';
  if (conceptKind === 'character_card' || conceptKind === 'story_arc' || conceptKind === 'book_layout') {
    return 'story_builder';
  }
  if (conceptKind === 'logo_design' || conceptKind === 'color_603010' || conceptKind === 'brand_showcase') {
    return 'color_harmony';
  }
  if (conceptKind === 'storyboard_comic' || conceptKind === 'video_audio_edit') {
    return 'storyboard_order';
  }
  if (conceptKind === 'study_flashcards' || conceptKind === 'study_quiz_podcast') {
    return 'study_flashcard';
  }
  if (conceptKind === 'scratch_blocks' || conceptKind === 'game_coords_loop' || toolKind === 'scratch') {
    return 'scratch_stage';
  }
  if (conceptKind === 'ml_dataset' || conceptKind === 'ml_bias_card' || toolKind === 'teachable_machine') {
    return 'ml_balance';
  }
  if (conceptKind === 'fact_triangle' || conceptKind === 'charts_infographic') {
    return 'fact_check';
  }
  if (conceptKind === 'smart_sensors' || conceptKind === 'city_3d_model') {
    return 'smart_city_toggle';
  }
  if (conceptKind === 'html_css_js' || conceptKind === 'debugging_cycle' || toolKind === 'vscode') {
    return 'html_css_live';
  }
  if (conceptKind === 'chatbot_tree' || conceptKind === 'token_shield' || toolKind === 'botfather') {
    return 'chatbot_sim';
  }
  return 'pitch_checklist';
}

const FUN_FACTS_BY_CONCEPT: Record<ConceptVisualKind, string[]> = {
  ai_everyday: [
    'Самому термину «искусственный интеллект» уже больше 70 лет — его придумали учёные на конференции в 1956 году!',
    'Современный смартфон использует сразу несколько моделей ИИ одновременно: одну для камеры, другую для диктовки и третью для защиты от спама.',
  ],
  desktop_mouse: [
    'Первая компьютерная мышь в 1964 году была сделана из дерева и имела всего одну кнопку и два металлических колёсика!',
    'Привычка пользоваться горячими клавишами Ctrl + C, Ctrl + V и Ctrl + Z экономит дизайнерам и программистам десятки часов каждый год.',
  ],
  browser_safety: [
    'Значок замка и буквы HTTPS в адресной строке означают, что данные между твоим браузером и сайтом зашифрованы, как письмо в запечатанном сейфе.',
    'Ежедневно люди вводят в поисковые системы больше 8 миллиардов запросов — и самые точные из них обычно состоят всего из 2–4 ключевых слов.',
  ],
  prompt_anatomy: [
    'Слово «промпт» (prompt) пришло из театра: так называли суфлёра, который подсказывает актёру нужную реплику прямо во время спектакля!',
    'Даже одно добавленное слово стиля — например, «акварель», «изометрия» или «кинематографический свет» — полностью меняет результат генерации.',
  ],
  character_card: [
    'Художники мультфильмов всегда проверяют силуэт героя: если закрасить персонажа чёрным, зритель всё равно должен сразу его узнать!',
    'У каждого знаменитого героя есть не только суперсила, но и смешная слабость — именно она делает истории живыми и интересными.',
  ],
  story_arc: [
    'Почти все любимые книги и мультфильмы — от сказок до космических саг — строятся по «треугольнику истории»: завязка, испытание и развязка.',
    'Настоящие писатели почти никогда не оставляют первый черновик без изменений: лучшая часть истории рождается на этапе доработки.',
  ],
  book_layout: [
    'В детских книгах дизайнеры специально оставляют «воздух» — пустые поля вокруг текста, чтобы глаза не уставали при чтении.',
    'Обычно на одной странице книги используют не больше двух шрифтов: выразительный для заголовков и спокойный для основного текста.',
  ],
  logo_design: [
    'Хороший логотип должен одинаково чётко читаться и на огромном плакате, и на маленькой иконке телефона размером с ноготь!',
    'Многие знаменитые бренды мира со временем упрощают свои логотипы, убирая лишние детали ради мгновенной узнаваемости.',
  ],
  color_603010: [
    'Правилом 60-30-10 пользуются не только веб-дизайнеры, но и архитекторы интерьеров: 60% фона, 30% вспомогательных поверхностей и лишь 10% яркого акцента.',
    'Высокий контраст между текстом и фоном — главное правило доступности: тёмные буквы на светлом фоне читаются быстрее и легче всего.',
  ],
  brand_showcase: [
    'Единый фирменный стиль помогает зрителю узнать проект за полсекунды — ещё до того, как он успеет прочитать название.',
    'Настоящие дизайн-студии собирают все цвета, шрифты и правила логотипа в специальный паспорт бренда — брендбук.',
  ],
  storyboard_comic: [
    'Перед съёмкой каждого крупного мультфильма художники рисуют тысячи быстрых набросков — раскадровку (storyboard), похожую на комикс.',
    'В комиксах форма «облачка» речи подсказывает интонацию: ровное облачко — спокойная речь, облачко-тучка — мысли, а зигзаг — громкий крик!',
  ],
  video_audio_edit: [
    'В классическом мультфильме сменяется 24 кадра в секунду — за одну минуту видео художник или компьютер собирает 1440 отдельных изображений!',
    'Звуковые эффекты (шаги, ветер, скрип двери) часто записывают отдельно в студии с помощью обычных предметов вроде хрустящего крахмала или шуршащей бумаги.',
  ],
  study_flashcards: [
    'Учёные доказали: если активно вспоминать ответ по карточкам, мозг запоминает материал почти в два раза прочнее, чем при простом перечитывании учебника.',
    'Объяснить сложную тему простыми словами другу или ИИ — один из самых мощных приёмов учёбы (его называют методом Фейнмана).',
  ],
  study_quiz_podcast: [
    'Короткие проверки знаний по 5–7 вопросов сразу после изучения темы закрепляют нейронные связи намного лучше, чем зубрёжка накануне контрольной.',
    'Надёжный учебный ИИ-помощник должен задавать наводящие вопросы, а не просто диктовать готовый ответ к домашке.',
  ],
  scratch_blocks: [
    'Среду Scratch создали исследователи из Массачусетского технологического института (MIT), чтобы дети могли собирать программы как конструктор LEGO!',
    'В Scratch уже создано больше 150 миллионов детских игр, мультфильмов и интерактивных открыток со всего мира.',
  ],
  game_coords_loop: [
    'Игровая сцена в Scratch устроена как математическая сетка координат: центр экрана — это точка (X = 0, Y = 0), а края находятся на отметках ±240 и ±180.',
    'Игровой цикл обновляет положение героев до 30–60 раз в секунду — именно поэтому движение на экране кажется плавным.',
  ],
  ml_dataset: [
    'Название «машинное обучение» означает, что программист не пишет вручную правила для каждого пикселя, а показывает модели тысячи примеров.',
    'В Google Teachable Machine модель обучается прямо в твоём браузере — фото с камеры даже не нужно отправлять на сторонний сервер!',
  ],
  ml_bias_card: [
    'Если учить модель только на фотографиях белых собак, она может не узнать чёрного лабрадора — в науке это называется смещением данных (dataset bias).',
    'В настоящих проектах ИИ инженеры всегда оставляют отдельную «контрольную» группу примеров, которую модель не видела во время обучения.',
  ],
  fact_triangle: [
    'Журналисты и учёные пользуются «правилом двух источников»: важный факт считают надёжным, только если его подтвердили минимум два независимых авторитетных ресурса.',
    'Когда нейросеть уверенно выдумывает несуществующую дату или книгу, специалисты называют это «галлюцинацией ИИ».',
  ],
  charts_infographic: [
    'Человеческий мозг считывает график или диаграмму в десятки раз быстрее, чем таблицу из ста одинаковых чисел.',
    'Всегда смотри на подпись вертикальной оси графика: если шкала начинается не с нуля, маленькая разница может казаться огромной!',
  ],
  smart_sensors: [
    'Умные уличные фонари с датчиками движения и освещённости экономят до 50% электроэнергии, приглушая свет, когда на улице никого нет.',
    'Современные «умные» теплицы сами измеряют влажность почвы и поливают растения ровно столько, сколько им нужно.',
  ],
  city_3d_model: [
    'Архитекторы проверяют будущие школы и парки в 3D-моделях, чтобы заранее увидеть, куда падает тень от зданий и удобно ли проехать коляске.',
    'Три оси в 3D-пространстве называются X (ширина), Y (глубина) и Z (высота) — в Tinkercad ты управляешь всеми тремя прямо мышкой!',
  ],
  html_css_js: [
    'Самая первая веб-страница в истории интернета появилась в 1991 году — на ней был только чёрный текст, синие ссылки и ни одной картинки!',
    'Почти любой сайт в мире строится на одной и той же дружной тройке: HTML (структура), CSS (красота) и JavaScript (действия).',
  ],
  debugging_cycle: [
    'Слово «баг» (bug — «жук») закрепилось в программировании в 1947 году, когда инженеры нашли настоящего мотылька внутри огромного компьютера!',
    'Даже опытные программисты тратят почти половину времени не на написание нового кода, а на поиск и аккуратное исправление мелких ошибок.',
  ],
  chatbot_tree: [
    'Первый в мире текстовый чат-бот ELIZA появился ещё в 1966 году — он работал по простым шаблонам вопросов и уже тогда удивлял собеседников.',
    'Хороший чат-бот всегда предусматривает «запасной выход» (fallback) на случай, если человек напишет опечатку или неожиданный вопрос.',
  ],
  token_shield: [
    'Токен Telegram-бота работает как электронный ключ от квартиры: если случайно показать его на скриншоте, нужно сразу перевыпустить ключ командой /revoke.',
    'Настоящие разработчики хранят все секретные ключи в отдельных скрытых переменных окружения и никогда не загружают их в публичный GitHub.',
  ],
  expo_innovation: [
    'Самые запоминающиеся выступления на технологических выставках длятся 2–3 минуты и всегда включают живой показ работающего прототипа!',
    'Опытные докладчики всегда готовят «План Б» (скриншоты или короткое видео демо), на случай если в зале пропадёт Wi-Fi.',
  ],
};

function buildThinkCheck(lesson: LessonRecord, month: MonthConfig): ThinkCheckSpec {
  const safetySec = lesson.sections.find((s) => s.kind === 'safety');
  const cleanSafety = (safetySec?.body ?? '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .find((l) => l.length > 25 && !l.startsWith('|') && !l.startsWith('#'));

  const thinkQuestionsByMonth: Record<number, string> = {
    1: 'Представь, что ИИ дал тебе очень красивый и уверенный ответ, но в нём есть странная цифра или факт. Как ты поступишь?',
    2: 'Если ИИ придумал целый абзац для твоей книги, кто главный автор и почему важно перечитать и доработать текст самому?',
    3: 'Что произойдёт, если сделать плакат из 8 ярких кислотных цветов и 5 разных шрифтов сразу?',
    4: 'Почему перед публикацией смешного ролика или комикса с участием друзей нужно спросить их согласие?',
    5: 'В чём разница между тем, чтобы попросить ИИ объяснить задачу шаг за шагом, и тем, чтобы просто списать готовый ответ?',
    6: 'Ты нашёл крутую игру в Scratch и хочешь сделать свою версию на её основе. Как поступить честно по отношению к автору?',
    7: 'Почему модель машинного обучения, обученная только на 5 похожих фото при одном свете, подведёт на реальной проверке?',
    8: 'Ты увидел сенсационную новость в одном блоге и потрясающее фото, которое выглядит слишком идеально. Какие два шага проверки сделаешь?',
    9: 'Какая разница между датчиком освещённости на улице и камерой распознавания лиц с точки зрения приватности жителей?',
    10: 'ИИ написал для тебя длинный фрагмент кода. Почему важно сначала прочитать его и проверить в консоли, а не запускать вслепую?',
    11: 'Что нужно сделать немедленно, если секретный токен твоего чат-бота случайно попал на скриншот в общем чате?',
    12: 'Что важнее на защите проекта: пообещать 20 несделанных функций или уверенно показать 1 реально работающий прототип?',
  };

  const thinkChecksByLesson: Record<number, ThinkCheckSpec> = {
    1: {
      question:
        'Представь, что умная колонка или чат-бот уверенно назвали странный факт о твоём любимом животном. Почему нельзя верить ответу на слово и как его проверить?',
      hint: 'ИИ собирает текст из похожих примеров и иногда ошибается. Сверь факт в школьном учебнике или в надёжной детской энциклопедии!',
    },
    2: {
      question:
        'Ты работаешь за общим компьютером в классе и случайно удалил нужную строчку в файле «Заметки», а рядом видишь чужую папку со смешным названием. Что ты сделаешь?',
      hint: 'Нажми Ctrl + Z, чтобы мгновенно вернуть удалённую строку, сохрани свой файл через Ctrl + S, а чужие папки никогда не открывай и не удаляй.',
    },
    3: {
      question:
        'Во время поиска фактов для доклада всплыл яркий баннер: «Вы выиграли новый смартфон! Введите пароль и телефон за 30 секунд!». Какой твой первый шаг?',
      hint: 'Никуда не нажимай и ничего не вводи: закрой подозрительную вкладку крестиком и сразу покажи страницу преподавателю или родителям.',
    },
    4: {
      question:
        'Ты попросил ИИ придумать 4 названия для школьной футбольной команды, а он выдал 12 длинных вариантов и спросил номер твоей школы. Как правильно ответить?',
      hint: 'Номер школы и личные данные писать нельзя! Просто отправь уточняющий промпт: «Оставь ровно 4 коротких весёлых названия».',
    },
    5: {
      question:
        'После подробного промпта из 4 деталей ИИ выдал красивый текст о том, что «пингвины живут на Северном полюсе рядом с белыми медведями». Почему так произошло?',
      hint: 'Это галлюцинация ИИ: даже подробный промпт не отменяет проверку реальных фактов! Пингвины живут в Южном полушарии (в основном в Антарктиде).',
    },
    6: {
      question:
        'Друг прислал в чат «сенсационное фото» фиолетового слона в школьном дворе, но у слона 6 ног, а вывеска школы на фоне состоит из непонятных букв. Что это за картинка и как правильно подписывать свои ИИ-работы?',
      hint: 'Лишние ноги и «каша» вместо букв на фоне выдают сгенерированную ИИ картинку. А свои творческие иллюстрации всегда честно подписывай: «Создано с помощью ИИ».',
    },
    7: {
      question:
        'ИИ предложил тебе описание героя, который почти полностью копирует знаменитого персонажа из мультфильма, а ещё ты захотел дать ему свою настоящую фамилию и номер школы. Что нужно исправить?',
      hint: 'Персонаж должен быть вымышленным и оригинальным: убери личные данные (фамилию и школу) и придумай свои уникальные детали внешности, привычку и историю!',
    },
    8: {
      question:
        'Ты хочешь нарисовать своего персонажа в Gemini и подумываешь загрузить туда фотографию одноклассника, чтобы герой был на него похож. Почему так делать нельзя и как поступить правильно?',
      hint: 'Никогда не загружай в ИИ-сервисы реальные фото себя, родителей или друзей — для создания портрета достаточно подробного текстового описания из анкеты!',
    },
    9: {
      question:
        'Во время долгого чата твой персонаж внезапно «забыл» запрет, выдал ответ на 12 длинных абзацев и предложил решить за тебя всю домашнюю работу. Как вернуть героя в нужный характер?',
      hint: 'В длинной переписке ИИ может «забывать» инструкции: напомни ему короткое правило («Отвечай не длиннее 3 предложений и помогай разобрать только первый шаг!») и всегда проверяй школьные факты.',
    },
  };

  if (thinkChecksByLesson[lesson.id]) {
    return thinkChecksByLesson[lesson.id];
  }

  return {
    question:
      thinkQuestionsByMonth[month.monthNumber] ||
      `Как применить правило безопасности и критического мышления в уроке ${lesson.paddedId}?`,
    hint:
      cleanSafety ||
      `Помни фокус модуля «${month.shortTitle}»: ${month.safetyFocus}`,
  };
}

function buildExpectedResult(
  lesson: LessonRecord,
  month: MonthConfig,
  toolTitle: string,
): ExpectedResultSpec {
  const practiceSec = lesson.sections.find((s) => s.kind === 'practice');
  const body = practiceSec?.body ?? '';
  const resultMatch = body.match(/\*\*Ожидаемый результат:\*\*\s*([^\n]+)/i);
  const checkMatch = body.match(/\*\*Как проверить результат:\*\*\s*([^\n]+)/i);

  const clean = (s: string) =>
    s
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .trim();

  const summary = resultMatch
    ? clean(resultMatch[1])
    : `Готовый практический шаг урока ${lesson.paddedId} для проекта «${month.projectTitle}».`;

  const checkHint = checkMatch
    ? clean(checkMatch[1])
    : 'Сверь получившийся результат с целью урока и убедись, что всё сохранено в твоей рабочей папке.';

  const highlights = [
    `Инструмент: ${toolTitle}`,
    `Папка проекта: ${month.projectFolder}`,
    `Шаг к проекту: «${month.projectTitle}»`,
  ];

  return {
    title: `Что у тебя получится в уроке ${lesson.paddedId}`,
    summary,
    highlights,
    checkHint,
  };
}

export function getLessonVisualBundle(
  lesson: LessonRecord,
  month: MonthConfig,
): LessonVisualBundle {
  const conceptKind = detectConceptKind(lesson);
  const toolKind = detectToolKind(lesson);
  const conceptMeta = CONCEPT_META[conceptKind];
  const toolMeta = TOOL_TITLES[toolKind];
  const comparison = getComparisonForLesson(lesson, conceptKind);
  const heroImage =
    getDedicatedHeroImage(lesson.id) ??
    selectHeroImageForLesson(lesson, month, conceptKind, toolKind);
  const tryItMode = selectTryItMode(lesson, conceptKind, toolKind);
  const factPool = FUN_FACTS_BY_CONCEPT[conceptKind] ?? FUN_FACTS_BY_CONCEPT.ai_everyday;
  const funFact = factPool[lesson.id % factPool.length];
  const thinkCheck = buildThinkCheck(lesson, month);
  const expectedResult = buildExpectedResult(lesson, month, toolMeta.title);

  const shortCleanTitle = lesson.title.replace(/\.$/, '');

  return {
    heroImage,
    heroAlt: `Главная иллюстрация урока ${lesson.paddedId}: ${shortCleanTitle}`,
    heroCaption: `Урок ${lesson.paddedId} · ${shortCleanTitle}. Модуль «${month.title}» — шаг к проекту «${month.projectTitle}».`,
    conceptKind,
    conceptTitle: conceptMeta.title,
    conceptCaption: conceptMeta.caption,
    comparison,
    toolKind,
    toolTitle: toolMeta.title,
    toolCaption: toolMeta.caption,
    toolHighlightPrompt: shortCleanTitle,
    tryItMode,
    funFact,
    thinkCheck,
    expectedResult,
  };
}
