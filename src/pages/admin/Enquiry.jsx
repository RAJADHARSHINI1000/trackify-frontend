import { useState } from 'react';
import { emptyEnquiry } from '../../data/seed';
import PageHeader from '../../components/PageHeader';
import Panel from '../../components/Panel';
import Status from '../../components/Status';
import DataToolbar from '../../components/DataToolbar';
import Modal from '../../components/Modal';

export default function Enquiry({ enquiries, store, employee }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyEnquiry);
  const shown = enquiries.filter(e => (e.company + e.contact + e.email).toLowerCase().includes(search.toLowerCase()) && (filter === 'All' || e.status === filter));
  const field = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  async function save(e) {
    e.preventDefault();
    try {
      await store.enquiries.create(form);
      setForm(emptyEnquiry);
      setModal(false);
    } catch (err) { alert(err.message); }
  }
  return <>
    <PageHeader eyebrow="WORKSPACE / ENQUIRIES" title={employee ? 'Pre Enquiry' : 'Enquiry Management'} description={employee ? 'Review and update pre-enquiry information assigned to you.' : 'Capture leads, manage follow-ups and convert qualified enquiries.'} action="Add enquiry" onAction={() => setModal(true)}/>
    <div className="stats-strip"><div><b>{enquiries.length}</b><span>Total enquiries</span></div><div><b>{enquiries.filter(e => e.status === 'New').length}</b><span>New</span></div><div><b>{enquiries.filter(e => e.status === 'Follow-up').length}</b><span>Follow-ups</span></div><div><b>{enquiries.filter(e => e.status === 'Qualified').length}</b><span>Qualified</span></div></div>
    <Panel title="Enquiry pipeline" subtitle="Search, assign and update enquiry status">
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} options={['New', 'Follow-up', 'Qualified', 'Converted', 'Lost']}/>
      <div className="table-wrap"><table><thead><tr><th>COMPANY</th><th>CONTACT</th><th>SOURCE</th><th>OWNER</th><th>STATUS</th><th>DATE</th><th>UPDATE</th></tr></thead><tbody>{shown.map(e => <tr key={e.id}><td><b>{e.company}</b><small>{e.email}</small></td><td>{e.contact}</td><td>{e.source}</td><td>{e.owner}</td><td><Status value={e.status}/></td><td>{e.date}</td><td><select className="inline-select" value={e.status} onChange={x => store.enquiries.update(e.id, { status: x.target.value }).catch(err => alert(err.message))}><option>New</option><option>Follow-up</option><option>Qualified</option><option>Converted</option><option>Lost</option></select></td></tr>)}</tbody></table>{!shown.length && <div className="empty">No enquiries found.</div>}</div>
    </Panel>
    {modal && <Modal title="Add enquiry" onClose={() => setModal(false)}><form className="form-grid" onSubmit={save}>
      <label>Company<input required value={form.company} onChange={field('company')}/></label>
      <label>Contact person<input required value={form.contact} onChange={field('contact')}/></label>
      <label>Email<input type="email" value={form.email} onChange={field('email')}/></label>
      <label>Source<select value={form.source} onChange={field('source')}><option>Website</option><option>Referral</option><option>LinkedIn</option><option>Phone</option></select></label>
      <label>Owner<input value={form.owner} onChange={field('owner')}/></label>
      <div className="form-actions"><button type="button" className="btn-light" onClick={() => setModal(false)}>Cancel</button><button className="btn-primary">Save enquiry</button></div>
    </form></Modal>}
  </>;
}