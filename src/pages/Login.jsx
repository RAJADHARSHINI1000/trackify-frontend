import { useState } from 'react';
import { BriefcaseBusiness, CheckCircle2, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { accounts } from '../data/seed';
import { api } from '../api';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await api('/auth/login', { method: 'POST', body: { email: email.trim().toLowerCase(), password } });
      onLogin({ email: data.user.email, role: data.user.role, name: data.user.name, token: data.token });
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };
  const fill = a => { setEmail(a.email); setPassword(a.password); setError(''); };

  return (
    <div className="login-page">
      <div className="login-hero">
        <div className="brand login-brand">
          <div className="brand-mark"><BriefcaseBusiness size={21} /></div>
          <div><b>Trackify</b><small>PROJECT WORKSPACE</small></div>
        </div>
        <h2>Manage projects, tasks and teams in one place.</h2>
        <p>Track enquiries, assign work, monitor progress and keep every deadline under control.</p>
        <ul>
          <li><CheckCircle2 size={16} /> Super Admin & Employee portals</li>
          <li><CheckCircle2 size={16} /> Live task and project tracking</li>
          <li><CheckCircle2 size={16} /> Time tracking and daily reports</li>
        </ul>
      </div>

      <div className="login-panel">
        <form className="login-card" onSubmit={submit} autoComplete="off">
          <div className="eyebrow">WELCOME BACK</div>
          <h1>Sign in</h1>
          <p className="login-sub">Enter your credentials to access your workspace.</p>

          <label>Email address
            <span className="input-icon"><Mail size={16} />
              <input type="email" required placeholder="you@company.com" value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                autoComplete="off" name="tk-login-email" />
            </span>
          </label>

          <label>Password
            <span className="input-icon"><Lock size={16} />
              <input type={show ? 'text' : 'password'} required placeholder="Enter your password" value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                autoComplete="new-password" name="tk-login-pass" />
              <button type="button" className="eye-btn" onClick={() => setShow(s => !s)} aria-label="Toggle password">
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </span>
          </label>

          {error && <div className="login-error">{error}</div>}

          <button className="btn-primary login-submit" type="submit">Sign in</button>

          <div className="demo-box">
            <small>DEMO ACCOUNTS (click to fill)</small>
            {accounts.slice(0, 2).map(a => (
              <button key={a.email} type="button" className="demo-btn" onClick={() => fill(a)}>
                <b>{a.role}</b><span>{a.email} / {a.password}</span>
              </button>
            ))}
          </div>
        </form>
      </div>
    </div>
  );
}