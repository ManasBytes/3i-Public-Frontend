import { MaterialIcon, StatusDot } from '../common';
import { TimelineRow } from './TimelineRow';
import { timelineData } from '../../data/mockData';

export function TimelinePanel() {
  return (
    <section className="flex-1 flex flex-col bg-background-dark min-w-0 h-full overflow-hidden">
      <div className="p-3 border-b border-border-dark flex items-center justify-between bg-panel-dark shrink-0">
        <h2 className="font-mono text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
          <StatusDot color="primary" size="sm" /> Master Timeline
        </h2>
        <div className="flex gap-4">
          <input
            className="bg-black border border-border-dark text-[10px] font-mono px-3 py-1 w-48 focus:ring-0 focus:border-primary"
            placeholder="FILTER_TIMELINE..."
            type="text"
          />
          <div className="flex gap-1">
            <button className="bg-border-dark p-1 text-slate-400 hover:text-white">
              <MaterialIcon name="filter_list" className="text-[18px]" />
            </button>
            <button className="bg-border-dark p-1 text-slate-400 hover:text-white">
              <MaterialIcon name="download" className="text-[18px]" />
            </button>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-auto hidden-scrollbar relative">
        <div className="scanline" />
        <table className="w-full text-left border-collapse data-table">
          <thead className="sticky top-0 bg-background-dark/95 backdrop-blur-sm z-10">
            <tr className="font-mono text-[10px] text-slate-500 uppercase">
              <th className="p-3 border-r border-border-dark w-24">Timestamp</th>
              <th className="p-3 border-r border-border-dark w-20">Source</th>
              <th className="p-3 border-r border-border-dark">Headline / Incident Data</th>
              <th className="p-3 border-r border-border-dark w-24 text-center">Confidence</th>
              <th className="p-3 w-12">Stat</th>
            </tr>
          </thead>
          <tbody className="font-mono text-xs">
            {timelineData.map((entry) => (
              <TimelineRow key={entry.id} entry={entry} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
