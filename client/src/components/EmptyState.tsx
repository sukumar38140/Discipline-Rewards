import emptyStateImg from "@assets/generated_images/Empty_state_behavior_log_illustration_3ff32921.png";

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <img 
        src={emptyStateImg} 
        alt="Empty state" 
        className="w-48 h-48 mb-6 opacity-50"
      />
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground max-w-md">{description}</p>
    </div>
  );
}
