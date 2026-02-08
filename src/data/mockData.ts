import type { CategoryData, TimelineEntry, RegionalHotspot, IncidentDetail } from '../types';

export const categoryData: CategoryData[] = [
  {
    name: 'Financial Crime',
    count: 1402,
    color: 'primary',
    percentage: 72,
    open: 142,
    closed: 1260,
  },
  {
    name: 'Civil Unrest',
    count: 842,
    color: 'emergency-amber',
    percentage: 45,
    open: 388,
    closed: 454,
  },
  {
    name: 'Cyber Warfare',
    count: 2110,
    color: 'emergency-red',
    percentage: 89,
    open: 1023,
    closed: 1087,
  },
  {
    name: 'Natural Disaster',
    count: 156,
    color: 'terminal-blue',
    percentage: 12,
    open: 12,
    closed: 144,
  },
];

export const timelineData: TimelineEntry[] = [
  {
    id: '1',
    timestamp: '12:44:02.10',
    source: 'REUTERS',
    sourceColor: 'blue',
    category: 'UNREST',
    categoryColor: 'emergency-amber',
    headline: 'Regional protest escalating in Hong Kong financial district. Tear gas deployed.',
    confidence: 98,
    status: 'active',
  },
  {
    id: '2',
    timestamp: '12:42:55.82',
    source: 'AP_WIRE',
    sourceColor: 'slate',
    category: 'CYBER',
    categoryColor: 'emergency-red',
    headline: 'Zero-day exploit detected targeting SWIFT banking protocols in SE Asia nodes.',
    confidence: 94,
    status: 'critical',
  },
  {
    id: '3',
    timestamp: '12:40:12.33',
    source: 'BBC_NEWS',
    sourceColor: 'red',
    category: 'POLITIC',
    categoryColor: 'primary',
    headline: 'Flash: Parliamentary session suspended in London amid security concern.',
    confidence: 72,
    status: 'stable',
  },
  {
    id: '4',
    timestamp: '12:38:01.05',
    source: 'AL_JAZEERA',
    sourceColor: 'green',
    category: 'NATRES',
    categoryColor: 'terminal-blue',
    headline: 'Magnitude 4.5 seismic activity recorded near offshore oil platform, Sector 7.',
    confidence: 99,
    status: 'active',
  },
  {
    id: '5',
    timestamp: '12:35:19.44',
    source: 'WSJ_INT',
    sourceColor: 'yellow',
    category: 'FINANCE',
    categoryColor: 'slate',
    headline: 'Major stock exchange halt: Technical glitch or coordinated sell-off?',
    confidence: 61,
    status: 'stable',
  },
  {
    id: '6',
    timestamp: '12:34:44.22',
    source: 'TOI_WEB',
    sourceColor: 'slate',
    category: 'CRIME',
    categoryColor: 'emergency-amber',
    headline: 'Organized heist reported in Mumbai Diamond District. Multiple arrests.',
    confidence: 100,
    status: 'active',
  },
  {
    id: '7',
    timestamp: '12:30:10.01',
    source: 'CNN_WIRE',
    sourceColor: 'blue',
    category: 'INTEL',
    categoryColor: 'emergency-red',
    headline: 'Unconfirmed reports of border skirmish in contested Northern Territory.',
    confidence: 45,
    status: 'warning',
  },
  {
    id: '8',
    timestamp: '12:28:45.92',
    source: 'SOCIAL_X',
    sourceColor: 'slate',
    category: 'TREND',
    categoryColor: 'slate',
    headline: "Rapid increase in keyword 'Blackout' across Eastern Seaboard. Scraper analyzing.",
    confidence: 52,
    status: 'stable',
  },
];

export const regionalHotspots: RegionalHotspot[] = [
  { region: 'ASIA_PACIFIC', status: 'CRITICAL', color: 'emergency-red' },
  { region: 'NORTH_AMERICA', status: 'STABLE', color: 'slate' },
  { region: 'EUROPE_CENTRAL', status: 'WARNING', color: 'emergency-amber' },
];

