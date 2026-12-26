import Financial from '../pages/Financial.jsx';
import { capabilityModules } from '../pages/Dashboard.jsx';

const module = capabilityModules.find((m) => m.key === 'advances');

export const handle = {
  sidebarKey: 'advances',
  topbar: {
    title: 'Advances & Imprest',
    subtitle: 'Advances & Imprest Register',
  },
  moduleIntro: {
    description: module.desc,
    icon: module.icon,
    color: module.color,
    capabilities: module.capabilities,
  },
};

export default function AdvancesRoute() {
  return <Financial />;
}
