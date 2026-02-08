interface ProgressBarProps {
  percentage: number;
  color: 'primary' | 'emergency-red' | 'emergency-amber' | 'terminal-blue';
  height?: 'sm' | 'md';
}

export function ProgressBar({ percentage, color, height = 'sm' }: ProgressBarProps) {
  const heightClasses = height === 'sm' ? 'h-1' : 'h-2';
  
  const colorClasses: Record<string, string> = {
    primary: 'bg-primary',
    'emergency-red': 'bg-emergency-red',
    'emergency-amber': 'bg-emergency-amber',
    'terminal-blue': 'bg-terminal-blue',
  };

  return (
    <div className={`${heightClasses} bg-border-dark w-full overflow-hidden`}>
      <div
        className={`h-full ${colorClasses[color]}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
