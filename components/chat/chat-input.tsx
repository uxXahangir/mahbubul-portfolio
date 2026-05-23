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
    <form onSubmit={onSubmit} className="mt-auto flex items-center gap-2">
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ask about projects, process, or collaboration..."
        className="h-10 border-white/10 bg-black/20 text-white placeholder:text-muted-foreground"
      />
      <Button
        type="submit"
        disabled={disabled}
        size="icon"
        className="h-10 w-10 bg-white text-black hover:bg-white/90"
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
