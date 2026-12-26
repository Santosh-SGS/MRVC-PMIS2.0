import HR from '../pages/HR.jsx';
import { capabilityModules } from '../pages/Dashboard.jsx';

const module = capabilityModules.find((m) => m.key === 'hr');

export const handle = {
  sidebarKey: 'hr',
  topbar: {
    title: 'HR',
    subtitle: 'Employees, departments and leave details',
  },
  moduleIntro: {
    description: module.desc,
    icon: module.icon,
    color: module.color,
    capabilities: module.capabilities,
  },
};

export default function HRRoute() {
  return <HR />;
}
