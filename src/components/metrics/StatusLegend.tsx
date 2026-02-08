interface StatusLegendItem {
  color: string;
  label: string;
  value: number;
}

interface StatusLegendProps {
  items: StatusLegendItem[];
}

export function StatusLegend({ items }: StatusLegendProps) {
  const colorClasses: Record<string, string> = {
    primary: 'bg-primary',
    'emergency-red': 'bg-emergency-red',
    'emergency-amber': 'bg-emergency-amber',
    'border-dark': 'bg-border-dark',
  };

  return (
    <div className="space-y-1 font-mono text-[9px] uppercase mt-4">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <span className={`w-2 h-2 ${colorClasses[item.color]}`} />
          <span className="text-slate-400">{item.label}</span>
          <span className="ml-auto text-white">{item.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}
