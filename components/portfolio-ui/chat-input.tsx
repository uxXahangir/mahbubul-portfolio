"use client";

import type { FormEvent } from "react";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ChatInputProps = {
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function ChatInput({
  value,
  disabled = false,
  onChange,
  onSubmit,
}: ChatInputProps) {
  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2">
      <Input
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Type a message..."
        className="h-11 border-white/10 bg-black/30 text-white placeholder:text-zinc-400"
      />
      <Button
        type="submit"
        disabled={disabled}
        size="icon"
        className="h-11 w-11 bg-white text-zinc-900 hover:bg-zinc-200"
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
