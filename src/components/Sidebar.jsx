import React, { useState } from "react";
import {
  Plus, Search, Pin, MessageSquare, Trash2,
  ChevronDown, Sparkles, Settings, User, X,
} from "lucide-react";

export default function Sidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
  isOpen,
  onClose,
}) {
  const [search, setSearch] = useState("");

  const pinned = conversations.filter(
    (c) => c.pinned && c.title.toLowerCase().includes(search.toLowerCase())
  );
  const recent = conversations.filter(
    (c) => !c.pinned && c.title.toLowerCase().includes(search.toLowerCase())
  );

  const ConversationItem = ({ conv }) => (
    <div
      onClick={() => { onSelect(conv.id); onClose(); }}
      className={`group relative flex items-start gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150
        ${activeId === conv.id
          ? "bg-nova-600/20 border border-nova-500/30"
          : "hover:bg-ink-800/60 border border-transparent"
        }`}
    >
      <MessageSquare
        size={15}
        className={`mt-0.5 shrink-0 ${activeId === conv.id ? "text-nova-400" : "text-ink-500"}`}
      />
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${activeId === conv.id ? "text-ink-50" : "text-ink-200"}`}>
          {conv.title}
        </p>
        <p className="text-xs text-ink-500 truncate mt-0.5">{conv.timestamp}</p>
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); onDelete(conv.id); }}
        className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-red-500/20 hover:text-red-400 text-ink-500 transition-all"
      >
        <Trash2 size={13} />
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-72 z-50 flex flex-col
          bg-ink-900/95 backdrop-blur-xl border-r border-ink-800/60
          transform transition-transform duration-300 ease-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:z-auto`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-5 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-nova-500 to-purple-500 flex items-center justify-center glow-nova">
              <Sparkles size={15} className="text-white" />
            </div>
            <span className="font-semibold text-ink-50 tracking-tight">Nova</span>
            <span className="text-xs px-1.5 py-0.5 rounded-md bg-nova-600/30 text-nova-300 font-medium">AI</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg hover:bg-ink-800 text-ink-400 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* New Chat Button */}
        <div className="px-3 mb-3">
          <button
            onClick={() => { onNew(); onClose(); }}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl
              bg-nova-600 hover:bg-nova-500 text-white font-medium text-sm
              transition-all duration-150 shadow-lg shadow-nova-600/20 active:scale-95"
          >
            <Plus size={16} />
            New conversation
          </button>
        </div>

        {/* Search */}
        <div className="px-3 mb-4">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-ink-800/60 border border-ink-700/40">
            <Search size={14} className="text-ink-500 shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              className="flex-1 bg-transparent text-sm text-ink-200 placeholder-ink-500 outline-none"
            />
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto px-2 space-y-5 scrollbar-hidden">
          {pinned.length > 0 && (
            <div>
              <div className="flex items-center gap-2 px-2 mb-1.5">
                <Pin size={11} className="text-ink-500" />
                <span className="text-xs font-medium text-ink-500 uppercase tracking-widest">Pinned</span>
              </div>
              <div className="space-y-0.5">
                {pinned.map((c) => <ConversationItem key={c.id} conv={c} />)}
              </div>
            </div>
          )}

          {recent.length > 0 && (
            <div>
              <div className="flex items-center gap-2 px-2 mb-1.5">
                <span className="text-xs font-medium text-ink-500 uppercase tracking-widest">Recent</span>
              </div>
              <div className="space-y-0.5">
                {recent.map((c) => <ConversationItem key={c.id} conv={c} />)}
              </div>
            </div>
          )}

          {pinned.length === 0 && recent.length === 0 && (
            <div className="text-center py-10 text-ink-600 text-sm">No conversations found</div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-ink-800/60">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-ink-800/60 transition-colors group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white">
              JD
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-medium text-ink-200">John Doe</p>
              <p className="text-xs text-ink-500">Pro plan</p>
            </div>
            <Settings size={15} className="text-ink-500 group-hover:text-ink-300 transition-colors" />
          </button>
        </div>
      </aside>
    </>
  );
}
