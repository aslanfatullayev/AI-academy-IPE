import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Sparkles } from 'lucide-react';
import { MermaidDiagram } from './MermaidDiagram';

interface MarkdownRendererProps {
  content: string;
  accentHex?: string;
  accentSoft?: string;
  accentBorder?: string;
  sectionStyle?: 'default' | 'cards' | 'chunked';
  interactiveChecklistPrefix?: string;
  checkedSteps?: Record<string, boolean>;
  onToggleStep?: (key: string) => void;
  onNavigateLesson?: (lessonNumber: number) => void;
  onNavigateMonth?: (monthNumber: number) => void;
}

type Block =
  | { type: 'heading'; level: number; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'mermaid'; code: string }
  | { type: 'code'; lang: string; code: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'blockquote'; lines: string[] }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: { main: string; subItems: string[] }[] }
  | { type: 'hr' };

function parseMarkdownBlocks(markdown: string): Block[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code or mermaid block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim().toLowerCase();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      const code = codeLines.join('\n').trim();
      if (lang === 'mermaid') {
        blocks.push({ type: 'mermaid', code });
      } else {
        blocks.push({ type: 'code', lang, code });
      }
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Heading
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      i++;
      continue;
    }

    // Table
    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      /^\s*\|[\s\-:|]+\|\s*$/.test(lines[i + 1])
    ) {
      const parseRow = (rowLine: string) =>
        rowLine
          .trim()
          .replace(/^\||\|$/g, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = parseRow(trimmed);
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', lines: quoteLines });
      continue;
    }

    // Ordered list (with nested bullet items & indented continuation lines)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: { main: string; subItems: string[] }[] = [];
      while (i < lines.length) {
        const cur = lines[i];
        const curTrim = cur.trim();
        if (!curTrim) {
          // peek ahead to see if ordered list continues
          if (i + 1 < lines.length && /^\d+\.\s+/.test(lines[i + 1].trim())) {
            i++;
            continue;
          }
          break;
        }
        const olMatch = curTrim.match(/^\d+\.\s+(.+)$/);
        if (olMatch && !cur.startsWith('   ')) {
          items.push({ main: olMatch[1], subItems: [] });
          i++;
        } else if (
          items.length > 0 &&
          (cur.startsWith('  ') || cur.startsWith('\t'))
        ) {
          const subMatch = curTrim.match(/^[-*]\s+(.+)$/);
          if (subMatch) {
            items[items.length - 1].subItems.push(subMatch[1]);
          } else {
            items[items.length - 1].main += '\n' + curTrim;
          }
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const curTrim = lines[i].trim();
        const ulMatch = curTrim.match(/^[-*]\s+(.+)$/);
        if (ulMatch) {
          items.push(ulMatch[1]);
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (i < lines.length) {
      const curTrim = lines[i].trim();
      if (
        !curTrim ||
        curTrim.startsWith('```') ||
        curTrim.startsWith('#') ||
        curTrim.startsWith('>') ||
        curTrim.startsWith('|') ||
        /^[-*]\s+/.test(curTrim) ||
        /^\d+\.\s+/.test(curTrim) ||
        /^(-{3,}|\*{3,})$/.test(curTrim)
      ) {
        break;
      }
      paraLines.push(curTrim);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
    }
  }

  return blocks;
}

function renderHighlightedLine(line: string, lang: string): React.ReactNode {
  if (!['html', 'css', 'js', 'javascript', 'ts', 'typescript', 'python', 'py', 'json'].includes(lang)) {
    return line;
  }
  const tokens: React.ReactNode[] = [];
  const regex =
    /(\/\/.*$|#.*$|<\/?[a-zA-Z0-9-]+|\/?>|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:const|let|var|function|return|if|else|for|while|def|import|from|class|true|false|null|document|window|console)\b|\b\d+(?:px|rem|%|em)?\b)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;
  while ((m = regex.exec(line)) !== null) {
    if (m.index > last) tokens.push(line.slice(last, m.index));
    const tok = m[0];
    let cls = 'text-slate-100';
    if (tok.startsWith('//') || tok.startsWith('#')) cls = 'text-slate-400 italic';
    else if (tok.startsWith('<') || tok === '>' || tok === '/>') cls = 'text-sky-300 font-semibold';
    else if (tok.startsWith('"') || tok.startsWith("'")) cls = 'text-emerald-300';
    else if (/^\d/.test(tok)) cls = 'text-amber-300';
    else cls = 'text-violet-300 font-semibold';
    tokens.push(
      <span key={idx++} className={cls}>
        {tok}
      </span>,
    );
    last = m.index + tok.length;
  }
  if (last < line.length) tokens.push(line.slice(last));
  return tokens;
}

const CodeBlock: React.FC<{ code: string; lang: string }> = ({ code, lang }) => {
  const [copied, setCopied] = useState(false);
  const isPromptLike = !lang || lang === 'text' || lang === 'prompt' || lang === 'markdown';
  const codeLines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-2xs">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/60 px-4 py-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
          {isPromptLike && <Sparkles className="h-3.5 w-3.5 text-amber-400" />}
          {isPromptLike ? 'Пример промпта / шаблона' : `Код · ${lang.toUpperCase()}`}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              Скопировано
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Копировать
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-slate-100 whitespace-pre-wrap">
        {codeLines.map((line, i) => (
          <div key={i} className="flex gap-3">
            {!isPromptLike && (
              <span className="w-6 shrink-0 select-none text-right text-slate-500 tabular-nums">
                {i + 1}
              </span>
            )}
            <span className="flex-1">{renderHighlightedLine(line, lang)}</span>
          </div>
        ))}
      </pre>
    </div>
  );
};

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
  accentHex = '#2563EB',
  accentSoft = '#EFF6FF',
  accentBorder = '#BFDBFE',
  sectionStyle = 'default',
  interactiveChecklistPrefix,
  checkedSteps,
  onToggleStep,
  onNavigateLesson,
  onNavigateMonth,
}) => {
  const blocks = parseMarkdownBlocks(content);
  let stepCounter = 0;

  const renderInline = (text: string): React.ReactNode[] => {
    const parts: React.ReactNode[] = [];
    // Matches links [label](url), inline code `code`, bold **text**, italic *text*
    const regex =
      /(\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let keyIdx = 0;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }

      if (match[2] !== undefined && match[3] !== undefined) {
        const label = match[2];
        const href = match[3].trim();
        const lessonMatch = href.match(/lesson-(\d{3})\.md$/i);
        const monthMatch = href.match(/months\/(\d{2})-[^/]+\/README\.md$/i);

        if (lessonMatch && onNavigateLesson) {
          const num = Number.parseInt(lessonMatch[1], 10);
          parts.push(
            <button
              key={keyIdx++}
              type="button"
              onClick={() => onNavigateLesson(num)}
              className="font-semibold underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-current"
              style={{ color: accentHex }}
            >
              {label}
            </button>,
          );
        } else if (monthMatch && onNavigateMonth) {
          const mNum = Number.parseInt(monthMatch[1], 10);
          parts.push(
            <button
              key={keyIdx++}
              type="button"
              onClick={() => onNavigateMonth(mNum)}
              className="font-semibold underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-current"
              style={{ color: accentHex }}
            >
              {label}
            </button>,
          );
        } else if (/^https?:\/\//i.test(href)) {
          parts.push(
            <a
              key={keyIdx++}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold underline decoration-slate-300 underline-offset-4 hover:decoration-current"
              style={{ color: accentHex }}
            >
              {label}
              <ExternalLink className="h-3 w-3" />
            </a>,
          );
        } else {
          parts.push(
            <span key={keyIdx++} className="font-semibold text-slate-800">
              {label}
            </span>,
          );
        }
      } else if (match[4] !== undefined) {
        parts.push(
          <code
            key={keyIdx++}
            className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[0.88em] text-slate-800"
          >
            {match[4]}
          </code>,
        );
      } else if (match[5] !== undefined) {
        parts.push(
          <strong key={keyIdx++} className="font-semibold text-slate-900">
            {renderInline(match[5])}
          </strong>,
        );
      } else if (match[6] !== undefined) {
        parts.push(
          <em key={keyIdx++} className="italic text-slate-700">
            {renderInline(match[6])}
          </em>,
        );
      }

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts;
  };

  return (
    <div className="space-y-4 text-[15px] leading-relaxed text-slate-700 sm:text-base">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'heading': {
            if (block.level === 1) {
              return (
                <h1
                  key={idx}
                  className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
                >
                  {renderInline(block.text)}
                </h1>
              );
            }
            if (block.level === 2) {
              return (
                <h2
                  key={idx}
                  className="mt-6 border-b border-slate-200 pb-2 font-display text-xl font-bold text-slate-900"
                >
                  {renderInline(block.text)}
                </h2>
              );
            }
            return (
              <h3
                key={idx}
                className="mt-4 font-display text-base font-bold text-slate-900 sm:text-lg"
              >
                {renderInline(block.text)}
              </h3>
            );
          }

          case 'paragraph':
            if (sectionStyle === 'chunked') {
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3.5 leading-7 text-slate-700"
                >
                  {renderInline(block.text)}
                </div>
              );
            }
            return (
              <p key={idx} className="leading-7 text-slate-700">
                {renderInline(block.text)}
              </p>
            );

          case 'mermaid':
            return (
              <MermaidDiagram
                key={idx}
                code={block.code}
                accentHex={accentHex}
                accentSoft={accentSoft}
                accentBorder={accentBorder}
              />
            );

          case 'code':
            return <CodeBlock key={idx} code={block.code} lang={block.lang} />;

          case 'hr':
            return <hr key={idx} className="my-6 border-slate-200" />;

          case 'blockquote':
            return (
              <blockquote
                key={idx}
                className="my-4 rounded-r-xl border-l-4 px-4 py-3 text-slate-800"
                style={{
                  borderLeftColor: accentHex,
                  backgroundColor: accentSoft,
                }}
              >
                {block.lines.map((l, lIdx) => (
                  <p key={lIdx} className="leading-relaxed">
                    {renderInline(l)}
                  </p>
                ))}
              </blockquote>
            );

          case 'table':
            return (
              <div
                key={idx}
                className="my-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs"
              >
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      {block.headers.map((h, hIdx) => (
                        <th
                          key={hIdx}
                          className="px-4 py-3 font-display text-xs font-bold uppercase tracking-wider text-slate-700"
                        >
                          {renderInline(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {block.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="transition-colors hover:bg-slate-50/70"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className="px-4 py-3 align-top text-slate-700 leading-relaxed"
                          >
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'ul':
            if (sectionStyle === 'cards') {
              return (
                <ul key={idx} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {block.items.map((item, iIdx) => (
                    <li
                      key={iIdx}
                      className="flex flex-col gap-2 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs"
                    >
                      <span
                        className="inline-flex h-6 w-6 items-center justify-center rounded-lg font-mono text-xs font-bold text-white"
                        style={{ backgroundColor: accentHex }}
                      >
                        {iIdx + 1}
                      </span>
                      <span className="text-sm leading-relaxed text-slate-700">
                        {renderInline(item)}
                      </span>
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <ul key={idx} className="space-y-2.5 pl-1">
                {block.items.map((item, iIdx) => (
                  <li key={iIdx} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: accentHex }}
                    />
                    <span className="flex-1 leading-7">{renderInline(item)}</span>
                  </li>
                ))}
              </ul>
            );

          case 'ol':
            return (
              <ol key={idx} className="space-y-3.5 pl-0">
                {block.items.map((item, iIdx) => {
                  const mainLines = item.main.split('\n');
                  return (
                    <li
                      key={iIdx}
                      className="rounded-xl border border-slate-200/80 bg-white/80 p-3.5"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white"
                          style={{ backgroundColor: accentHex }}
                        >
                          {iIdx + 1}
                        </span>
                        <div className="flex-1 space-y-1.5">
                          {mainLines.map((ml, mlIdx) => (
                            <p
                              key={mlIdx}
                              className={
                                mlIdx === 0
                                  ? 'leading-relaxed text-slate-800'
                                  : 'text-sm leading-relaxed text-slate-600'
                              }
                            >
                              {renderInline(ml)}
                            </p>
                          ))}

                          {item.subItems.length > 0 && (
                            <ul className="mt-2.5 space-y-2 pt-1">
                              {item.subItems.map((sub, sIdx) => {
                                const checkKey = interactiveChecklistPrefix
                                  ? `${interactiveChecklistPrefix}-step-${stepCounter++}`
                                  : null;
                                const isChecked = Boolean(
                                  checkKey && checkedSteps?.[checkKey],
                                );

                                if (checkKey && onToggleStep) {
                                  return (
                                    <li key={sIdx}>
                                      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2.5 transition-colors hover:border-slate-300 hover:bg-slate-50">
                                        <input
                                          type="checkbox"
                                          checked={isChecked}
                                          onChange={() => onToggleStep(checkKey)}
                                          className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-blue-600"
                                        />
                                        <span
                                          className={`text-sm leading-relaxed transition-colors ${
                                            isChecked
                                              ? 'text-slate-400 line-through'
                                              : 'text-slate-700'
                                          }`}
                                        >
                                          {renderInline(sub)}
                                        </span>
                                      </label>
                                    </li>
                                  );
                                }

                                return (
                                  <li
                                    key={sIdx}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                                  >
                                    <span
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                      style={{ backgroundColor: accentHex }}
                                    />
                                    <span>{renderInline(sub)}</span>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            );

          default:
            return null;
        }
      })}
    </div>
  );
};
