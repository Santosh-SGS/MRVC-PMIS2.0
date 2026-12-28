import React, { useState, useEffect } from 'react';
import {
  CalendarDays, CheckCircle2, UserCog, Landmark, Activity, X, Search,
  ArrowRight, LayoutGrid, Handshake, Users, ChartColumnBig, Settings2, Code2,
  ShieldCheck, FolderKanban, ReceiptIndianRupee, ArrowLeftRight, Wallet, Receipt
} from 'lucide-react';
import {
  mockProjects,
  mockBills,
  mockTransactions,
  mockBudgetHeads,
  mockContracts,
  mockVendors,
} from '../data/mockData.js';

const materialIcons = {
  dashboard: 'dashboard',
  projects: 'folder',
  billing: 'receipt',
  financial: 'account_balance',
  administration: 'admin_panel_settings',
  contracts: 'gavel',
  vendors: 'people',
  hr: 'person',
  reports: 'bar_chart',
};

export const capabilityModules = [
  {
    key: 'dashboard', label: 'Dashboard', icon: LayoutGrid, color: '#2563eb', tint: '#dbeafe', size: 104,
    desc: 'A single view of project, billing and financial health across the organisation.',
    capabilities: ['Executive KPI summary', 'Project progress overview', 'Bill status analytics', 'Budget utilization trends', 'Recent transactions', 'Alerts & activity feed'],
  },
  {
    key: 'projects', label: 'Projects & Contracts', icon: FolderKanban, color: '#0f766e', tint: '#ccfbf1', size: 104,
    desc: 'End-to-end management of the project lifecycle from sanction to closure.',
    capabilities: ['Projects & Works', 'Contract Position', 'BOQ / eBilling Analytics', 'Contractor Performance', 'Variation Orders'],
  },
  {
    key: 'billing', label: 'Bills & Verification', icon: ReceiptIndianRupee, color: '#ea580c', tint: '#ffedd5', size: 88,
    desc: 'Digital contractor bill submission, verification and payment processing.',
    capabilities: ['Bill Register', 'All Bills', 'GST Invoice', 'Pending Approvals'],
  },
  {
    key: 'financial', label: 'Budget & Analysis', icon: Landmark, color: '#059669', tint: '#d1fae5', size: 88,
    desc: 'Budget heads, vouchers and complete financial control for every project.',
    capabilities: ['Budget head master', 'Sanction & utilization tracking', 'Voucher management', 'Receipts & payments', 'Ledger views', 'Financial year closing'],
  },
  {
    key: 'contracts', label: 'Contracts', icon: Handshake, color: '#7c3aed', tint: '#ede9fe', size: 88,
    desc: 'Contract agreements, commitments and compliance tracking in one place.',
    capabilities: ['Contract register', 'Agreement documents', 'Milestone commitments', 'Variation orders', 'Renewal & expiry alerts', 'Contractor compliance'],
  },
  {
    key: 'vendors', label: 'Vendors', icon: Users, color: '#db2777', tint: '#fce7f3', size: 88,
    desc: 'Vendor onboarding, document verification and performance management.',
    capabilities: ['Vendor registration', 'Document verification', 'Vendor rating & scoring', 'Order history', 'Blacklist management', 'Contact directory'],
  },
  {
    key: 'hr', label: 'Payroll And Accounting', icon: UserCog, color: '#0891b2', tint: '#cffafe', size: 104,
    desc: 'Employee master, attendance, leave and role-based access information.',
    capabilities: ['Employee directory', 'Department master', 'Leave applications', 'Attendance register', 'Payroll inputs', 'Role & access mapping'],
  },
  {
    key: 'reports', label: 'Reports', icon: ChartColumnBig, color: '#ca8a04', tint: '#fef3c7', size: 104,
    desc: 'MIS reports and analytical views for informed decision making.',
    capabilities: ['Project MIS reports', 'Financial statements', 'Billing summaries', 'Export to Excel / PDF', 'Scheduled reports', 'Custom report builder'],
  },
  {
    key: 'administration', label: 'Administration', icon: ShieldCheck, color: '#475569', tint: '#e2e8f0', size: 104,
    desc: 'User access, role assignments and system administration controls.',
    capabilities: ['Control Room'],
  },
  {
    key: 'transactions', label: 'Transactions & Payments', icon: ArrowLeftRight, color: '#0284c7', tint: '#e0f2fe', size: 88,
    desc: 'Track payment and receipt ledger entries across projects and accounts.',
    capabilities: ['Payment & Receipt Ledger'],
  },
  {
    key: 'advances', label: 'Advances & Imprest', icon: Wallet, color: '#d97706', tint: '#fef3c7', size: 88,
    desc: 'Manage staff advances, imprest accounts and settlement registers.',
    capabilities: ['Advances & Imprest Register'],
  },
  {
    key: 'accounting', label: 'Accounting & Ledger', icon: Landmark, color: '#0d9488', tint: '#ccfbf1', size: 88,
    desc: 'Maintain chart of accounts, journal entries and general ledger balances.',
    capabilities: ['General Ledger'],
  },
  {
    key: 'ebilling', label: 'E-Billing', icon: ReceiptIndianRupee, color: '#0ea5e9', tint: '#e0f2fe', size: 88,
    desc: 'Electronic contractor billing, RA bill submission and analytics.',
    capabilities: ['Bill submission portal', 'RA bill verification', 'Multi-level approval workflow', 'Payment status tracking', 'Bill history & audit trail', 'Tax and deduction details'],
  },
];

