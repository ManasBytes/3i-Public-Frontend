import type { CategoryData } from '../../types';
import { ProgressBar } from '../common';

interface CategoryCardProps {
  category: CategoryData;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const textColorClasses: Record<string, string> = {
    primary: 'text-primary',
    'emergency-red': 'text-emergency-red',
    'emergency-amber': 'text-emergency-amber',
    'terminal-blue': 'text-terminal-blue',
  };

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between font-mono text-[10px] uppercase">
        <span className="text-slate-400">{category.name}</span>
        <span className={textColorClasses[category.color]}>{category.count.toLocaleString()}</span>
      </div>
      <ProgressBar percentage={category.percentage} color={category.color} />
      <div className="flex justify-between font-mono text-[9px] text-slate-600">
        <span>Open: {category.open.toLocaleString()}</span>
        <span>Closed: {category.closed.toLocaleString()}</span>
      </div>
    </div>
  );
}
