interface SourceBadgeProps {
  source: string;
  color: 'blue' | 'slate' | 'red' | 'green' | 'yellow';
}

export function SourceBadge({ source, color }: SourceBadgeProps) {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-900/40 text-blue-400 border-blue-800',
    slate: 'bg-slate-800/40 text-slate-400 border-slate-700',
    red: 'bg-red-900/40 text-red-400 border-red-800',
    green: 'bg-green-900/40 text-green-400 border-green-800',
    yellow: 'bg-yellow-900/40 text-yellow-500 border-yellow-800',
  };

  return (
    <span className={`px-1 py-0.5 border ${colorClasses[color]}`}>
      {source}
    </span>
  );
}
