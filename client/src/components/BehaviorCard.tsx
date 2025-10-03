import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface BehaviorCardProps {
  name: string;
  points: number;
  icon: LucideIcon;
  type: "positive" | "negative";
  category: string;
  onClick?: () => void;
}

export function BehaviorCard({ name, points, icon: Icon, type, category, onClick }: BehaviorCardProps) {
  return (
    <Card 
      className={cn(
        "p-4 hover-elevate active-elevate-2 cursor-pointer transition-all",
        type === "positive" ? "border-l-4 border-l-primary" : "border-l-4 border-l-destructive"
      )}
      onClick={onClick}
      data-testid={`card-behavior-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center gap-3">
        <div className={cn(
          "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
          type === "positive" ? "bg-primary/10" : "bg-destructive/10"
        )}>
          <Icon className={cn(
            "h-5 w-5",
            type === "positive" ? "text-primary" : "text-destructive"
          )} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium truncate" data-testid={`text-behavior-name`}>{name}</p>
          <p className="text-xs text-muted-foreground">{category}</p>
        </div>
        <div className={cn(
          "font-mono font-semibold text-lg flex-shrink-0",
          type === "positive" ? "text-primary" : "text-destructive"
        )}>
          {type === "positive" ? "+" : ""}{points}
        </div>
      </div>
    </Card>
  );
}
