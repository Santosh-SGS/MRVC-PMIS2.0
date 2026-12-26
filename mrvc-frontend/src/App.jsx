import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Sidebar from './components/layout/Sidebar.jsx';
import Topbar from './components/layout/Topbar.jsx';
import AccountModal from './components/layout/AccountModal.jsx';
import Login from './pages/Login.jsx';
import Dashboard, { capabilityModules } from './pages/Dashboard.jsx';
import Projects from './pages/Projects.jsx';
import EBilling from './pages/EBilling.jsx';
import Financial from './pages/Financial.jsx';
import Contracts from './pages/Contracts.jsx';
import Vendors from './pages/Vendors.jsx';
import Reports from './pages/Reports.jsx';
import HR from './pages/HR.jsx';
import { ALL_MODULES } from './data/users.js';

const pages = {
  dashboard: { title: 'Dashboard', subtitle: 'Overview of projects, billing and finances', component: Dashboard },
  projects: { title: 'Projects', subtitle: 'Project portfolio and progress tracking', component: Projects },
  billing: { title: 'E-Billing', subtitle: 'Contractor bills and payment processing', component: EBilling },
  financial: { title: 'Financial', subtitle: 'Budget heads and financial transactions', component: Financial },
  contracts: { title: 'Contracts', subtitle: 'Contract management and details', component: Contracts },
  vendors: { title: 'Vendors', subtitle: 'Vendor registration and performance', component: Vendors },
  hr: { title: 'HR', subtitle: 'Employees, departments and leave details', component: HR },
  reports: { title: 'Reports', subtitle: 'MIS and analytics reports', component: Reports },
};


export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('pmis_user') || sessionStorage.getItem('pmis_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [active, setActive] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [modal, setModal] = useState(null);
  const [dashboardView, setDashboardView] = useState('map');
  const [resetToken, setResetToken] = useState(0);

  const allowedModules = user?.modules || ALL_MODULES;

  const persistUser = (updated) => {
    const saved = JSON.stringify(updated);
    if (localStorage.getItem('pmis_user')) localStorage.setItem('pmis_user', saved);
    else sessionStorage.setItem('pmis_user', saved);
  };

  const handleLogin = (loggedInUser, remember) => {
    setUser(loggedInUser);
    const saved = JSON.stringify(loggedInUser);
    if (remember) {
      localStorage.setItem('pmis_user', saved);
      sessionStorage.removeItem('pmis_user');
    } else {
      sessionStorage.setItem('pmis_user', saved);
      localStorage.removeItem('pmis_user');
    }
    setActive('dashboard');
    setDashboardView('overview');
  };

  const handleChange = (key) => {
    if (pages[key]) setActive(key);
    setDashboardView(key === 'dashboard' ? 'overview' : 'map');
  };

  const handleBack = () => {
    setActive('dashboard');
    setDashboardView('overview');
    setResetToken((v) => v + 1);
  };

  const handleSaveProfile = (name) => {
    const updated = { ...user, name };
    setUser(updated);
    persistUser(updated);
  };

  const handleLogout = () => {
    setUser(null);
    setModal(null);
    localStorage.removeItem('pmis_user');
    sessionStorage.removeItem('pmis_user');
    setActive('dashboard');
    setDashboardView('overview');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const effectiveActive = pages[active] ? active : 'dashboard';
  const current = pages[effectiveActive] || pages.dashboard;
  const Page = current.component;
  const activeModule = capabilityModules.find((m) => m.key === effectiveActive);
  const ActiveIcon = activeModule?.icon;

  return (
    <div className="flex h-screen bg-[#eeeeee] overflow-hidden">
      <Sidebar
        active={effectiveActive}
        allowedModules={allowedModules}
        collapsed={collapsed}
        onChange={handleChange}
        onBack={handleBack}
        onToggle={() => setCollapsed((v) => !v)}
        user={user}
        onLogout={handleLogout}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title={current.title}
          subtitle={current.subtitle}
          user={user}
          onEditProfile={() => setModal('profile')}
          onChangePassword={() => setModal('password')}
          onLogout={handleLogout}
        />
        <main className="flex-1 overflow-y-auto min-w-0">
          {effectiveActive !== 'dashboard' && activeModule && (
            <div className="bg-white border-b border-gray-200 px-6 py-4">
              <button
                onClick={handleBack}
                className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#084192] hover:text-blue-700"
              >
                <ArrowLeft size={15} /> Back to Dashboard
              </button>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm" style={{ background: activeModule.color }}>
                  {ActiveIcon && <ActiveIcon size={20} />}
                </span>
                <div>
                  <h1 className="text-lg font-bold text-[#212121]">{activeModule.label}</h1>
                  <p className="text-xs text-gray-500">{activeModule.desc}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {activeModule.capabilities.map((c) => (
                  <span key={c} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">{c}</span>
                ))}
              </div>
            </div>
          )}
          <Page onNavigate={handleChange} onBack={handleBack} minimal view={dashboardView} resetToken={resetToken} />
        </main>
      </div>
      {modal && (
        <AccountModal
          mode={modal}
          user={user}
          onClose={() => setModal(null)}
          onSaveProfile={handleSaveProfile}
        />
      )}
    </div>
  );
}
