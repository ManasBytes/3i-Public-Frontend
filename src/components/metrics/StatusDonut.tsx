interface DonutData {
  closed: number;
  active: number;
  pending: number;
}

interface StatusDonutProps {
  data?: DonutData;
}

export function StatusDonut({ data = { closed: 2945, active: 1565, pending: 412 } }: StatusDonutProps) {
  const total = data.closed + data.active + data.pending;
  const circumference = 2 * Math.PI * 40; // ~251.2
  
  // Calculate percentages
  const closedPercent = (data.closed / total) * 100;
  const activePercent = (data.active / total) * 100;
  const pendingPercent = (data.pending / total) * 100;
  
  // Calculate stroke dash values for each segment
  const closedDash = (closedPercent / 100) * circumference;
  const activeDash = (activePercent / 100) * circumference;
  const pendingDash = (pendingPercent / 100) * circumference;
  
  // Calculate offsets (each segment starts where the previous ends)
  const closedOffset = 0;
  const activeOffset = circumference - closedDash;
  const pendingOffset = circumference - closedDash - activeDash;

  return (
    <div className="relative w-32 h-32 mx-auto my-4 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          fill="transparent"
          r="40"
          stroke="#1a1a1a"
          strokeWidth="8"
        />
        {/* Closed/Resolved - Green */}
        <circle
          cx="50"
          cy="50"
          fill="transparent"
          r="40"
          stroke="#00ff41"
          strokeDasharray={`${closedDash} ${circumference - closedDash}`}
          strokeDashoffset={closedOffset}
          strokeWidth="8"
        />
        {/* Active Investigation - Red */}
        <circle
          cx="50"
          cy="50"
          fill="transparent"
          r="40"
          stroke="#ff0033"
          strokeDasharray={`${activeDash} ${circumference - activeDash}`}
          strokeDashoffset={-closedDash}
          strokeWidth="8"
        />
        {/* Pending Triage - Amber/Gray */}
        <circle
          cx="50"
          cy="50"
          fill="transparent"
          r="40"
          stroke="#ffcc00"
          strokeDasharray={`${pendingDash} ${circumference - pendingDash}`}
          strokeDashoffset={-(closedDash + activeDash)}
          strokeWidth="8"
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-[10px] font-mono text-slate-500">TOTAL</p>
        <p className="text-sm font-mono font-bold text-white">{total.toLocaleString()}</p>
      </div>
    </div>
  );
}
