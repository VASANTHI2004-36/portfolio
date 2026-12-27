import { Fragment, type ReactNode } from 'react';

interface RichTextProps {
  text: string;
  onCitationClick?: (index: number) => void;
}

/**
 * Safe lightweight inline renderer for **bold** segments and [1] citation tags.
 * Never uses dangerouslySetInnerHTML.
 */
export function RichText({ text, onCitationClick }: RichTextProps) {
  const lines = text.split('\n');

  const renderInline = (line: string, lineKey: string): ReactNode[] => {
    const parts = line.split(/(\*\*[^*]+\*\*|\[\d+\])/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={`${lineKey}-${i}`} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      const citeMatch = part.match(/^\[(\d+)\]$/);
      if (citeMatch) {
        const idx = Number(citeMatch[1]) - 1;
        return (
          <button
            key={`${lineKey}-${i}`}
            type="button"
            onClick={() => onCitationClick?.(idx)}
            className="mx-0.5 inline-flex items-center rounded border border-[#38bdf8]/40 bg-[#38bdf8]/12 px-1 py-0 align-baseline font-mono text-[10px] font-medium text-[#7dd3fc] transition-colors hover:bg-[#38bdf8]/25 hover:text-white"
            title={`Jump to source chunk ${citeMatch[1]}`}
          >
            [{citeMatch[1]}]
          </button>
        );
      }
      return <Fragment key={`${lineKey}-${i}`}>{part}</Fragment>;
    });
  };

  return (
    <div className="space-y-1.5 text-sm leading-relaxed text-slate-200">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith('• ')) {
          return (
            <div key={idx} className="flex gap-2.5 pl-1">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]" />
              <p className="flex-1">{renderInline(trimmed.slice(2), `l-${idx}`)}</p>
            </div>
          );
        }
        return <p key={idx}>{renderInline(trimmed, `l-${idx}`)}</p>;
      })}
    </div>
  );
}
