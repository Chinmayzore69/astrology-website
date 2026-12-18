import type { ReactNode } from "react";

/**
 * Safely formats basic Markdown returned by AI replies into React elements.
 * Never uses dangerouslySetInnerHTML so untrusted AI text cannot inject HTML/JS.
 */
function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return <strong key={idx}>{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      return <em key={idx}>{token.slice(1, -1)}</em>;
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code key={idx} className="formatted-code">
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

export function FormattedText({ text, className = "" }: { text: string; className?: string }) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];
  let listType: "ul" | "ol" | null = null;
  let blockKey = 0;

  const flushList = () => {
    if (!listType || listItems.length === 0) return;
    const key = blockKey++;
    if (listType === "ol") {
      blocks.push(
        <ol key={key} className="formatted-list formatted-ol">
          {listItems.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ol>,
      );
    } else {
      blocks.push(
        <ul key={key} className="formatted-list formatted-ul">
          {listItems.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
    }
    listItems = [];
    listType = null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }
    if (/^-{3,}$/.test(line) || /^\*{3,}$/.test(line)) {
      flushList();
      blocks.push(<hr key={blockKey++} className="formatted-hr" />);
      continue;
    }
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushList();
      const level = headingMatch[1]?.length ?? 2;
      const content = headingMatch[2] ?? "";
      if (level <= 2) {
        blocks.push(
          <h3 key={blockKey++} className="formatted-h2">
            {renderInline(content)}
          </h3>,
        );
      } else {
        blocks.push(
          <h4 key={blockKey++} className="formatted-h3">
            {renderInline(content)}
          </h4>,
        );
      }
      continue;
    }
    const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      if (listType !== "ul") {
        flushList();
        listType = "ul";
      }
      listItems.push(bulletMatch[1] ?? "");
      continue;
    }
    const orderedMatch = line.match(/^\d+[.)]\s+(.+)$/);
    if (orderedMatch) {
      if (listType !== "ol") {
        flushList();
        listType = "ol";
      }
      listItems.push(orderedMatch[1] ?? "");
      continue;
    }
    flushList();
    blocks.push(
      <p key={blockKey++} className="formatted-p">
        {renderInline(line)}
      </p>,
    );
  }
  flushList();

  return <div className={`formatted-text ${className}`}>{blocks}</div>;
}
