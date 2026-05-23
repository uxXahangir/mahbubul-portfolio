"use client";

import { useEffect, useMemo, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import type { UIMessage } from "ai";
import { Sparkles } from "lucide-react";

import { QUICK_ACTIONS } from "@/config/flow";
import { usePortfolioStore } from "@/lib/store/portfolio-store";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatWindow } from "@/components/chat/chat-window";
import { QuickReplyButtons } from "@/components/chat/quick-reply-buttons";

export function ChatInterface() {
  const [input, setInput] = useState("");
  const currentView = usePortfolioStore((state) => state.currentView);
  const setCurrentView = usePortfolioStore((state) => state.setCurrentView);
  const replaceChatHistory = usePortfolioStore((state) => state.replaceChatHistory);
  const seedMessages: UIMessage[] = [
    {
      id: "seed-assistant",
      role: "assistant",
      parts: [
        {
          type: "text",
          text: "Welcome. Ask anything about my work, or use a quick action to navigate the portfolio.",
        },
      ],
    },
  ];

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    messages: seedMessages,
  });

  const getMessageText = (message: (typeof messages)[number]) =>
    message.parts
      ?.filter((part) => part.type === "text")
      .map((part) => part.text)
      .join("") ?? "";

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    replaceChatHistory(
      messages.map((message) => ({
        id: message.id,
        role: message.role,
        content: getMessageText(message),
      })),
    );
  }, [messages, replaceChatHistory]);

  const quickActionLabel = useMemo(() => {
    const action = QUICK_ACTIONS.find((item) => item.id === currentView);
    return action?.label ?? "Explore";
  }, [currentView]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = input.trim();
    if (!value) return;

    setInput("");
    await sendMessage({ text: value });
  }

  async function onQuickAction(action: (typeof QUICK_ACTIONS)[number]) {
    setCurrentView(action.id);
    await sendMessage({ text: action.prompt });
  }

  return (
    <aside className="flex h-full flex-col rounded-2xl border border-white/10 bg-black/40 p-4 shadow-2xl shadow-black/30">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-white/80" />
        <p className="text-sm font-medium text-white/90">
          Hybrid Assistant - {quickActionLabel}
        </p>
      </div>

      <QuickReplyButtons actions={QUICK_ACTIONS} onSelect={onQuickAction} />

      <ChatWindow
        messages={messages.map((message) => ({
          id: message.id,
          role: message.role,
          content: getMessageText(message),
        }))}
        isLoading={isLoading}
      />

      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={onSubmit}
        disabled={isLoading}
      />
    </aside>
  );
}
