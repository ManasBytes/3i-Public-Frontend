import { useParams, Navigate, Link } from 'react-router-dom';
import { Header, Footer } from '../components/layout';
import {
  IncidentHeader,
  SourceAggregation,
  PulseTimeline,
  ExtractedEntities,
} from '../components/incident';
import { getIncidentById } from '../data/mockData';

export function IncidentDetail() {
  const { id } = useParams<{ id: string }>();
  const incident = id ? getIncidentById(id) : undefined;

  if (!incident) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden selection:bg-primary selection:text-black">
      <Header>
        <div className="hidden lg:flex items-center gap-4 text-[10px] font-mono text-slate-500 uppercase border-l border-border-dark pl-6">
          <Link to="/" className="text-primary cursor-pointer hover:underline">
            &lt; BACK_TO_DASHBOARD
          </Link>
          <span className="text-slate-700">|</span>
          <span>INCIDENT_ID: {incident.caseId}</span>
        </div>
      </Header>
      <IncidentHeader incident={incident} />
      <main className="flex-1 flex overflow-hidden min-h-0">
        <SourceAggregation sources={incident.sources} />
        <PulseTimeline phases={incident.timeline} />
        <ExtractedEntities
          caseId={incident.caseId}
          entities={incident.entities}
          locations={incident.locations}
          reliabilityScore={incident.reliabilityScore}
        />
      </main>
      <Footer />
    </div>
  );
}
