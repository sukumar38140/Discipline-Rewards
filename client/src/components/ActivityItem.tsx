import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityItemProps {
  name: string;
  points: number;
  icon: LucideIcon;
  type: "positive" | "negative";
  timestamp: string;
}

export function ActivityItem({ name, points, icon: Icon, type, timestamp }: ActivityItemProps) {
  return (
    <div className="flex items-center gap-3 py-3">
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
        type === "positive" ? "bg-primary/10" : "bg-destructive/10"
      )}>
        <Icon className={cn(
          "h-5 w-5",
          type === "positive" ? "text-primary" : "text-destructive"
        )} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate" data-testid="text-activity-name">{name}</p>
        <p className="text-xs text-muted-foreground">{timestamp}</p>
      </div>
      <div className={cn(
        "font-mono font-semibold flex-shrink-0",
        type === "positive" ? "text-primary" : "text-destructive"
      )}>
        {type === "positive" ? "+" : ""}{points}
      </div>
    </div>
  );
}
