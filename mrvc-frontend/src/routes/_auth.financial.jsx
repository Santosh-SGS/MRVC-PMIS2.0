import Financial from '../pages/Financial.jsx';
import { capabilityModules } from '../pages/Dashboard.jsx';

const module = capabilityModules.find((m) => m.key === 'financial');

export const handle = {
  sidebarKey: 'financial',
  topbar: {
    title: 'Budget & Analysis',
    subtitle: 'Budget heads and financial transactions',
  },
  moduleIntro: {
    description: module.desc,
    icon: module.icon,
    color: module.color,
    capabilities: module.capabilities,
  },
};

export default function FinancialRoute() {
  return <Financial />;
}
