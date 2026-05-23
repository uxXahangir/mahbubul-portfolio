"use client";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type MessageBubbleProps = {
  message: Message;
};

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[78%] ${
          isUser
            ? "rounded-br-md bg-white text-zinc-900"
            : "rounded-bl-md border border-white/10 bg-white/10 text-white"
        }`}
        role={isUser ? "log" : "status"}
        aria-label={`${isUser ? "You" : "Assistant"} said: ${message.content}`}
      >
        {message.content}
      </div>
    </div>
  );
}
