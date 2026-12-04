import { useEffect, useState } from 'react';
import { Pause, Play, Square } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Panel from '../../components/Panel';
import Status from '../../components/Status';

export default function TimeTracking({ tasks, projects }) {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [project, setProject] = useState(projects[0]?.name || '');
  const [task, setTask] = useState(tasks[0]?.title || '');
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  const fmt = n => [Math.floor(n / 3600), Math.floor(n % 3600 / 60), n % 60].map(x => String(x).padStart(2, '0')).join(':');
  return <>
    <PageHeader eyebrow="MY WORKSPACE / TIME" title="Time Tracking" description="Track time spent on your projects and tasks."/>
    <div className="timer-card"><div className="timer-label"><span className="live-dot"/> {running ? 'TIMER RUNNING' : 'READY TO TRACK'}</div><div className="timer-value">{fmt(seconds)}</div>
      <div className="timer-selects"><label>Project<select value={project} onChange={e => setProject(e.target.value)}>{projects.map(p => <option key={p.id}>{p.name}</option>)}</select></label><label>Task<select value={task} onChange={e => setTask(e.target.value)}>{tasks.map(t => <option key={t.id}>{t.title}</option>)}</select></label></div>
      <div className="timer-buttons">{!running ? <button className="btn-primary" onClick={() => setRunning(true)}><Play size={17}/> Start timer</button> : <button className="btn-light" onClick={() => setRunning(false)}><Pause size={17}/> Pause</button>}<button className="btn-light" onClick={() => { setRunning(false); setSeconds(0); }}><Square size={16}/> Stop & reset</button></div></div>
    <Panel title="Recent time logs" subtitle="Your tracked work sessions"><div className="table-wrap"><table><thead><tr><th>PROJECT</th><th>TASK</th><th>DATE</th><th>DURATION</th><th>TYPE</th></tr></thead><tbody><tr><td>HR Management System</td><td>Dashboard UI</td><td>Today</td><td>02:35:00</td><td><Status value="Billable"/></td></tr><tr><td>Student Portal</td><td>Form validation</td><td>Yesterday</td><td>01:20:00</td><td><Status value="Non-billable"/></td></tr></tbody></table></div></Panel>
  </>;
}
