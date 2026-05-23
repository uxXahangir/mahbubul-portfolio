import type { PortfolioView } from "@/config/flow";
import { Button } from "@/components/ui/button";

type QuickAction = {
  id: PortfolioView;
  label: string;
  prompt: string;
};

type QuickReplyButtonsProps = {
  actions: QuickAction[];
  onSelect: (action: QuickAction) => void | Promise<void>;
};

export function QuickReplyButtons({ actions, onSelect }: QuickReplyButtonsProps) {
  return (
    <div className="mb-3 flex flex-wrap gap-2">
      {actions.map((action) => (
        <Button
          key={action.id}
          type="button"
          size="sm"
          variant="outline"
          onClick={() => void onSelect(action)}
          className="rounded-full border-white/20 bg-white/5 text-white/90 hover:bg-white/10"
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
}
