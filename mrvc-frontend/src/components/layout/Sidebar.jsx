import React from 'react';
import {
  LayoutDashboard, ArrowLeftRight, Wallet,
  Landmark, FolderKanban, ReceiptIndianRupee, Handshake,
  Users, UserCog, BarChart3, ShieldCheck, Receipt
} from 'lucide-react';

const navItems = [
  { key: 'projects', label: 'Projects & Contracts', icon: FolderKanban, route: 'projects' },
  { key: 'billing', label: 'Bills & Verification', icon: ReceiptIndianRupee, route: 'billing' },
  { key: 'financial', label: 'Budget & Analysis', icon: Landmark, route: 'financial' },
  { key: 'contracts', label: 'Contracts', icon: Handshake, route: 'contracts' },
  { key: 'vendors', label: 'Vendors', icon: Users, route: 'vendors' },
  { key: 'hr', label: 'Payroll And Accounting', icon: UserCog, route: 'hr' },
  { key: 'reports', label: 'Reports', icon: BarChart3, route: 'reports' },
  { key: 'ebilling', label: 'E-Billing', icon: Receipt, route: 'ebilling' },
  { key: 'transactions', label: 'Transactions & Payments', icon: ArrowLeftRight, route: 'transactions' },
  { key: 'advances', label: 'Advances & Imprest', icon: Wallet, route: 'advances' },
  { key: 'accounting', label: 'Accounting & Ledger', icon: Landmark, route: 'accounting' },
  { key: 'administration', label: 'Administration', icon: ShieldCheck, route: 'administration' },
];

export default function Sidebar({ active, onChange, onBack, allowedModules }) {
  const visibleItems = allowedModules
    ? navItems.filter((item) => allowedModules.includes(item.route))
    : navItems;

  const handleSelect = (route) => {
    if (route === 'dashboard' && onBack) {
      onBack();
    } else {
      onChange?.(route);
    }
  };

  return (
    <aside className="h-screen w-16 bg-[#08112F] border-r border-[#04102a] flex flex-col transition-all duration-300 shadow-sm z-20 flex-shrink-0">
      <div className="flex flex-col items-center gap-1 px-1 py-3">
        <button
          onClick={() => handleSelect('dashboard')}
          title="Dashboard"
          className="flex flex-col items-center gap-0.5 rounded-lg hover:opacity-85"
        >
          <img
            src="/images/mrvclogo-transparent.png"
            alt="MRVC"
            className="h-9 w-9 object-contain flex-shrink-0"
          />
          <div className="text-center">
            <p className="font-bold text-white leading-tight text-[10px]">MRVC</p>
            <p className="text-[#CCD4DE] leading-tight text-[10px]">PMIS</p>
          </div>
        </button>
      </div>

      <div className="w-full px-2 py-2 border-b border-white/10">
        <button
          onClick={() => handleSelect('dashboard')}
          title="Dashboard"
          aria-label="Dashboard"
          className={`sidebar-link w-full justify-center !px-2 !py-2.5 ${
            active === 'dashboard' ? 'active' : ''
          }`}
        >
          <LayoutDashboard size={22} className="flex-shrink-0" />
        </button>
      </div>

      <nav
        id="sidebarNavCard"
        className="sidebar-nav-card w-full flex-1 overflow-y-auto px-2 py-2 space-y-1.5"
      >
        {visibleItems.map((item) => {
          const ItemIcon = item.icon;
          const isActive = active === item.route;

          return (
            <button
              key={item.key}
              onClick={() => handleSelect(item.route)}
              title={item.label}
              aria-label={item.label}
              className={`sidebar-link w-full justify-center !px-2 !py-2.5 ${
                isActive ? 'active' : ''
              }`}
            >
              <ItemIcon size={22} className="flex-shrink-0" />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
