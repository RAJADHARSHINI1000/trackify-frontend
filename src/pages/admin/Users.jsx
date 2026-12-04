import { useMemo, useState } from 'react';
import { Eye, Mail, Pencil, Power } from 'lucide-react';
import { emptyUser } from '../../data/seed';
import PageHeader from '../../components/PageHeader';
import Panel from '../../components/Panel';
import Status from '../../components/Status';
import DataToolbar from '../../components/DataToolbar';
import Modal from '../../components/Modal';

export default function Users({ users = [], store, employee }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyUser);
  const [viewing, setViewing] = useState(null);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const shown = useMemo(() => {
    const q = search.toLowerCase();
    return users.filter(u => `${u.name} ${u.email} ${u.department}`.toLowerCase().includes(q) && (filter === 'All' || u.status === filter));
  }, [users, search, filter]);

  const stats = useMemo(() => ({
    total: users.length,
    active: users.filter(u => u.status === 'Active').length,
    inactive: users.filter(u => u.status === 'Inactive').length,
    departments: new Set(users.map(u => u.department)).size,
  }), [users]);

  const toggleStatus = u => {
    const next = u.status === 'Active' ? 'Inactive' : 'Active';
    if (window.confirm(`${next === 'Inactive' ? 'Deactivate' : 'Activate'} ${u.name}?`)) {
      store.users.update(u.id, { status: next }).catch(err => alert(err.message));
    }
  };

  const addEmployee = async e => {
    e.preventDefault();
    try {
      await store.users.create(form);
      setForm(emptyUser);
      setModal(false);
    } catch (err) { alert(err.message); }
  };

  const openEdit = u => {
    setEditing(u);
    setEditForm({ name: u.name, email: u.email, role: u.role, department: u.department || 'Development', status: u.status, password: '' });
  };
  const saveEdit = async e => {
    e.preventDefault();
    try {
      await store.users.update(editing.id, editForm);
      setEditing(null);
    } catch (err) { alert(err.message); }
  };

  const field = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const efield = k => e => setEditForm(f => ({ ...f, [k]: e.target.value }));

  return <>
    <PageHeader eyebrow="WORKSPACE / PEOPLE" title={employee ? 'User & Roles' : 'User & Employee Management'} description={employee ? 'View your team directory and role information.' : 'Manage employee profiles, access roles and account status.'} action={!employee ? 'Add employee' : null} onAction={() => setModal(true)}/>
    <div className="stats-strip">
      <div><b>{stats.total}</b><span>Total users</span></div>
      <div><b>{stats.active}</b><span>Active</span></div>
      <div><b>{stats.inactive}</b><span>Inactive</span></div>
      <div><b>{stats.departments}</b><span>Departments</span></div>
    </div>
    <Panel title="Team directory" subtitle="People, roles and account status">
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} options={['Active', 'Inactive']} placeholder="Search people..."/>
      <div className="table-wrap"><table>
        <thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>ROLE</th><th>STATUS</th><th>ACTION</th></tr></thead>
        <tbody>
          {shown.map(u => <tr key={u.id}>
            <td><div className="table-title"><div className="avatar">{u.name.split(' ').map(x => x[0]).join('').slice(0, 2)}</div><div><b>{u.name}</b><small>{u.email}</small></div></div></td>
            <td>{u.department}</td><td>{u.role}</td><td><Status value={u.status}/></td>
            <td><div className="row-actions">
              <button className="icon-btn" title="View" onClick={() => setViewing(u)}><Eye size={15}/></button>
              <button className="icon-btn" title="Send email" onClick={() => { window.location.href = `mailto:${u.email}`; }}><Mail size={15}/></button>
              {!employee && <>
                <button className="icon-btn" title="Edit" onClick={() => openEdit(u)}><Pencil size={15}/></button>
                <button className="icon-btn danger-hover" title={u.status === 'Active' ? 'Deactivate' : 'Activate'} onClick={() => toggleStatus(u)}><Power size={15}/></button>
              </>}
            </div></td>
          </tr>)}
        </tbody>
      </table>{shown.length === 0 && <div className="empty">No users found.</div>}</div>
    </Panel>

    {viewing && <Modal title="User details" onClose={() => setViewing(null)}><div className="form-grid">
      <label>Full name<input readOnly value={viewing.name}/></label>
      <label>Email<input readOnly value={viewing.email}/></label>
      <label>Role<input readOnly value={viewing.role}/></label>
      <label>Department<input readOnly value={viewing.department || ''}/></label>
      <label>Status<input readOnly value={viewing.status}/></label>
      <div className="form-actions"><button type="button" className="btn-light" onClick={() => setViewing(null)}>Close</button></div>
    </div></Modal>}

    {editing && editForm && <Modal title="Edit user" onClose={() => setEditing(null)}><form className="form-grid" onSubmit={saveEdit}>
      <label>Full name<input required value={editForm.name} onChange={efield('name')}/></label>
      <label>Email<input type="email" required value={editForm.email} onChange={efield('email')}/></label>
      <label>Role<select value={editForm.role} onChange={efield('role')}><option>Employee</option><option>Project Manager</option><option>Super Admin</option></select></label>
      <label>Department<select value={editForm.department} onChange={efield('department')}><option>Development</option><option>Design</option><option>Operations</option><option>HR</option><option>Management</option></select></label>
      <label>Status<select value={editForm.status} onChange={efield('status')}><option>Active</option><option>Inactive</option></select></label>
      <label>New password (optional)<input type="password" minLength={8} value={editForm.password} onChange={efield('password')} placeholder="Maatha vendaam na kaali-aa vidunga"/></label>
      <div className="form-actions"><button type="button" className="btn-light" onClick={() => setEditing(null)}>Cancel</button><button className="btn-primary" type="submit">Save changes</button></div>
    </form></Modal>}

    {modal && <Modal title="Add employee" onClose={() => setModal(false)}><form className="form-grid" onSubmit={addEmployee}>
      <label>Full name<input required value={form.name} onChange={field('name')}/></label>
      <label>Email<input type="email" required value={form.email} onChange={field('email')}/></label>
      <label>Role<select value={form.role} onChange={field('role')}><option>Employee</option><option>Project Manager</option><option>Super Admin</option></select></label>
      <label>Department<select value={form.department} onChange={field('department')}><option>Development</option><option>Design</option><option>Operations</option><option>HR</option></select></label>
      <label>Temporary password<input type="password" required minLength={8} value={form.password} onChange={field('password')} placeholder="Min 8 characters"/></label>
      <div className="form-actions"><button type="button" className="btn-light" onClick={() => setModal(false)}>Cancel</button><button className="btn-primary" type="submit">Add employee</button></div>
    </form></Modal>}
  </>;
}