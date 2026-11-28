import type { ReactNode } from "react";

// Minimal Portable Text renderer for the block types the Studio allows
// (paragraph, h3, blockquote, bullet lists; bold, italic, links). Kept
// dependency-free: @portabletext/react v8 requires Node ≥ 22.12, which broke
// the Cloudflare build.

type Span = { _key: string; _type: "span"; text: string; marks?: string[] };
type MarkDef = { _key: string; _type: string; href?: string };
export type PortableTextBlock = {
  _key: string;
  _type: string;
  style?: string;
  listItem?: string;
  level?: number;
  markDefs?: MarkDef[];
  children?: Span[];
};

function renderSpan(span: Span, defs: MarkDef[]): ReactNode {
  let node: ReactNode = span.text;
  for (const mark of span.marks ?? []) {
    if (mark === "strong") node = <strong>{node}</strong>;
    else if (mark === "em") node = <em>{node}</em>;
    else {
      const href = defs.find((d) => d._key === mark && d._type === "link")?.href;
      if (href) {
        const external = /^https?:\/\//.test(href);
        node = (
          <a
            href={href}
            className="underline underline-offset-4 hover:text-primary"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {node}
          </a>
        );
      }
    }
  }
  return <span key={span._key}>{node}</span>;
}

// A paragraph ending in a bare source domain ("… lives. pmc.ncbi.nlm.nih.gov")
// shows that domain as a small, muted source note rather than as stray text.
const TRAILING_SOURCE = /\s((?:[a-z0-9-]+\.)+(?:gov|org|edu|com|net|int))\s*$/i;

function splitTrailingSource(block: PortableTextBlock): { block: PortableTextBlock; source?: string } {
  const kids = block.children ?? [];
  const last = kids[kids.length - 1];
  const m = last && !last.marks?.length ? last.text.match(TRAILING_SOURCE) : null;
  if (!m) return { block };
  const trimmed = { ...last, text: last.text.slice(0, m.index) };
  return { block: { ...block, children: [...kids.slice(0, -1), trimmed] }, source: m[1] };
}

function renderBlock(raw: PortableTextBlock): ReactNode {
  const { block, source } = raw.style === "normal" || !raw.style ? splitTrailingSource(raw) : { block: raw };
  const children = (block.children ?? []).map((s) => renderSpan(s, block.markDefs ?? []));
  if (source) {
    children.push(
      <span key="source" className="ml-2 whitespace-nowrap font-mono text-xs text-muted-foreground">
        {source}
      </span>,
    );
  }
  switch (block.style) {
    case "h3":
      return (
        <h3 key={block._key} className="pt-4 font-serif text-2xl leading-tight text-foreground">
          {children}
        </h3>
      );
    case "blockquote":
      return (
        <blockquote
          key={block._key}
          className="border-l-2 border-primary pl-5 font-serif text-xl italic leading-snug text-foreground"
        >
          {children}
        </blockquote>
      );
    default:
      return <p key={block._key}>{children}</p>;
  }
}

export function RichText({ value, className = "" }: { value?: PortableTextBlock[]; className?: string }) {
  if (!value?.length) return null;
  const out: ReactNode[] = [];
  let list: PortableTextBlock[] = [];
  const flush = () => {
    if (!list.length) return;
    out.push(
      <ul key={`ul-${list[0]._key}`} className="space-y-2 pl-5 [list-style:disc]">
        {list.map((b) => (
          <li key={b._key}>{(b.children ?? []).map((s) => renderSpan(s, b.markDefs ?? []))}</li>
        ))}
      </ul>
    );
    list = [];
  };
  for (const block of value) {
    if (block._type !== "block") continue;
    if (block.listItem) list.push(block);
    else {
      flush();
      out.push(renderBlock(block));
    }
  }
  flush();
  return <div className={`space-y-5 ${className}`}>{out}</div>;
}