const bubblePositions = {
  dashboard: { x: 40, y: 16 },
  projects: { x: 50, y: 9 },
  reports: { x: 60, y: 16 },
  billing: { x: 28, y: 44 },
  financial: { x: 72, y: 44 },
  contracts: { x: 28, y: 76 },
  vendors: { x: 72, y: 76 },
  hr: { x: 50, y: 88 },
};

const categories = [
  {
    id: 'baseline', number: '01', name: 'Baseline Activation', icon: CheckCircle2,
    color: '#159653', tint: '#dcfce7',
    desc: 'Rapid deployment of existing SynTrack PMIS modules and core setup.',
    modules: ['dashboard', 'projects', 'financial'],
    capabilities: ['Tenant provisioning & security setup', 'User directory & roles', 'Baseline module activation', 'Master data seeding', 'Standard dashboard setup'],
  },
  {
    id: 'workflows', number: '02', name: 'Config & Workflows', icon: Settings2,
    color: '#f47a16', tint: '#ffedd5',
    desc: 'Tailoring approval hierarchies, forms and integration connectors.',
    modules: ['billing', 'contracts', 'vendors'],
    capabilities: ['Approval matrices & sign-off flows', 'Custom form schemas', 'GIS & ERP connectors', 'Alert and escalation rules', 'Notification templates'],
  },
  {
    id: 'engineering', number: '03', name: 'Custom Engineering', icon: Code2,
    color: '#0879e8', tint: '#dbeafe',
    desc: 'Bespoke modules built for MSIDC-specific requirements.',
    modules: ['projects', 'reports', 'hr'],
    capabilities: ['MOM requirement tracking engine', 'Contractor submission portal', 'Executive analytics dashboards', 'Compliance workflows', 'Custom export generators'],
  },
  {
    id: 'validation', number: '04', name: 'Validation & Rollout', icon: ShieldCheck,
    color: '#7928cf', tint: '#f3e8ff',
    desc: 'UAT, security audits, training and production cutover.',
    modules: ['reports', 'financial', 'dashboard'],
    capabilities: ['End-to-end UAT sign-off', 'Security & penetration testing', 'Load performance benchmarking', 'Role-based user training', 'Go-live hypercare support'],
  },
];

const categoryPositions = {
  baseline: { x: 41, y: 27 },
  workflows: { x: 59, y: 27 },
  engineering: { x: 41, y: 73 },
  validation: { x: 59, y: 73 },
};

