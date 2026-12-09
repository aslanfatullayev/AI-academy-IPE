import React, { useMemo } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';

interface MermaidDiagramProps {
  code: string;
  accentHex?: string;
  accentSoft?: string;
  accentBorder?: string;
}

interface ParsedNode {
  id: string;
  label: string;
  shape: 'rect' | 'round' | 'diamond';
  subgraph?: string;
}

interface ParsedEdge {
  from: string;
  to: string;
  label?: string;
  bidirectional?: boolean;
}

interface ParsedSubgraph {
  id: string;
  title: string;
  nodeIds: string[];
}

interface ParsedMindmapNode {
  text: string;
  indent: number;
  children: ParsedMindmapNode[];
}

function cleanLabel(raw: string): string {
  return raw
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .trim();
}

function parseNodeToken(token: string): ParsedNode | null {
  const trimmed = token.trim();
  if (!trimmed) return null;

  // id["label"] or id[label]
  let m = trimmed.match(/^([A-Za-z0-9_]+)\s*\[([\s\S]+)\]$/);
  if (m) {
    return { id: m[1], label: cleanLabel(m[2]), shape: 'rect' };
  }
  // id{"label"} or id{label}
  m = trimmed.match(/^([A-Za-z0-9_]+)\s*\{([\s\S]+)\}$/);
  if (m) {
    return { id: m[1], label: cleanLabel(m[2]), shape: 'diamond' };
  }
  // id(("label")) or id("label") or id(label)
  m = trimmed.match(/^([A-Za-z0-9_]+)\s*\(\(([\s\S]+)\)\)$/);
  if (m) {
    return { id: m[1], label: cleanLabel(m[2]), shape: 'round' };
  }
  m = trimmed.match(/^([A-Za-z0-9_]+)\s*\(([\s\S]+)\)$/);
  if (m) {
    return { id: m[1], label: cleanLabel(m[2]), shape: 'round' };
  }
  // bare id
  m = trimmed.match(/^([A-Za-z0-9_]+)$/);
  if (m) {
    return { id: m[1], label: m[1], shape: 'rect' };
  }
  return null;
}

function parseFlowchart(code: string) {
  const lines = code
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('%%') && !l.startsWith('style ') && !l.startsWith('classDef '));

  let direction: 'LR' | 'TD' = 'LR';
  const header = lines[0] ?? '';
  if (/\b(TD|TB)\b/i.test(header)) {
    direction = 'TD';
  }

  const nodes = new Map<string, ParsedNode>();
  const edges: ParsedEdge[] = [];
  const subgraphs: ParsedSubgraph[] = [];
  let currentSubgraph: ParsedSubgraph | null = null;

  const upsertNode = (node: ParsedNode) => {
    const existing = nodes.get(node.id);
    if (!existing) {
      const nextNode: ParsedNode = {
        ...node,
        subgraph: currentSubgraph?.id,
      };
      nodes.set(node.id, nextNode);
      if (currentSubgraph && !currentSubgraph.nodeIds.includes(node.id)) {
        currentSubgraph.nodeIds.push(node.id);
      }
    } else {
      if (existing.label === existing.id && node.label !== node.id) {
        existing.label = node.label;
        existing.shape = node.shape;
      }
      if (currentSubgraph && !existing.subgraph) {
        existing.subgraph = currentSubgraph.id;
        if (!currentSubgraph.nodeIds.includes(node.id)) {
          currentSubgraph.nodeIds.push(node.id);
        }
      }
    }
  };

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (/^subgraph\b/i.test(line)) {
      const sgMatch = line.match(/^subgraph\s+([A-Za-z0-9_]+)\s*\[([\s\S]+)\]$/i);
      const sgSimple = line.match(/^subgraph\s+(.+)$/i);
      if (sgMatch) {
        currentSubgraph = {
          id: sgMatch[1],
          title: cleanLabel(sgMatch[2]),
          nodeIds: [],
        };
      } else if (sgSimple) {
        const title = cleanLabel(sgSimple[1]);
        currentSubgraph = {
          id: `sg-${subgraphs.length}`,
          title,
          nodeIds: [],
        };
      }
      if (currentSubgraph) subgraphs.push(currentSubgraph);
      continue;
    }

    if (/^end$/i.test(line)) {
      currentSubgraph = null;
      continue;
    }

    // Parse chained edges on a line: A --> B --> C or A -->|label| B or A <-->|label| B
    const edgeRegex = /(<-->|-->|---)\s*(?:\|([^|]+)\|)?\s*/g;
    if (edgeRegex.test(line)) {
      edgeRegex.lastIndex = 0;
      const parts: string[] = [];
      const connectors: { label?: string; bidirectional: boolean }[] = [];
      let lastIdx = 0;
      let match: RegExpExecArray | null;
      while ((match = edgeRegex.exec(line)) !== null) {
        parts.push(line.slice(lastIdx, match.index).trim());
        connectors.push({
          label: match[2] ? cleanLabel(match[2]) : undefined,
          bidirectional: match[1] === '<-->',
        });
        lastIdx = match.index + match[0].length;
      }
      parts.push(line.slice(lastIdx).trim());

      const parsedParts = parts.map(parseNodeToken);
      for (const p of parsedParts) {
        if (p) upsertNode(p);
      }
      for (let j = 0; j < connectors.length; j++) {
        const from = parsedParts[j];
        const to = parsedParts[j + 1];
        if (from && to) {
          edges.push({
            from: from.id,
            to: to.id,
            label: connectors[j].label,
            bidirectional: connectors[j].bidirectional,
          });
        }
      }
      continue;
    }

    const standalone = parseNodeToken(line);
    if (standalone) {
      upsertNode(standalone);
    }
  }

  return { direction, nodes, edges, subgraphs };
}

