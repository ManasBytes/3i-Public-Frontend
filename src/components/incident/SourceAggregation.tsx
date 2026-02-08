import type { SourceUpdate } from '../../types';
import { MaterialIcon } from '../common';

interface SourceAggregationProps {
  sources: SourceUpdate[];
}

const sourceColorMap = {
  reuters: 'text-source-reuters',
  bbc: 'text-source-bbc',
  toi: 'text-source-toi',
  aljazeera: 'text-source-aljazeera',
  blue: 'text-terminal-blue',
};

export function SourceAggregation({ sources }: SourceAggregationProps) {
  return (
    <aside className="w-72 bg-panel-dark border-r border-border-dark flex flex-col shrink-0 h-full overflow-hidden">
      <div className="p-3 border-b border-border-dark bg-background-dark shrink-0">
        <h2 className="font-mono text-[11px] font-bold text-slate-500 uppercase tracking-widest flex justify-between">
          Source Aggregation
          <MaterialIcon name="rss_feed" className="text-[14px]" />
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto hidden-scrollbar p-2 space-y-2">
        {sources.map((source) => (
          <div
            key={source.id}
            className="p-3 border border-border-dark bg-white/5 hover:bg-white/10 cursor-pointer transition-colors group"
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`font-mono text-[10px] font-bold uppercase ${sourceColorMap[source.sourceColor]}`}>
                {source.source}
              </span>
              <MaterialIcon
                name="open_in_new"
                className="text-slate-600 group-hover:text-primary text-sm"
              />
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400">
              {source.description}
            </p>
            <div className="mt-2 flex justify-between font-mono text-[9px] text-slate-600">
              <span>{source.updateCount} UPDATES</span>
              <span>LAST: {source.lastUpdate}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-border-dark bg-black/50 shrink-0">
        <button className="w-full py-2 bg-primary/10 border border-primary/20 text-primary font-mono text-[10px] uppercase hover:bg-primary/20 transition-all">
          Export Source Report (.PDF)
        </button>
      </div>
    </aside>
  );
}
