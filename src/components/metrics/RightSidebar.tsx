import { MaterialIcon } from '../common';
import { IngestionMetric } from './IngestionMetric';
import { StatusDonut } from './StatusDonut';
import { StatusLegend } from './StatusLegend';
import { RegionalHotspotCard } from './RegionalHotspotCard';
import { TerminalOutput } from './TerminalOutput';
import { regionalHotspots } from '../../data/mockData';

export function RightSidebar() {
  const legendItems = [
    { color: 'primary', label: 'Officially Closed', value: 2945 },
    { color: 'emergency-red', label: 'Active Investigation', value: 1565 },
    { color: 'emergency-amber', label: 'Pending Triage', value: 412 },
  ];

  return (
    <aside className="w-80 bg-panel-dark border-l border-border-dark flex flex-col shrink-0 h-full overflow-hidden">
      <div className="p-3 border-b border-border-dark bg-background-dark shrink-0">
        <h2 className="font-mono text-[11px] font-bold text-slate-500 uppercase tracking-widest flex justify-between">
          Aggregated Metrics
          <MaterialIcon name="analytics" className="text-[14px]" />
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto hidden-scrollbar p-4 space-y-6">
        <div className="p-3 border border-border-dark bg-black/40">
          <p className="font-mono text-[10px] text-slate-500 uppercase mb-3 border-b border-border-dark pb-1">
            Ingestion Pipeline
          </p>
          <div className="flex flex-col gap-4">
            <IngestionMetric label="Scraped/Hour" value={74210} change="+12.4% Δ" />
            <div className="flex justify-between items-end">
              <div className="font-mono">
                <p className="text-[9px] text-slate-600 uppercase">Active Scrapers</p>
                <p className="text-xl text-white font-bold">142</p>
              </div>
              <div className="text-primary text-[10px] font-mono">NOMINAL</div>
            </div>
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] text-slate-500 uppercase mb-3 border-b border-border-dark pb-1">
            Official Status Breakdown
          </p>
          <StatusDonut />
          <StatusLegend items={legendItems} />
        </div>

        <div className="space-y-2">
          <p className="font-mono text-[10px] text-slate-500 uppercase border-b border-border-dark pb-1">
            Regional Hotspots
          </p>
          <div className="space-y-1">
            {regionalHotspots.map((hotspot) => (
              <RegionalHotspotCard key={hotspot.region} hotspot={hotspot} />
            ))}
          </div>
        </div>
      </div>
      <TerminalOutput />
    </aside>
  );
}
