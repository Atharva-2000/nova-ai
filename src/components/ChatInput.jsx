import React, { useRef, useEffect, useState } from "react";
import { Send, StopCircle, Globe, Zap } from "lucide-react";

export default function ChatInput({ value, onChange, onSend, isLoading, onStop }) {
  const textareaRef = useRef(null);
  const [webSearch, setWebSearch] = useState(false);
  const [deepThink, setDeepThink] = useState(false);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isLoading && value.trim()) onSend();
    }
  };

  return (
    <div className="px-3 md:px-6 pb-4 md:pb-6">
      <div className="max-w-3xl mx-auto">
        <div className="relative glass glass-border rounded-2xl shadow-2xl shadow-black/30 transition-all duration-200 focus-within:border-nova-500/40 focus-within:shadow-nova-500/10 focus-within:shadow-2xl">

          {/* Toolbar top */}
          <div className="flex items-center gap-1 px-4 pt-3 pb-1">
            <button
              type="button"
              onClick={() => setWebSearch((prev) => !prev)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-all border ${
                webSearch
                  ? "bg-nova-600/25 text-nova-300 border-nova-500/40"
                  : "text-ink-400 hover:text-ink-200 hover:bg-ink-700/50 border-transparent"
              }`}
            >
              <Globe size={13} />
              <span>Web search</span>
            </button>

            <button
              type="button"
              onClick={() => setDeepThink((prev) => !prev)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-all border ${
                deepThink
                  ? "bg-purple-600/25 text-purple-300 border-purple-500/40"
                  : "text-ink-400 hover:text-ink-200 hover:bg-ink-700/50 border-transparent"
              }`}
            >
              <Zap size={13} />
              <span>Deep think</span>
            </button>
          </div>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Nova anything…"
            rows={1}
            className="w-full resize-none bg-transparent px-4 py-2 text-sm text-ink-100 placeholder-ink-600 outline-none leading-relaxed max-h-48 overflow-y-auto scrollbar-hidden"
          />

          {/* Bottom toolbar */}
          <div className="flex items-center justify-end px-3 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-ink-600 hidden sm:block">
                {value.length > 0 ? `${value.length} chars` : "Shift+Enter for newline"}
              </span>
              {isLoading ? (
                <button
                  onClick={onStop}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm font-medium transition-all"
                >
                  <StopCircle size={15} />
                  Stop
                </button>
              ) : (
                <button
                  onClick={onSend}
                  disabled={!value.trim()}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                    value.trim()
                      ? "bg-nova-600 hover:bg-nova-500 text-white shadow-lg shadow-nova-600/30 active:scale-95"
                      : "bg-ink-800/60 text-ink-600 cursor-not-allowed"
                  }`}
                >
                  <Send size={14} />
                  Send
                </button>
              )}
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-ink-700 mt-2">
          Nova can make mistakes. Verify important information.
        </p>
      </div>
    </div>
  );
}
