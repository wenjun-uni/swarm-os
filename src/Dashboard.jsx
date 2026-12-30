import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, ChartNoAxesColumnIncreasing, CircleDot,
  Clock3, Cpu, Globe2, Layers3, ListTodo, Pause, Play, Radio, ShieldCheck, Waypoints, Zap,
} from 'lucide-react'
import { agents, colors, latency, models, regions, throughput } from './data'
import { NetworkCard } from './Network'

export function Progress({ value, color = 'lime', label }) {
  return (
    <div className="progress-track" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${value}%`, '--accent': colors[color] }} />
    </div>
  )
}

export function AgentAvatar({ agent, size = 15 }) {
  const Icon = agent.icon
  return <span className="agent-avatar" style={{ '--accent': colors[agent.color] }}><Icon size={size} strokeWidth={1.7} /></span>
}

function PanelTitle({ id, icon: Icon, children }) {
  return <div className="panel-title"><Icon size={16} /><h2 id={id}>{children}</h2></div>
}

function Bars({ values, compact = false }) {
  return (
    <div className={`chart-bars ${compact ? 'chart-bars--compact' : ''}`} aria-hidden="true">
      {values.map((value, index) => (
        <span key={index} className={index === values.length - 1 ? 'latest-bar' : ''} style={{ '--bar-height': `${value}%`, '--bar-alpha': 0.3 + index / values.length * 0.6 }} />
      ))}
    </div>
  )
}

function Sparkline({ values }) {
  const step = 8
  return (
    <div className="sparkline" aria-hidden="true">
      <div className="sparkline-grid" />
      {values.slice(1).map((value, index) => {
        const delta = (value - values[index]) * 0.77
        const angle = Math.atan2(delta, step) * 180 / Math.PI
        return <span className="spark-segment" key={index} style={{ left: index * step, top: values[index] * 0.77, width: Math.hypot(step, delta) + 0.6, transform: `rotate(${angle}deg)` }} />
      })}
      <i className="spark-end" style={{ left: (values.length - 1) * step, top: values.at(-1) * 0.77 }} />
    </div>
  )
}

function Metric({ id, title, icon: Icon, color, value, unit, note, chart }) {
  return (
    <section className="panel metric-card" data-card={id} aria-labelledby={`${id}-heading`} style={{ '--accent': colors[color] }}>
      <h2 className="metric-label" id={`${id}-heading`}><Icon size={15} />{title}</h2>
      <div className="metric-value">{value}{unit && <span className="metric-unit">{unit}</span>}</div>
      <div className="metric-note">{note}</div>
      <div className="metric-visual">{chart}</div>
    </section>
  )
}

function Metrics({ completed }) {
  return (
    <div className="metrics-row">
      <Metric id="active-agents" title="Active agents" icon={Waypoints} color="cyan" value="24" unit="/ 28"
        note={<><span className="status-dot" /> 4 on standby</>}
        chart={<div className="avatar-stack" aria-hidden="true">{[agents[0], agents[4], agents[6]].map(agent => <AgentAvatar agent={agent} key={agent.id} />)}<span className="avatar-overflow">+21</span></div>} />
      <Metric id="tasks-executed" title="Tasks executed" icon={Layers3} color="lime" value={(1284 + completed).toLocaleString('en-US')}
        note={<><span className="metric-delta"><ArrowUpRight size={13} /> 18.6%</span> vs. last hour</>}
        chart={<Bars values={throughput.slice(16)} compact />} />
      <Metric id="consensus" title="Consensus rate" icon={ShieldCheck} color="orange" value="99.4" unit="%"
        note={<><span className="metric-delta"><ArrowUpRight size={13} /> 0.8%</span> above target</>}
        chart={<div className="consensus-bars" aria-hidden="true">{Array.from({ length: 13 }, (_, index) => <span key={index} style={{ opacity: index === 12 ? 0.15 : 0.25 + index * 0.06 }} />)}</div>} />
      <Metric id="latency" title="Avg. latency" icon={Zap} color="violet" value="42" unit="ms"
        note={<><span className="metric-delta"><ArrowDownRight size={13} /> 6 ms</span> vs. last hour</>} chart={<Sparkline values={latency} />} />
    </div>
  )
}

const taskStatusColors = { Running: 'cyan', Queued: 'muted', Complete: 'lime' }

export function TaskList({ tasks, onTask }) {
  return (
    <div className="task-list">
      {tasks.map(task => {
        const agent = agents.find(item => item.id === task.agent)
        const color = task.status === 'Running' ? agent.color : taskStatusColors[task.status]
        return (
          <button className="task-row" key={task.id} onClick={() => onTask(task.id)} data-task={task.id}>
            <AgentAvatar agent={agent} size={16} />
            <div className="task-copy">
              <strong>{task.name}</strong>
              <span className="task-meta mono">{task.id} <b>·</b> {agent.name}</span>
              <Progress value={task.progress} color={color} label={`${task.name} progress`} />
            </div>
            <div className="task-state" style={{ '--accent': colors[color] }}>
              <span>{task.status}</span><strong className="mono">{task.progress}%</strong>
            </div>
          </button>
        )
      })}
    </div>
  )
}

function TasksCard({ tasks, onTask, onWorkflow }) {
  const running = tasks.filter(task => task.status === 'Running').length
  return (
    <section className="panel task-panel" data-card="tasks" aria-labelledby="tasks-heading">
      <header className="panel-header"><PanelTitle id="tasks-heading" icon={ListTodo}>Mission queue</PanelTitle><span className="count-chip mono">{running} ACTIVE</span></header>
      <TaskList tasks={tasks.slice(0, 4)} onTask={onTask} />
      <button className="panel-footer text-button" onClick={onWorkflow}>All missions <ArrowRight size={15} /></button>
    </section>
  )
}

export function EventList({ events }) {
  return (
    <ol className="event-list">
      {events.map(({ id, time, title, detail, color, icon: Icon }) => (
        <li className="event-row" key={id} data-event={id} style={{ '--accent': colors[color] }}>
          <span className="event-icon"><Icon size={14} strokeWidth={1.8} /></span>
          <div className="event-content">
            <div className="event-title"><strong>{title}</strong><time className="mono">{time}</time></div>
            <div className="event-detail">{detail}</div>
          </div>
        </li>
      ))}
    </ol>
  )
}

function ActivityCard({ events, paused, onPause, onTelemetry }) {
  return (
    <section className="panel activity-panel" data-card="activity" aria-labelledby="activity-heading">
      <header className="panel-header">
        <PanelTitle id="activity-heading" icon={Activity}>Activity stream</PanelTitle>
        <div className="flex items-center gap-2">
          <span className={`activity-badge mono ${paused ? 'is-paused' : ''}`}><span className="status-dot" />{paused ? 'PAUSED' : 'LIVE'}</span>
          <button className="icon-button" aria-label={paused ? 'Resume stream' : 'Pause stream'} title={paused ? 'Resume stream' : 'Pause stream'} onClick={onPause}>
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
      </header>
      <EventList events={events.slice(0, 5)} />
      <button className="panel-footer text-button" onClick={onTelemetry}>Event log <ArrowRight size={15} /></button>
    </section>
  )
}

function ResourceCard() {
  const resources = [['CPU', 68, 'cyan'], ['Memory', 51, 'violet'], ['GPU', 82, 'orange']]
  return (
    <section className="panel lower-panel resources-panel" data-card="resources" aria-labelledby="resources-heading">
      <header className="panel-header"><PanelTitle id="resources-heading" icon={Cpu}>Compute load</PanelTitle></header>
      <div className="resource-list">
        {resources.map(([name, value, color]) => <div className="resource-row" key={name}><span>{name}</span><Progress value={value} color={color} label={name} /><strong className="mono">{value}%</strong></div>)}
      </div>
    </section>
  )
}

const ranges = {
  '1H': { values: throughput, labels: ['13:30', '13:45', '14:00', '14:15', '14:30'], rate: 86 },
  '6H': { values: [20, 35, 29, 43, 37, 31, 47, 52, 39, 63, 53, 69, 64, 72, 66, 71, 78, 69, 82, 89, 72, 87, 91, 95, 81, 99, 86, 97, 90, 100], labels: ['08:30', '10:00', '11:30', '13:00', '14:30'], rate: 71 },
}

function ThroughputCard({ range, onRange }) {
  const series = ranges[range]
  return (
    <section className="panel lower-panel throughput-panel" data-card="throughput" aria-labelledby="throughput-heading">
      <header className="panel-header">
        <PanelTitle id="throughput-heading" icon={ChartNoAxesColumnIncreasing}>Throughput</PanelTitle>
        <div className="segment-control mono" aria-label="Throughput time range">
          {Object.keys(ranges).map(key => <button key={key} aria-pressed={key === range} onClick={() => onRange(key)}>{key}</button>)}
        </div>
      </header>
      <div className="throughput-body">
        <div className="throughput-reading"><strong>{series.rate}</strong> <span>tasks / min</span></div>
        <div className="throughput-grid"><Bars values={series.values} /></div>
        <div className="chart-ticks mono">{series.labels.map(time => <span key={time}>{time}</span>)}</div>
      </div>
    </section>
  )
}

function TimelineCard({ latestTask }) {
  const completed = latestTask?.status === 'Complete'
  const steps = [
    ['Plan initialized', '14:28', 'lime'],
    ['Agents assigned', '14:29', 'lime'],
    [completed ? 'Execution verified' : 'Execution phase', latestTask ? latestTask.id : 'CURRENT', completed ? 'lime' : 'cyan'],
    ['Report archived', 'NEXT', 'muted'],
  ]
  return (
    <section className="panel lower-panel timeline-panel" data-card="timeline" aria-labelledby="timeline-heading">
      <header className="panel-header"><PanelTitle id="timeline-heading" icon={Clock3}>Run timeline</PanelTitle></header>
      <ol className="timeline">
        {steps.map(([title, time, color]) => <li key={title} style={{ '--accent': colors[color] }}><CircleDot size={11} /><span>{title}</span><time className="mono">{time}</time></li>)}
      </ol>
    </section>
  )
}

function ModelCard() {
  let offset = 0
  const sectors = models.map(model => {
    const start = offset
    offset += model.value
    return `transparent 0% ${start + 0.7}%, ${colors[model.color]} ${start + 0.7}% ${offset - 0.7}%, transparent ${offset - 0.7}% 100%`
  })
  return (
    <section className="panel lower-panel model-panel" data-card="models" aria-labelledby="models-heading">
      <header className="panel-header"><PanelTitle id="models-heading" icon={Layers3}>Model routing</PanelTitle></header>
      <div className="model-content">
        <div className="model-donut" aria-hidden="true">
          {sectors.map((sector, index) => <span key={models[index].name} style={{ background: `conic-gradient(from 12deg, ${sector})` }} />)}
          <div><strong>03</strong><small className="mono">MODELS</small></div>
        </div>
        <ul className="model-list">{models.map(model => <li key={model.name}><i style={{ background: colors[model.color] }} /><span>{model.name}</span><strong className="mono">{model.value}%</strong></li>)}</ul>
      </div>
    </section>
  )
}

function RegionCard() {
  return (
    <section className="panel lower-panel regions-panel" data-card="regions" aria-labelledby="regions-heading">
      <header className="panel-header"><PanelTitle id="regions-heading" icon={Globe2}>Edge regions</PanelTitle><span className="status-dot" title="All regions operational" /></header>
      <ul className="region-list">{regions.map(region => <li key={region.zone}><Radio size={13} /><span>{region.name}<small className="mono">{region.zone}</small></span><strong className="mono">{region.latency}<small> ms</small></strong></li>)}</ul>
    </section>
  )
}

export function Dashboard({
  tasks, events, completed, paused, onPause, onTask, onWorkflow, onTelemetry, onInspect,
  onExpand, range, onRange, latestTask,
}) {
  return (
    <div className="dashboard" id="overview">
      <Metrics completed={completed} />
      <div className="operations-row">
        <NetworkCard onInspect={onInspect} onExpand={onExpand} />
        <TasksCard tasks={tasks} onTask={onTask} onWorkflow={onWorkflow} />
        <ActivityCard events={events} paused={paused} onPause={onPause} onTelemetry={onTelemetry} />
      </div>
      <div className="analysis-row">
        <ResourceCard />
        <ThroughputCard range={range} onRange={onRange} />
        <TimelineCard latestTask={latestTask} />
        <ModelCard />
        <RegionCard />
      </div>
    </div>
  )
}
