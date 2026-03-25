import React, { useState } from "react";
import { Copy, Check, RefreshCw, ThumbsUp, ThumbsDown, Sparkles } from "lucide-react";

function renderContent(content) {
  const lines = content.split("\n");
  const elements = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code block
    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <CodeBlock key={key++} code={codeLines.join("\n")} lang={lang} />
      );
      i++;
      continue;
    }

    // Heading
    if (line.startsWith("**") && line.endsWith("**") && line.length > 4) {
      elements.push(
        <p key={key++} className="font-semibold text-ink-100 mt-3 mb-1">
          {parseInline(line.slice(2, -2))}
        </p>
      );
      i++;
      continue;
    }

    // Numbered list
    if (/^\d+\./.test(line)) {
      const listItems = [];
      while (i < lines.length && /^\d+\./.test(lines[i])) {
        listItems.push(lines[i].replace(/^\d+\.\s*/, ""));
        i++;
      }
      elements.push(
        <ol key={key++} className="list-decimal list-inside space-y-1 my-2 text-ink-200">
          {listItems.map((item, idx) => (
            <li key={idx} className="text-sm leading-relaxed">{parseInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Bullet list
    if (line.startsWith("- ") || line.startsWith("* ")) {
      const listItems = [];
      while (i < lines.length && (lines[i].startsWith("- ") || lines[i].startsWith("* "))) {
        listItems.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={key++} className="space-y-1 my-2 text-ink-200">
          {listItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed">
              <span className="text-nova-400 mt-1.5 shrink-0">◦</span>
              <span>{parseInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Empty line
    if (line.trim() === "") {
      elements.push(<div key={key++} className="h-2" />);
      i++;
      continue;
    }

    // Normal paragraph
    elements.push(
      <p key={key++} className="text-sm leading-relaxed text-ink-200">
        {parseInline(line)}
      </p>
    );
    i++;
  }

  return elements;
}

function parseInline(text) {
  const parts = [];
  const regex = /(\*\*.*?\*\*|\*.*?\*|`.*?`)/g;
  let last = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const raw = match[0];
    if (raw.startsWith("**")) {
      parts.push(<strong key={match.index} className="font-semibold text-ink-100">{raw.slice(2, -2)}</strong>);
    } else if (raw.startsWith("*")) {
      parts.push(<em key={match.index} className="italic text-ink-300">{raw.slice(1, -1)}</em>);
    } else if (raw.startsWith("`")) {
      parts.push(
        <code key={match.index} className="px-1.5 py-0.5 rounded-md bg-ink-800 text-nova-300 font-mono text-xs">
          {raw.slice(1, -1)}
        </code>
      );
    }
    last = match.index + raw.length;
  }

  if (last < text.length) parts.push(text.slice(last));
  return parts.length === 1 && typeof parts[0] === "string" ? parts[0] : parts;
}

function CodeBlock({ code, lang }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 rounded-xl overflow-hidden border border-ink-700/50">
      <div className="flex items-center justify-between px-4 py-2 bg-ink-800/80">
        <span className="text-xs font-mono text-ink-400">{lang || "code"}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-ink-400 hover:text-ink-200 transition-colors"
        >
          {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 bg-ink-950/60 text-sm font-mono text-ink-200 leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function Message({ message, isLast }) {
  const [liked, setLiked] = useState(null);
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-4 message-in ${isUser ? "flex-row-reverse" : ""}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold mt-1
        ${isUser
          ? "bg-gradient-to-br from-purple-500 to-pink-500 text-white"
          : "bg-gradient-to-br from-nova-500 to-purple-600 text-white glow-nova"
        }`}
      >
        {isUser ? "JD" : <Sparkles size={14} />}
      </div>

      {/* Bubble */}
      <div className={`flex flex-col max-w-[85%] md:max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        <div className={`rounded-2xl px-4 py-3 text-sm
          ${isUser
            ? "bg-nova-600/30 border border-nova-500/30 text-ink-100 rounded-tr-sm"
            : "bg-ink-800/50 border border-ink-700/40 rounded-tl-sm"
          }`}
        >
          {isUser ? (
            <p className="text-sm leading-relaxed">{message.content}</p>
          ) : (
            <div>{renderContent(message.content)}</div>
          )}
        </div>

        {/* Actions (assistant only) */}
        {!isUser && (
          <div className="flex items-center gap-1 mt-2 px-1">
            <span className="text-xs text-ink-600 mr-1">{message.timestamp}</span>
            <button
              onClick={() => setLiked(liked === "up" ? null : "up")}
              className={`p-1.5 rounded-lg transition-all ${liked === "up" ? "text-green-400 bg-green-400/10" : "text-ink-600 hover:text-ink-300 hover:bg-ink-800"}`}
            >
              <ThumbsUp size={13} />
            </button>
            <button
              onClick={() => setLiked(liked === "down" ? null : "down")}
              className={`p-1.5 rounded-lg transition-all ${liked === "down" ? "text-red-400 bg-red-400/10" : "text-ink-600 hover:text-ink-300 hover:bg-ink-800"}`}
            >
              <ThumbsDown size={13} />
            </button>
            <button className="p-1.5 rounded-lg text-ink-600 hover:text-ink-300 hover:bg-ink-800 transition-all">
              <RefreshCw size={13} />
            </button>
          </div>
        )}

        {/* User timestamp */}
        {isUser && (
          <span className="text-xs text-ink-600 mt-1 px-1">{message.timestamp}</span>
        )}
      </div>
    </div>
  );
}
