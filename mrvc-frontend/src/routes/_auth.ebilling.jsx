import EBilling from '../pages/EBilling.jsx';
import { capabilityModules } from '../pages/Dashboard.jsx';

const module = capabilityModules.find((m) => m.key === 'ebilling');

export const handle = {
  sidebarKey: 'ebilling',
  topbar: {
    title: 'E-Billing',
    subtitle: 'Electronic billing and payment processing',
  },
  moduleIntro: {
    description: module.desc,
    icon: module.icon,
    color: module.color,
    capabilities: [
      'Bill submission portal',
      'RA bill verification',
      'Multi-level approval workflow',
      'Payment status tracking',
      'Bill history & audit trail',
      'Tax and deduction details',
    ],
  },
};

export default function EBillingRoute() {
  return <EBilling />;
}
