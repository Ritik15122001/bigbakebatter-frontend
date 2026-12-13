import { Fragment } from 'react';
import SmartLink from './SmartLink';

/** Inline formatting: `**bold**`, `*italic*` and `[label](href)` links. */
export function InlineLinks({ text }) {
  const parts = [];
  const re = /\*\*(.+?)\*\*|\*(?!\s)([^*]+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m;
  const src = String(text ?? '');
  while ((m = re.exec(src))) {
    if (m.index > last) parts.push(src.slice(last, m.index));
    const [, bold, italic, label, href] = m;
    // Split, not recursion: a shared global regex must not be re-entered mid-loop.
    if (bold) parts.push(<strong key={m.index}>{bold}</strong>);
    else if (italic) parts.push(<em key={m.index}>{italic}</em>);
    else parts.push(<SmartLink key={m.index} to={href}>{label}</SmartLink>);
    last = m.index + m[0].length;
  }
  if (last < src.length) parts.push(src.slice(last));
  return <>{parts}</>;
}

/**
 * Long admin-edited copy. Blank line = new paragraph; "## " heading; "### "
 * smaller heading; "- " bullet list; "1. " numbered list; "> " quote. Single
 * line breaks inside a paragraph read as spaces.
 */
export default function RichText({ text }) {
  const blocks = [];
  let para = [];
  let list = null; // { type: 'ul' | 'ol', items, start }
  const flush = () => {
    if (para.length) blocks.push({ type: 'p', text: para.join(' ') });
    if (list) blocks.push(list);
    para = [];
    list = null;
  };
  for (const raw of String(text ?? '').replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.trim();
    const heading = /^(#{2,3}) +(.*)$/.exec(line);
    const item = /^(?:([-*•])|(\d{1,3})[.)]) +(.*)$/.exec(line);
    if (!line) {
      flush();
    } else if (heading) {
      flush();
      blocks.push({ type: heading[1] === '##' ? 'h3' : 'h4', text: heading[2] });
    } else if (item) {
      const type = item[1] ? 'ul' : 'ol';
      if (para.length || (list && list.type !== type)) flush();
      list ||= { type, items: [], start: Number(item[2]) || 1 };
      list.items.push(item[3]);
    } else if (line.startsWith('> ')) {
      flush();
      blocks.push({ type: 'blockquote', text: line.slice(2) });
    } else {
      if (list) flush();
      para.push(line);
    }
  }
  flush();

  return (
    <>
      {blocks.map(({ type: Tag, text: body, items, start }, i) => (
        <Fragment key={i}>
          {items ? (
            <Tag start={Tag === 'ol' ? start : undefined}>
              {items.map((it, j) => (
                <li key={j}>
                  <InlineLinks text={it} />
                </li>
              ))}
            </Tag>
          ) : (
            <Tag>
              <InlineLinks text={body} />
            </Tag>
          )}
        </Fragment>
      ))}
    </>
  );
}
