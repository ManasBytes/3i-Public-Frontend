import { Link } from 'react-router-dom';
import type { IncidentDetail } from '../../types';
import { MaterialIcon } from '../common';

interface IncidentHeaderProps {
  incident: IncidentDetail;
}

const severityStyles = {
  CRITICAL: 'bg-emergency-red text-black',
  HIGH: 'bg-emergency-amber text-black',
  MEDIUM: 'bg-terminal-blue text-black',
  LOW: 'bg-slate-600 text-white',
};

const statusStyles = {
  ACTIVE_INVESTIGATION: { bg: 'bg-emergency-red/10', border: 'border-emergency-red', text: 'text-emergency-red', glow: 'status-glow-red' },
  MONITORING: { bg: 'bg-emergency-amber/10', border: 'border-emergency-amber', text: 'text-emergency-amber', glow: '' },
  RESOLVED: { bg: 'bg-primary/10', border: 'border-primary', text: 'text-primary', glow: '' },
  ARCHIVED: { bg: 'bg-slate-800', border: 'border-slate-600', text: 'text-slate-400', glow: '' },
};

export function IncidentHeader({ incident }: IncidentHeaderProps) {
  const statusStyle = statusStyles[incident.status];
  const statusLabel = incident.status.replace('_', ' ');

  return (
    <section className="h-28 border-b border-border-dark bg-panel-dark flex flex-col justify-center px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <MaterialIcon name="warning" className="text-[120px]" />
      </div>
      <div className="flex justify-between items-end relative z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <span className={`px-2 py-0.5 font-mono font-bold text-[10px] tracking-tighter ${severityStyles[incident.severity]}`}>
              {incident.severity}_SEVERITY
            </span>
            <span className="font-mono text-[10px] text-slate-500">
              T_STAMP: {incident.timestamp}
            </span>
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight uppercase">
            {incident.title}
          </h2>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className={`px-4 py-2 ${statusStyle.bg} border ${statusStyle.border} ${statusStyle.glow}`}>
            <p className={`font-mono text-[9px] uppercase tracking-widest leading-none mb-1 ${statusStyle.text}`}>
              Status
            </p>
            <p className={`font-mono text-lg font-bold leading-none ${statusStyle.text} ${incident.status === 'ACTIVE_INVESTIGATION' ? 'animate-pulse' : ''}`}>
              {statusLabel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IncidentNavBar({ caseId }: { caseId: string }) {
  return (
    <div className="hidden lg:flex items-center gap-4 text-[10px] font-mono text-slate-500 uppercase border-l border-border-dark pl-6">
      <Link to="/" className="text-primary cursor-pointer hover:underline">
        &lt; BACK_TO_DASHBOARD
      </Link>
      <span className="text-slate-700">|</span>
      <span>INCIDENT_ID: {caseId}</span>
    </div>
  );
}
