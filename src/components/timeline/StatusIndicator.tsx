interface StatusIndicatorProps {
  status: 'critical' | 'warning' | 'stable' | 'active';
}

export function StatusIndicator({ status }: StatusIndicatorProps) {
  const getStatusClasses = () => {
    switch (status) {
      case 'critical':
        return 'bg-emergency-red status-glow-red';
      case 'warning':
        return 'bg-emergency-amber';
      case 'active':
        return 'bg-primary status-glow-green';
      case 'stable':
      default:
        return 'bg-slate-600';
    }
  };

  const shouldAnimate = status === 'critical' || status === 'warning';

  return (
    <span
      className={`w-2 h-2 rounded-full inline-block ${getStatusClasses()} ${shouldAnimate ? 'animate-pulse' : ''}`}
    />
  );
}
