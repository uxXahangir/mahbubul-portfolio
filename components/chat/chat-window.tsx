import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageBubble } from "@/components/chat/message-bubble";

type ChatMessage = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
};

type ChatWindowProps = {
  messages: ChatMessage[];
  isLoading?: boolean;
};

export function ChatWindow({ messages, isLoading = false }: ChatWindowProps) {
  return (
    <ScrollArea className="mb-4 h-[48vh] rounded-lg border border-white/10 bg-black/30 p-3 md:h-[62vh]">
      <div className="space-y-3">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            role={message.role}
            content={message.content}
          />
        ))}
        {isLoading && (
          <p className="text-xs text-muted-foreground">Assistant is thinking...</p>
        )}
      </div>
    </ScrollArea>
  );
}
