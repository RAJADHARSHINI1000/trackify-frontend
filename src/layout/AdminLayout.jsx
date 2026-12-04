import Shell from './Shell';
import { adminNav } from './navItems';

export default function AdminLayout({ auth, onLogout, openEnquiries }) {
  return <Shell auth={auth} onLogout={onLogout} navItems={adminNav} openEnquiries={openEnquiries} />;
}
