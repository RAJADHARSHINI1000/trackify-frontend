import { Filter, Search } from 'lucide-react';

export default function DataToolbar({ search, setSearch, filter, setFilter, options, placeholder = 'Search...' }) {
  return (
    <div className="toolbar">
      <label className="search-box"><Search size={16} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder={placeholder} /></label>
      <label className="filter-box"><Filter size={15} />
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="All">All status</option>
          {options.map(o => <option key={o}>{o}</option>)}
        </select>
      </label>
    </div>
  );
}
