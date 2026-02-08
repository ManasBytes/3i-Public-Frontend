interface StatusDotProps {
  color: 'primary' | 'emergency-red' | 'emergency-amber' | 'slate' | 'terminal-blue';
  animate?: boolean;
  glow?: 'green' | 'red' | null;
  size?: 'sm' | 'md';
}

export function StatusDot({ color, animate = false, glow = null, size = 'sm' }: StatusDotProps) {
  const sizeClasses = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';
  
  const colorClasses: Record<string, string> = {
    primary: 'bg-primary',
    'emergency-red': 'bg-emergency-red',
    'emergency-amber': 'bg-emergency-amber',
    slate: 'bg-slate-600',
    'terminal-blue': 'bg-terminal-blue',
  };

  const glowClasses: Record<string, string> = {
    green: 'status-glow-green',
    red: 'status-glow-red',
  };

  return (
    <span
      className={`
        ${sizeClasses}
        rounded-full
        inline-block
        ${colorClasses[color]}
        ${animate ? 'animate-pulse' : ''}
        ${glow ? glowClasses[glow] : ''}
      `}
    />
  );
}
