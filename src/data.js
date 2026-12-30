import {
  Aperture, AudioLines, Boxes, Compass, Database, RadioTower, ScanLine,
  ShieldCheck, Sparkles, Waypoints, Zap, CircleCheck, Layers3,
} from 'lucide-react'

export const colors = {
  lime: '#d0f96a',
  cyan: '#58e4e5',
  violet: '#ad9bff',
  orange: '#ffa475',
  muted: '#718084',
}

export const agents = [
  { id: 'atlas', name: 'ATLAS', role: 'Planner', color: 'cyan', icon: Compass, x: 231, y: 72, load: 64, description: 'Decomposes mission briefs into a dependency graph and allocates stages across the swarm.' },
  { id: 'echo', name: 'ECHO', role: 'Relay', color: 'violet', icon: AudioLines, x: 463, y: 49, load: 36, description: 'Synchronizes context and routes inter-agent messages across the cluster.' },
  { id: 'nova', name: 'NOVA', role: 'Research', color: 'orange', icon: Sparkles, x: 691, y: 72, load: 82, description: 'Collects source material, extracts evidence, and tracks citations for each workstream.' },
  { id: 'orbit', name: 'ORBIT', role: 'Observer', color: 'cyan', icon: RadioTower, x: 155, y: 174, load: 48, description: 'Monitors the event stream, tags anomalies, and reports congestion to the orchestrator.' },
  { id: 'prism', name: 'PRISM', role: 'Synthesis', color: 'violet', icon: Aperture, x: 771, y: 174, load: 75, description: 'Combines evidence from parallel workstreams into a single traceable result.' },
  { id: 'index', name: 'INDEX', role: 'Memory', color: 'violet', icon: Database, x: 243, y: 272, load: 51, description: 'Retrieves relevant context and commits verified artifacts to shared memory.' },
  { id: 'forge', name: 'FORGE', role: 'Execution', color: 'orange', icon: Boxes, x: 463, y: 294, load: 91, description: 'Executes scheduled transformations and streams intermediate artifacts to the swarm.' },
  { id: 'aegis', name: 'AEGIS', role: 'Verification', color: 'lime', icon: ShieldCheck, x: 680, y: 272, load: 59, description: 'Checks generated results against mission constraints and signs off on completed stages.' },
]

export const core = {
  id: 'core', name: 'SWARM CORE', role: 'Orchestrator', color: 'lime', icon: Waypoints, x: 463, y: 174, load: 68,
  description: 'Coordinates the eight visible supervisors and distributes work across 24 active agents.',
}

export const satellites = [
  { id: 't1', x: 69, y: 91, color: 'cyan' }, { id: 't2', x: 119, y: 58, color: 'cyan' },
  { id: 't3', x: 313, y: 40, color: 'cyan' }, { id: 't4', x: 359, y: 93, color: 'cyan' },
  { id: 't5', x: 558, y: 58, color: 'violet' }, { id: 't6', x: 611, y: 33, color: 'violet' },
  { id: 't7', x: 775, y: 48, color: 'orange' }, { id: 't8', x: 847, y: 83, color: 'orange' },
  { id: 't9', x: 863, y: 145, color: 'violet' }, { id: 't10', x: 876, y: 227, color: 'violet' },
  { id: 't11', x: 767, y: 285, color: 'lime' }, { id: 't12', x: 810, y: 314, color: 'lime' },
  { id: 't13', x: 562, y: 302, color: 'orange' }, { id: 't14', x: 351, y: 304, color: 'orange' },
  { id: 't15', x: 149, y: 291, color: 'violet' }, { id: 't16', x: 97, y: 266, color: 'violet' },
  { id: 't17', x: 56, y: 221, color: 'cyan' }, { id: 't18', x: 57, y: 155, color: 'cyan' },
]

export const satelliteLinks = [
  ['atlas', 't1'], ['atlas', 't2'], ['atlas', 't3'], ['atlas', 't4'], ['echo', 't3'], ['echo', 't5'],
  ['nova', 't5'], ['nova', 't6'], ['nova', 't7'], ['nova', 't8'], ['prism', 't7'], ['prism', 't9'],
  ['prism', 't10'], ['aegis', 't10'], ['aegis', 't11'], ['aegis', 't12'], ['aegis', 't13'],
  ['forge', 't13'], ['forge', 't14'], ['index', 't14'], ['index', 't15'], ['index', 't16'],
  ['orbit', 't16'], ['orbit', 't17'], ['orbit', 't18'], ['orbit', 't1'],
]

export const initialTasks = [
  { id: 'MSN-084', name: 'Market Signal Scan', agent: 'atlas', status: 'Running', progress: 78 },
  { id: 'MSN-083', name: 'Knowledge Graph Sync', agent: 'index', status: 'Running', progress: 54 },
  { id: 'MSN-082', name: 'Vector Index Refresh', agent: 'forge', status: 'Running', progress: 32 },
  { id: 'MSN-081', name: 'Consensus Validation', agent: 'aegis', status: 'Queued', progress: 0 },
]

export const initialEvents = [
  { id: 'ev-1', time: '14:32:08', title: 'Consensus reached', detail: 'AEGIS verified output · MSN-080', color: 'lime', icon: CircleCheck },
  { id: 'ev-2', time: '14:31:56', title: 'Context synchronized', detail: 'ECHO relayed 18.4 KB to PRISM', color: 'cyan', icon: RadioTower },
  { id: 'ev-3', time: '14:31:42', title: 'Parallel task dispatched', detail: 'ATLAS assigned 4 workstreams', color: 'violet', icon: Layers3 },
  { id: 'ev-4', time: '14:31:27', title: 'Latency threshold hit', detail: 'FORGE peaked at 84 ms', color: 'orange', icon: Zap },
  { id: 'ev-5', time: '14:31:12', title: 'Snapshot committed', detail: 'INDEX checkpoint · 8c2f1e', color: 'cyan', icon: Database },
  { id: 'ev-6', time: '14:30:58', title: 'Research batch indexed', detail: 'NOVA added 16 evidence sources', color: 'violet', icon: ScanLine },
]

export const throughput = [22, 32, 28, 40, 54, 43, 58, 62, 38, 51, 64, 48, 65, 81, 66, 83, 75, 58, 71, 91, 80, 96, 83, 100, 90, 97, 75, 94, 88, 100]
export const latency = [39, 40, 53, 44, 49, 34, 46, 31, 42, 29, 33, 24, 38, 31]
export const models = [
  { name: 'Claude Sonnet', value: 48, color: 'violet' },
  { name: 'GPT-4.1', value: 32, color: 'cyan' },
  { name: 'Gemini Flash', value: 20, color: 'orange' },
]
export const regions = [
  { name: 'EU West', zone: 'FRA', latency: 18 },
  { name: 'US East', zone: 'IAD', latency: 42 },
  { name: 'Asia Pacific', zone: 'SIN', latency: 71 },
]
