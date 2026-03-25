import React, { useState } from "react";
import { Menu, ChevronDown, Sparkles, Check } from "lucide-react";
import { MODELS } from "../data/mockData";

export default function Header({ onMenuClick, activeModel, onModelChange }) {
  const [open, setOpen] = useState(false);
  const current = MODELS.find((m) => m.id === activeModel) || MODELS[0];

  const badgeColors = {
    nova: "bg-nova-600/30 text-nova-300",
    green: "bg-green-500/20 text-green-400",
    yellow: "bg-yellow-500/20 text-yellow-400",
  };

  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-3.5 border-b border-ink-800/50 shrink-0">
      {/* Left: hamburger + logo (mobile) */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl hover:bg-ink-800 text-ink-400 transition-colors"
        >
          <Menu size={20} />
        </button>

        {/* Mobile logo */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-nova-500 to-purple-500 flex items-center justify-center">
            <Sparkles size={13} className="text-white" />
          </div>
          <span className="font-semibold text-ink-100 text-sm">Nova</span>
        </div>
      </div>

      {/* Center: model selector */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl glass glass-border
            hover:border-ink-600/50 transition-all duration-150 group"
        >
          <div className="w-5 h-5 rounded-md bg-gradient-to-br from-nova-500 to-purple-500 flex items-center justify-center">
            <Sparkles size={10} className="text-white" />
          </div>
          <span className="text-sm font-medium text-ink-200">{current.name}</span>
          <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium hidden sm:block ${badgeColors[current.badgeColor]}`}>
            {current.badge}
          </span>
          <ChevronDown
            size={14}
            className={`text-ink-500 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-60 glass glass-border rounded-2xl shadow-2xl shadow-black/50 z-50 overflow-hidden animate-slide-up">
            <div className="p-1.5">
              {MODELS.map((model) => (
                <button
                  key={model.id}
                  onClick={() => { onModelChange(model.id); setOpen(false); }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-ink-700/50 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-nova-500 to-purple-500 flex items-center justify-center">
                      <Sparkles size={10} className="text-white" />
                    </div>
                    <span className="text-sm font-medium text-ink-200">{model.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${badgeColors[model.badgeColor]}`}>
                      {model.badge}
                    </span>
                    {model.id === activeModel && (
                      <Check size={13} className="text-nova-400" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right spacer for balance */}
      <div className="w-20 lg:w-0" />
    </header>
  );
}
