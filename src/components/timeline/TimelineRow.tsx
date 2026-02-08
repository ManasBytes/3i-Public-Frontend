import { useNavigate } from 'react-router-dom';
import type { TimelineEntry } from '../../types';
import { SourceBadge } from './SourceBadge';
import { CategoryTag } from './CategoryTag';
import { ConfidenceMeter } from './ConfidenceMeter';
import { StatusIndicator } from './StatusIndicator';

interface TimelineRowProps {
  entry: TimelineEntry;
}

export function TimelineRow({ entry }: TimelineRowProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/incident/${entry.id}`);
  };

  return (
    <tr
      onClick={handleClick}
      className="cursor-pointer hover:bg-white/5 transition-colors"
    >
      <td className="p-3 text-slate-400 border-r border-border-dark">{entry.timestamp}</td>
      <td className="p-3 border-r border-border-dark">
        <SourceBadge source={entry.source} color={entry.sourceColor} />
      </td>
      <td className="p-3 border-r border-border-dark text-slate-200">
        <CategoryTag category={entry.category} color={entry.categoryColor} />
        {entry.headline}
      </td>
      <td className="p-3 border-r border-border-dark text-center">
        <ConfidenceMeter confidence={entry.confidence} />
      </td>
      <td className="p-3 text-center">
        <StatusIndicator status={entry.status} />
      </td>
    </tr>
  );
}