export const terminalLogs: string[] = [
  '>> INITIATING HEURISTIC SCAN...',
  '>> DATA SOURCE: 12.01.21.0 [ENCRYPTED]',
  '>> PARSING 12,401 ENTRIES PER SECOND',
  '>> THREAD_ID: 0x4f12 - STATUS: RUNNING',
  '>> WARNING: ANOMALY DETECTED IN NODE_B',
  '>> RE-ROUTING TRAFFIC VIA BACKUP_ALPHA',
  '>> SYSTEM STABLE.',
];

// Incident Details Mock Data
export const incidentDetails: Record<string, IncidentDetail> = {
  '1': {
    id: '1',
    caseId: 'HK-0812-CR',
    severity: 'CRITICAL',
    timestamp: '2024-08-12 // 12:44:02 UTC',
    title: 'Hong Kong Financial District: Massive Civil Unrest Evolution',
    status: 'ACTIVE_INVESTIGATION',
    sources: [
      {
        id: 's1',
        source: 'Reuters',
        sourceColor: 'reuters',
        description: 'Mainstream coverage of street movements.',
        updateCount: 14,
        lastUpdate: '2M AGO',
      },
      {
        id: 's2',
        source: 'BBC News',
        sourceColor: 'bbc',
        description: 'Detailed regional analysis and political context.',
        updateCount: 8,
        lastUpdate: '5M AGO',
      },
      {
        id: 's3',
        source: 'TOI_WEB',
        sourceColor: 'toi',
        description: 'Impact on international trade corridors.',
        updateCount: 5,
        lastUpdate: '12M AGO',
      },
      {
        id: 's4',
        source: 'SOCIAL_X',
        sourceColor: 'blue',
        description: 'Live sentiment and raw visual data feeds.',
        updateCount: 42,
        lastUpdate: 'LIVE',
      },
    ],
    timeline: [
      {
        id: 'p1',
        phase: 'Phase I: Initial Report',
        events: [
          {
            id: 'e1',
            source: 'Reuters',
            sourceColor: 'reuters',
            timestamp: '12:30:04',
            confidence: 92,
            description: 'First visual confirmation of crowd assembly near the Stock Exchange. Local security forces observed mobilizing.',
          },
        ],
      },
      {
        id: 'p2',
        phase: 'Phase II: Local Confirmation',
        events: [
          {
            id: 'e2',
            source: 'BBC',
            sourceColor: 'bbc',
            timestamp: '12:35:19',
            confidence: 98,
            description: 'Live correspondent reports tear gas deployment. Banking centers closing gates. Official threat advisory issued by regional HK authority.',
          },
          {
            id: 'e3',
            source: 'TOI',
            sourceColor: 'toi',
            timestamp: '12:38:44',
            confidence: 85,
            description: 'Global trade analysts project 0.5% volatility spike in APAC indices following the HK exchange suspension.',
          },
        ],
      },
      {
        id: 'p3',
        phase: 'Phase III: Official Statement',
        events: [
          {
            id: 'e4',
            source: 'OFFICIAL_GOV',
            sourceColor: 'primary',
            timestamp: '12:44:02',
            confidence: 100,
            description: 'Emergency protocol Alpha-4 initiated. All financial operations halted until 09:00 local time tomorrow.',
            isOfficial: true,
          },
        ],
      },
    ],
    entities: [
      { id: 'ent1', name: 'Director Gen. Wei Lu', type: 'Official' },
      { id: 'ent2', name: 'Chen Fang (Local Leader)', type: 'Watchlist' },
      { id: 'ent3', name: 'Sarah Jenkins (BBC)', type: 'Correspondent' },
    ],
    locations: [
      { id: 'loc1', name: 'Central District, Hong Kong', isPrimary: true },
      { id: 'loc2', name: 'HK Stock Exchange (HKEX)' },
      { id: 'loc3', name: 'Legislative Council Complex' },
    ],
    reliabilityScore: 94.8,
  },
  '2': {
    id: '2',
    caseId: 'CY-2024-0812',
    severity: 'CRITICAL',
    timestamp: '2024-08-12 // 12:42:55 UTC',
    title: 'Zero-Day Exploit Targeting SWIFT Banking Protocols',
    status: 'ACTIVE_INVESTIGATION',
    sources: [
      {
        id: 's1',
        source: 'AP_WIRE',
        sourceColor: 'reuters',
        description: 'Initial technical analysis and threat assessment.',
        updateCount: 8,
        lastUpdate: '3M AGO',
      },
      {
        id: 's2',
        source: 'Reuters',
        sourceColor: 'reuters',
        description: 'Banking sector response and mitigation efforts.',
        updateCount: 6,
        lastUpdate: '7M AGO',
      },
    ],
    timeline: [
      {
        id: 'p1',
        phase: 'Phase I: Detection',
        events: [
          {
            id: 'e1',
            source: 'CERT_ASIA',
            sourceColor: 'reuters',
            timestamp: '12:38:22',
            confidence: 96,
            description: 'Anomalous traffic patterns detected in SE Asian banking nodes. Initial IOC signatures captured.',
          },
        ],
      },
      {
        id: 'p2',
        phase: 'Phase II: Confirmation',
        events: [
          {
            id: 'e2',
            source: 'AP_WIRE',
            sourceColor: 'reuters',
            timestamp: '12:42:55',
            confidence: 94,
            description: 'Zero-day exploit confirmed targeting SWIFT protocols. Multiple banks in Singapore and Malaysia affected.',
          },
        ],
      },
    ],
    entities: [
      { id: 'ent1', name: 'SWIFT Security Team', type: 'Official' },
      { id: 'ent2', name: 'APT-41 (Suspected)', type: 'Suspect' },
    ],
    locations: [
      { id: 'loc1', name: 'Singapore Financial Hub', isPrimary: true },
      { id: 'loc2', name: 'Kuala Lumpur Banking District' },
    ],
    reliabilityScore: 88.2,
  },
  '3': {
    id: '3',
    caseId: 'UK-2024-0812',
    severity: 'HIGH',
    timestamp: '2024-08-12 // 12:40:12 UTC',
    title: 'Parliamentary Session Suspended Amid Security Concern',
    status: 'MONITORING',
    sources: [
      {
        id: 's1',
        source: 'BBC News',
        sourceColor: 'bbc',
        description: 'Live coverage from Westminster.',
        updateCount: 12,
        lastUpdate: '1M AGO',
      },
    ],
    timeline: [
      {
        id: 'p1',
        phase: 'Phase I: Initial Alert',
        events: [
          {
            id: 'e1',
            source: 'BBC',
            sourceColor: 'bbc',
            timestamp: '12:40:12',
            confidence: 72,
            description: 'Parliamentary session suspended. Security personnel evacuating non-essential staff.',
          },
        ],
      },
    ],
    entities: [
      { id: 'ent1', name: 'Met Police Commissioner', type: 'Official' },
    ],
    locations: [
      { id: 'loc1', name: 'Westminster, London', isPrimary: true },
      { id: 'loc2', name: 'Houses of Parliament' },
    ],
    reliabilityScore: 72.0,
  },
  '4': {
    id: '4',
    caseId: 'SEA-2024-0812',
    severity: 'MEDIUM',
    timestamp: '2024-08-12 // 12:38:01 UTC',
    title: 'Seismic Activity Near Offshore Oil Platform, Sector 7',
    status: 'MONITORING',
    sources: [
      {
        id: 's1',
        source: 'Al Jazeera',
        sourceColor: 'aljazeera',
        description: 'Regional geological monitoring updates.',
        updateCount: 4,
        lastUpdate: '8M AGO',
      },
    ],
    timeline: [
      {
        id: 'p1',
        phase: 'Phase I: Detection',
        events: [
          {
            id: 'e1',
            source: 'AL_JAZEERA',
            sourceColor: 'aljazeera',
            timestamp: '12:38:01',
            confidence: 99,
            description: 'Magnitude 4.5 seismic activity recorded. No immediate structural damage reported.',
          },
        ],
      },
    ],
    entities: [],
    locations: [
      { id: 'loc1', name: 'Sector 7 Oil Platform', isPrimary: true },
    ],
    reliabilityScore: 99.0,
  },
  '5': {
    id: '5',
    caseId: 'FIN-2024-0812',
    severity: 'MEDIUM',
    timestamp: '2024-08-12 // 12:35:19 UTC',
    title: 'Major Stock Exchange Halt: Technical Glitch Investigation',
    status: 'MONITORING',
    sources: [
      {
        id: 's1',
        source: 'WSJ_INT',
        sourceColor: 'reuters',
        description: 'Financial market analysis and expert commentary.',
        updateCount: 7,
        lastUpdate: '4M AGO',
      },
    ],
    timeline: [
      {
        id: 'p1',
        phase: 'Phase I: Halt Detected',
        events: [
          {
            id: 'e1',
            source: 'WSJ_INT',
            sourceColor: 'reuters',
            timestamp: '12:35:19',
            confidence: 61,
            description: 'Trading halt triggered. Investigation underway to determine if technical glitch or coordinated action.',
          },
        ],
      },
    ],
    entities: [],
    locations: [
      { id: 'loc1', name: 'NYSE Trading Floor', isPrimary: true },
    ],
    reliabilityScore: 61.0,
  },
  '6': {
    id: '6',
    caseId: 'IN-2024-0812',
    severity: 'HIGH',
    timestamp: '2024-08-12 // 12:34:44 UTC',
    title: 'Organized Heist in Mumbai Diamond District',
    status: 'ACTIVE_INVESTIGATION',
    sources: [
      {
        id: 's1',
        source: 'TOI_WEB',
        sourceColor: 'toi',
        description: 'Local crime coverage and police statements.',
        updateCount: 9,
        lastUpdate: '2M AGO',
      },
    ],
    timeline: [
      {
        id: 'p1',
        phase: 'Phase I: Incident Report',
        events: [
          {
            id: 'e1',
            source: 'TOI',
            sourceColor: 'toi',
            timestamp: '12:34:44',
            confidence: 100,
            description: 'Organized heist reported. Multiple suspects apprehended. Investigation ongoing.',
          },
        ],
      },
    ],
    entities: [
      { id: 'ent1', name: 'Mumbai Police Commissioner', type: 'Official' },
      { id: 'ent2', name: 'Unknown Suspects (4)', type: 'Suspect' },
    ],
    locations: [
      { id: 'loc1', name: 'Mumbai Diamond District', isPrimary: true },
      { id: 'loc2', name: 'Zaveri Bazaar' },
    ],
    reliabilityScore: 100.0,
  },
  '7': {
    id: '7',
    caseId: 'INT-2024-0812',
    severity: 'HIGH',
    timestamp: '2024-08-12 // 12:30:10 UTC',
    title: 'Border Skirmish Reports in Contested Northern Territory',
    status: 'MONITORING',
    sources: [
      {
        id: 's1',
        source: 'CNN_WIRE',
        sourceColor: 'bbc',
        description: 'Unconfirmed field reports from border region.',
        updateCount: 3,
        lastUpdate: '15M AGO',
      },
    ],
    timeline: [
      {
        id: 'p1',
        phase: 'Phase I: Unconfirmed Reports',
        events: [
          {
            id: 'e1',
            source: 'CNN_WIRE',
            sourceColor: 'bbc',
            timestamp: '12:30:10',
            confidence: 45,
            description: 'Unconfirmed reports of border skirmish. Awaiting official confirmation from both parties.',
          },
        ],
      },
    ],
    entities: [],
    locations: [
      { id: 'loc1', name: 'Contested Northern Territory', isPrimary: true },
    ],
    reliabilityScore: 45.0,
  },
  '8': {
    id: '8',
    caseId: 'SOC-2024-0812',
    severity: 'LOW',
    timestamp: '2024-08-12 // 12:28:45 UTC',
    title: 'Keyword Trend Analysis: "Blackout" Surge on Eastern Seaboard',
    status: 'MONITORING',
    sources: [
      {
        id: 's1',
        source: 'SOCIAL_X',
        sourceColor: 'blue',
        description: 'Social media trend analysis and sentiment tracking.',
        updateCount: 28,
        lastUpdate: 'LIVE',
      },
    ],
    timeline: [
      {
        id: 'p1',
        phase: 'Phase I: Trend Detection',
        events: [
          {
            id: 'e1',
            source: 'SOCIAL_X',
            sourceColor: 'blue',
            timestamp: '12:28:45',
            confidence: 52,
            description: 'Rapid increase in keyword "Blackout" across Eastern Seaboard. Scraper analyzing context and origin.',
          },
        ],
      },
    ],
    entities: [],
    locations: [
      { id: 'loc1', name: 'US Eastern Seaboard', isPrimary: true },
    ],
    reliabilityScore: 52.0,
  },
};

export const getIncidentById = (id: string): IncidentDetail | undefined => {
  return incidentDetails[id];
};
