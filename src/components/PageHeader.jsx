import { Plus } from 'lucide-react';

export default function PageHeader({ eyebrow, title, description, action, onAction }) {
  return (
    <div className="page-header">
      <div>
        <div className="eyebrow">{eyebrow || 'OVERVIEW'}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action && <button className="btn-primary" onClick={onAction}><Plus size={17} />{action}</button>}
    </div>
  );
}
