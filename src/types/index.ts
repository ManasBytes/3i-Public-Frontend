export interface CategoryData {
  name: string;
  count: number;
  color: 'primary' | 'emergency-red' | 'emergency-amber' | 'terminal-blue';
  percentage: number;
  open: number;
  closed: number;
}

export interface TimelineEntry {
  id: string;
  timestamp: string;
  source: string;
  sourceColor: 'blue' | 'slate' | 'red' | 'green' | 'yellow';
  category: string;
  categoryColor: 'emergency-amber' | 'emergency-red' | 'primary' | 'terminal-blue' | 'slate';
  headline: string;
  confidence: number;
  status: 'critical' | 'warning' | 'stable' | 'active';
}

export interface RegionalHotspot {
  region: string;
  status: 'CRITICAL' | 'WARNING' | 'STABLE';
  color: 'emergency-red' | 'emergency-amber' | 'slate';
}

export interface MetricData {
  label: string;
  value: string | number;
  change?: string;
  status?: string;
}

// Incident Detail Types
export interface SourceUpdate {
  id: string;
  source: string;
  sourceColor: 'reuters' | 'bbc' | 'toi' | 'aljazeera' | 'blue';
  description: string;
  updateCount: number;
  lastUpdate: string;
}

export interface TimelinePhase {
  id: string;
  phase: string;
  events: PhaseEvent[];
}

export interface PhaseEvent {
  id: string;
  source: string;
  sourceColor: 'reuters' | 'bbc' | 'toi' | 'aljazeera' | 'primary' | 'blue';
  timestamp: string;
  confidence: number;
  description: string;
  isOfficial?: boolean;
}

export interface ExtractedEntity {
  id: string;
  name: string;
  type: 'Official' | 'Watchlist' | 'Correspondent' | 'Suspect' | 'Witness';
}

export interface LocationEntity {
  id: string;
  name: string;
  isPrimary?: boolean;
}

export interface IncidentDetail {
  id: string;
  caseId: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  timestamp: string;
  title: string;
  status: 'ACTIVE_INVESTIGATION' | 'MONITORING' | 'RESOLVED' | 'ARCHIVED';
  sources: SourceUpdate[];
  timeline: TimelinePhase[];
  entities: ExtractedEntity[];
  locations: LocationEntity[];
  reliabilityScore: number;
}
