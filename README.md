# Nova Chat UI

A polished, production-grade AI Chat UI built with **React** and **Tailwind CSS**.

## Features

- 💬 Chat interface with message bubbles (user & AI)
- 🗂️ Sidebar with conversation history, search & pinning
- 🤖 Model selector (Nova Ultra / Pro / Flash)
- ✨ Welcome screen with suggested prompts
- 💅 Typing indicator animation
- 📋 Code block syntax display with copy button
- 📱 Fully responsive (mobile + desktop)
- 🌙 Dark theme with glassmorphism effects
- ⌨️ Keyboard shortcuts (Enter to send, Shift+Enter for newline)
- 👍 Message feedback (thumbs up/down, regenerate)

## Tech Stack

- React 18
- Tailwind CSS 3
- Lucide React (icons)
- Google Fonts (Sora + JetBrains Mono)

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
  components/
    Sidebar.jsx        # Conversation list sidebar
    Header.jsx         # Top bar with model selector
    Message.jsx        # Chat message bubble
    ChatInput.jsx      # Input box with toolbar
    WelcomeScreen.jsx  # Empty state / suggested prompts
    TypingIndicator.jsx # Animated "AI is typing" dots
  data/
    mockData.js        # Sample conversations & prompts
  App.jsx              # Main app with state management
  index.css            # Tailwind + custom styles
```
