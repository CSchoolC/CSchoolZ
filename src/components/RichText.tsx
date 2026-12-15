import React from "react";

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Safely parses inline <strong> and <em> markup from curriculum strings into React elements
 * without ever using dangerouslySetInnerHTML.
 */
export function RichText({ text, className }: RichTextProps) {
  const tokenRegex = /(<strong>[\s\S]*?<\/strong>|<em>[\s\S]*?<\/em>)/g;
  const parts = text.split(tokenRegex);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith("<strong>") && part.endsWith("</strong>")) {
          const inner = part.slice(8, -9);
          return (
            <strong
              key={idx}
              className="font-semibold text-slate-900 dark:text-slate-100"
            >
              <RichText text={inner} />
            </strong>
          );
        }
        if (part.startsWith("<em>") && part.endsWith("</em>")) {
          const inner = part.slice(4, -5);
          return (
            <em key={idx} className="italic text-slate-800 dark:text-slate-200">
              <RichText text={inner} />
            </em>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}
