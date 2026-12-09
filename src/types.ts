export type RouteView =
  | { type: 'home' }
  | { type: 'month'; monthNumber: number }
  | { type: 'lesson'; lessonNumber: number }
  | { type: 'roadmap' }
  | { type: 'teacher' }
  | { type: 'search'; initialQuery?: string };

export interface MonthTheme {
  accentHex: string;
  accentSoft: string;
  accentBorder: string;
  accentText: string;
  accentBgLight: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface MonthConfig {
  monthNumber: number;
  quarter: 1 | 2 | 3 | 4;
  folder: string;
  slug: string;
  title: string;
  shortTitle: string;
  projectTitle: string;
  projectFolder: string;
  summary: string;
  tools: string[];
  safetyFocus: string;
  isOriginalGithub: boolean;
  coverImage: string;
  coverMotif:
    | 'robot'
    | 'storybook'
    | 'design'
    | 'media'
    | 'study'
    | 'game'
    | 'ml'
    | 'detective'
    | 'city'
    | 'code'
    | 'chatbot'
    | 'expo';
  theme: MonthTheme;
}

export type LessonSectionKind =
  | 'goals'
  | 'intro'
  | 'concept'
  | 'example'
  | 'practice'
  | 'creative'
  | 'safety'
  | 'summary'
  | 'other';

export interface ParsedSection {
  id: string;
  rawHeading: string;
  cleanTitle: string;
  kind: LessonSectionKind;
  body: string;
}

export interface LessonRecord {
  id: number;
  paddedId: string;
  monthNumber: number;
  lessonInMonth: number;
  quarter: 1 | 2 | 3 | 4;
  isWow: boolean;
  wowIndex: 1 | 2 | null;
  isOriginalGithub: boolean;
  title: string;
  fullHeading: string;
  shortOutcome: string;
  rawMarkdown: string;
  sections: ParsedSection[];
  searchText: string;
  filePath: string;
}

export interface MonthWithLessons extends MonthConfig {
  readmeMarkdown: string;
  readmeMermaid: string | null;
  lessons: LessonRecord[];
}

export interface ProgressState {
  completedLessons: number[];
  lastVisitedLesson: number | null;
  checkedPracticeSteps: Record<string, boolean>;
}
