import { useEffect, useState } from 'react';
import { Bell, CheckCircle2, ShieldCheck, Sparkles, UserRound, Monitor, Moon, Sun } from 'lucide-react';
import useStored from '../../hooks/useStored';
import PageHeader from '../../components/PageHeader';
import Panel from '../../components/Panel';

export default function Settings({ employee }) {
  const [tab, setTab] = useState('profile');
  const [name, setName] = useStored('pt_display_name', 'Raja Dharshini');
  const [email, setEmail] = useStored('pt_display_email', 'raja@example.com');
  const [notifications, setNotifications] = useStored('pt_notification_preferences', {
    taskUpdates: true, projectUpdates: true, enquiryUpdates: true, emailAlerts: false,
  });
  const [theme, setTheme] = useStored('pt_appearance_theme', 'light');
  const [density, setDensity] = useStored('pt_appearance_density', 'comfortable');
  const [notice, setNotice] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.density = density;
    return () => {
      delete document.documentElement.dataset.theme;
      delete document.documentElement.dataset.density;
    };
  }, [theme, density]);

  const save = e => {
    e.preventDefault();
    setNotice('Your profile preferences have been saved.');
  };
  const toggleNotification = key => {
    setNotifications(current => ({ ...current, [key]: !current[key] }));
    setNotice('Notification preferences updated.');
  };
  const tabs = [
    { id: 'profile', label: 'Profile settings', icon: UserRound },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: ShieldCheck },
    { id: 'appearance', label: 'Appearance', icon: Sparkles },
  ];

  return <>
    <PageHeader eyebrow="PREFERENCES" title="Settings" description="Manage your workspace preferences and profile details." />
    <div className="settings-layout">
      <nav className="settings-menu" aria-label="Settings sections">
        {tabs.map(item => <button key={item.id} type="button" className={tab === item.id ? 'selected' : ''}
          onClick={() => { setTab(item.id); setNotice(''); setPasswordMessage(''); }}>
          <item.icon size={17} /> {item.label}
        </button>)}
      </nav>

      {tab === 'profile' && <Panel title="Personal information" subtitle="Update the details shown on your workspace profile.">
        <form className="settings-form" onSubmit={save}>
          <label>Full name<input value={name} onChange={e => setName(e.target.value)} required /></label>
          <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
          <label>Role<input disabled value={employee ? 'Employee' : 'Super Admin'} /></label>
          <label>Workspace<input disabled value="Trackify Workspace" /></label>
          <button className="btn-primary" type="submit">Save changes</button>
          {notice && <span className="success-message"><CheckCircle2 size={16} /> {notice}</span>}
        </form>
      </Panel>}

      {tab === 'notifications' && <Panel title="Notification preferences" subtitle="Choose which workspace updates you want to receive.">
        <div className="settings-options">
          {[
            ['taskUpdates', 'Task updates', 'Get notified when tasks are assigned or their status changes.'],
            ['projectUpdates', 'Project updates', 'Get notified about project progress and deadlines.'],
            ['enquiryUpdates', 'Enquiry updates', 'Get notified when an enquiry is created or updated.'],
            ['emailAlerts', 'Email alerts', 'Enable email notification preferences for your account.'],
          ].map(([key, title, description]) => <label className="setting-option" key={key}>
            <span><b>{title}</b><small>{description}</small></span>
            <input type="checkbox" checked={!!notifications[key]} onChange={() => toggleNotification(key)} />
          </label>)}
        </div>
        {notice && <span className="success-message"><CheckCircle2 size={16} /> {notice}</span>}
      </Panel>}

      {tab === 'security' && <Panel title="Security" subtitle="Review your sign-in security options.">
        <div className="security-info"><ShieldCheck size={22} /><div><b>Password management</b><p>This frontend demo does not have a connected authentication server. Password changes must be implemented by your backend before they can be saved securely.</p></div></div>
        <form className="security-form" onSubmit={e => { e.preventDefault(); setPasswordMessage('Password changes are not connected. Add a backend password-update endpoint to enable this securely.'); }}>
          <label>Current password<input type="password" autoComplete="current-password" placeholder="Enter current password" required /></label>
          <label>New password<input type="password" autoComplete="new-password" placeholder="Enter new password" required minLength={8} /></label>
          <button className="btn-primary" type="submit">Check password update</button>
          {passwordMessage && <p className="settings-note">{passwordMessage}</p>}
        </form>
      </Panel>}

      {tab === 'appearance' && <Panel title="Appearance" subtitle="Customize how your Trackify workspace looks.">
        <div className="appearance-group"><b>Color theme</b><div className="appearance-choices">
          <button type="button" className={theme === 'light' ? 'appearance-choice active' : 'appearance-choice'} onClick={() => setTheme('light')}><Sun size={19} /><span>Light</span></button>
          <button type="button" className={theme === 'dark' ? 'appearance-choice active' : 'appearance-choice'} onClick={() => setTheme('dark')}><Moon size={19} /><span>Dark</span></button>
          <button type="button" className={theme === 'system' ? 'appearance-choice active' : 'appearance-choice'} onClick={() => setTheme('system')}><Monitor size={19} /><span>System</span></button>
        </div></div>
        <div className="appearance-group"><b>Display density</b><div className="appearance-choices">
          <button type="button" className={density === 'comfortable' ? 'appearance-choice active' : 'appearance-choice'} onClick={() => setDensity('comfortable')}>Comfortable</button>
          <button type="button" className={density === 'compact' ? 'appearance-choice active' : 'appearance-choice'} onClick={() => setDensity('compact')}>Compact</button>
        </div></div>
        <p className="settings-note">Your appearance choices are saved automatically in this browser.</p>
      </Panel>}
    </div>
  </>;
}
