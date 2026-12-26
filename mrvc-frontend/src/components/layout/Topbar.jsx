import React, { useEffect, useRef, useState } from 'react';
import { Bell, Search, RefreshCw, LogOut, User, KeyRound, ChevronDown } from 'lucide-react';

export default function Topbar({ title, subtitle, user, onEditProfile, onChangePassword, onLogout }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const now = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  useEffect(() => {
    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <header className="h-16 bg-[#08112F] border-b border-[#04102a] flex items-center justify-between px-6 flex-shrink-0">
      <div>
        <h1 className="text-lg font-bold text-white">{title}</h1>
        {subtitle && <p className="text-xs text-[#CCD4DE]">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        <div className="relative hidden md:flex items-center">
          <Search size={15} className="absolute left-3 text-[#CCD4DE]" />
          <input type="text" placeholder="Search..." className="pl-9 pr-4 py-1.5 text-sm border border-white/20 rounded-lg bg-white/10 text-white placeholder-[#CCD4DE] focus:outline-none focus:ring-2 focus:ring-[#CCD4DE] w-48" />
        </div>
        <span className="text-xs text-[#CCD4DE] hidden lg:block">{now}</span>
        <button className="p-2 rounded-lg hover:bg-[#CCD4DE] hover:text-[#08112F] text-[#CCD4DE]"><RefreshCw size={16} /></button>
        <div className="relative">
          <button className="p-2 rounded-lg hover:bg-[#CCD4DE] hover:text-[#08112F] text-[#CCD4DE]"><Bell size={16} /></button>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </div>
        <div className="hidden md:flex items-center bg-white/15 text-white px-3 py-1.5 rounded-lg text-xs font-semibold">
          Current FY
        </div>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg"
            title="Account"
          >
            <span className="w-8 h-8 rounded-full bg-[#CCD4DE] text-[#08112F] flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <circle cx="12" cy="7.5" r="4" />
                <path d="M4 20.5a8 8 0 0 1 16 0H4Z" />
              </svg>
            </span>
            <span className="hidden lg:block text-xs font-semibold text-white">{user?.name || 'User'}</span>
            <ChevronDown size={14} className="text-[#CCD4DE]" />
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-50">
              <div className="px-4 py-2 border-b border-gray-100">
                <p className="text-xs font-semibold text-[#212121] truncate">{user?.name || 'User'}</p>
                <p className="text-[11px] text-gray-500 truncate">{user?.role || ''}</p>
              </div>
              {onEditProfile && (
                <button
                  onClick={() => { setOpen(false); onEditProfile(); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <User size={15} /> Edit Profile
                </button>
              )}
              {onChangePassword && (
                <button
                  onClick={() => { setOpen(false); onChangePassword(); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <KeyRound size={15} /> Change Password
                </button>
              )}
              <div className="border-t border-gray-100 my-1" />
              <button
                onClick={() => { setOpen(false); onLogout?.(); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={15} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
