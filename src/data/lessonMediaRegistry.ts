import heroLabImg from '../assets/images/hero_academy_lab_1796814328496.jpg';
import l001AiBrainHelper from '../assets/images/l001_ai_brain_helper_1796983171415.jpg';
import l001FacePhotoCamera from '../assets/images/l001_face_photo_camera_1796983209338.jpg';
import l001GeminiResultNotebook from '../assets/images/l001_gemini_result_notebook_1796983177761.jpg';
import l001ProgramVsAi from '../assets/images/l001_program_vs_ai_1796983172628.jpg';
import l001VideoRecsNav from '../assets/images/l001_video_recs_nav_1796983168932.jpg';
import l001VoiceAssistant from '../assets/images/l001_voice_assistant_1796983216614.jpg';
import l002ComputerHero from '../assets/images/lesson_computer_basics_1796979927819.jpg';
import l002DesktopFolders from '../assets/images/l002_desktop_folders_1796985189576.jpg';
import l002KeyboardShortcuts from '../assets/images/l002_keyboard_shortcuts_1796985164929.jpg';
import l002MouseButtons from '../assets/images/l002_mouse_buttons_1796985255013.jpg';
import l003BrowserHero from '../assets/images/l003_browser_hero_1796985218855.jpg';
import l003SafeVsPhishing from '../assets/images/l003_safe_vs_phishing_1796985476733.jpg';
import l003TabsSearch from '../assets/images/l003_tabs_search_1796985241693.jpg';
import l004ChefPromptHero from '../assets/images/l004_chef_prompt_hero_1796991041889.jpg';
import l004ThreeBricksMars from '../assets/images/l004_three_bricks_mars_1796991042116.jpg';
import l005HouseVsTreehouse from '../assets/images/l005_house_vs_treehouse_1796991041741.jpg';
import l005SandwichBeforeAfter from '../assets/images/l005_sandwich_before_after_1796991066830.jpg';
import l006CatMoonHero from '../assets/images/lesson_prompt_cat_moon_1796979867918.jpg';
import l006HedgehogMushroom3d from '../assets/images/l006_hedgehog_mushroom_3d_1796991042495.jpg';
import l006StyleBattleGrid from '../assets/images/l006_style_battle_grid_1796991068975.jpg';
import l007CharacterLabHero from '../assets/images/l007_character_lab_hero_1796991825630.jpg';
import l007FivePartsBlueprint from '../assets/images/l007_five_parts_blueprint_1796991823604.jpg';
import l007CharacterDossierOutcome from '../assets/images/l007_character_dossier_outcome_1796991825921.jpg';
import l008PortraitStudioHero from '../assets/images/l008_portrait_studio_hero_1796991829088.jpg';
import l008RefinementLoopV1V2 from '../assets/images/l008_refinement_loop_v1_v2_1796991827228.jpg';
import l008OwletPortraitFinal from '../assets/images/l008_owlet_portrait_final_1796991858379.jpg';
import l009RoleRulesHero from '../assets/images/l009_role_rules_hero_1796991857147.jpg';
import l009RuleFilterDialogue from '../assets/images/l009_rule_filter_dialogue_1796991860124.jpg';
import l009CharacterChatOutcome from '../assets/images/l009_character_chat_outcome_1796991858922.jpg';
import aiSafetyShieldImg from '../assets/images/lesson_ai_safety_shield_1796979927715.jpg';

export interface DedicatedAssetEntry {
  logicalPath: string;
  src: string;
  role: string;
  topic: string;
}

export interface LessonMediaManifest {
  lessonId: number;
  folder: string;
  hero: DedicatedAssetEntry;
  inlineAssets: DedicatedAssetEntry[];
  bespokeDiagramCount: number;
}

/**
 * Strict Per-Lesson Dedicated Asset Registry.
 * Every image file registered here belongs EXCLUSIVELY to a single lesson
 * and must NEVER be reused in any other lesson.
 */
