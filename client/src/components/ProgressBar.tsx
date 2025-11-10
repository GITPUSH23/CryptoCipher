interface ProgressBarProps {
  progress: number;
  label?: string;
  variant?: "cyan" | "purple";
}

export default function ProgressBar({
  progress,
  label = "Processing",
  variant = "cyan",
}: ProgressBarProps) {
  const isAnimating = progress > 0 && progress < 100;

  return (
    <div className="w-full space-y-3" data-testid="progress-container">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span
          className="text-sm font-orbitron font-bold text-primary"
          data-testid="text-progress-percentage"
        >
          {progress}%
        </span>
      </div>

      <div className="relative h-3 bg-muted rounded-full overflow-hidden border border-border">
        <div
          className={`h-full transition-all duration-300 rounded-full ${
            variant === "cyan"
              ? "bg-gradient-to-r from-primary to-accent"
              : "bg-gradient-to-r from-secondary to-primary"
          } ${isAnimating ? "animate-progress-pulse" : ""}`}
          style={{ width: `${progress}%` }}
          data-testid="bar-progress-fill"
        />
      </div>
    </div>
  );
}
