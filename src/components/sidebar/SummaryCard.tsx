interface SummaryCardProps {
  label: string;
  value: number;
  color: 'primary' | 'emergency-red';
}

export function SummaryCard({ label, value, color }: SummaryCardProps) {
  const textColorClasses: Record<string, string> = {
    primary: 'text-primary',
    'emergency-red': 'text-emergency-red',
  };

  return (
    <div className="p-2 border border-border-dark bg-background-dark">
      <p className="text-[9px] font-mono text-slate-500 uppercase">{label}</p>
      <p className={`text-xl font-mono font-bold ${textColorClasses[color]}`}>
        {value.toLocaleString()}
      </p>
    </div>
  );
}
