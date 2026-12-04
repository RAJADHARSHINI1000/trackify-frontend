import { useState } from 'react';
import { ME } from '../../data/seed';
import PageHeader from '../../components/PageHeader';
import Panel from '../../components/Panel';
import Status from '../../components/Status';

export default function Calendar({ tasks }) {
  const now = new Date();
  const [month, setMonth] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
  const y = month.getFullYear(), m = month.getMonth();
  const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
  const mine = tasks.filter(t => t.assignee === ME);
  const key = n => `${y}-${String(m + 1).padStart(2, '0')}-${String(n).padStart(2, '0')}`;
  const isToday = n => n === now.getDate() && m === now.getMonth() && y === now.getFullYear();
  return <>
    <PageHeader eyebrow="MY WORKSPACE / PLANNER" title="My Calendar" description="View your tasks, project deadlines and important reminders."/>
    <Panel title={month.toLocaleString('en', { month: 'long', year: 'numeric' })} subtitle="Your monthly schedule" action={<div className="calendar-controls"><button className="btn-small" onClick={() => setMonth(new Date(y, m - 1, 1))}>Previous</button><button className="btn-small" onClick={() => setMonth(new Date(now.getFullYear(), now.getMonth(), 1))}>Today</button><button className="btn-small" onClick={() => setMonth(new Date(y, m + 1, 1))}>Next</button></div>}>
      <div className="calendar-grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div className="calendar-day-label" key={d}>{d}</div>)}
        {Array.from({ length: first }, (_, i) => <div className="calendar-cell blank" key={'b' + i}/>)}
        {Array.from({ length: days }, (_, i) => { const n = i + 1; const has = mine.some(t => t.due === key(n)); return <div className={'calendar-cell ' + (isToday(n) ? 'today' : '')} key={n}><span>{n}</span>{has && <i className="calendar-event-dot"/>}</div>; })}
      </div>
      <div className="calendar-legend"><i/> Task deadline</div>
    </Panel>
    <Panel title="Upcoming schedule" subtitle="Your next task deadlines"><div className="deadline-list">{mine.slice(0, 4).map(t => <div className="deadline-item" key={t.id}><div className="date-tile"><b>{t.due.slice(8, 10)}</b><small>{new Date(t.due + 'T00:00:00').toLocaleString('en', { month: 'short' })}</small></div><div><b>{t.title}</b><small>{t.project}</small></div><Status value={t.status}/></div>)}</div></Panel>
  </>;
}
