import type { ExtractedEntity, LocationEntity } from '../../types';
import { MaterialIcon } from '../common';

interface ExtractedEntitiesProps {
  caseId: string;
  entities: ExtractedEntity[];
  locations: LocationEntity[];
  reliabilityScore: number;
}

const entityTypeStyles = {
  Official: 'text-slate-500',
  Watchlist: 'text-emergency-amber',
  Correspondent: 'text-slate-500',
  Suspect: 'text-emergency-red',
  Witness: 'text-terminal-blue',
};

export function ExtractedEntities({ caseId, entities, locations, reliabilityScore }: ExtractedEntitiesProps) {
  return (
    <aside className="w-80 bg-panel-dark border-l border-border-dark flex flex-col shrink-0 h-full overflow-hidden">
      <div className="p-3 border-b border-border-dark bg-background-dark shrink-0">
        <h2 className="font-mono text-[11px] font-bold text-slate-500 uppercase tracking-widest flex justify-between">
          Extracted Entities
          <MaterialIcon name="target" className="text-[14px]" />
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto hidden-scrollbar p-4 space-y-6">
        {/* Case Identifier */}
        <div className="p-3 border border-border-dark bg-black/40 font-mono">
          <p className="text-[9px] text-slate-500 uppercase mb-2">Official Case Identifier</p>
          <div className="text-lg text-white font-bold tracking-widest flex items-center justify-between">
            {caseId}
            <MaterialIcon name="verified" className="text-sm text-primary" />
          </div>
        </div>

        {/* Key People */}
        {entities.length > 0 && (
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase mb-3 border-b border-border-dark pb-1">
              Key People Involved
            </p>
            <div className="space-y-2">
              {entities.map((entity) => (
                <div
                  key={entity.id}
                  className="flex items-center justify-between p-2 bg-white/5 border border-white/5 rounded"
                >
                  <span className="text-xs text-slate-200">{entity.name}</span>
                  <span className={`font-mono text-[9px] ${entityTypeStyles[entity.type]}`}>
                    {entity.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Locations */}
        {locations.length > 0 && (
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase mb-3 border-b border-border-dark pb-1">
              Locations Mentioned
            </p>
            <div className="space-y-1">
              {locations.map((location) => (
                <div key={location.id} className="flex items-center gap-2 text-xs p-1">
                  <MaterialIcon
                    name="location_on"
                    className={`text-xs ${location.isPrimary ? 'text-emergency-red' : 'text-slate-500'}`}
                  />
                  <span className="text-slate-300">{location.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reliability Score */}
        <div className="pt-4 border-t border-border-dark">
          <div className="flex justify-between font-mono text-[10px] text-slate-500 mb-1">
            <span>DATA_RELIABILITY_SCORE</span>
            <span className="text-primary">{reliabilityScore}%</span>
          </div>
          <div className="h-1 bg-border-dark w-full">
            <div
              className="h-full bg-primary"
              style={{ width: `${reliabilityScore}%` }}
            />
          </div>
        </div>

        {/* Disclaimer */}
        <div className="p-3 bg-emergency-amber/5 border border-emergency-amber/20 rounded">
          <div className="flex items-start gap-2">
            <MaterialIcon name="warning" className="text-emergency-amber text-sm shrink-0 mt-0.5" />
            <p className="text-[9px] text-slate-400 leading-relaxed">
              All numerical values shown are experimental outputs of machine learning models and should not be interpreted as real or definitive measurements.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
