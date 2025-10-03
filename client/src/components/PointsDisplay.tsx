import { Trophy } from "lucide-react";

interface PointsDisplayProps {
  points: number;
  label?: string;
}

export function PointsDisplay({ points, label = "Total Points" }: PointsDisplayProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
        <Trophy className="h-6 w-6 text-primary" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-3xl font-bold font-mono text-primary" data-testid="text-points-value">
          {points.toLocaleString()}
        </p>
      </div>
    </div>
  );
}
