import {
  LayoutDashboard, Inbox, FolderKanban, ListChecks, Users,
  ChartNoAxesCombined, Settings, Clock3, CalendarDays, FileText, ShieldCheck,
} from 'lucide-react';

export const adminNav = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Enquiry', path: '/admin/enquiry', icon: Inbox },
  { label: 'Project', path: '/admin/project', icon: FolderKanban },
  { label: 'Task', path: '/admin/task', icon: ListChecks },
  { label: 'User & Employee', path: '/admin/users', icon: Users },
  { label: 'Reports & Analytics', path: '/admin/reports', icon: ChartNoAxesCombined },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
];

export const employeeNav = [
  { label: 'Dashboard', path: '/employee/dashboard', icon: LayoutDashboard },
  { label: 'Pre Enquiry', path: '/employee/enquiry', icon: Inbox },
  { label: 'Project', path: '/employee/project', icon: FolderKanban },
  { label: 'Task', path: '/employee/task', icon: ListChecks },
  { label: 'Time Tracking', path: '/employee/time', icon: Clock3 },
  { label: 'Daily Report', path: '/employee/report', icon: FileText },
  { label: 'Calendar', path: '/employee/calendar', icon: CalendarDays },
  { label: 'User & Roles', path: '/employee/users', icon: ShieldCheck },
  { label: 'Settings', path: '/employee/settings', icon: Settings },
];
