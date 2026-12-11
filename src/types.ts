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

export interface QuizResultRecord {
  bestScore: number;
  totalQuestions: number;
  bestPercent: number;
  attempts: number;
  passed: boolean;
  lastCompletedAt: string;
}

export interface ProgressState {
  completedLessons: number[];
  lastVisitedLesson: number | null;
  checkedPracticeSteps: Record<string, boolean>;
  quizResults: Record<number, QuizResultRecord>;
}

export type QuizQuestionType =
  | 'single'
  | 'multiple'
  | 'boolean'
  | 'order'
  | 'visual';

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  prompt: string;
  /** Optional inline visual clue (mini schematic / comparison / code / steps) */
  visualBadge?: string;
  visualCards?: { label: string; value: string; tone?: 'neutral' | 'good' | 'bad' | 'accent' }[];
  /** Options for single, multiple, boolean, visual */
  options?: string[];
  /** Correct option index for single / boolean / visual */
  correctIndex?: number;
  /** Correct option indices for multiple */
  correctIndices?: number[];
  /** Ordered correct sequence for 'order' questions (shuffled deterministically on render) */
  correctOrder?: string[];
  /** Friendly explanation shown strictly AFTER checking answer */
  explanation: string;
  /** Short positive reinforcement shown when correct */
  praise?: string;
}

export type CustomDiagramKind =
  | 'l002_folder_tree'
  | 'l002_classroom_safety'
  | 'l003_browser_anatomy'
  | 'l003_keyword_search'
  | 'l003_url_safety_card'
  | 'l004_three_bricks'
  | 'l004_gemini_rainbow_result'
  | 'l004_privacy_stop'
  | 'l005_four_details'
  | 'l005_hallucination_check'
  | 'l006_five_elements'
  | 'l006_deepfake_check'
  | 'l007_five_parts_mindmap'
  | 'l007_originality_shield'
  | 'l008_refinement_cycle'
  | 'l008_photo_privacy_shield'
  | 'l009_rule_sequence_flow'
  | 'l009_boundaries_shield';

export interface LessonGalleryItem {
  image: string;
  alt: string;
  title: string;
  caption: string;
}

export interface LessonPipelineStep {
  step: number;
  label: string;
  shortDesc: string;
  detail: string;
  example: string;
  accentHex: string;
}

export type LessonStoryBlock =
  | {
      type: 'goals';
      id: string;
      title: string;
      items: string[];
    }
  | {
      type: 'narrative';
      id: string;
      title: string;
      kicker?: string;
      paragraphs: string[];
    }
  | {
      type: 'illustration';
      id: string;
      src: string;
      alt: string;
      caption: string;
      aspect?: '16/9' | '4/3';
    }
  | {
      type: 'customDiagram';
      id: string;
      kind: CustomDiagramKind;
      title: string;
      caption: string;
    }
  | {
      type: 'gallery';
      id: string;
      title?: string;
      subtitle?: string;
      columns?: 2 | 3;
      items: LessonGalleryItem[];
    }
  | {
      type: 'visualComparison';
      id: string;
      title: string;
      intro: string;
      image: string;
      imageAlt: string;
      imageCaption: string;
      leftTitle: string;
      leftSubtitle: string;
      leftItems: string[];
      rightTitle: string;
      rightSubtitle: string;
      rightItems: string[];
    }
  | {
      type: 'pipeline';
      id: string;
      title: string;
      intro: string;
      steps: LessonPipelineStep[];
      caption: string;
    }
  | {
      type: 'tryIt';
      id: string;
      mode: string;
    }
  | {
      type: 'practiceSteps';
      id: string;
      title: string;
      intro: string;
      toolName: string;
      toolNote: string;
      alternativeNote?: string;
      promptToCopy?: string;
      steps: string[];
      checkHint: string;
    }
  | {
      type: 'toolScreenshot';
      id: string;
      kind: string;
      title: string;
      caption: string;
      promptHint: string;
    }
  | {
      type: 'expectedOutcome';
      id: string;
      title: string;
      subtitle: string;
      image?: string;
      imageAlt?: string;
      customDiagramKind?: CustomDiagramKind;
      imageCaption: string;
      checklist: string[];
    }
  | {
      type: 'creative';
      id: string;
      title: string;
      prompt: string;
      bullets?: string[];
      funFact?: string;
    }
  | {
      type: 'safety';
      id: string;
      title: string;
      paragraphs: string[];
      image?: string;
      imageAlt?: string;
      imageCaption?: string;
      customDiagramKind?: CustomDiagramKind;
      ruleHighlight: string;
    }
  | {
      type: 'markdownExtras';
      id: string;
      title?: string;
      subtitle?: string;
      markdown: string;
    }
  | {
      type: 'conceptGraphic';
      id: string;
      kind: string;
      title: string;
      caption: string;
    }
  | {
      type: 'summary';
      id: string;
      title: string;
      items: string[];
    };

export interface RichLessonFlow {
  lessonId: number;
  tocItems: { id: string; label: string }[];
  blocks: LessonStoryBlock[];
}


