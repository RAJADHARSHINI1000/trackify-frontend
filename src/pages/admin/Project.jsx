import { useState } from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { emptyProject } from '../../data/seed';
import PageHeader from '../../components/PageHeader';
import Panel from '../../components/Panel';
import Progress from '../../components/Progress';
import Status from '../../components/Status';
import DataToolbar from '../../components/DataToolbar';
import Modal from '../../components/Modal';

export default function Project({ projects, store, employee, auth }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [form, setForm] = useState(emptyProject);
  const shown = projects.filter(p => (p.name + p.client + p.owner).toLowerCase().includes(search.toLowerCase()) && (filter === 'All' || p.status === filter));
  const canEdit = p => !employee || p.owner === auth?.name; // employee: own projects mattum
  const field = (k, num) => e => setForm(f => ({ ...f, [k]: num ? Number(e.target.value) : e.target.value }));
  const openNew = () => { setEditing(null); setForm(emptyProject); setModal(true); };
  const openEdit = p => {
    if (!canEdit(p)) return alert(`Idhu ${p.owner}-oda project. Owner mattum dhaan edit panna mudiyum.`);
    setEditing(p); setForm(p); setModal(true);
  };
  const removeProject = p => {
    if (!canEdit(p)) return alert(`Idhu ${p.owner}-oda project. Owner mattum dhaan delete panna mudiyum.`);
    if (window.confirm('Delete this project?')) store.projects.remove(p.id).catch(err => alert(err.message));
  };
  const close = () => { setModal(false); setEditing(null); setForm(emptyProject); };
  async function save(e) {
    e.preventDefault();
    try {
      if (editing) await store.projects.update(editing.id, form);
      else await store.projects.create(form);
      close();
    } catch (err) { alert(err.message); }
  }
  return <>
    <PageHeader eyebrow="WORKSPACE / PROJECTS" title={employee ? 'My Projects' : 'Project Management'} description={employee ? 'Projects assigned to you and their latest progress.' : 'Plan, organize and monitor every project in one place.'} action={!employee ? 'New project' : null} onAction={openNew}/>
    <div className="stats-strip"><div><b>{projects.length}</b><span>Total projects</span></div><div><b>{projects.filter(p => p.status === 'In Progress').length}</b><span>In progress</span></div><div><b>{projects.filter(p => p.status === 'Completed').length}</b><span>Completed</span></div><div><b>{Math.round(projects.reduce((a, p) => a + p.progress, 0) / (projects.length || 1))}%</b><span>Average progress</span></div></div>
    <Panel title="All projects" subtitle="Search and filter your project workspace">
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} options={['Planning', 'In Progress', 'Completed', 'On Hold']}/>
      <div className="table-wrap"><table><thead><tr><th>PROJECT</th><th>OWNER</th><th>STATUS</th><th>PROGRESS</th><th>DUE DATE</th><th>ACTION</th></tr></thead><tbody>{shown.map(p => <tr key={p.id}><td><div className="table-title"><div className="project-symbol">{p.name[0]}</div><div><b>{p.name}</b><small>{p.client}</small></div></div></td><td>{p.owner}</td><td><Status value={p.status}/></td><td><div className="progress-cell"><Progress value={p.progress}/><small>{p.progress}%</small></div></td><td>{p.due}</td><td><div className="row-actions">
        <button className="icon-btn" title="View" onClick={() => setViewing(p)}><Eye size={15}/></button>
        <button className="icon-btn" title="Edit" onClick={() => openEdit(p)}><Pencil size={15}/></button>
        <button className="icon-btn danger-hover" title="Delete" onClick={() => removeProject(p)}><Trash2 size={15}/></button>
      </div></td></tr>)}</tbody></table>{shown.length === 0 && <div className="empty">No projects found.</div>}</div>
    </Panel>

    {viewing && <Modal title="Project details" onClose={() => setViewing(null)}><div className="form-grid">
      <label>Project name<input readOnly value={viewing.name}/></label>
      <label>Client / Organization<input readOnly value={viewing.client}/></label>
      <label>Project owner<input readOnly value={viewing.owner}/></label>
      <label>Status<input readOnly value={viewing.status}/></label>
      <label>Progress (%)<input readOnly value={viewing.progress}/></label>
      <label>Due date<input readOnly value={viewing.due}/></label>
      <label>Budget<input readOnly value={viewing.budget}/></label>
      <div className="form-actions"><button type="button" className="btn-light" onClick={() => setViewing(null)}>Close</button></div>
    </div></Modal>}

    {modal && <Modal title={editing ? 'Edit project' : 'Create project'} onClose={close}><form className="form-grid" onSubmit={save}>
      <label>Project name<input required value={form.name} onChange={field('name')}/></label>
      <label>Client / Organization<input required value={form.client} onChange={field('client')}/></label>
      <label>Project owner<input value={form.owner} onChange={field('owner')} disabled={employee}/></label>
      <label>Status<select value={form.status} onChange={field('status')}><option>Planning</option><option>In Progress</option><option>Completed</option><option>On Hold</option></select></label>
      <label>Progress (%)<input type="number" min="0" max="100" value={form.progress} onChange={field('progress', true)}/></label>
      <label>Due date<input type="date" value={form.due} onChange={field('due')}/></label>
      <label>Budget<input value={form.budget} onChange={field('budget')}/></label>
      <div className="form-actions"><button type="button" className="btn-light" onClick={close}>Cancel</button><button className="btn-primary">Save project</button></div>
    </form></Modal>}
  </>;
}