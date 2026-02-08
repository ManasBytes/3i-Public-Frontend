import type { RegionalHotspot } from '../../types';

interface RegionalHotspotCardProps {
  hotspot: RegionalHotspot;
}

export function RegionalHotspotCard({ hotspot }: RegionalHotspotCardProps) {
  const getBgColor = () => {
    switch (hotspot.color) {
      case 'emergency-red':
        return 'bg-emergency-red/5 border-l-2 border-emergency-red';
      case 'emergency-amber':
        return 'bg-emergency-amber/5 border-l-2 border-emergency-amber';
      default:
        return 'bg-white/5 border-l-2 border-slate-600';
    }
  };

  const getTextColor = () => {
    switch (hotspot.color) {
      case 'emergency-red':
        return 'text-emergency-red';
      case 'emergency-amber':
        return 'text-emergency-amber';
      default:
        return 'text-slate-500';
    }
  };

  const getRegionTextColor = () => {
    return hotspot.color === 'emergency-red' ? 'text-white' : 'text-slate-300';
  };

  return (
    <div className={`flex justify-between items-center text-[10px] font-mono p-1 ${getBgColor()}`}>
      <span className={getRegionTextColor()}>{hotspot.region}</span>
      <span className={getTextColor()}>{hotspot.status}</span>
    </div>
  );
}
