"use client";

import { create } from "zustand";

import type { PortfolioView } from "@/config/flow";

type ChatRole = "user" | "assistant" | "system";

export type ChatEntry = {
  id: string;
  role: ChatRole;
  content: string;
};

type PortfolioState = {
  currentView: PortfolioView;
  chatHistory: ChatEntry[];
  setCurrentView: (view: PortfolioView) => void;
  appendChatHistory: (entry: ChatEntry) => void;
  replaceChatHistory: (entries: ChatEntry[]) => void;
};

export const usePortfolioStore = create<PortfolioState>((set) => ({
  currentView: "projects",
  chatHistory: [],
  setCurrentView: (view) => set({ currentView: view }),
  appendChatHistory: (entry) =>
    set((state) => ({ chatHistory: [...state.chatHistory, entry] })),
  replaceChatHistory: (entries) => set({ chatHistory: entries }),
}));
