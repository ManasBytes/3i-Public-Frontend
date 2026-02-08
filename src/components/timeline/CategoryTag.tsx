interface CategoryTagProps {
  category: string;
  color: 'emergency-amber' | 'emergency-red' | 'primary' | 'terminal-blue' | 'slate';
}

export function CategoryTag({ category, color }: CategoryTagProps) {
  const colorClasses: Record<string, string> = {
    'emergency-amber': 'text-emergency-amber',
    'emergency-red': 'text-emergency-red',
    primary: 'text-primary',
    'terminal-blue': 'text-terminal-blue',
    slate: 'text-slate-400',
  };

  return (
    <span className={`font-bold mr-2 ${colorClasses[color]}`}>
      [{category}]
    </span>
  );
}
