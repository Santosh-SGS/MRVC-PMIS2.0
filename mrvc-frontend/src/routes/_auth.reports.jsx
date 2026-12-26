import Reports from '../pages/Reports.jsx';
import { capabilityModules } from '../pages/Dashboard.jsx';

const module = capabilityModules.find((m) => m.key === 'reports');

export const handle = {
  sidebarKey: 'reports',
  topbar: {
    title: 'Reports',
    subtitle: 'MIS and analytics reports',
  },
  moduleIntro: {
    description: module.desc,
    icon: module.icon,
    color: module.color,
    capabilities: module.capabilities,
  },
};

export default function ReportsRoute() {
  return <Reports />;
}
