import React, { useState } from 'react';
import { useSearchParams } from 'react-router';
import {
  Plus, Search, Eye, Calendar, Building2, FolderOpen,
  FileSignature, BarChart2, IdCard, FileCheck2
} from 'lucide-react';
import { mockProjects, mockContracts, mockBills, mockVendors } from '../data/mockData.js';

const statusColors = {
  Active: 'badge-green', 'On Hold': 'badge-yellow', Completed: 'badge-blue', Tendered: 'badge-gray'
};

export default function Projects() {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('capability') || 'Projects_Works';
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  if (activeTab === 'Contract_Position') {
    const activeContracts = mockContracts.filter((c) => c.status === 'Active').length;
    const totalValue = mockContracts.reduce((sum, c) => sum + (c.contractValue || 0), 0);
    return (
      <div className="p-6 space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { l: 'Total Contracts', v: mockContracts.length, bg: 'bg-[#00308F]', lc: 'text-white/85', tc: 'text-white', icon: FileSignature },
            { l: 'Active Contracts', v: activeContracts, bg: 'bg-[#dff2fe]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: FileSignature },
            { l: 'Completed', v: mockContracts.filter((c) => c.status === 'Completed').length, bg: 'bg-[#dcfce7]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: FileSignature },
            { l: 'Contract Value (₹L)', v: totalValue.toLocaleString('en-IN'), bg: 'bg-[#ffe4e6]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: FileSignature },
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

        <div className="card p-0 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#212121]">Contract Position Register</h3>
            <span className="text-xs text-gray-500">{mockContracts.length} records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Contract No</th>
                  <th className="px-4 py-2.5 font-semibold">Work / Title</th>
                  <th className="px-4 py-2.5 font-semibold">Contractor</th>
                  <th className="px-4 py-2.5 font-semibold text-right">Value (₹L)</th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockContracts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500">No contracts available.</td>
                  </tr>
                ) : (
                  mockContracts.map((c) => (
                    <tr key={c.id} className="border-t border-gray-100 hover:bg-gray-50/70">
                      <td className="px-4 py-2.5 font-mono font-semibold text-[#084192]">{c.code || c.id}</td>
                      <td className="px-4 py-2.5 font-medium text-[#212121]">{c.title || c.name}</td>
                      <td className="px-4 py-2.5 text-gray-600">{c.contractor}</td>
                      <td className="px-4 py-2.5 text-right font-semibold text-[#212121]">{(c.contractValue || 0).toLocaleString('en-IN')}</td>
                      <td className="px-4 py-2.5">{c.status}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'BOQ_eBilling_Analytics') {
    const paidBills = mockBills.filter((b) => b.status === 'Paid').length;
    const pendingBills = mockBills.filter((b) => ['Submitted', 'Under Verification'].includes(b.status)).length;
    return (
      <div className="p-6 space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { l: 'Total BOQ / Bills', v: mockBills.length, bg: 'bg-[#00308F]', lc: 'text-white/85', tc: 'text-white', icon: BarChart2 },
            { l: 'Pending Verification', v: pendingBills, bg: 'bg-[#dff2fe]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: BarChart2 },
            { l: 'Approved', v: mockBills.filter((b) => b.status === 'Approved').length, bg: 'bg-[#dcfce7]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: BarChart2 },
            { l: 'Paid', v: paidBills, bg: 'bg-[#ffe4e6]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: BarChart2 },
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

        <div className="card p-0 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#212121]">BOQ / eBilling Analytics</h3>
            <span className="text-xs text-gray-500">{mockBills.length} bills</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Bill No</th>
                  <th className="px-4 py-2.5 font-semibold">Project</th>
                  <th className="px-4 py-2.5 font-semibold">Contractor</th>
                  <th className="px-4 py-2.5 font-semibold text-right">Amount</th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockBills.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500">No BOQ / eBilling records available.</td>
                  </tr>
                ) : (
                  mockBills.map((b) => (
                    <tr key={b.id} className="border-t border-gray-100 hover:bg-gray-50/70">
                      <td className="px-4 py-2.5 font-mono font-semibold text-[#084192]">{b.billNo || b.id}</td>
                      <td className="px-4 py-2.5 font-medium text-[#212121]">{b.project}</td>
                      <td className="px-4 py-2.5 text-gray-600">{b.contractor}</td>
                      <td className="px-4 py-2.5 text-right font-semibold text-[#212121]">{b.amount}</td>
                      <td className="px-4 py-2.5">{b.status}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'Contractor_Performance') {
    const activeVendors = mockVendors.filter((v) => v.status === 'Active').length;
    const totalBilled = mockVendors.reduce((sum, v) => sum + (v.totalBilled || 0), 0);
    return (
      <div className="p-6 space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { l: 'Total Contractors', v: mockVendors.length, bg: 'bg-[#00308F]', lc: 'text-white/85', tc: 'text-white', icon: IdCard },
            { l: 'Active', v: activeVendors, bg: 'bg-[#dff2fe]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: IdCard },
            { l: 'Under Review', v: mockVendors.filter((v) => v.status === 'Under Review').length, bg: 'bg-[#dcfce7]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: IdCard },
            { l: 'Total Billed (₹L)', v: totalBilled.toLocaleString('en-IN'), bg: 'bg-[#ffe4e6]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: IdCard },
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

        <div className="card p-0 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#212121]">Contractor Performance</h3>
            <span className="text-xs text-gray-500">{mockVendors.length} contractors</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Contractor</th>
                  <th className="px-4 py-2.5 font-semibold">Category</th>
                  <th className="px-4 py-2.5 font-semibold">Rating</th>
                  <th className="px-4 py-2.5 font-semibold text-right">Total Billed (₹L)</th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockVendors.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500">No contractor performance records available.</td>
                  </tr>
                ) : (
                  mockVendors.map((v) => (
                    <tr key={v.id} className="border-t border-gray-100 hover:bg-gray-50/70">
                      <td className="px-4 py-2.5 font-medium text-[#212121]">{v.name}</td>
                      <td className="px-4 py-2.5 text-gray-600">{v.category || '-'}</td>
                      <td className="px-4 py-2.5 text-gray-700">{v.rating ?? '-'}</td>
                      <td className="px-4 py-2.5 text-right font-semibold text-[#212121]">{(v.totalBilled || 0).toLocaleString('en-IN')}</td>
                      <td className="px-4 py-2.5">{v.status}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'Variation_Orders') {
    return (
      <div className="p-6 space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { l: 'Total Variations', v: 0, bg: 'bg-[#00308F]', lc: 'text-white/85', tc: 'text-white', icon: FileCheck2 },
            { l: 'Pending Approval', v: 0, bg: 'bg-[#dff2fe]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: FileCheck2 },
            { l: 'Approved', v: 0, bg: 'bg-[#dcfce7]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: FileCheck2 },
            { l: 'Net Impact (₹L)', v: '0', bg: 'bg-[#ffe4e6]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: FileCheck2 },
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

        <div className="card p-0 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#212121]">Variation Orders</h3>
            <span className="text-xs text-gray-500">0 records</span>
          </div>
          <div className="px-4 py-8 text-center text-xs text-gray-500">
            No variation orders recorded yet.
          </div>
        </div>
      </div>
    );
  }

  const statuses = ['All','Active','On Hold','Completed','Tendered'];
  const filtered = mockProjects.filter(p =>
    (filter === 'All' || p.status === filter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) ||
     p.contractor.toLowerCase().includes(search.toLowerCase()) ||
     p.code.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6 space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l:'Total Projects', v:mockProjects.length, bg:'bg-[#00308F]', lc:'text-white/85', tc:'text-white', icon:FolderOpen },
          { l:'Active',         v:mockProjects.filter(p=>p.status==='Active').length, bg:'bg-[#dff2fe]', lc:'text-[#212121]/75', tc:'text-[#212121]', icon:FolderOpen },
          { l:'On Hold',        v:mockProjects.filter(p=>p.status==='On Hold').length, bg:'bg-[#dcfce7]', lc:'text-[#212121]/75', tc:'text-[#212121]', icon:FolderOpen },
          { l:'Completed',      v:mockProjects.filter(p=>p.status==='Completed').length, bg:'bg-[#ffe4e6]', lc:'text-[#212121]/75', tc:'text-[#212121]', icon:FolderOpen },
        ].map(c=>(
          <div key={c.l} className={`${c.bg} rounded-2xl p-4 border-2 border-white shadow-sm`}>
            <div className="flex items-center justify-between">
              <p className={`text-xs font-medium ${c.lc}`}>{c.l}</p>
              <c.icon size={18} className={c.tc}/>
            </div>
            <p className={`text-3xl font-bold mt-1 ${c.tc}`}>{c.v}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {statuses.map(s=>(
            <button key={s} onClick={()=>setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter===s?'bg-[#323954] hover:bg-[#08112F] text-white':'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
              {s}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search projects..." className="input pl-8 w-56"/>
          </div>
          <button className="btn-primary flex items-center gap-2"><Plus size={15}/>New Project</button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.length === 0 && <div className="card col-span-full text-center text-gray-500 py-8">No projects available.</div>}
        {filtered.map(p=>(
          <div key={p.id} className="card hover:shadow-md transition-shadow cursor-pointer" onClick={()=>setSelected(p)}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-mono text-blue-600 font-semibold"><FolderOpen size={14}/>{p.code}</p>
                <h3 className="font-semibold text-[#212121] mt-0.5 leading-snug">{p.name}</h3>
              </div>
              <span className={statusColors[p.status]}>{p.status}</span>
            </div>
            <p className="text-xs text-gray-500 mb-3 line-clamp-2">{p.description}</p>

            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">Progress</span>
                <span className="font-semibold text-gray-700">{p.progress}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className={`h-2 rounded-full ${p.status==='On Hold'?'bg-orange-400':p.status==='Completed'?'bg-green-500':'bg-blue-500'}`}
                  style={{width:`${p.progress}%`}}/>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-xs text-gray-500">Budget</p>
                <p className="text-sm font-bold text-[#212121]">₹{p.budget} L</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-xs text-gray-500">Spent</p>
                <p className="text-sm font-bold text-blue-600">₹{p.spent} L</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <div className="flex items-center gap-1 text-xs text-gray-500"><Building2 size={12}/>{p.division}</div>
              <div className="flex items-center gap-1 text-xs text-gray-500"><Calendar size={12}/>{p.endDate}</div>
              <Eye size={15} className="text-blue-500"/>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={()=>setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-4" onClick={e=>e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-mono text-blue-600 font-semibold">{selected.code}</p>
                <h2 className="text-xl font-bold text-[#212121]">{selected.name}</h2>
              </div>
              <button onClick={()=>setSelected(null)} className="text-gray-400 hover:text-gray-700 text-2xl">&times;</button>
            </div>
            <p className="text-sm text-gray-600">{selected.description}</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                {l:'Contractor', v:selected.contractor},{l:'Division', v:selected.division},
                {l:'Section', v:selected.section},{l:'Start Date', v:selected.startDate},
                {l:'End Date', v:selected.endDate},{l:'Status', v:selected.status},
              ].map(f=>(
                <div key={f.l} className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">{f.l}</p>
                  <p className="text-sm font-semibold text-[#212121] mt-0.5">{f.v}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-3 text-center"><p className="text-xs text-blue-600">Budget</p><p className="text-lg font-bold text-blue-800">₹{selected.budget} L</p></div>
              <div className="bg-green-50 rounded-lg p-3 text-center"><p className="text-xs text-green-600">Spent</p><p className="text-lg font-bold text-green-800">₹{selected.spent} L</p></div>
              <div className="bg-purple-50 rounded-lg p-3 text-center"><p className="text-xs text-purple-600">Progress</p><p className="text-lg font-bold text-purple-800">{selected.progress}%</p></div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1"><span className="text-gray-500">Overall Completion</span><span className="font-semibold">{selected.progress}%</span></div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div className="h-3 rounded-full bg-blue-500" style={{width:`${selected.progress}%`}}/>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