export const DEDICATED_LESSON_MEDIA: Record<number, LessonMediaManifest> = {
  1: {
    lessonId: 1,
    folder: 'assets/month-01/lesson-001',
    hero: {
      logicalPath: 'assets/month-01/lesson-001/hero.jpg',
      src: heroLabImg,
      role: 'Главная иллюстрация',
      topic: 'Детская лаборатория ИИ и знакомство с умными технологиями',
    },
    inlineAssets: [
      {
        logicalPath: 'assets/month-01/lesson-001/ai-helper.jpg',
        src: l001AiBrainHelper,
        role: 'Объяснение понятия ИИ',
        topic: 'Умный помощник распознаёт фото и отвечает на вопросы',
      },
      {
        logicalPath: 'assets/month-01/lesson-001/voice-assistant.jpg',
        src: l001VoiceAssistant,
        role: 'Галерея: пример 1',
        topic: 'Голосовой помощник и умная колонка',
      },
      {
        logicalPath: 'assets/month-01/lesson-001/video-recs-nav.jpg',
        src: l001VideoRecsNav,
        role: 'Галерея: пример 2',
        topic: 'Рекомендации видео и умный навигатор',
      },
      {
        logicalPath: 'assets/month-01/lesson-001/face-camera.jpg',
        src: l001FacePhotoCamera,
        role: 'Галерея: пример 3',
        topic: 'Умная камера и распознавание лиц',
      },
      {
        logicalPath: 'assets/month-01/lesson-001/program-vs-ai.jpg',
        src: l001ProgramVsAi,
        role: 'Визуальное сравнение',
        topic: 'Обычная программа (калькулятор) против ИИ (нейросеть)',
      },
      {
        logicalPath: 'assets/month-01/lesson-001/practice-result.jpg',
        src: l001GeminiResultNotebook,
        role: 'Ожидаемый результат практики',
        topic: 'Первый вопрос в Gemini и список «ИИ вокруг меня» в тетради',
      },
      {
        logicalPath: 'assets/month-01/lesson-001/safety-shield.jpg',
        src: aiSafetyShieldImg,
        role: 'Безопасность и проверка ответов',
        topic: 'Проверка фактов и критическое мышление',
      },
    ],
    bespokeDiagramCount: 1,
  },
  2: {
    lessonId: 2,
    folder: 'assets/month-01/lesson-002',
    hero: {
      logicalPath: 'assets/month-01/lesson-002/hero.jpg',
      src: l002ComputerHero,
      role: 'Главная иллюстрация',
      topic: 'Рабочее место за компьютером: монитор, клавиатура, мышь и папки',
    },
    inlineAssets: [
      {
        logicalPath: 'assets/month-01/lesson-002/mouse-buttons.jpg',
        src: l002MouseButtons,
        role: 'Объяснение: компьютерная мышь',
        topic: 'Левая кнопка, правая кнопка и колёсико прокрутки',
      },
      {
        logicalPath: 'assets/month-01/lesson-002/keyboard-shortcuts.jpg',
        src: l002KeyboardShortcuts,
        role: 'Объяснение: клавиатура и сочетания клавиш',
        topic: 'Цветовая карта клавиш Ctrl+C, Ctrl+V, Ctrl+Z, Shift и Enter',
      },
      {
        logicalPath: 'assets/month-01/lesson-002/desktop-folders.jpg',
        src: l002DesktopFolders,
        role: 'Рабочий стол и результат практики',
        topic: 'Порядок в папках на рабочем столе и файл «Заметки» в Блокноте',
      },
    ],
    bespokeDiagramCount: 3,
  },
  3: {
    lessonId: 3,
    folder: 'assets/month-01/lesson-003',
    hero: {
      logicalPath: 'assets/month-01/lesson-003/hero.jpg',
      src: l003BrowserHero,
      role: 'Главная иллюстрация',
      topic: 'Интернет как библиотека мира и окно браузера с вкладками и замком',
    },
    inlineAssets: [
      {
        logicalPath: 'assets/month-01/lesson-003/tabs-search.jpg',
        src: l003TabsSearch,
        role: 'Поиск и две вкладки (практика)',
        topic: 'Поиск фактов про осьминога и Юпитер в двух открытых вкладках браузера',
      },
      {
        logicalPath: 'assets/month-01/lesson-003/safe-vs-phishing.jpg',
        src: l003SafeVsPhishing,
        role: 'Сравнение: безопасный сайт и опасные ссылки',
        topic: 'Надёжный сайт с HTTPS-замком против фейковых призов и фишинга',
      },
    ],
    bespokeDiagramCount: 3,
  },
  4: {
    lessonId: 4,
    folder: 'assets/month-01/lesson-004',
    hero: {
      logicalPath: 'assets/month-01/lesson-004/hero.jpg',
      src: l004ChefPromptHero,
      role: 'Главная иллюстрация',
      topic: 'Робот-повар: короткая команда «Еда!» против точного рецепта-промпта',
    },
    inlineAssets: [
      {
        logicalPath: 'assets/month-01/lesson-004/three-bricks-mars.jpg',
        src: l004ThreeBricksMars,
        role: 'Объяснение: формула 3 кирпичиков промпта',
        topic: 'Действие + Тема + Условие создают точный рассказ о Марсе',
      },
    ],
    bespokeDiagramCount: 3,
  },
  5: {
    lessonId: 5,
    folder: 'assets/month-01/lesson-005',
    hero: {
      logicalPath: 'assets/month-01/lesson-005/hero.jpg',
      src: l005HouseVsTreehouse,
      role: 'Главная иллюстрация',
      topic: 'Сравнение «Нарисуй дом» против уютного осеннего домика на дереве с фонариками',
    },
    inlineAssets: [
      {
        logicalPath: 'assets/month-01/lesson-005/sandwich-before-after.jpg',
        src: l005SandwichBeforeAfter,
        role: 'Практика «До и После»',
        topic: 'Обычный бутерброд по короткому запросу против весёлого бутерброда-медвежонка',
      },
    ],
    bespokeDiagramCount: 2,
  },
  6: {
    lessonId: 6,
    folder: 'assets/month-01/lesson-006',
    hero: {
      logicalPath: 'assets/month-01/lesson-006/hero.jpg',
      src: l006CatMoonHero,
      role: 'Главная иллюстрация (ВАУ-урок №1)',
      topic: 'Рыжий кот-космонавт на Луне — пример магии точного промпта',
    },
    inlineAssets: [
      {
        logicalPath: 'assets/month-01/lesson-006/style-battle-grid.jpg',
        src: l006StyleBattleGrid,
        role: 'Сравнение 4 художественных стилей',
        topic: 'Робот поливает светящийся цветок под куполом на звёздной планете: 3D-мультфильм, акварель, пиксель-арт и бумажный коллаж',
      },
      {
        logicalPath: 'assets/month-01/lesson-006/hedgehog-mushroom-3d.jpg',
        src: l006HedgehogMushroom3d,
        role: 'Ожидаемый результат практики',
        topic: 'Милый ёжик в очках учёного читает светящуюся книгу на мухоморе в 3D-стиле',
      },
    ],
    bespokeDiagramCount: 2,
  },
  7: {
    lessonId: 7,
    folder: 'assets/month-01/lesson-007',
    hero: {
      logicalPath: 'assets/month-01/lesson-007/hero.jpg',
      src: l007CharacterLabHero,
      role: 'Главная иллюстрация',
      topic: 'Студия создания ИИ-персонажей: совёнок-робот, облачный дракончик и лисёнок-астроном над блокнотом автора',
    },
    inlineAssets: [
      {
        logicalPath: 'assets/month-01/lesson-007/five-parts-blueprint.jpg',
        src: l007FivePartsBlueprint,
        role: 'Объяснение: 5 главных частей персонажа',
        topic: 'Схема пяти медальонов вокруг героя: имя, внешность, характер, способность и история',
      },
      {
        logicalPath: 'assets/month-01/lesson-007/character-dossier.jpg',
        src: l007CharacterDossierOutcome,
        role: 'Ожидаемый результат практики',
        topic: 'Заполненная анкета персонажа с палитрой цветов и отметкой готовности на рабочем столе',
      },
    ],
    bespokeDiagramCount: 2,
  },
  8: {
    lessonId: 8,
    folder: 'assets/month-01/lesson-008',
    hero: {
      logicalPath: 'assets/month-01/lesson-008/hero.jpg',
      src: l008PortraitStudioHero,
      role: 'Главная иллюстрация',
      topic: 'Совёнок-робот Бип оживает и сходит с экрана графического планшета в цифровой студии',
    },
    inlineAssets: [
      {
        logicalPath: 'assets/month-01/lesson-008/refinement-v1-v2.jpg',
        src: l008RefinementLoopV1V2,
        role: 'Сравнение: черновик v1 против уточнённого портрета v2',
        topic: 'Круг улучшений: серый набросок слева превращается в яркого совёнка с жёлтым шарфом в библиотеке будущего справа',
      },
      {
        logicalPath: 'assets/month-01/lesson-008/owlet-portrait-final.jpg',
        src: l008OwletPortraitFinal,
        role: 'Ожидаемый результат практики',
        topic: 'Готовый чёткий портрет совёнка-робота Бипа с рюкзаком книг, очками и светящейся звездой',
      },
    ],
    bespokeDiagramCount: 2,
  },
  9: {
    lessonId: 9,
    folder: 'assets/month-01/lesson-009',
    hero: {
      logicalPath: 'assets/month-01/lesson-009/hero.jpg',
      src: l009RoleRulesHero,
      role: 'Главная иллюстрация',
      topic: 'Школьник общается с совёнком-роботом над книгой правил со щитом «ВСЕГДА» и знаком «НИКОГДА»',
    },
    inlineAssets: [
      {
        logicalPath: 'assets/month-01/lesson-009/rule-filter-dialogue.jpg',
        src: l009RuleFilterDialogue,
        role: 'Объяснение: как ролевой промпт управляет диалогом',
        topic: 'Совёнок вежливо останавливает списывание домашки и предлагает вместе разобрать первый шаг задания',
      },
      {
        logicalPath: 'assets/month-01/lesson-009/character-chat-outcome.jpg',
        src: l009CharacterChatOutcome,
        role: 'Ожидаемый результат практики',
        topic: 'Успешный тестовый диалог с персонажем на ноутбуке и тетрадь с 4 выполненными блоками правил',
      },
    ],
    bespokeDiagramCount: 2,
  },
};

