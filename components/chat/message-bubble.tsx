import { Bot, User2 } from "lucide-react";

type MessageBubbleProps = {
  role: "user" | "assistant" | "system";
  content: string;
};

export function MessageBubble({ role, content }: MessageBubbleProps) {
  const isUser = role === "user";

  return (
    <div className={`flex gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && <Bot className="mt-1 h-4 w-4 text-white/60" />}
      <div
        className={`max-w-[88%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
          isUser ? "bg-white text-black" : "bg-white/10 text-white/90"
        }`}
      >
        {content}
      </div>
      {isUser && <User2 className="mt-1 h-4 w-4 text-white/60" />}
    </div>
  );
}
