import EBilling from '../pages/EBilling.jsx';
import { capabilityModules } from '../pages/Dashboard.jsx';

const module = capabilityModules.find((m) => m.key === 'billing');

export const handle = {
  sidebarKey: 'billing',
  topbar: {
    title: 'Bills & Verification',
    subtitle: 'Contractor bills and payment processing',
  },
  moduleIntro: {
    description: module.desc,
    icon: module.icon,
    color: module.color,
    capabilities: module.capabilities,
  },
};

export default function BillingRoute() {
  return <EBilling />;
}
