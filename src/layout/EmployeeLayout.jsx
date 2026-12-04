import Shell from './Shell';
import { employeeNav } from './navItems';

export default function EmployeeLayout({ auth, onLogout, openEnquiries }) {
  return <Shell auth={auth} onLogout={onLogout} navItems={employeeNav} isEmployee openEnquiries={openEnquiries} />;
}
