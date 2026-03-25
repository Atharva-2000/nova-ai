export const INITIAL_CONVERSATIONS = [
  {
    id: "1",
    title: "Explain quantum entanglement",
    preview: "Quantum entanglement is a phenomenon...",
    timestamp: "2m ago",
    pinned: true,
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Can you explain quantum entanglement in simple terms?",
        timestamp: "10:32 AM",
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "Quantum entanglement is one of the most fascinating phenomena in physics. Imagine two particles that become \"linked\" — once entangled, measuring one particle **instantly** affects the other, no matter how far apart they are.\n\nHere's a simple analogy:\n- Think of two magic dice 🎲\n- Whenever you roll one and get a 6, the other **always** shows 1 — instantly, even across galaxies\n- Einstein called this *\"spooky action at a distance\"*\n\nThe key points:\n1. **Correlation** — entangled particles share a quantum state\n2. **Non-locality** — the effect is instantaneous across any distance\n3. **No faster-than-light communication** — you can't use it to send information\n\nThis phenomenon has been verified experimentally and is the basis for quantum computing and quantum cryptography.",
        timestamp: "10:32 AM",
      },
    ],
  },
  {
    id: "2",
    title: "React performance tips",
    preview: "Here are the top strategies...",
    timestamp: "1h ago",
    pinned: false,
    messages: [
      {
        id: "m3",
        role: "user",
        content: "What are the best ways to optimize React app performance?",
        timestamp: "9:15 AM",
      },
      {
        id: "m4",
        role: "assistant",
        content:
          "Great question! Here are the top React performance strategies:\n\n**1. Memoization**\n```jsx\nconst MemoComponent = React.memo(({ data }) => (\n  <div>{data.title}</div>\n));\n```\n\n**2. useMemo & useCallback**\n```jsx\nconst expensive = useMemo(() => compute(data), [data]);\nconst handler = useCallback(() => doSomething(id), [id]);\n```\n\n**3. Code Splitting**\n```jsx\nconst LazyPage = React.lazy(() => import('./Page'));\n```\n\n**4. Virtual Lists** — use `react-window` for large lists\n\n**5. Avoid inline objects/functions** in JSX as props — they recreate on every render.\n\nStart with profiling in React DevTools to identify actual bottlenecks before optimizing!",
        timestamp: "9:16 AM",
      },
    ],
  },
  {
    id: "3",
    title: "Write a haiku about code",
    preview: "Silent debugger...",
    timestamp: "Yesterday",
    pinned: false,
    messages: [
      {
        id: "m5",
        role: "user",
        content: "Write me a haiku about programming",
        timestamp: "Yesterday",
      },
      {
        id: "m6",
        role: "assistant",
        content:
          "Here's a haiku for you:\n\n*Silent debugger*\n*Finds the bug at 3 AM —*\n*Coffee goes cold, peace*\n\nWant another one? I can write more with different themes — JavaScript woes, git conflicts, or the eternal tabs vs. spaces debate! 😄",
        timestamp: "Yesterday",
      },
    ],
  },
];

export const SUGGESTED_PROMPTS = [
  {
    icon: "✦",
    title: "Explain a concept",
    prompt: "Explain how neural networks learn using a simple analogy",
  },
  {
    icon: "⌘",
    title: "Write code",
    prompt: "Write a React hook for managing async data fetching with loading and error states",
  },
  {
    icon: "◈",
    title: "Brainstorm ideas",
    prompt: "Give me 10 creative startup ideas in the sustainability space",
  },
  {
    icon: "◎",
    title: "Summarize text",
    prompt: "Summarize the key principles of good software architecture",
  },
];

export const MODELS = [
  { id: "nova-ultra", name: "Nova Ultra", badge: "Most capable", badgeColor: "nova" },
  { id: "nova-pro", name: "Nova Pro", badge: "Balanced", badgeColor: "green" },
  { id: "nova-flash", name: "Nova Flash", badge: "Fastest", badgeColor: "yellow" },
];
