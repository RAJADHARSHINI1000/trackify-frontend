import { CheckCircle2, ChartNoAxesCombined, Download, Inbox, Users } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Stat from '../../components/Stat';
import Panel from '../../components/Panel';
import Progress from '../../components/Progress';

export default function Reports({ projects, tasks, enquiries, users }) {
  const exportCsv = () => {
    const csv = ['Project,Status,Progress,Due', ...projects.map(p => `${p.name},${p.status},${p.progress},${p.due}`)].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'project-report.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return <>
    <PageHeader eyebrow="INSIGHTS / ANALYTICS" title="Reports & Analytics" description="A snapshot of delivery, workload and business pipeline."/>
    <div className="stats-grid"><Stat label="Project completion" value={Math.round(projects.reduce((a, p) => a + p.progress, 0) / (projects.length || 1)) + '%'} change="+6.8%" icon={ChartNoAxesCombined}/><Stat label="Tasks completed" value={tasks.filter(t => t.status === 'Completed').length} change="+10.2%" icon={CheckCircle2} tone="green"/><Stat label="Enquiry conversion" value={Math.round(enquiries.filter(e => e.status === 'Converted').length / (enquiries.length || 1) * 100) + '%'} change="+2.1%" icon={Inbox} tone="violet"/><Stat label="Team members" value={users.length} change="+2 new" icon={Users} tone="orange"/></div>
    <div className="dashboard-grid">
      <Panel title="Project delivery" subtitle="Completion percentage by project"><div className="bar-chart">{projects.map(p => <div className="bar-row" key={p.id}><span>{p.name}</span><div><i style={{ width: p.progress + '%' }}/></div><b>{p.progress}%</b></div>)}</div></Panel>
      <Panel title="Task status summary" subtitle="Tasks grouped by current status">{['To Do', 'In Progress', 'Review', 'Completed'].map(s => <div className="summary-row" key={s}><span>{s}</span><b>{tasks.filter(t => t.status === s).length}</b><Progress value={tasks.filter(t => t.status === s).length / (tasks.length || 1) * 100}/></div>)}</Panel>
    </div>
    <div className="export-row"><button className="btn-light" onClick={exportCsv}><Download size={16}/> Export project CSV</button></div>
  </>;
}
