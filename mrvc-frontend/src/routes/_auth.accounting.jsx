import Financial from '../pages/Financial.jsx';
import { capabilityModules } from '../pages/Dashboard.jsx';

const module = capabilityModules.find((m) => m.key === 'accounting');

export const handle = {
  sidebarKey: 'accounting',
  topbar: {
    title: 'Accounting & Ledger',
    subtitle: 'General Ledger',
  },
  moduleIntro: {
    description: module.desc,
    icon: module.icon,
    color: module.color,
    capabilities: module.capabilities,
  },
};

export default function AccountingRoute() {
  return <Financial />;
}
