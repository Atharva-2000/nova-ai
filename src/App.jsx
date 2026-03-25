import React, { useState, useRef, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Message from "./components/Message";
import ChatInput from "./components/ChatInput";
import WelcomeScreen from "./components/WelcomeScreen";
import TypingIndicator from "./components/TypingIndicator";
import { INITIAL_CONVERSATIONS } from "./data/mockData";

// Simulated AI responses
const MOCK_RESPONSES = [
  "That's a great question! Let me think through this carefully.\n\nBased on what you've shared, there are a few key considerations:\n\n1. **Context matters** — the best approach depends on your specific situation\n2. **Start simple** — often the straightforward solution is the right one\n3. **Iterate** — you can always refine as you learn more\n\nWould you like me to go deeper on any of these points?",
  "Absolutely! Here's a concise breakdown:\n\n**The core idea** is quite elegant once you understand it. Think of it like building blocks — each piece serves a specific purpose and they all fit together.\n\nThe key steps are:\n- Define your goal clearly\n- Break it into smaller parts\n- Tackle each part systematically\n\nThis approach works for everything from coding to creative projects. What aspect would you like to explore further?",
  "Great point! I'd approach this in two phases:\n\n**Phase 1 — Research & Planning**\n```\n1. Gather requirements\n2. Identify constraints  \n3. Sketch a solution\n```\n\n**Phase 2 — Execution**\nOnce you have a clear picture, execution becomes much smoother. The devil is always in the details, so document your decisions as you go.\n\nIs there a specific challenge you're running into?",
  "Interesting! This touches on something I find fascinating. The short answer is: *it depends* — but here's a framework to think about it:\n\n- **If speed matters most** → choose the pragmatic path\n- **If quality matters most** → invest in the thorough approach  \n- **If both matter** → find the 80/20 — 20% of effort for 80% of value\n\nMost experienced practitioners find that the middle ground usually wins. Does that help frame your decision?",
];

let responseIndex = 0;
function getNextResponse() {
  const r = MOCK_RESPONSES[responseIndex % MOCK_RESPONSES.length];
  responseIndex++;
  return r;
}

export default function App() {
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState("1");
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeModel, setActiveModel] = useState("nova-ultra");
  const messagesEndRef = useRef(null);

  const activeConversation = conversations.find((c) => c.id === activeId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages, isLoading]);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: `m-${Date.now()}`,
      role: "user",
      content: input.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? {
              ...c,
              messages: [...c.messages, userMessage],
              title: c.messages.length === 0 ? input.trim().slice(0, 40) : c.title,
              preview: input.trim().slice(0, 60),
              timestamp: "just now",
            }
          : c
      )
    );

    setInput("");
    setIsLoading(true);

    // Simulate AI response delay
    const delay = 1200 + Math.random() * 1000;
    setTimeout(() => {
      const aiMessage = {
        id: `m-${Date.now() + 1}`,
        role: "assistant",
        content: getNextResponse(),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeId
            ? { ...c, messages: [...c.messages, aiMessage] }
            : c
        )
      );
      setIsLoading(false);
    }, delay);
  };

  const handleNewChat = () => {
    const newId = `conv-${Date.now()}`;
    setConversations((prev) => [
      {
        id: newId,
        title: "New conversation",
        preview: "",
        timestamp: "just now",
        pinned: false,
        messages: [],
      },
      ...prev,
    ]);
    setActiveId(newId);
    setInput("");
  };

  const handleDelete = (id) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeId === id) {
      const remaining = conversations.filter((c) => c.id !== id);
      setActiveId(remaining[0]?.id || null);
    }
  };

  const handlePromptSelect = (prompt) => {
    setInput(prompt);
  };

  const handleStop = () => {
    setIsLoading(false);
  };

  const hasMessages = activeConversation && activeConversation.messages.length > 0;

  return (
    <div className="flex h-screen bg-ink-950 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={setActiveId}
        onNew={handleNewChat}
        onDelete={handleDelete}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Background gradient */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-nova-600/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl" />
        </div>

        <div className="relative flex flex-col h-full">
          <Header
            onMenuClick={() => setSidebarOpen(true)}
            activeModel={activeModel}
            onModelChange={setActiveModel}
          />

          {/* Messages / Welcome */}
          <div className="flex-1 overflow-y-auto">
            {!hasMessages ? (
              <WelcomeScreen onPromptSelect={handlePromptSelect} />
            ) : (
              <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 space-y-6">
                {activeConversation.messages.map((msg, idx) => (
                  <Message
                    key={msg.id}
                    message={msg}
                    isLast={idx === activeConversation.messages.length - 1}
                  />
                ))}
                {isLoading && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input */}
          <ChatInput
            value={input}
            onChange={setInput}
            onSend={handleSend}
            isLoading={isLoading}
            onStop={handleStop}
          />
        </div>
      </main>
    </div>
  );
}
