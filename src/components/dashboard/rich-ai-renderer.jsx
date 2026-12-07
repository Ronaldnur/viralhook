import React from 'react';
import { Eye, Volume2, Type, Mic, Clock, Sparkles, Film } from 'lucide-react';

/**
 * Parses inline markdown like **bold**, *italic*, `code` into clean JSX
 */
function renderInlineText(text) {
  if (!text) return null;

  // Split text by **bold** or *italic* patterns
  const parts = [];
  // Regex to match **bold** or *italic* or `code`
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const matchedStr = match[0];
    if (matchedStr.startsWith('**') && matchedStr.endsWith('**')) {
      const inner = matchedStr.slice(2, -2);
      // Highlight special script labels
      if (/^(VISUAL|AUDIO|TEKS OVERLAY|NARASI|HOOK|RETENSI|CONTENT|CTA|TEKS):?/i.test(inner)) {
        parts.push(
          <span key={match.index} className="inline-flex items-center gap-1 font-bold text-violet-300 bg-violet-500/15 border border-violet-500/30 px-2 py-0.5 rounded-md text-xs tracking-wide uppercase mr-1.5">
            {inner}
          </span>
        );
      } else {
        parts.push(
          <strong key={match.index} className="font-semibold text-white">
            {inner}
          </strong>
        );
      }
    } else if (matchedStr.startsWith('*') && matchedStr.endsWith('*')) {
      parts.push(
        <em key={match.index} className="italic text-violet-200">
          {matchedStr.slice(1, -1)}
        </em>
      );
    } else if (matchedStr.startsWith('`') && matchedStr.endsWith('`')) {
      parts.push(
        <code key={match.index} className="px-1.5 py-0.5 rounded bg-slate-800 text-fuchsia-300 font-mono text-xs border border-slate-700">
          {matchedStr.slice(1, -1)}
        </code>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export default function RichAiRenderer({ content }) {
  if (!content) return null;

  // Split content by lines to detect headings, horizontal rules, bullets, and script scenes
  const lines = String(content).split('\n');

  return (
    <div className="space-y-3.5 text-sm leading-relaxed text-slate-200">
      {lines.map((rawLine, index) => {
        const line = rawLine.trim();

        // Horizontal Rule ---
        if (line === '---' || line === '***' || line === '___') {
          return (
            <div key={index} className="py-2">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
            </div>
          );
        }

        // Headings (#, ##, ###)
        if (line.startsWith('### ')) {
          return (
            <h4 key={index} className="text-base font-bold text-violet-300 pt-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-400 shrink-0" />
              <span>{renderInlineText(line.slice(4))}</span>
            </h4>
          );
        }
        if (line.startsWith('## ')) {
          return (
            <h3 key={index} className="text-lg font-extrabold text-white pt-3 pb-1 border-b border-slate-800 flex items-center gap-2">
              <Film className="h-5 w-5 text-violet-400 shrink-0" />
              <span>{renderInlineText(line.slice(3))}</span>
            </h3>
          );
        }
        if (line.startsWith('# ')) {
          return (
            <h2 key={index} className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-fuchsia-300 pt-3">
              {renderInlineText(line.slice(2))}
            </h2>
          );
        }

        // Bullet lists (* item or - item)
        if (line.startsWith('* ') || line.startsWith('- ')) {
          return (
            <div key={index} className="flex items-start gap-2.5 pl-2 py-0.5">
              <div className="h-1.5 w-1.5 rounded-full bg-violet-400 mt-2 shrink-0 shadow-sm shadow-violet-400/50" />
              <div className="flex-1 text-slate-300">
                {renderInlineText(line.slice(2))}
              </div>
            </div>
          );
        }

        // Special scene timing header like **(0-3 detik) ...**
        if (line.startsWith('**(') && line.includes('detik)')) {
          return (
            <div key={index} className="mt-4 rounded-xl border border-violet-500/25 bg-violet-950/20 p-3.5 shadow-md">
              <div className="flex items-center gap-2 text-xs font-bold text-violet-300 font-mono mb-1">
                <Clock className="h-3.5 w-3.5 text-violet-400" />
                <span>{renderInlineText(line)}</span>
              </div>
            </div>
          );
        }

        // Empty line
        if (!line) {
          return <div key={index} className="h-1" />;
        }

        // Default paragraph
        return (
          <p key={index} className="text-slate-300 leading-relaxed">
            {renderInlineText(rawLine)}
          </p>
        );
      })}
    </div>
  );
}
