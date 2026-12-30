import { useEffect, useRef, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, CircleCheck, Command, Crosshair,
  LayoutGrid, ListTodo, Radio, ScanLine, Smartphone, Waypoints, X, Zap,
} from 'lucide-react'
import { AgentAvatar, Dashboard, EventList, Progress, TaskList } from './Dashboard'
import { NetworkGraph } from './Network'
import { agents, colors, initialEvents, initialTasks } from './data'

const navItems = [
  ['overview', 'Overview', LayoutGrid],
  ['agents', 'Agents', Waypoints],
  ['workflows', 'Workflows', ListTodo],
  ['telemetry', 'Telemetry', Activity],
]

const dialogTitles = {
  agents: 'Agent registry',
  workflows: 'Mission queue',
  telemetry: 'Event log',
  deploy: 'Deploy mission',
  network: 'Swarm topology',
  agent: 'Agent inspection',
  task: 'Mission details',
  operator: 'Operator session',
}

function Header({ view, onNavigate, capture, onCapture, onOperator }) {
  return (
    <header className="site-header">
      <div className="site-header-inner frame">
        <button className="brand" onClick={() => onNavigate('overview')} aria-label="SWARM OS overview">
          <span className="brand-icon"><Waypoints size={21} strokeWidth={2.1} /></span>
          <span>SWARM<span className="brand-os"> OS</span></span>
        </button>
        <span className="header-divider" />
        <span className="header-caption mono">CONTROL PLANE</span>
        <nav className="navigation" aria-label="Main navigation">
          {navItems.map(([id, label, Icon]) => (
            <button key={id} type="button" className={view === id ? 'nav-button active' : 'nav-button'} onClick={() => onNavigate(id)} aria-current={view === id ? 'page' : undefined}>
              <Icon size={14} strokeWidth={1.8} /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <span className="system-pill mono"><span className="status-dot" /> SYSTEM NOMINAL</span>
          <button className="capture-button" onClick={onCapture} aria-pressed={capture} title={capture ? 'Exit portrait capture' : 'Portrait capture mode'}>
            {capture ? <X size={15} /> : <Smartphone size={15} />}
            <span>{capture ? 'Exit capture' : 'Capture'}</span>
          </button>
          <button className="operator-avatar mono" aria-label="Operator session" title="Operator session" onClick={onOperator}>JD</button>
        </div>
      </div>
    </header>
  )
}

function Hero({ onDeploy }) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <div className="hero-eyebrow mono"><span className="signal-mark"><i /><i /><i /></span> AUTONOMOUS INTELLIGENCE</div>
        <h1 id="hero-heading">SWARM <span>OS</span><span className="wordmark-point" aria-hidden="true" /></h1>
        <p>Multi-Agent Intelligence System</p>
      </div>
      <div className="hero-actions">
        <div className="cluster-readout">
          <div className="cluster-field"><span className="mono">ACTIVE CLUSTER</span><strong><Radio size={15} /> EUR-WEST-01</strong></div>
          <div className="cluster-field"><span className="mono">SYSTEM UPTIME</span><strong>99.98<span className="cluster-percent">%</span></strong></div>
        </div>
        <button className="deploy-button" onClick={onDeploy}><Zap size={17} fill="currentColor" /><span>Deploy mission</span><ArrowUpRight className="deploy-arrow" size={17} /></button>
      </div>
      <span className="hero-guide hero-guide--left" aria-hidden="true" />
      <span className="hero-guide hero-guide--right" aria-hidden="true" />
    </section>
  )
}

function Modal({ modal, onClose, children }) {
  const dialog = useRef(null)

  useEffect(() => {
    if (modal && !dialog.current.open) dialog.current.showModal()
    if (!modal && dialog.current.open) dialog.current.close()
  }, [modal])

  return (
    <dialog ref={dialog} className={`console-dialog ${modal?.type === 'network' ? 'console-dialog--wide' : ''}`}
      aria-labelledby="dialog-heading" onClose={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      {modal && <div className="dialog-inner">
        <header className="dialog-header">
          <div><span className="mono dialog-eyebrow"><Crosshair size={12} /> SWARM CONTROL PLANE</span><h2 id="dialog-heading">{dialogTitles[modal.type]}</h2></div>
          <button className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={19} /></button>
        </header>
        <div className="dialog-body">{children}</div>
      </div>}
    </dialog>
  )
}

function DeployForm({ onDeploy }) {
  return (
    <form className="deploy-form" onSubmit={event => {
      event.preventDefault()
      const values = new FormData(event.currentTarget)
      if (values.get('mission').trim()) onDeploy(values.get('mission').trim(), values.get('agent'))
    }}>
      <label>Mission name<input name="mission" placeholder="e.g. Regional demand forecast" maxLength={55} required pattern=".*\S.*" /></label>
      <label>Supervisor<select name="agent">{agents.map(agent => <option key={agent.id} value={agent.id}>{agent.name} · {agent.role}</option>)}</select></label>
      <p>This run uses simulated agents and local telemetry.</p>
      <button className="deploy-button" type="submit"><Zap size={16} fill="currentColor" /> Launch mission <ArrowUpRight size={16} /></button>
    </form>
  )
}

function AgentDetail({ agent }) {
  return (
    <div className="agent-detail" style={{ '--accent': colors[agent.color] }}>
      <div className="detail-heading"><AgentAvatar agent={agent} size={28} /><div><h3>{agent.name}</h3><span>{agent.role}</span></div><span className="detail-status mono"><span className="status-dot" /> ONLINE</span></div>
      <p>{agent.description}</p>
      <div className="detail-progress"><span className="mono">CURRENT LOAD <strong>{agent.load}%</strong></span><Progress value={agent.load} color={agent.color} label="Agent load" /></div>
    </div>
  )
}

function AgentRegistry({ onInspect }) {
  return (
    <div className="registry-list">
      {agents.map(agent => (
        <button className="registry-row" key={agent.id} onClick={() => onInspect(agent)}>
          <AgentAvatar agent={agent} size={19} /><div><strong>{agent.name}</strong><span>{agent.role}</span></div>
          <span className="status-dot" aria-label="Online" /><ArrowRight size={16} />
        </button>
      ))}
    </div>
  )
}

function MissionDetail({ task, onInspect }) {
  const agent = agents.find(candidate => candidate.id === task.agent)
  return (
    <div className="mission-detail">
      <div className="detail-heading"><AgentAvatar agent={agent} size={24} /><div><h3>{task.name}</h3><span className="mono">{task.id}</span></div><span className="detail-status mono">{task.status}</span></div>
      <div className="detail-progress"><span className="mono">PROGRESS <strong>{task.progress}%</strong></span><Progress value={task.progress} color={agent.color} label="Mission progress" /></div>
      <button className="text-button" onClick={() => onInspect(agent)}>Inspect {agent.name} <ArrowRight size={15} /></button>
    </div>
  )
}

function OperatorDetail() {
  return (
    <div className="operator-detail">
      <div className="detail-heading"><span className="operator-avatar mono">JD</span><div><h3>Jordan Diaz</h3><span>Cluster operator</span></div><span className="detail-status mono">LOCAL SESSION</span></div>
      <div className="shortcut-row"><span>Deploy mission</span><kbd className="mono">D</kbd></div>
      <div className="shortcut-row"><span>Close dialog or exit capture mode</span><kbd className="mono">ESC</kbd></div>
    </div>
  )
}

const missionPhases = [
  { status: 'Running', progress: 28, delay: 900, title: 'Supervisor activated', icon: Waypoints, color: 'cyan' },
  { status: 'Running', progress: 67, delay: 2400, title: 'Workstreams synchronized', icon: Activity, color: 'violet' },
  { status: 'Complete', progress: 100, delay: 4200, title: 'Mission completed', icon: CircleCheck, color: 'lime' },
]

export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [events, setEvents] = useState(initialEvents)
  const [pausedEvents, setPausedEvents] = useState(null)
  const [modal, setModal] = useState(null)
  const [range, setRange] = useState('1H')
  const [ready, setReady] = useState(false)
  const [capture, setCapture] = useState(() => new URLSearchParams(window.location.search).get('capture') === 'portrait')
  const nextMission = useRef(85)
  const nextEvent = useRef(0)
  const missionTimers = useRef(new Set())
  const completed = tasks.filter(task => task.status === 'Complete').length
  const onInspect = agent => setModal({ type: 'agent', agent })
  const onTask = id => setModal({ type: 'task', id })
  const onNavigate = id => setModal(id === 'overview' ? null : { type: id })
  const onDeploy = () => setModal({ type: 'deploy' })

  useEffect(() => {
    let cancelled = false
    document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      if (cancelled) return
      setReady(true)
    })))
    const timers = missionTimers.current
    return () => {
      cancelled = true
      timers.forEach(id => window.clearTimeout(id))
      timers.clear()
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    document.documentElement.dataset.swarmReady = 'true'
    window.dispatchEvent(new Event('swarm:ready'))
  }, [ready])

  useEffect(() => {
    const handleKey = event => {
      if (event.repeat || event.altKey || event.metaKey || event.ctrlKey) return
      if (event.key === 'Escape' && capture && !modal) setCapture(false)
      if (event.key.toLowerCase() === 'd' && !modal && !event.target.closest?.('input, textarea, select, [contenteditable]')) setModal({ type: 'deploy' })
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [capture, modal])

  function appendEvent(title, detail, icon, color) {
    const number = ++nextEvent.current
    const time = new Date(Date.UTC(2026, 0, 1, 14, 32, 8 + number * 3)).toISOString().slice(11, 19)
    const event = { id: `run-${number}`, title, detail, time, icon, color }
    setEvents(current => [event, ...current].slice(0, 60))
  }

  function launchMission(name, agentId) {
    const agent = agents.find(candidate => candidate.id === agentId)
    const id = `MSN-${String(nextMission.current++).padStart(3, '0')}`
    setTasks(current => [{ id, name, agent: agentId, status: 'Queued', progress: 0 }, ...current])
    appendEvent('Mission queued', `${agent.name} assigned · ${id}`, ScanLine, 'cyan')
    setModal(null)

    missionPhases.forEach(phase => {
      const timer = window.setTimeout(() => {
        missionTimers.current.delete(timer)
        setTasks(current => current.map(task => task.id === id ? { ...task, status: phase.status, progress: phase.progress } : task))
        appendEvent(phase.title, `${agent.name} · ${id}`, phase.icon, phase.color)
      }, phase.delay)
      missionTimers.current.add(timer)
    })
  }

  const shownEvents = pausedEvents ?? events
  const activeView = navItems.some(([id]) => id === modal?.type) ? modal.type : 'overview'

  return (
    <div className={`site-shell ${capture ? 'capture-mode' : ''}`}>
      <Header view={activeView} onNavigate={onNavigate} capture={capture} onCapture={() => setCapture(current => !current)} onOperator={() => setModal({ type: 'operator' })} />
      <main className="frame">
        <Hero onDeploy={onDeploy} />
        <Dashboard tasks={tasks} events={shownEvents} completed={completed} paused={pausedEvents !== null}
          onPause={() => setPausedEvents(current => current ? null : events)}
          onTask={onTask} onWorkflow={() => onNavigate('workflows')} onTelemetry={() => onNavigate('telemetry')}
          onInspect={onInspect} onExpand={() => setModal({ type: 'network' })}
          range={range} onRange={setRange} latestTask={tasks.length > initialTasks.length ? tasks[0] : null} />
        <footer className="site-footer mono">
          <span><Command size={12} /> SWARM OS <span className="footer-dot">/</span> CONTROL PLANE <span className="footer-dot">/</span> V.2.8.4</span>
          <span className="footer-center"><span className="footer-rule" /> DISTRIBUTED SYSTEMS LAB <span className="footer-rule" /></span>
          <span className="footer-ready"><span className="status-dot" /> {ready ? 'REBUILD READY' : 'INITIALIZING'} <span className="footer-dot">/</span> SIMULATED DATA</span>
        </footer>
      </main>
      <Modal modal={modal} onClose={() => setModal(null)}>
        {modal?.type === 'deploy' && <DeployForm onDeploy={launchMission} />}
        {modal?.type === 'agents' && <AgentRegistry onInspect={onInspect} />}
        {modal?.type === 'agent' && <AgentDetail agent={modal.agent} />}
        {modal?.type === 'task' && <MissionDetail task={tasks.find(task => task.id === modal.id)} onInspect={onInspect} />}
        {modal?.type === 'workflows' && <><TaskList tasks={tasks} onTask={onTask} /><button className="deploy-button dialog-deploy" onClick={onDeploy}><Zap size={15} /> Deploy mission <ArrowDownRight size={16} /></button></>}
        {modal?.type === 'telemetry' && <EventList events={shownEvents} />}
        {modal?.type === 'network' && <NetworkGraph onInspect={onInspect} />}
        {modal?.type === 'operator' && <OperatorDetail />}
      </Modal>
    </div>
  )
}
