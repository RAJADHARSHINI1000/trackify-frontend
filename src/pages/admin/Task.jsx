import { useState } from 'react';
import { emptyTask } from '../../data/seed';
import PageHeader from '../../components/PageHeader';
import Panel from '../../components/Panel';
import Status from '../../components/Status';
import DataToolbar from '../../components/DataToolbar';
import Modal from '../../components/Modal';

export default function Task({ tasks, projects, users = [], store, employee }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ ...emptyTask, project: projects[0]?.name || '', assignee_id: '' });
  const visible = tasks; // employee-ku backend avanga tasks mattum tharum
  const assignable = users.filter(u => u.status === 'Active' && u.role !== 'Super Admin');
  const shown = visible.filter(t => (t.title + t.project + t.assignee).toLowerCase().includes(search.toLowerCase()) && (filter === 'All' || t.status === filter));
  const field = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  async function save(e) {
    e.preventDefault();
    try {
      await store.tasks.create({ ...form, project: form.project || projects[0]?.name, assignee_id: Number(form.assignee_id || assignable[0]?.id) });
      setModal(false);
      setForm(f => ({ ...f, title: '' }));
    } catch (err) { alert(err.message); }
  }
  const updateStatus = (id, status) => store.tasks.update(id, { status }).catch(err => alert(err.message));
  return <>
    <PageHeader eyebrow="WORKSPACE / TASKS" title={employee ? 'My Tasks' : 'Daily Task Management'} description={employee ? 'Track your assigned work and submit completed tasks for review.' : 'Assign work, set priorities and keep delivery on track.'} action={!employee ? 'Create task' : null} onAction={() => setModal(true)}/>
    <div className="stats-strip"><div><b>{visible.length}</b><span>Total tasks</span></div><div><b>{visible.filter(t => t.status === 'In Progress').length}</b><span>In progress</span></div><div><b>{visible.filter(t => t.status === 'Review').length}</b><span>Awaiting review</span></div><div><b>{visible.filter(t => t.status === 'Completed').length}</b><span>Completed</span></div></div>
    <Panel title="Task list" subtitle="Manage task status, priority and due dates">
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} options={['To Do', 'In Progress', 'Review', 'Completed']}/>
      <div className="table-wrap"><table><thead><tr><th>TASK</th><th>PROJECT</th><th>ASSIGNEE</th><th>PRIORITY</th><th>STATUS</th><th>DUE DATE</th><th>UPDATE</th></tr></thead><tbody>{shown.map(t => <tr key={t.id}><td><b>{t.title}</b><small>#{t.id}</small></td><td>{t.project}</td><td>{t.assignee}</td><td><Status value={t.priority}/></td><td><Status value={t.status}/></td><td>{t.due}</td><td><select className="inline-select" value={t.status} onChange={e => updateStatus(t.id, e.target.value)}><option>To Do</option><option>In Progress</option><option>Review</option><option>Completed</option></select></td></tr>)}</tbody></table>{!shown.length && <div className="empty">No tasks found.</div>}</div>
    </Panel>
    {modal && <Modal title="Create new task" onClose={() => setModal(false)}><form className="form-grid" onSubmit={save}>
      <label className="full">Task title<input required value={form.title} onChange={field('title')}/></label>
      <label>Project<select value={form.project} onChange={field('project')}>{projects.map(p => <option key={p.id}>{p.name}</option>)}</select></label>
      <label>Assignee<select value={form.assignee_id} onChange={field('assignee_id')}>{assignable.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}</select></label>
      <label>Priority<select value={form.priority} onChange={field('priority')}><option>Low</option><option>Medium</option><option>High</option></select></label>
      <label>Due date<input type="date" value={form.due} onChange={field('due')}/></label>
      <div className="form-actions"><button type="button" className="btn-light" onClick={() => setModal(false)}>Cancel</button><button className="btn-primary">Create task</button></div>
    </form></Modal>}
  </>;
}