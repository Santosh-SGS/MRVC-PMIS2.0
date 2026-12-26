import Contracts from '../pages/Contracts.jsx';
import { capabilityModules } from '../pages/Dashboard.jsx';

const module = capabilityModules.find((m) => m.key === 'contracts');

export const handle = {
  sidebarKey: 'contracts',
  topbar: {
    title: 'Contracts',
    subtitle: 'Contract management and details',
  },
  moduleIntro: {
    description: module.desc,
    icon: module.icon,
    color: module.color,
    capabilities: module.capabilities,
  },
};

export default function ContractsRoute() {
  return <Contracts />;
}
