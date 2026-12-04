import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, Bell, BriefcaseBusiness, CircleHelp, LogOut, Menu, Search, X } from 'lucide-react';

// Shared sidebar + topbar used by both AdminLayout and EmployeeLayout
export default function Shell({ auth, onLogout, navItems, isEmployee, openEnquiries = 0 }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const loc = useLocation();
  const role = auth.role;
  const initials = auth.name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase();
  const current = navItems.find(x => x.path === loc.pathname)?.label || 'Dashboard';

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><BriefcaseBusiness size={21} /></div>
          <div><b>Trackify</b><small>PROJECT WORKSPACE</small></div>
          <button className="icon-btn mobile-close" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="side-nav">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => 'nav-item ' + (isActive ? 'active' : '')}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
              {item.label === 'Enquiry' && openEnquiries > 0 && <i className="nav-count">{openEnquiries}</i>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><CircleHelp size={18} /></div>
            <b>Need a hand?</b>
            <p>Visit the help center for tips and guides.</p>
            <button onClick={() => alert('Help center demo')}>Visit help center <ArrowUpRight size={14} /></button>
          </div>
          <div className="profile-mini">
            <div className="avatar">{initials}</div>
            <div className="profile-text"><b>{auth.name}</b><small>{role}</small></div>
            <button className="icon-btn" title="Logout" onClick={onLogout}><LogOut size={18} /></button>
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="mobile-overlay" onClick={() => setSidebarOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="top-left">
            <button className="icon-btn mobile-menu" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
            <div className="breadcrumb">Workspace <span>/</span> <b>{current}</b></div>
          </div>
          <div className="top-actions">
            <label className="search-global">
              <Search size={16} />
              <input type="text" placeholder="Search projects, tasks, enquiries..."
                onKeyDown={e => { if (e.key === 'Enter') alert('Search: ' + e.target.value); }} />
            </label>
            <button className="icon-btn notification" onClick={() => alert('You are all caught up!')}><Bell size={19} /><i /></button>
            <div className="role-select">
              <div className="avatar small-avatar">{initials}</div>
              <div className="profile-info"><b>{isEmployee ? 'Employee' : 'Admin'}</b><small>{role}</small></div>
              <button className="icon-btn" title="Logout" onClick={onLogout}><LogOut size={18} /></button>
            </div>
          </div>
        </header>

        <div className="page-content"><Outlet /></div>

        <footer className="footer">© 2026 Trackify Workspace<span>Made for better teamwork</span></footer>
      </main>
    </div>
  );
}
