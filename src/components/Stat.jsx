import { ArrowUpRight } from 'lucide-react';

export default function Stat({ label, value, change, icon: Icon, tone = 'blue', sub }) {
  return (
    <div className="stat-card">
      <div className="stat-top"><span>{label}</span><div className={'stat-icon ' + tone}><Icon size={19} /></div></div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot"><span className="trend"><ArrowUpRight size={14} />{change}</span><span>{sub || 'vs last month'}</span></div>
    </div>
  );
}
