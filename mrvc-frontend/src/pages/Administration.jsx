import React from 'react';
import { ShieldCheck, Users, KeyRound, Settings2 } from 'lucide-react';
import { USERS } from '../data/users.js';

export default function Administration() {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: 'Users', v: USERS.length, bg: 'bg-[#00308F]', lc: 'text-white/85', tc: 'text-white', icon: Users },
          { l: 'Roles', v: new Set(USERS.map((u) => u.role)).size, bg: 'bg-[#dff2fe]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: ShieldCheck },
          { l: 'Modules', v: 9, bg: 'bg-[#dcfce7]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: Settings2 },
          { l: 'Access Policy', v: 'RBAC', bg: 'bg-[#ffe4e6]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: KeyRound },
        ].map((c) => (
          <div key={c.l} className={`${c.bg} rounded-2xl p-4 border-2 border-white shadow-sm`}>
            <div className="flex items-center justify-between">
              <p className={`text-xs font-medium ${c.lc}`}>{c.l}</p>
              <c.icon size={18} className={c.tc} />
            </div>
            <p className={`text-2xl font-bold mt-1 ${c.tc}`}>{c.v}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="font-semibold text-[#212121] mb-4">User Directory & Roles</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-600">
                <th className="px-3 py-2 font-semibold">Username</th>
                <th className="px-3 py-2 font-semibold">Name</th>
                <th className="px-3 py-2 font-semibold">Role</th>
                <th className="px-3 py-2 font-semibold">Modules</th>
              </tr>
            </thead>
            <tbody>
              {USERS.map((u) => (
                <tr key={u.username} className="border-t border-gray-100">
                  <td className="px-3 py-2 font-semibold text-[#212121]">{u.username}</td>
                  <td className="px-3 py-2 text-gray-700">{u.name}</td>
                  <td className="px-3 py-2 text-gray-700">{u.role}</td>
                  <td className="px-3 py-2 text-gray-500">{u.modules.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
