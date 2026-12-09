import { MONTHS_CONFIG, getMonthConfig } from './courseMeta';
import type { LessonRecord, MonthWithLessons } from '../types';
import {
  extractFirstMermaid,
  extractLessonTitle,
  extractShortOutcome,
  parseLessonSections,
  stripMarkdownForSearch,
} from '../utils/markdownParser';

const lessonModules = import.meta.glob<string>('/months/*/lesson-*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const monthReadmeModules = import.meta.glob<string>('/months/*/README.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const curriculumModules = import.meta.glob<string>('/curriculum/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const teacherModules = import.meta.glob<string>('/teacher-materials/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export interface ExtraMarkdownDoc {
  slug: string;
  title: string;
  subtitle: string;
  filePath: string;
  markdown: string;
}

function buildCourseData(): {
  months: MonthWithLessons[];
  lessons: LessonRecord[];
  lessonsById: Map<number, LessonRecord>;
  monthsByNumber: Map<number, MonthWithLessons>;
} {
  const allLessons: LessonRecord[] = [];

  for (const [filePath, rawMarkdown] of Object.entries(lessonModules)) {
    const match = filePath.match(/\/months\/([^/]+)\/lesson-(\d{3})\.md$/);
    if (!match) continue;
    const folder = match[1];
    const id = Number.parseInt(match[2], 10);
    const paddedId = match[2];

    const monthConfig =
      MONTHS_CONFIG.find((m) => m.folder === folder) ??
      getMonthConfig(Math.ceil(id / 12));
    const lessonInMonth = ((id - 1) % 12) + 1;
    const isWow = lessonInMonth === 6 || lessonInMonth === 12;
    const wowIndex: 1 | 2 | null =
      lessonInMonth === 6 ? 1 : lessonInMonth === 12 ? 2 : null;

    const { fullHeading, cleanTitle } = extractLessonTitle(rawMarkdown, id);
    const shortOutcome = extractShortOutcome(rawMarkdown);
    const sections = parseLessonSections(rawMarkdown);
    const searchText = stripMarkdownForSearch(
      `${paddedId} ${cleanTitle} ${monthConfig.title} ${monthConfig.projectTitle} ${rawMarkdown}`,
    );

    allLessons.push({
      id,
      paddedId,
      monthNumber: monthConfig.monthNumber,
      lessonInMonth,
      quarter: monthConfig.quarter,
      isWow,
      wowIndex,
      isOriginalGithub: monthConfig.isOriginalGithub,
      title: cleanTitle,
      fullHeading,
      shortOutcome,
      rawMarkdown,
      sections,
      searchText,
      filePath,
    });
  }

  allLessons.sort((a, b) => a.id - b.id);

  const lessonsById = new Map<number, LessonRecord>();
  for (const lesson of allLessons) {
    lessonsById.set(lesson.id, lesson);
  }

  const months: MonthWithLessons[] = MONTHS_CONFIG.map((config) => {
    const readmeKey = `/months/${config.folder}/README.md`;
    const readmeMarkdown = monthReadmeModules[readmeKey] ?? '';
    const readmeMermaid = extractFirstMermaid(readmeMarkdown);
    const monthLessons = allLessons.filter(
      (l) => l.monthNumber === config.monthNumber,
    );
    return {
      ...config,
      readmeMarkdown,
      readmeMermaid,
      lessons: monthLessons,
    };
  });

  const monthsByNumber = new Map<number, MonthWithLessons>();
  for (const m of months) {
    monthsByNumber.set(m.monthNumber, m);
  }

  return { months, lessons: allLessons, lessonsById, monthsByNumber };
}

const COURSE_DATA = buildCourseData();

export const ALL_MONTHS: MonthWithLessons[] = COURSE_DATA.months;
export const ALL_LESSONS: LessonRecord[] = COURSE_DATA.lessons;

export function getLessonById(id: number): LessonRecord | undefined {
  return COURSE_DATA.lessonsById.get(id);
}

export function getMonthByNumber(monthNumber: number): MonthWithLessons | undefined {
  return COURSE_DATA.monthsByNumber.get(monthNumber);
}

export const CURRICULUM_DOCS: ExtraMarkdownDoc[] = [
  {
    slug: 'annual-roadmap',
    title: 'Годовая дорожная карта',
    subtitle: 'Траектория 4 четвертей, инструменты и фокус безопасности',
    filePath: '/curriculum/annual-roadmap.md',
    markdown: curriculumModules['/curriculum/annual-roadmap.md'] ?? '',
  },
  {
    slug: 'learning-outcomes',
    title: 'Результаты обучения',
    subtitle: 'Компетенции выпускника AI KIDS ACADEMY после 144 уроков',
    filePath: '/curriculum/learning-outcomes.md',
    markdown: curriculumModules['/curriculum/learning-outcomes.md'] ?? '',
  },
  {
    slug: 'all-144-lessons',
    title: 'Полное оглавление 144 тем',
    subtitle: 'Исходный утверждённый учебный план курса',
    filePath: '/curriculum/all-144-lessons.md',
    markdown: curriculumModules['/curriculum/all-144-lessons.md'] ?? '',
  },
].filter((doc) => doc.markdown.length > 0);

const TEACHER_META: Record<string, { title: string; subtitle: string }> = {
  'assessment.md': {
    title: 'Система оценивания и диагностики',
    subtitle: 'Критерии прогресса, формирующее оценивание и обратная связь',
  },
  'project-evaluation.md': {
    title: 'Оценка проектных работ (12 месяцев)',
    subtitle: 'Рубрики для ВАУ-уроков, презентаций и защиты проектов',
  },
  'answer-keys.md': {
    title: 'Ключи и ориентиры для преподавателя',
    subtitle: 'Ответы, методические подсказки и разбор типовых ошибок',
  },
};

export const TEACHER_DOCS: ExtraMarkdownDoc[] = Object.entries(teacherModules)
  .map(([filePath, markdown]) => {
    const fileName = filePath.split('/').pop() ?? filePath;
    const slug = fileName.replace(/\.md$/, '');
    const meta = TEACHER_META[fileName];
    const h1Match = markdown.match(/^#\s+(.+)$/m);
    return {
      slug,
      title: meta?.title ?? (h1Match ? h1Match[1].trim() : slug),
      subtitle: meta?.subtitle ?? 'Методический материал курса AI KIDS ACADEMY',
      filePath,
      markdown,
    };
  })
  .sort((a, b) => a.slug.localeCompare(b.slug));