export const EXCLUSIVE_LESSON_ASSETS = {
  l001: {
    hero: heroLabImg,
    aiHelper: l001AiBrainHelper,
    voice: l001VoiceAssistant,
    recsNav: l001VideoRecsNav,
    camera: l001FacePhotoCamera,
    programVsAi: l001ProgramVsAi,
    notebook: l001GeminiResultNotebook,
    safetyShield: aiSafetyShieldImg,
  },
  l002: {
    hero: l002ComputerHero,
    mouse: l002MouseButtons,
    keyboard: l002KeyboardShortcuts,
    desktopFolders: l002DesktopFolders,
  },
  l003: {
    hero: l003BrowserHero,
    tabsSearch: l003TabsSearch,
    safeVsPhishing: l003SafeVsPhishing,
  },
  l004: {
    hero: l004ChefPromptHero,
    threeBricksMars: l004ThreeBricksMars,
  },
  l005: {
    hero: l005HouseVsTreehouse,
    sandwichBeforeAfter: l005SandwichBeforeAfter,
  },
  l006: {
    hero: l006CatMoonHero,
    styleBattleGrid: l006StyleBattleGrid,
    hedgehogMushroom3d: l006HedgehogMushroom3d,
  },
  l007: {
    hero: l007CharacterLabHero,
    fivePartsBlueprint: l007FivePartsBlueprint,
    dossierOutcome: l007CharacterDossierOutcome,
  },
  l008: {
    hero: l008PortraitStudioHero,
    refinementV1V2: l008RefinementLoopV1V2,
    owletFinal: l008OwletPortraitFinal,
  },
  l009: {
    hero: l009RoleRulesHero,
    ruleFilterDialogue: l009RuleFilterDialogue,
    chatOutcome: l009CharacterChatOutcome,
  },
} as const;

export function getDedicatedHeroImage(lessonId: number): string | undefined {
  return DEDICATED_LESSON_MEDIA[lessonId]?.hero.src;
}
