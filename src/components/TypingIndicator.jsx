import React from "react";
import { Sparkles } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="flex gap-4 message-in">
      <div className="w-8 h-8 rounded-xl shrink-0 flex items-center justify-center
        bg-gradient-to-br from-nova-500 to-purple-600 text-white glow-nova mt-1">
        <Sparkles size={14} />
      </div>
      <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-tl-sm
        bg-ink-800/50 border border-ink-700/40">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </div>
    </div>
  );
}