function parseMindmap(code: string): ParsedMindmapNode | null {
  const rawLines = code
    .split(/\r?\n/)
    .filter((l) => l.trim().length > 0 && !/^\s*mindmap\s*$/i.test(l));
  if (rawLines.length === 0) return null;

  const stack: ParsedMindmapNode[] = [];
  let root: ParsedMindmapNode | null = null;

  for (const raw of rawLines) {
    const indent = raw.search(/\S/);
    const text = raw
      .trim()
      .replace(/^root\s*\(\(([\s\S]+)\)\)$/i, '$1')
      .replace(/^root\s*\(([\s\S]+)\)$/i, '$1')
      .replace(/^[\(\[\{]+|[\)\]\}]+$/g, '')
      .replace(/^["']|["']$/g, '')
      .replace(/<br\s*\/?>/gi, ' ')
      .trim();
    const node: ParsedMindmapNode = { text, indent, children: [] };

    while (stack.length > 0 && stack[stack.length - 1].indent >= indent) {
      stack.pop();
    }
    if (stack.length === 0) {
      root = node;
    } else {
      stack[stack.length - 1].children.push(node);
    }
    stack.push(node);
  }
  return root;
}

function buildLayers(nodes: Map<string, ParsedNode>, edges: ParsedEdge[]): ParsedNode[][] {
  const ids = Array.from(nodes.keys());
  if (ids.length === 0) return [];

  const inDeg = new Map<string, number>();
  const adj = new Map<string, string[]>();
  for (const id of ids) {
    inDeg.set(id, 0);
    adj.set(id, []);
  }
  for (const e of edges) {
    if (!nodes.has(e.from) || !nodes.has(e.to) || e.from === e.to) continue;
    adj.get(e.from)!.push(e.to);
    inDeg.set(e.to, (inDeg.get(e.to) ?? 0) + 1);
  }

  const level = new Map<string, number>();
  const queue: string[] = [];
  for (const id of ids) {
    if ((inDeg.get(id) ?? 0) === 0) {
      level.set(id, 0);
      queue.push(id);
    }
  }
  if (queue.length === 0 && ids.length > 0) {
    level.set(ids[0], 0);
    queue.push(ids[0]);
  }

  const visitedCount = new Map<string, number>();
  let head = 0;
  while (head < queue.length) {
    const u = queue[head++];
    const uLvl = level.get(u) ?? 0;
    for (const v of adj.get(u) ?? []) {
      const seen = (visitedCount.get(v) ?? 0) + 1;
      visitedCount.set(v, seen);
      if (seen > 3) continue; // break cycles cleanly
      const candidate = uLvl + 1;
      if ((level.get(v) ?? -1) < candidate) {
        level.set(v, candidate);
        queue.push(v);
      }
    }
  }

  for (const id of ids) {
    if (!level.has(id)) level.set(id, 0);
  }

  const maxLvl = Math.max(...Array.from(level.values()));
  const layers: ParsedNode[][] = Array.from({ length: maxLvl + 1 }, () => []);
  for (const id of ids) {
    const node = nodes.get(id)!;
    layers[level.get(id) ?? 0].push(node);
  }
  return layers.filter((layer) => layer.length > 0);
}

export const MermaidDiagram: React.FC<MermaidDiagramProps> = ({
  code,
  accentHex = '#2563EB',
  accentSoft = '#EFF6FF',
  accentBorder = '#BFDBFE',
}) => {
  const isMindmap = /^\s*mindmap\b/i.test(code);

  const parsedFlow = useMemo(
    () => (isMindmap ? null : parseFlowchart(code)),
    [code, isMindmap],
  );
  const parsedMindmap = useMemo(
    () => (isMindmap ? parseMindmap(code) : null),
    [code, isMindmap],
  );

  if (isMindmap && parsedMindmap) {
    return (
      <div className="my-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
        <div className="flex flex-col items-center gap-5">
          <div
            className="rounded-xl px-5 py-2.5 text-center font-display text-sm font-bold text-white shadow-sm"
            style={{ backgroundColor: accentHex }}
          >
            {parsedMindmap.text}
          </div>
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {parsedMindmap.children.map((branch, idx) => (
              <div
                key={idx}
                className="rounded-xl border bg-white p-3.5 shadow-2xs"
                style={{ borderColor: accentBorder }}
              >
                <div
                  className="mb-2 text-xs font-bold uppercase tracking-wide"
                  style={{ color: accentHex }}
                >
                  {branch.text}
                </div>
                {branch.children.length > 0 && (
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {branch.children.map((leaf, lIdx) => (
                      <li key={lIdx} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: accentHex }}
                        />
                        <span>{leaf.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!parsedFlow || parsedFlow.nodes.size === 0) {
    return (
      <pre className="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-4 font-mono text-xs text-slate-100">
        {code}
      </pre>
    );
  }

  const { direction, nodes, edges, subgraphs } = parsedFlow;

  // Render grouped subgraphs cleanly when present (e.g., annual roadmap Q1..Q4)
  if (subgraphs.length > 0) {
    return (
      <div className="my-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {subgraphs.map((sg) => {
            const sgNodes = sg.nodeIds
              .map((id) => nodes.get(id))
              .filter((n): n is ParsedNode => Boolean(n));
            return (
              <div
                key={sg.id}
                className="rounded-xl border bg-white p-4 shadow-2xs"
                style={{ borderColor: accentBorder }}
              >
                <div
                  className="mb-3 inline-block rounded-lg px-2.5 py-1 text-xs font-bold"
                  style={{ backgroundColor: accentSoft, color: accentHex }}
                >
                  {sg.title}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {sgNodes.map((node, idx) => (
                    <React.Fragment key={node.id}>
                      <div className="flex-1 min-w-[115px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center text-xs font-semibold leading-snug text-slate-800 whitespace-pre-line">
                        {node.label}
                      </div>
                      {idx < sgNodes.length - 1 && (
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const layers = buildLayers(nodes, edges);
  const edgeLabelByTarget = new Map<string, string[]>();
  for (const e of edges) {
    if (e.label) {
      const list = edgeLabelByTarget.get(e.to) ?? [];
      if (!list.includes(e.label)) list.push(e.label);
      edgeLabelByTarget.set(e.to, list);
    }
  }

  const isHorizontal =
    direction === 'LR' &&
    layers.length <= 6 &&
    layers.every((layer) => layer.length <= 3);

  return (
    <div className="my-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5 overflow-x-auto">
      <div
        className={
          isHorizontal
            ? 'flex flex-col items-stretch gap-3 md:flex-row md:items-center md:justify-between'
            : 'flex flex-col items-center gap-3'
        }
      >
        {layers.map((layer, layerIdx) => (
          <React.Fragment key={layerIdx}>
            <div
              className={
                isHorizontal
                  ? 'flex flex-1 flex-col items-stretch justify-center gap-2.5'
                  : 'flex w-full flex-wrap items-stretch justify-center gap-2.5'
              }
            >
              {layer.map((node) => {
                const incomingLabels = edgeLabelByTarget.get(node.id);
                const isFirst = layerIdx === 0;
                const isLast = layerIdx === layers.length - 1 && layers.length > 1;
                const isDiamond = node.shape === 'diamond';

                return (
                  <div
                    key={node.id}
                    className={`flex flex-col items-center justify-center rounded-xl border px-3.5 py-2.5 text-center transition-colors ${
                      isHorizontal ? 'min-w-[120px]' : 'min-w-[140px] max-w-[260px] flex-1'
                    } ${
                      isDiamond
                        ? 'border-amber-300 bg-amber-50/90 text-amber-950'
                        : isFirst
                          ? 'bg-white text-slate-900 shadow-2xs'
                          : isLast
                            ? 'text-slate-900 shadow-2xs'
                            : 'border-slate-200 bg-white text-slate-800 shadow-2xs'
                    }`}
                    style={
                      isDiamond
                        ? undefined
                        : isFirst
                          ? { borderColor: accentHex, borderWidth: '1.5px' }
                          : isLast
                            ? {
                                backgroundColor: accentSoft,
                                borderColor: accentBorder,
                              }
                            : undefined
                    }
                  >
                    {incomingLabels && incomingLabels.length > 0 && (
                      <span
                        className="mb-1 inline-block rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                        style={{ backgroundColor: accentSoft, color: accentHex }}
                      >
                        {incomingLabels.join(' / ')}
                      </span>
                    )}
                    <div className="text-xs font-semibold leading-snug whitespace-pre-line sm:text-[13px]">
                      {node.label}
                    </div>
                  </div>
                );
              })}
            </div>

            {layerIdx < layers.length - 1 && (
              <div className="flex shrink-0 items-center justify-center text-slate-400">
                {isHorizontal ? (
                  <>
                    <ArrowDown className="h-4 w-4 md:hidden" />
                    <ArrowRight className="hidden h-4 w-4 md:block" />
                  </>
                ) : (
                  <ArrowDown className="h-4 w-4" />
                )}
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
