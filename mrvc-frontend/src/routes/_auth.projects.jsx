import { FolderKanban } from 'lucide-react';
import Projects from '../pages/Projects.jsx';

export const handle = {
  sidebarKey: 'projects',
  topbar: {
    title: 'Projects & Contracts',
    subtitle: 'Project portfolio and progress tracking',
  },
  moduleIntro: {
    description: 'End-to-end management of the project lifecycle from sanction to closure.',
    icon: FolderKanban,
    color: '#0f766e',
    capabilities: [
      'Projects & Works',
      'Contract Position',
      'BOQ / eBilling Analytics',
      'Contractor Performance',
      'Variation Orders',
    ],
  },
};

export default function ProjectsRoute() {
  return <Projects />;
}