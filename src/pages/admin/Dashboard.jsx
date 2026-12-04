import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, FolderKanban, ListChecks, Users } from 'lucide-react';
import { ME } from '../../data/seed';
import PageHeader from '../../components/PageHeader';
import Stat from '../../components/Stat';
import Panel from '../../components/Panel';
import Progress from '../../components/Progress';
import Status from '../../components/Status';

// Shared by admin and employee dashboards (employee/Dashboard.jsx passes `employee`)
export default function Dashboard({ projects, tasks, enquiries, users, employee }) {
  const admin = !employee;
  const go = useNavigate();
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const myTasks = tasks.filter(t => t.assignee === ME);
  return <>
    <PageHeader eyebrow={admin ? 'SUPER ADMIN WORKSPACE' : 'EMPLOYEE WORKSPACE'} title={admin ? 'Good morning, Raja' : 'Welcome back, Raja'} description={admin ? 'Here’s what is happening across your organization today.' : 'Here’s your work overview for today. Keep your momentum going.'} action={admin ? 'Create project' : null} onAction={() => go('/admin/project')}/>
    <div className="stats-grid">
      <Stat label={admin ? 'Total Projects' : 'My Projects'} value={projects.length} change="+12.5%" icon={FolderKanban}/>
      <Stat label={admin ? 'Active Tasks' : 'My Open Tasks'} value={admin ? tasks.filter(t => t.status !== 'Completed').length : myTasks.filter(t => t.status !== 'Completed').length} change="+8.2%" icon={ListChecks} tone="violet"/>
      <Stat label="Completed Tasks" value={admin ? completed : myTasks.filter(t => t.status === 'Completed').length} change="+4.6%" icon={CheckCircle2} tone="green"/>
      <Stat label={admin ? 'Total Employees' : 'Hours This Week'} value={admin ? users.length : '24.5h'} change={admin ? '+2 new' : '+6.4%'} icon={Users} tone="orange"/>
    </div>
    <div className="dashboard-grid">
      <Panel title="Project overview" subtitle="Progress across active projects" action={<button className="text-btn" onClick={() => go(admin ? '/admin/project' : '/employee/project')}>View all <ArrowUpRight size={14}/></button>}>
        <div className="project-overview-list">{projects.slice(0, 4).map(p => <div className="project-overview" key={p.id}><div className="project-symbol">{p.name.slice(0, 1)}</div><div className="project-overview-main"><div className="project-title-row"><b>{p.name}</b><span>{p.progress}%</span></div><Progress value={p.progress}/><small>{p.owner} · Due {p.due}</small></div></div>)}</div>
      </Panel>
      <Panel title="Task progress" subtitle="Current task distribution">
        <div className="donut-wrap"><div className="donut"><div><b>{tasks.length}</b><small>Total tasks</small></div></div><div className="legend">{[['Completed', completed, 'green'], ['In progress', tasks.filter(t => t.status === 'In Progress').length, 'blue'], ['To do', tasks.filter(t => t.status === 'To Do').length, 'orange'], ['Review', tasks.filter(t => t.status === 'Review').length, 'purple']].map(x => <div className="legend-row" key={x[0]}><i className={x[2]}/><span>{x[0]}</span><b>{x[1]}</b></div>)}</div></div>
      </Panel>
      <Panel title={admin ? 'Recent enquiries' : 'My assigned tasks'} subtitle={admin ? 'Latest leads and their current status' : 'Tasks that need your attention'} action={<button className="text-btn" onClick={() => go(admin ? '/admin/enquiry' : '/employee/task')}>View all <ArrowUpRight size={14}/></button>}>
        <div className="table-wrap"><table><thead><tr><th>{admin ? 'COMPANY' : 'TASK'}</th><th>{admin ? 'OWNER' : 'PROJECT'}</th><th>STATUS</th></tr></thead><tbody>{(admin ? enquiries : myTasks).slice(0, 4).map(x => <tr key={x.id}><td><b>{admin ? x.company : x.title}</b><small>{admin ? x.contact : x.due}</small></td><td>{admin ? x.owner : x.project}</td><td><Status value={x.status}/></td></tr>)}</tbody></table></div>
      </Panel>
      <Panel title="Upcoming deadlines" subtitle="Keep an eye on what’s coming up"><div className="deadline-list">{tasks.filter(t => t.status !== 'Completed').slice(0, 4).map(t => <div className="deadline-item" key={t.id}><div className="date-tile"><b>{new Date(t.due + 'T00:00:00').getDate()}</b><small>{new Date(t.due + 'T00:00:00').toLocaleString('en', { month: 'short' })}</small></div><div><b>{t.title}</b><small>{t.project}</small></div><Status value={t.priority}/></div>)}</div></Panel>
    </div>
  </>;
}
