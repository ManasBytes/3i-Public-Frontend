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
