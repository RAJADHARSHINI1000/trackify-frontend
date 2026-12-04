import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Panel from '../../components/Panel';

export default function DailyReport() {
  const [saved, setSaved] = useState(false);
  return <>
    <PageHeader eyebrow="MY WORKSPACE / REPORTS" title="Daily Work Report" description="Share what you completed, what is pending and where you need help."/>
    <Panel title="Submit your daily update" subtitle="Your report will be saved in this frontend demo.">
      <form className="report-form" onSubmit={e => { e.preventDefault(); setSaved(true); }}>
        <label>Projects worked on<input required placeholder="e.g. HR Management System"/></label>
        <label>Completed work<textarea required placeholder="What did you complete today?"/></label>
        <label>Pending work<textarea placeholder="What is still pending?"/></label>
        <label>Blockers / Support needed<textarea placeholder="Mention any blockers..."/></label>
        <label>Plan for tomorrow<textarea placeholder="What will you work on tomorrow?"/></label>
        <label>Attachment<input type="file"/></label>
        <button className="btn-primary"><Send size={16}/> Submit report</button>
        {saved && <span className="success-message"><CheckCircle2 size={16}/> Daily report submitted successfully (demo).</span>}
      </form>
    </Panel>
  </>;
}
