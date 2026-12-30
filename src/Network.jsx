import { useLayoutEffect, useRef, useState } from 'react'
import { Crosshair, Maximize2, Network as NetworkIcon, Plus } from 'lucide-react'
import { agents, colors, core, satelliteLinks, satellites } from './data'

const perimeter = ['atlas', 'echo', 'nova', 'prism', 'aegis', 'forge', 'index', 'orbit']
const outerLinks = perimeter.map((id, index) => [id, perimeter[(index + 1) % perimeter.length]])
const ringSizes = [113, 146, 184, 238, 290]
const diagonalPairs = [['atlas', 'prism'], ['orbit', 'nova'], ['index', 'prism'], ['orbit', 'aegis']]
const compactAgents = [[154, 91], [310, 54], [466, 91], [98, 202], [522, 202], [146, 314], [310, 351], [473, 314]]
const compactSatellites = [
  [36, 116], [87, 56], [222, 38], [231, 123], [381, 43], [430, 33],
  [532, 57], [582, 108], [593, 169], [588, 261], [537, 342], [565, 373],
  [410, 372], [213, 372], [91, 353], [51, 300], [41, 236], [32, 173],
]

function makeLayout(width, height, hub, supervisors, relays) {
  return {
    width, height, hub, supervisors, relays,
    points: Object.fromEntries([hub, ...supervisors, ...relays].map(point => [point.id, point])),
  }
}

const wideLayout = makeLayout(926, 346, core, agents, satellites)
const compactLayout = makeLayout(620, 412, { ...core, x: 310, y: 204 },
  agents.map((agent, index) => ({ ...agent, x: compactAgents[index][0], y: compactAgents[index][1] })),
  satellites.map((point, index) => ({ ...point, x: compactSatellites[index][0], y: compactSatellites[index][1] })),
)

function Edge({ from: start, to: end, kind }) {
  const dx = end.x - start.x
  const dy = end.y - start.y
  const length = Math.hypot(dx, dy)
  const angle = Math.atan2(dy, dx) * 180 / Math.PI
  return (
    <div
      className={`network-edge network-edge--${kind}`}
      data-link={`${start.id}:${end.id}`}
      style={{ left: start.x, top: start.y, width: length, '--angle': `${angle}deg`, '--edge': colors[end.color] }}
    >
      {kind === 'core' && <><i className="signal-packet" /><i className="signal-packet signal-packet--second" /></>}
    </div>
  )
}

function AgentNode({ agent, onInspect }) {
  const Icon = agent.icon
  return (
    <button
      className="agent-node group"
      style={{ left: agent.x, top: agent.y, '--accent': colors[agent.color] }}
      data-agent={agent.id}
      aria-label={`Inspect ${agent.name}, ${agent.role}`}
      onClick={() => onInspect(agent)}
    >
      <span className="node-halo" />
      <span className="node-avatar"><Icon size={20} strokeWidth={1.65} /></span>
      <span className="node-led" />
      <span className="node-label">
        <strong>{agent.name}</strong>
        <small>{agent.role}</small>
      </span>
    </button>
  )
}

function CoreNode({ hub, onInspect }) {
  return (
    <button
      className="core-node"
      style={{ left: hub.x, top: hub.y }}
      data-agent={core.id}
      aria-label="Inspect Swarm Core"
      onClick={() => onInspect(core)}
    >
      <span className="core-ring core-ring--outer" />
      <span className="core-ring core-ring--inner" />
      <span className="core-ring core-ring--dash" />
      <span className="core-hex core-hex--outer" />
      <span className="core-hex core-hex--inner" />
      <span className="core-hex core-hex--face" />
      <span className="core-tick core-tick--east" />
      <span className="core-tick core-tick--west" />
      <core.icon className="core-icon" size={36} strokeWidth={1.6} />
      <span className="core-label">SWARM CORE</span>
    </button>
  )
}

export function NetworkGraph({ onInspect }) {
  const viewport = useRef(null)
  const [{ layout, scale }, setGeometry] = useState({ layout: wideLayout, scale: 1 })

  useLayoutEffect(() => {
    const element = viewport.current
    const measure = () => {
      const width = element.clientWidth
      const height = element.clientHeight
      const layout = width / height < 2.12 ? compactLayout : wideLayout
      setGeometry({ layout, scale: Math.min(width / layout.width, height / layout.height, 1.72) })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const { width, height, hub, supervisors, relays, points } = layout
  const gridMarks = [
    [30, 27], [width - 30, 27], [30, height - 27], [width - 30, height - 27],
    [hub.x - 148, hub.y], [hub.x + 148, hub.y], [hub.x, 16], [hub.x, height - 15],
  ]

  return (
    <div className="network-viewport" ref={viewport}>
      <div className="network-grid" aria-hidden="true" />
      <div className="network-glow" aria-hidden="true" />
      <div className="network-world" style={{ width, height, '--graph-scale': scale, '--core-x': `${hub.x}px`, '--core-y': `${hub.y}px` }} aria-label="Swarm agent network">
        <div className="network-illustration" aria-hidden="true">
          {ringSizes.map(size => <div className="radar-ring" key={size} style={{ width: size, height: size }} />)}
          <div className="radar-axis radar-axis--x" />
          <div className="radar-axis radar-axis--y" />
          {gridMarks.map(([x, y]) => <Plus className="graph-cross" key={x + ':' + y} size={10} style={{ left: x, top: y }} />)}
          {diagonalPairs.map(([from, to]) => <Edge key={from + to} from={points[from]} to={points[to]} kind="mesh" />)}
          {outerLinks.map(([from, to]) => <Edge key={from + to} from={points[from]} to={points[to]} kind="mesh" />)}
          {satelliteLinks.map(([from, to]) => <Edge key={from + to} from={points[from]} to={points[to]} kind="relay" />)}
          {supervisors.map(agent => <Edge key={agent.id} from={hub} to={agent} kind="core" />)}
          {relays.map(point => (
            <span className="satellite-node" key={point.id} data-relay={point.id}
              style={{ left: point.x, top: point.y, '--accent': colors[point.color] }} />
          ))}
        </div>
        <CoreNode hub={hub} onInspect={onInspect} />
        {supervisors.map(agent => <AgentNode agent={agent} key={agent.id} onInspect={onInspect} />)}
      </div>
    </div>
  )
}

const legend = [['lime', 'Orchestrator'], ['cyan', 'Coordination'], ['violet', 'Intelligence'], ['orange', 'Execution']]

export function NetworkCard({ onInspect, onExpand }) {
  return (
    <section className="panel network-panel" data-card="network" aria-labelledby="network-heading">
      <header className="panel-header network-header">
        <div className="panel-title"><NetworkIcon size={17} /><h2 id="network-heading">Swarm topology</h2></div>
        <div className="flex items-center gap-2">
          <span className="topology-status"><span className="status-dot" /> MESH ONLINE</span>
          <button className="icon-button" onClick={onExpand} aria-label="Expand topology" title="Expand topology"><Maximize2 size={15} /></button>
        </div>
      </header>
      <div className="network-meta mono"><Crosshair size={12} /> EUR-WEST-01 <span /> SUPERVISOR MESH</div>
      <NetworkGraph onInspect={onInspect} />
      <div className="network-legend">
        <div className="legend-items">{legend.map(([color, label]) => (
          <span key={label}><i style={{ '--accent': colors[color] }} />{label}</span>
        ))}</div>
        <span className="mesh-total mono">8 SUPERVISORS <b>·</b> 46 LINKS</span>
      </div>
    </section>
  )
}
