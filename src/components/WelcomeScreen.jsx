import React from "react";
import { Sparkles } from "lucide-react";
import { SUGGESTED_PROMPTS } from "../data/mockData";

export default function WelcomeScreen({ onPromptSelect }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-12 animate-fade-in">
      {/* Logo mark */}
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-nova-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-nova-500/30">
          <Sparkles size={28} className="text-white" />
        </div>
        <div className="absolute -inset-3 rounded-3xl bg-nova-500/10 blur-xl -z-10" />
      </div>

      <h1 className="text-3xl md:text-4xl font-semibold text-ink-50 mb-2 tracking-tight text-center">
        What can I help with?
      </h1>
      <p className="text-ink-500 text-base mb-10 text-center max-w-sm">
        Nova is your AI assistant — ask anything, create anything.
      </p>

      {/* Suggested prompts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
        {SUGGESTED_PROMPTS.map((item, idx) => (
          <button
            key={idx}
            onClick={() => onPromptSelect(item.prompt)}
            className="group flex items-start gap-3 p-4 rounded-2xl glass glass-border
              hover:border-nova-500/30 hover:bg-nova-600/5 transition-all duration-200 text-left
              animate-slide-up"
            style={{ animationDelay: `${idx * 60}ms`, animationFillMode: "both" }}
          >
            <span className="text-xl leading-none mt-0.5 text-nova-400 group-hover:scale-110 transition-transform">
              {item.icon}
            </span>
            <div>
              <p className="text-sm font-medium text-ink-200 mb-0.5">{item.title}</p>
              <p className="text-xs text-ink-500 leading-relaxed">{item.prompt}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
