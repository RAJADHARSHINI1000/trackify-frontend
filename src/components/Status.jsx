export default function Status({ value }) {
  const c =
    value === 'Completed' || value === 'Active' ? 'green'
    : value === 'In Progress' || value === 'Qualified' || value === 'Review' ? 'blue'
    : value === 'New' || value === 'Planning' ? 'purple'
    : value === 'Inactive' ? 'gray'
    : 'orange';
  return <span className={'status ' + c}>{value}</span>;
}
