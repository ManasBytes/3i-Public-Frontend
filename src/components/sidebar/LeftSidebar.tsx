import { MaterialIcon } from '../common';
import { CategoryCard } from './CategoryCard';
import { SummaryCard } from './SummaryCard';
import { categoryData } from '../../data/mockData';

export function LeftSidebar() {
  const totalOpen = categoryData.reduce((sum, cat) => sum + cat.open, 0);
  const totalClosed = categoryData.reduce((sum, cat) => sum + cat.closed, 0);

  return (
    <aside className="w-72 bg-panel-dark border-r border-border-dark flex flex-col shrink-0 h-full overflow-hidden">
      <div className="p-3 border-b border-border-dark bg-background-dark shrink-0">
        <h2 className="font-mono text-[11px] font-bold text-slate-500 uppercase tracking-widest flex justify-between">
          Category Distribution
          <MaterialIcon name="query_stats" className="text-[14px]" />
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto hidden-scrollbar p-3 space-y-5">
        {categoryData.map((category) => (
          <CategoryCard key={category.name} category={category} />
        ))}
        <div className="mt-8 pt-4 border-t border-border-dark grid grid-cols-2 gap-2">
          <SummaryCard label="Total Open" value={totalOpen} color="emergency-red" />
          <SummaryCard label="Total Closed" value={totalClosed} color="primary" />
        </div>
      </div>
      <div className="p-3 border-t border-border-dark font-mono text-[9px] text-slate-600 uppercase shrink-0">
        Made By Manas
      </div>
    </aside>
  );
}
