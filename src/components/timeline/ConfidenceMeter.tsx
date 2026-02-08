interface ConfidenceMeterProps {
  confidence: number;
}

export function ConfidenceMeter({ confidence }: ConfidenceMeterProps) {
  const getColor = (value: number): string => {
    if (value >= 90) return 'text-primary';
    if (value >= 60) return 'text-emergency-amber';
    return 'text-emergency-red';
  };

  const getBarColor = (value: number): string => {
    if (value >= 90) return 'bg-primary';
    if (value >= 60) return 'bg-emergency-amber';
    return 'bg-emergency-red';
  };

  return (
    <div className="flex items-center justify-center gap-2">
      <span className={getColor(confidence)}>{confidence}%</span>
      <div className="w-8 h-1 bg-border-dark">
        <div
          className={`h-full ${getBarColor(confidence)}`}
          style={{ width: `${confidence}%` }}
        />
      </div>
    </div>
  );
}
