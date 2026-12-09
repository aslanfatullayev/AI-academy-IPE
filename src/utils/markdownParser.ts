import type { LessonSectionKind, ParsedSection } from '../types';

export function detectSectionKind(heading: string): LessonSectionKind {
  const normalized = heading.toLowerCase();
  if (normalized.includes('чему научимся')) return 'goals';
  if (normalized.includes('знакомство с темой')) return 'intro';
  if (normalized.includes('разберёмся') || normalized.includes('разберемся')) return 'concept';
  if (normalized.includes('пример из жизни')) return 'example';
  if (normalized.includes('практическая работа')) return 'practice';
  if (normalized.includes('творческое задание')) return 'creative';
  if (normalized.includes('безопасность') || normalized.includes('критическое мышление')) return 'safety';
  if (normalized.includes('итог урока')) return 'summary';
  return 'other';
}

export function stripLeadingEmoji(text: string): string {
  return text
    .replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, '')
    .trim();
}

export function extractLessonTitle(markdown: string, fallbackNumber: number): {
  fullHeading: string;
  cleanTitle: string;
} {
  const lines = markdown.split(/\r?\n/);
  const h1 = lines.find((line) => line.startsWith('# '));
  const fullHeading = h1 ? h1.replace(/^#\s+/, '').trim() : `Урок ${String(fallbackNumber).padStart(3, '0')}`;
  const cleanTitle = fullHeading
    .replace(/^Урок\s+\d+\.\s*/i, '')
    .trim();
  return { fullHeading, cleanTitle: cleanTitle || fullHeading };
}

export function extractShortOutcome(markdown: string): string {
  const summaryMatch = markdown.match(/##\s+[^\n]*Итог урока[^\n]*\n([\s\S]*?)(?=\n---|\n## |$)/i);
  if (summaryMatch) {
    const firstBullet = summaryMatch[1]
      .split(/\r?\n/)
      .map((l) => l.trim())
      .find((l) => l.startsWith('- '));
    if (firstBullet) {
      return firstBullet
        .replace(/^-\s+/, '')
        .replace(/\*\*/g, '')
        .replace(/`/g, '')
        .trim();
    }
  }
  const goalsMatch = markdown.match(/##\s+[^\n]*Чему научимся[^\n]*\n([\s\S]*?)(?=\n## |$)/i);
  if (goalsMatch) {
    const firstBullet = goalsMatch[1]
      .split(/\r?\n/)
      .map((l) => l.trim())
      .find((l) => l.startsWith('- '));
    if (firstBullet) {
      return firstBullet
        .replace(/^-\s+/, '')
        .replace(/\*\*/g, '')
        .replace(/`/g, '')
        .trim();
    }
  }
  return 'Практическое занятие курса AI KIDS ACADEMY';
}

export function extractFirstMermaid(markdown: string): string | null {
  const match = markdown.match(/```mermaid\s*\n([\s\S]*?)```/);
  return match ? match[1].trim() : null;
}

export function parseLessonSections(markdown: string): ParsedSection[] {
  const cleaned = markdown
    .replace(/\n---\s*\n\[←[^\n]*\n?$/, '')
    .trim();

  const lines = cleaned.split(/\r?\n/);
  const sections: ParsedSection[] = [];
  let currentHeading: string | null = null;
  let currentBodyLines: string[] = [];

  const flush = () => {
    if (!currentHeading) return;
    const body = currentBodyLines.join('\n').trim();
    const kind = detectSectionKind(currentHeading);
    sections.push({
      id: `${kind}-${sections.length}`,
      rawHeading: currentHeading,
      cleanTitle: stripLeadingEmoji(currentHeading),
      kind,
      body,
    });
  };

  for (const line of lines) {
    if (line.startsWith('# ')) {
      continue;
    }
    if (line.startsWith('## ')) {
      flush();
      currentHeading = line.replace(/^##\s+/, '').trim();
      currentBodyLines = [];
    } else if (currentHeading !== null) {
      currentBodyLines.push(line);
    }
  }
  flush();

  return sections;
}

export function stripMarkdownForSearch(markdown: string): string {
  return markdown
    .replace(/```mermaid[\s\S]*?```/g, ' ')
    .replace(/[#*`>|_\[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}
