"use client";

import { MessageBubble } from "@/components/portfolio-ui/message-bubble";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type ChatWindowProps = {
  messages: Message[];
  isTyping?: boolean;
};

export function ChatWindow({ messages, isTyping = false }: ChatWindowProps) {
  return (
    <div 
      className="flex-1 space-y-3 overflow-y-auto rounded-2xl border border-white/10 bg-black/20 p-4"
      role="log"
      aria-live="polite"
      aria-label="Chat messages"
    >
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      {isTyping ? (
        <div className="text-xs text-zinc-400" aria-live="assertive">AI assistant is typing...</div>
      ) : null}
    </div>
  );
}
