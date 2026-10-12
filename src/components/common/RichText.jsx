import { Fragment } from 'react';
import SmartLink from './SmartLink';

/** Text with `[label](href)` links turned into real links. */
export function InlineLinks({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m;
  const src = String(text ?? '');
  while ((m = re.exec(src))) {
    if (m.index > last) parts.push(src.slice(last, m.index));
    parts.push(
      <SmartLink key={m.index} to={m[2]}>
        {m[1]}
      </SmartLink>
    );
    last = m.index + m[0].length;
  }
  if (last < src.length) parts.push(src.slice(last));
  return <>{parts}</>;
}

/**
 * Long admin-edited copy: blank line = new paragraph, a line starting "## " is a
 * heading (rendered as <h3>, like the legal pages), lines starting "- " form a
 * bullet list. Single line breaks inside a paragraph read as spaces.
 */
export default function RichText({ text }) {
  const blocks = [];
  const lines = String(text ?? '').replace(/\r\n?/g, '\n').split('\n');
  let para = [];
  let items = [];
  const flushPara = () => {
    if (para.length) blocks.push({ type: 'p', text: para.join(' ') });
    para = [];
  };
  const flushList = () => {
    if (items.length) blocks.push({ type: 'ul', items });
    items = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushPara();
      flushList();
    } else if (line.startsWith('## ')) {
      flushPara();
      flushList();
      blocks.push({ type: 'h', text: line.slice(3).trim() });
    } else if (/^[-*] /.test(line)) {
      flushPara();
      items.push(line.slice(2).trim());
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();

  return (
    <>
      {blocks.map((b, i) => (
        <Fragment key={i}>
          {b.type === 'h' && <h3>{b.text}</h3>}
          {b.type === 'p' && (
            <p>
              <InlineLinks text={b.text} />
            </p>
          )}
          {b.type === 'ul' && (
            <ul>
              {b.items.map((it, j) => (
                <li key={j}>
                  <InlineLinks text={it} />
                </li>
              ))}
            </ul>
          )}
        </Fragment>
      ))}
    </>
  );
}
