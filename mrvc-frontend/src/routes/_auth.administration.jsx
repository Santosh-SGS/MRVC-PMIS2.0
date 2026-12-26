import Administration from '../pages/Administration.jsx';
import { capabilityModules } from '../pages/Dashboard.jsx';

const module = capabilityModules.find((m) => m.key === 'administration');

export const handle = {
  sidebarKey: 'administration',
  topbar: {
    title: 'ADMINISTRATION',
    subtitle: 'User access, roles and system configuration',
  },
  moduleIntro: {
    description: module.desc,
    icon: module.icon,
    color: module.color,
    capabilities: ['Control Room'],
  },
};

export default function AdministrationRoute() {
  return <Administration />;
}
