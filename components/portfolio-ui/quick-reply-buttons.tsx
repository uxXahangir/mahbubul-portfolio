"use client";

import { Button } from "@/components/ui/button";

export type QuickReply = {
  id: string;
  label: string;
  prompt: string;
  panel: "overview" | "projects" | "experience" | "contact";
};

type QuickReplyButtonsProps = {
  items: QuickReply[];
  onSelect: (item: QuickReply) => void;
};

export function QuickReplyButtons({ items, onSelect }: QuickReplyButtonsProps) {
  return (
    <nav aria-label="Quick navigation options" className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Button
          key={item.id}
          type="button"
          variant="outline"
          size="sm"
          className="rounded-full border-white/20 bg-white/5 text-white hover:bg-white/15"
          onClick={() => onSelect(item)}
          aria-label={`${item.label}: ${item.prompt}`}
        >
          {item.label}
        </Button>
      ))}
    </nav>
  );
}
