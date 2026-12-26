import Financial from '../pages/Financial.jsx';
import { capabilityModules } from '../pages/Dashboard.jsx';

const module = capabilityModules.find((m) => m.key === 'transactions');

export const handle = {
  sidebarKey: 'transactions',
  topbar: {
    title: 'Transactions & Payments',
    subtitle: 'Payment & Receipt Ledger',
  },
  moduleIntro: {
    description: module.desc,
    icon: module.icon,
    color: module.color,
    capabilities: module.capabilities,
  },
};

export default function TransactionsRoute() {
  return <Financial />;
}
