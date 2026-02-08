interface IngestionMetricProps {
  label: string;
  value: string | number;
  change?: string;
  status?: string;
}

export function IngestionMetric({ label, value, change, status }: IngestionMetricProps) {
  return (
    <div className="flex justify-between items-end">
      <div className="font-mono">
        <p className="text-[9px] text-slate-600 uppercase">{label}</p>
        <p className="text-2xl text-white font-bold tracking-tighter">{value.toLocaleString()}</p>
      </div>
      {change && <div className="text-primary text-[10px] font-mono">{change}</div>}
      {status && <div className="text-primary text-[10px] font-mono">{status}</div>}
    </div>
  );
}
