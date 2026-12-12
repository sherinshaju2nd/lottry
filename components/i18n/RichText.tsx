import { Fragment, type ReactNode } from "react";

/**
 * Light markup for translated strings, so a sentence can keep its bold words and inline links
 * in every language without being split into fragments:
 *   "Pay <b>₹50</b>. See the <claim>claim guide</claim>. Tap {icon}"
 * <b>…</b> renders <strong>, <i>…</i> renders <em>; other tags need a renderer in `tags`.
 * {name} placeholders are replaced with React nodes from `values` (plain-string placeholders
 * are already filled by t()), also inside tags. Tags do not nest. Works in server and client components.
 */
type ChunkRenderer = (children: ReactNode) => ReactNode;

interface RichOptions {
  tags?: Record<string, ChunkRenderer>;
  values?: Record<string, ReactNode>;
}

const DEFAULT_TAGS: Record<string, ChunkRenderer> = {
  b: (chunk) => <strong>{chunk}</strong>,
  i: (chunk) => <em>{chunk}</em>,
};

const TOKEN = /<(\w+)>([\s\S]*?)<\/\1>|\{(\w+)\}/g;
const PLACEHOLDER = /\{(\w+)\}/g;

/** {name} placeholders only (the text inside a tag). */
const fillValues = (text: string, values: Record<string, ReactNode>): ReactNode[] =>
  text.split(PLACEHOLDER).map((part, index) => (index % 2 === 1 ? <Fragment key={index}>{values[part] ?? `{${part}}`}</Fragment> : part));

export const renderRich = (text: string, { tags = {}, values = {} }: RichOptions = {}): ReactNode[] => {
  const renderers = { ...DEFAULT_TAGS, ...tags };
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(TOKEN)) {
    const [whole, tag, chunk = "", valueName] = match;
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(text.slice(cursor, index));
    const children = tag ? fillValues(chunk, values) : null;
    const rendered = tag ? (renderers[tag]?.(children) ?? children) : (values[valueName] ?? whole);
    nodes.push(<Fragment key={`${index}-${tag ?? valueName}`}>{rendered}</Fragment>);
    cursor = index + whole.length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
};
