import { useState } from 'react';
import { Outlet, useMatches, redirect, useNavigate, useSearchParams, Link } from 'react-router';
import Sidebar from '../components/layout/Sidebar.jsx';
import Topbar from '../components/layout/Topbar.jsx';
import Breadcrumb from '../components/layout/Breadcrumb.jsx';
import AccountModal from '../components/layout/AccountModal.jsx';
import { ALL_MODULES } from '../data/users.js';
import { ArrowLeft, Check } from "lucide-react";

export function clientLoader() {
  let user = null;

  try {
    const saved =
      localStorage.getItem('pmis_user') ??
      sessionStorage.getItem('pmis_user');

    user = saved ? JSON.parse(saved) : null;
  } catch {
    user = null;
  }

  if (!user?.username) {
    throw redirect('/login');
  }

  return { user };
}

export default function SignedInLayout({ loaderData }) {
  const [user, setUser] = useState(loaderData.user);
  const [collapsed, setCollapsed] = useState(false);
  const [modal, setModal] = useState(null);
  const [searchParams] = useSearchParams();
  const activeCapability = searchParams.get('capability');
  const navigate = useNavigate();
  const pageHandle = useMatches()
    .findLast((match) => match.handle?.topbar)
    ?.handle;

  const topbar = pageHandle?.topbar;
  const moduleIntro = pageHandle?.moduleIntro;
  const ModuleIcon = moduleIntro?.icon;

  function handleLogout() {
    localStorage.removeItem('pmis_user');
    sessionStorage.removeItem('pmis_user');
    navigate('/login', { replace: true });
  }

  function handleSaveProfile(name) {
    const updated = { ...user, name };
    setUser(updated);
    const saved = JSON.stringify(updated);
    if (localStorage.getItem('pmis_user')) localStorage.setItem('pmis_user', saved);
    if (sessionStorage.getItem('pmis_user')) sessionStorage.setItem('pmis_user', saved);
  }

  return (
    <div className="auth-window-enter flex h-screen bg-[#eeeeee] overflow-hidden">
      <Sidebar
        active={pageHandle?.sidebarKey}
        allowedModules={user?.role === 'admin' ? ALL_MODULES : (user?.modules ?? ALL_MODULES)}
        collapsed={collapsed}
        onChange={(item) => navigate(`/${item}`)}
        onBack={() => navigate('/')}
        onToggle={() => setCollapsed((value) => !value)}
        user={user}
        onLogout={handleLogout}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={topbar?.title ?? 'MRVC PMIS'}
          subtitle={topbar?.subtitle}
          user={user}
          onEditProfile={() => setModal('profile')}
          onChangePassword={() => setModal('password')}
          onLogout={handleLogout}
        />

        <main className="min-w-0 flex-1 overflow-y-auto">
          {moduleIntro && (
            <section className="border-b border-gray-200 bg-white px-6 py-4">
              <div className="mb-3 flex items-center gap-3">
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#084192] hover:text-blue-700"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  Back to Dashboard
                </Link>
                <Breadcrumb items={[{ label: 'Dashboard', to: '/' }, { label: topbar.title }]} />
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center text-[#323954]">
                  {ModuleIcon && <ModuleIcon size={28} aria-hidden="true" />}
                </span>

                <div>
                  <h2 className="text-lg font-bold text-[#212121]">{topbar.title}</h2>
                  <p className="text-xs text-gray-500">{moduleIntro.description}</p>
                </div>
              </div>

              <ul className="mt-3 flex flex-wrap items-center gap-y-1.5">
                {(() => {
                  const activeIndex = moduleIntro.capabilities.findIndex((c) => {
                    const slug = c.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
                    return activeCapability === slug || activeCapability === c;
                  });

                  return moduleIntro.capabilities.map((capability, index) => {
                    const capabilitySlug = capability
                      .replace(/[^a-zA-Z0-9]+/g, '_')
                      .replace(/^_|_$/g, '');
                    const isFirst = index === 0;
                    const isChecked = activeIndex === -1 ? isFirst : index <= activeIndex;
                    const isCurrent = activeIndex === -1 ? isFirst : index === activeIndex;

                    return (
                      <li key={capability} className={isFirst ? '' : '-ml-[7px]'}>
                        <Link
                          to={`?capability=${encodeURIComponent(capabilitySlug)}`}
                          style={{
                            clipPath: isFirst
                              ? 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)'
                              : 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%, 10px 50%)',
                          }}
                          className={`inline-flex items-center gap-1.5 py-1 text-[11px] font-medium text-white transition-colors whitespace-nowrap ${
                            isFirst ? 'pl-3 pr-4 rounded-l' : 'pl-5 pr-4'
                          } ${
                            isCurrent
                              ? 'bg-[#08112F]'
                              : 'bg-[#323954] hover:bg-[#08112F]'
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full flex-shrink-0 ${
                              isChecked
                                ? 'bg-[#3ee0a3] text-white'
                                : 'bg-white/25 text-white/70'
                            }`}
                          >
                            <Check size={10} strokeWidth={3} aria-hidden="true" />
                          </span>
                          <span>{capability}</span>
                        </Link>
                      </li>
                    );
                  });
                })()}
              </ul>
            </section>
          )}
          <Outlet />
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