const flatIcons = {
  dashboard: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="3" width="8" height="8" rx="2" />
      <rect x="3" y="13" width="8" height="8" rx="2" />
      <rect x="13" y="13" width="8" height="8" rx="2" />
    </>
  ),
  projects: (
    <path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z" />
  ),
  billing: (
    <>
      <path d="M6 2h9l4 4v16H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 2v3h3" />
      <rect x="8" y="11" width="8" height="1.8" rx="0.9" fill="#fff" />
      <rect x="8" y="15" width="6" height="1.8" rx="0.9" fill="#fff" />
    </>
  ),
  financial: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 7h2.4l2.8 4 2.8-4H19l-4.2 5.6L19 18h-2.5l-2.8-4.1-2.9 4.1H8l4.3-5.6L9 7Z" fill="#fff" />
    </>
  ),
  contracts: (
    <>
      <path d="M6 2h9l4 4v16H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 2v3h3" />
      <path d="m8.5 13 2 2 4-4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  vendors: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0H2.5Z" />
      <circle cx="17" cy="9" r="2.8" />
      <path d="M15 14.5a5 5 0 0 1 6.5 4.8H15v-4.8Z" />
    </>
  ),
  hr: (
    <>
      <circle cx="12" cy="6.5" r="3.5" />
      <path d="M5 21v-3.2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5V21H5Z" />
      <path d="m12 13-1.6 3 1.6 2 1.6-2-1.6-3Z" fill="#fff" />
    </>
  ),
  reports: (
    <>
      <rect x="3" y="12" width="4" height="9" rx="1" />
      <rect x="10" y="7" width="4" height="14" rx="1" />
      <rect x="17" y="3" width="4" height="18" rx="1" />
    </>
  ),
  administration: (
    <>
      <path d="M12 2 4 5v6c0 5.2 3.4 9.9 8 11 4.6-1.1 8-5.8 8-11V5l-8-3Z" />
      <circle cx="12" cy="11" r="2.5" />
      <path d="M12 13.5V17" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  transactions: (
    <>
      <path d="M7 7h11l-3-3m3 3-3 3M17 17H6l3 3m-3-3 3-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  advances: (
    <>
      <path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
      <rect x="14" y="10" width="6" height="4" rx="1" fill="#fff" />
      <circle cx="16.5" cy="12" r="1" />
    </>
  ),
  accounting: (
    <>
      <path d="M3 9 12 4l9 5H3Z" />
      <rect x="5" y="10" width="2.5" height="7" />
      <rect x="10.75" y="10" width="2.5" height="7" />
      <rect x="16.5" y="10" width="2.5" height="7" />
      <rect x="3" y="18" width="18" height="2.2" rx="1" />
    </>
  ),
  ebilling: (
    <>
      <path d="M6 2h9l4 4v16H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 2v3h3" />
      <path d="M9 12h6M9 15.5h4" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
};

function FlatIcon({ name, color, size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      style={{ color }}
      aria-hidden="true"
    >
      {flatIcons[name]}
    </svg>
  );
}

function currentUser() {
  try {
    const saved = localStorage.getItem('pmis_user') || sessionStorage.getItem('pmis_user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function CapabilityMap({ onNavigate, minimal = false, resetToken = 0 }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [explored, setExplored] = useState(false);

  useEffect(() => {
    setExplored(false);
    setSelected(null);
    setSelectedCategory(null);
  }, [resetToken]);
  const filtered = capabilityModules.filter((m) =>
    `${m.label} ${m.desc} ${m.capabilities.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  const totalCapabilities = capabilityModules.reduce((s, m) => s + m.capabilities.length, 0);
  const radiusX = explored ? 20 : 16;
  const radiusY = explored ? 42 : 38;

  return (
    <div className={`grid gap-6 ${selected || selectedCategory ? 'xl:grid-cols-[1fr_360px]' : 'grid-cols-1'}`}>
      <div className="card relative overflow-hidden">
        <div className="flex justify-end gap-3 mb-2">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search modules..."
              className="input pl-9 w-full sm:w-56"
            />
          </div>
        </div>

        <div className="relative h-[380px] md:h-[420px]">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            {filtered.map((m) => {
              const pos = bubblePositions[m.key];
              return (
                <line key={m.key} x1="50" y1="50" x2={pos.x} y2={pos.y}
                  stroke={m.color} strokeWidth="0.4" strokeOpacity="0.5" strokeLinecap="round" />
              );
            })}
          </svg>

          <div className="orbit-ring absolute rounded-full pointer-events-none" style={{ width: '18%', height: '62%', left: '41%', top: '19%', zIndex: 0 }} />
          <div className="orbit-ring rev absolute rounded-full pointer-events-none" style={{ width: '28%', height: '84%', left: '36%', top: '8%', zIndex: 0 }} />

          {filtered.length === 0 && (
            <p className="absolute inset-0 flex items-center justify-center text-sm text-gray-400">No modules match your search.</p>
          )}

          {filtered.map((m) => {
            const pos = bubblePositions[m.key];
            const x = explored ? 50 + (pos.x - 50) * 1.12 : pos.x;
            const y = explored ? 50 + (pos.y - 50) * 1.12 : pos.y;
            const isSelected = selected?.key === m.key;
            const labelAbove = ['dashboard', 'projects', 'reports'].includes(m.key);
            const labelBlock = (
              <>
                <span className="text-[13px] font-bold leading-tight px-1 text-gray-700">{m.label}</span>
                <span className="text-[10px] text-gray-400">{m.capabilities.length} caps</span>
              </>
            );
            return (
              <button
                key={m.key}
                onClick={() => {
                  setSelected(m);
                  if (minimal) onNavigate?.(m.key);
                }}
                title={`${m.label} · ${m.capabilities.length} capabilities`}
                className={`bubble absolute z-20 p-0 transition-all duration-300 ${isSelected ? 'scale-105 z-30' : 'hover:z-30'}`}
                style={{
                  left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)',
                  width: m.size, height: m.size,
                }}
              >
                <span
                  className="sphere-face absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-center"
                >
                  {labelBlock}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-gray-100 text-[11px] text-gray-500">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#2563eb]" /> Project delivery</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#ea580c]" /> Billing</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#059669]" /> Finance</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#7c3aed]" /> Governance</span>
        </div>
      </div>

      {selected && (
        <div className="card relative h-fit xl:sticky xl:top-0">
          <button
            onClick={() => setSelected(null)}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
            title="Close"
          >
            <X size={18} />
          </button>
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md mb-4"
            style={{ background: selected.color }}
          >
            <selected.icon size={26} />
          </div>
          <span className="badge-blue">{selected.capabilities.length} capabilities</span>
          <h2 className="text-xl font-bold text-[#212121] mt-3">{selected.label}</h2>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">{selected.desc}</p>
          <div className="mt-5 border-t border-gray-100 pt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-3">Individual capabilities</p>
            <ul className="space-y-2.5">
              {selected.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: selected.color }} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          {!minimal && (
            <button
              onClick={() => onNavigate?.(selected.key)}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 btn-primary"
            >
              Open {selected.label} <ArrowRight size={15} />
            </button>
          )}
        </div>
      )}

      {selectedCategory && (
        <div className="card relative h-fit xl:sticky xl:top-0">
          <button
            onClick={() => setSelectedCategory(null)}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
            title="Close"
          >
            <X size={18} />
          </button>
          <span className="text-xs font-black" style={{ color: selectedCategory.color }}>{selectedCategory.number} · Delivery Stream</span>
          <h2 className="text-xl font-bold text-[#212121] mt-2">{selectedCategory.name}</h2>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">{selectedCategory.desc}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedCategory.modules.map((key) => {
              const mod = capabilityModules.find((m) => m.key === key);
              return (
                <button
                  key={key}
                  onClick={() => { setExplored(false); setSelectedCategory(null); setSelected(mod); if (minimal) onNavigate?.(key); }}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-full border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-700"
                >
                  {mod?.label || key}
                </button>
              );
            })}
          </div>
          <div className="mt-5 border-t border-gray-100 pt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-3">Capabilities</p>
            <ul className="space-y-2.5">
              {selectedCategory.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: selectedCategory.color }} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function Overview() {
  const user = currentUser();
  const displayName = user?.name || 'User';
  const dateLabel = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <div className="relative overflow-hidden rounded-2xl bg-[#08112F] text-white shadow-lg p-4 md:p-5">
        <div className="absolute -right-16 -top-24 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute right-24 -bottom-28 w-56 h-56 rounded-full bg-white/5" />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center flex-shrink-0">
              <span className="text-lg font-bold">{(displayName.split(' ').map((n) => n[0]).join('').slice(0, 2)).toUpperCase()}</span>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-blue-200 font-semibold">Control Dashboard</p>
              <h2 className="text-lg md:text-xl font-bold mt-0.5">Welcome back, {displayName}</h2>
              <p className="text-xs text-blue-100 mt-0.5">Here's the latest across your projects, billing and finances.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-lg px-3 py-1.5 text-xs font-medium">
              <CalendarDays size={14} /> {dateLabel}
            </span>
          </div>
        </div>
      </div>

    </>
  );
}

export default function Dashboard({ onNavigate, minimal = false }) {
  const activeProjects = mockProjects.filter((p) => p.status === 'Active').length;
  const pendingBills = mockBills.filter((b) => b.status === 'Pending' || b.status === 'Submitted').length;

  const kpis = [
    {
      label: 'Total Projects',
      value: mockProjects.length,
      sub: `${activeProjects} active`,
      icon: FolderKanban,
      bg: 'bg-[#00308F]',
      lc: 'text-white/85',
      tc: 'text-white',
      sc: 'text-white/75',
      route: 'projects',
    },
    {
      label: 'Contracts',
      value: mockContracts.length,
      sub: 'Agreements & variation orders',
      icon: Handshake,
      bg: 'bg-[#dff2fe]',
      lc: 'text-[#212121]/75',
      tc: 'text-[#212121]',
      sc: 'text-[#212121]/65',
      route: 'contracts',
    },
    {
      label: 'Bills & Verification',
      value: mockBills.length,
      sub: `${pendingBills} pending approval`,
      icon: ReceiptIndianRupee,
      bg: 'bg-[#dcfce7]',
      lc: 'text-[#212121]/75',
      tc: 'text-[#212121]',
      sc: 'text-[#212121]/65',
      route: 'billing',
    },
    {
      label: 'Budget Heads',
      value: mockBudgetHeads.length,
      sub: `${mockVendors.length} registered vendors`,
      icon: Landmark,
      bg: 'bg-[#ffe4e6]',
      lc: 'text-[#212121]/75',
      tc: 'text-[#212121]',
      sc: 'text-[#212121]/65',
      route: 'financial',
    },
  ];

  const pendingActions = [
    { label: 'RA Bill Verification', desc: 'Review contractor RA bills awaiting check', route: 'billing', badge: `${pendingBills} pending` },
    { label: 'GST Invoice Approvals', desc: 'Invoices queued for multi-level sign-off', route: 'billing', badge: 'Review' },
    { label: 'Variation Orders', desc: 'Contract scope & variation requests', route: 'projects', badge: 'Track' },
    { label: 'Advances & Imprest Register', desc: 'Unsettled staff & site imprest accounts', route: 'advances', badge: 'Open' },
  ];

  const ledgerLinks = [
    { label: 'Payment & Receipt Ledger', desc: 'Daily cash, bank & voucher postings', icon: ArrowLeftRight, route: 'transactions' },
    { label: 'Advances & Imprest', desc: 'Imprest advances & settlement tracking', icon: Wallet, route: 'advances' },
    { label: 'General Ledger', desc: 'Chart of accounts & trial balances', icon: Landmark, route: 'accounting' },
    { label: 'E-Billing Portal', desc: 'Online bill submission & tax deductions', icon: Receipt, route: 'ebilling' },
  ];

  return (
    <div className={minimal ? 'dashboard-page p-4 space-y-5 min-h-full' : 'dashboard-page p-4 md:p-5 space-y-6 min-h-full'}>
      <Overview />

      {/* KPI Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              onClick={() => onNavigate?.(kpi.route)}
              className={`group ${kpi.bg} rounded-2xl p-4 border-2 border-white shadow-sm hover:shadow-md transition-all text-left flex items-center justify-between gap-3`}
            >
              <div>
                <p className={`text-xs font-medium ${kpi.lc}`}>{kpi.label}</p>
                <p className={`text-2xl font-bold mt-1 ${kpi.tc}`}>{kpi.value}</p>
                <p className={`text-[11px] mt-0.5 ${kpi.sc}`}>{kpi.sub}</p>
              </div>
              <span className={`w-11 h-11 flex items-center justify-center flex-shrink-0 ${kpi.tc}`}>
                <Icon size={28} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Middle 2-Column Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-[#212121]">Pending Actions & Approvals</h3>
              <p className="text-xs text-gray-500">Items requiring verification or review</p>
            </div>
            <Activity size={18} className="text-blue-600" />
          </div>
          <div className="space-y-2.5">
            {pendingActions.map((item) => (
              <button
                key={item.label}
                onClick={() => onNavigate?.(item.route)}
                className="w-full flex items-center justify-between gap-3 p-3 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50/40 transition-colors text-left"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#212121]">{item.label}</p>
                  <p className="text-[11px] text-gray-500 truncate">{item.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#084192] bg-blue-50 px-2.5 py-1 rounded-full flex-shrink-0">
                  {item.badge}
                  <ArrowRight size={12} />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-[#212121]">Finance & Ledger Snapshot</h3>
              <p className="text-xs text-gray-500">Quick access to ledgers, advances and e-billing</p>
            </div>
            <CheckCircle2 size={18} className="text-emerald-600" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ledgerLinks.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => onNavigate?.(item.route)}
                  className="group p-3.5 rounded-xl border border-gray-100 hover:border-gray-300 hover:bg-gray-50 transition-colors text-left flex flex-col gap-2"
                >
                  <span className="w-9 h-9 flex items-center justify-center text-[#323954] group-hover:text-[#08112F] transition-colors">
                    <Icon size={26} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#212121]">{item.label}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-bold text-[#212121]">Recent Transactions</h3>
            <p className="text-xs text-gray-500">Latest payment and receipt entries</p>
          </div>
          <button
            onClick={() => onNavigate?.('transactions')}
            className="text-xs font-semibold text-[#084192] hover:underline inline-flex items-center gap-1"
          >
            View Ledger <ArrowRight size={13} />
          </button>
        </div>

        {mockTransactions.length === 0 ? (
          <div className="py-8 text-center text-xs text-gray-400 border border-dashed border-gray-200 rounded-lg">
            No recent transactions recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-600">
                  <th className="px-3 py-2 font-semibold">Reference</th>
                  <th className="px-3 py-2 font-semibold">Description</th>
                  <th className="px-3 py-2 font-semibold">Type</th>
                  <th className="px-3 py-2 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.slice(0, 5).map((tx, idx) => (
                  <tr key={tx.id || idx} className="border-t border-gray-100">
                    <td className="px-3 py-2 font-medium text-[#212121]">{tx.ref || tx.id || '-'}</td>
                    <td className="px-3 py-2 text-gray-600">{tx.description || '-'}</td>
                    <td className="px-3 py-2 text-gray-600">{tx.type || '-'}</td>
                    <td className="px-3 py-2 text-right font-semibold text-[#212121]">{tx.amount ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
