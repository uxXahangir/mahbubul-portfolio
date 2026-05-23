"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { MessageSquareMore, PanelsTopLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ChatInput } from "@/components/portfolio-ui/chat-input";
import { ChatWindow } from "@/components/portfolio-ui/chat-window";
import { ContentPanel } from "@/components/portfolio-ui/content-panel";
import conversationFlow from "@/data/conversation-flow.json";
import {
  QuickReplyButtons,
  type QuickReply,
} from "@/components/portfolio-ui/quick-reply-buttons";

type PanelKey = "overview" | "projects" | "experience" | "contact";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type ConversationOption = {
  id: string;
  label: string;
  userMessage: string;
  nextNodeId: string;
  panel?: PanelKey;
  keywords?: string[];
};

type ConversationNode = {
  id: string;
  panel?: PanelKey;
  assistantQuestion: string;
  quickReplies: ConversationOption[];
};

type ConversationFlow = {
  startNodeId: string;
  nodes: ConversationNode[];
};

const flow = conversationFlow as ConversationFlow;
const responseDelayMs = 350;

const wait = (timeMs: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, timeMs);
  });

const normalize = (value: string) => value.trim().toLowerCase();

export function PortfolioChatLayout() {
  const [mobileView, setMobileView] = useState<"chat" | "content">("chat");
  const [input, setInput] = useState("");
  const nodeById = useMemo(
    () => new Map(flow.nodes.map((node) => [node.id, node])),
    [],
  );
  const fallbackNode = nodeById.get(flow.startNodeId);
  const [currentNodeId, setCurrentNodeId] = useState(flow.startNodeId);
  const [activePanel, setActivePanel] = useState<PanelKey>(
    fallbackNode?.panel ?? "overview",
  );
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "assistant-welcome",
      role: "assistant",
      content:
        fallbackNode?.assistantQuestion ??
        "Hi, I am your AI portfolio assistant. Ask anything, or use quick replies to jump to a section.",
    },
  ]);

  const currentNode = nodeById.get(currentNodeId) ?? fallbackNode;
  const showChat = useMemo(() => mobileView === "chat", [mobileView]);
  const showContent = useMemo(() => mobileView === "content", [mobileView]);

  const quickReplies: QuickReply[] = (currentNode?.quickReplies ?? []).map(
    (reply) => ({
      id: reply.id,
      label: reply.label,
      prompt: reply.userMessage,
      panel: reply.panel ?? currentNode?.panel ?? "overview",
    }),
  );

  const nextMessageId = () => crypto.randomUUID();

  const findReplyByInput = (text: string, node: ConversationNode) => {
    const normalizedInput = normalize(text);
    return node.quickReplies.find((reply) => {
      const keywordMatches = reply.keywords?.some((keyword) =>
        normalizedInput.includes(normalize(keyword)),
      );
      const labelMatch = normalizedInput.includes(normalize(reply.label));
      return Boolean(keywordMatches || labelMatch);
    });
  };

  const pushAssistantQuestion = (node: ConversationNode) => {
    setMessages((previous) => [
      ...previous,
      {
        id: nextMessageId(),
        role: "assistant",
        content: node.assistantQuestion,
      },
    ]);
  };

  const updateNavigationState = (
    node: ConversationNode,
    reply?: ConversationOption,
  ) => {
    const nextPanel = reply?.panel ?? node.panel;
    if (nextPanel) {
      setActivePanel(nextPanel);
      setMobileView("content");
    }
    setCurrentNodeId(node.id);
  };

  const runConversationStep = async (
    sourceNode: ConversationNode,
    userMessage: string,
    selectedReply?: ConversationOption,
  ) => {
    setMessages((previous) => [
      ...previous,
      {
        id: nextMessageId(),
        role: "user",
        content: userMessage,
      },
    ]);

    setIsTyping(true);
    await wait(responseDelayMs);
    setIsTyping(false);

    if (!selectedReply) {
      setMessages((previous) => [
        ...previous,
        {
          id: nextMessageId(),
          role: "assistant",
          content:
            "I can help with projects, experience, contact, or portfolio overview. Use a quick reply or ask with those keywords.",
        },
      ]);
      return;
    }

    const nextNode = nodeById.get(selectedReply.nextNodeId) ?? sourceNode;
    updateNavigationState(nextNode, selectedReply);
    pushAssistantQuestion(nextNode);
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || !currentNode) return;
    const selectedReply = findReplyByInput(trimmed, currentNode);
    await runConversationStep(currentNode, trimmed, selectedReply);
    setInput("");
  }

  async function onQuickReply(reply: QuickReply) {
    if (!currentNode) return;
    const selectedReply = currentNode.quickReplies.find(
      (item) => item.id === reply.id,
    );
    if (!selectedReply) return;
    await runConversationStep(currentNode, selectedReply.userMessage, selectedReply);
  }

  if (!fallbackNode) {
    return (
      <main className="h-screen w-full overflow-hidden bg-gradient-to-b from-zinc-950 via-black to-zinc-950 p-3 text-white sm:p-4">
        <div className="flex h-full items-center justify-center rounded-2xl border border-white/10 bg-black/40 p-6 text-center text-zinc-300">
          Conversation data is missing. Please configure the conversation flow.
        </div>
      </main>
    );
  }

  return (
    <main className="h-screen w-full overflow-hidden bg-gradient-to-b from-zinc-950 via-black to-zinc-950 p-3 text-white sm:p-4">
      <div className="mb-3 flex items-center justify-between lg:hidden">
        <p className="text-sm font-medium text-zinc-300">AI Portfolio</p>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant={showChat ? "secondary" : "outline"}
            size="sm"
            onClick={() => setMobileView("chat")}
            className="border-white/20 bg-white/10 text-white"
          >
            <MessageSquareMore className="h-4 w-4" />
            Chat
          </Button>
          <Button
            type="button"
            variant={showContent ? "secondary" : "outline"}
            size="sm"
            onClick={() => setMobileView("content")}
            className="border-white/20 bg-white/10 text-white"
          >
            <PanelsTopLeft className="h-4 w-4" />
            Content
          </Button>
        </div>
      </div>

      <div className="grid h-[calc(100vh-5.25rem)] grid-cols-1 gap-3 lg:h-full lg:grid-cols-[380px,1fr]">
        <aside
          className={`flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-black/40 p-4 lg:flex ${
            showChat ? "flex" : "hidden"
          }`}
        >
          <div>
            <h1 className="text-base font-semibold">Chat Assistant</h1>
            <p className="text-xs text-zinc-400">
              Ask questions and navigate with quick replies.
            </p>
          </div>

          <QuickReplyButtons items={quickReplies} onSelect={onQuickReply} />
          <ChatWindow messages={messages} isTyping={isTyping} />
          <ChatInput
            value={input}
            disabled={isTyping}
            onChange={setInput}
            onSubmit={onSubmit}
          />
        </aside>

        <div className={`${showContent ? "block" : "hidden"} lg:block`}>
          <ContentPanel activePanel={activePanel} />
        </div>
      </div>
    </main>
  );
}
