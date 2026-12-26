import Vendors from '../pages/Vendors.jsx';
import { capabilityModules } from '../pages/Dashboard.jsx';

const module = capabilityModules.find((m) => m.key === 'vendors');

export const handle = {
  sidebarKey: 'vendors',
  topbar: {
    title: 'Vendors',
    subtitle: 'Vendor registration and performance',
  },
  moduleIntro: {
    description: module.desc,
    icon: module.icon,
    color: module.color,
    capabilities: module.capabilities,
  },
};

export default function VendorsRoute() {
  return <Vendors />;
}
