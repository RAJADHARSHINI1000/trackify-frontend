import { Navigate, Route, Routes } from 'react-router-dom';
import useStored from './hooks/useStored';
import useResource from './hooks/useResource';

import Login from './pages/Login';
import AdminLayout from './layout/AdminLayout';
import EmployeeLayout from './layout/EmployeeLayout';

import AdminDashboard from './pages/admin/Dashboard';
import AdminEnquiry from './pages/admin/Enquiry';
import AdminProject from './pages/admin/Project';
import AdminTask from './pages/admin/Task';
import AdminUsers from './pages/admin/Users';
import AdminReports from './pages/admin/Reports';
import AdminSettings from './pages/admin/Settings';

import EmployeeDashboard from './pages/employee/Dashboard';
import EmployeeEnquiry from './pages/employee/Enquiry';
import EmployeeProject from './pages/employee/Project';
import EmployeeTask from './pages/employee/Task';
import TimeTracking from './pages/employee/TimeTracking';
import DailyReport from './pages/employee/DailyReport';
import Calendar from './pages/employee/Calendar';
import EmployeeUsers from './pages/employee/Users';
import EmployeeSettings from './pages/employee/Settings';

export default function App() {
  const [auth, setAuth] = useStored('pt_auth', null);

  // Data ellam backend-la irundhu. Login aana appuram mattum load aagum.
  const projects = useResource('/projects', !!auth);
  const tasks = useResource('/tasks', !!auth);
  const enquiries = useResource('/enquiries', !!auth);
  const users = useResource('/users', !!auth);

  if (!auth) return <Login onLogin={setAuth} />;

  const isEmployee = auth.role !== 'Super Admin';
  const home = isEmployee ? '/employee/dashboard' : '/admin/dashboard';
  const onLogout = () => setAuth(null);
  const openEnquiries = enquiries.items.filter(e => e.status === 'New' || e.status === 'Follow-up').length;
  const ctx = {
    auth, setAuth,
    projects: projects.items, tasks: tasks.items, enquiries: enquiries.items, users: users.items,
    store: { projects, tasks, enquiries, users },
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to={home} replace />} />

      {!isEmployee && (
        <Route path="/admin" element={<AdminLayout auth={auth} onLogout={onLogout} openEnquiries={openEnquiries} />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard {...ctx} />} />
          <Route path="enquiry" element={<AdminEnquiry {...ctx} />} />
          <Route path="project" element={<AdminProject {...ctx} />} />
          <Route path="task" element={<AdminTask {...ctx} />} />
          <Route path="users" element={<AdminUsers {...ctx} />} />
          <Route path="reports" element={<AdminReports {...ctx} />} />
          <Route path="settings" element={<AdminSettings {...ctx} />} />
        </Route>
      )}

      {isEmployee && (
        <Route path="/employee" element={<EmployeeLayout auth={auth} onLogout={onLogout} openEnquiries={openEnquiries} />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<EmployeeDashboard {...ctx} />} />
          <Route path="enquiry" element={<EmployeeEnquiry {...ctx} />} />
          <Route path="project" element={<EmployeeProject {...ctx} />} />
          <Route path="task" element={<EmployeeTask {...ctx} />} />
          <Route path="time" element={<TimeTracking {...ctx} />} />
          <Route path="report" element={<DailyReport />} />
          <Route path="calendar" element={<Calendar {...ctx} />} />
          <Route path="users" element={<EmployeeUsers {...ctx} />} />
          <Route path="settings" element={<EmployeeSettings {...ctx} />} />
        </Route>
      )}

      <Route path="*" element={<Navigate to={home} replace />} />
    </Routes>
  );
}