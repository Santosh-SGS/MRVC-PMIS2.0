import React, { useState } from 'react';
import { useSearchParams } from 'react-router';
import {
  BarChart3, Download, FileText, TrendingUp, PieChart, FileSpreadsheet,
  ChevronRight, Printer,
} from 'lucide-react';
import Breadcrumb from '../components/layout/Breadcrumb.jsx';
import { mockProjects, mockBudgetHeads, mockBills } from '../data/mockData.js';

const reports = [
  { title: 'Project-wise Expenditure Report', desc: 'Detailed expenditure against budget for each project', icon: <BarChart3 size={22} className="text-blue-600" />, category: 'Financial', generated: 'Not generated', dataset: 'projects' },
  { title: 'Monthly Bill Payment Status', desc: 'Status of all bills for the current month', icon: <FileText size={22} className="text-green-600" />, category: 'Billing', generated: 'Not generated', dataset: 'bills' },
  { title: 'Budget Utilization Report', desc: 'Head-wise budget utilization vs sanctioned amounts', icon: <TrendingUp size={22} className="text-purple-600" />, category: 'Financial', generated: 'Not generated', dataset: 'budgetHeads' },
  { title: 'Contractor Performance Report', desc: 'Rating and billing performance of all contractors', icon: <PieChart size={22} className="text-orange-600" />, category: 'Contracts', generated: 'Not generated', dataset: 'bills' },
  { title: 'TDS & GST Summary', desc: 'Monthly TDS deductions and GST payments summary', icon: <FileText size={22} className="text-red-600" />, category: 'Financial', generated: 'Not generated', dataset: 'budgetHeads' },
  { title: 'Outstanding Bills Report', desc: 'All bills pending payment beyond due date', icon: <BarChart3 size={22} className="text-yellow-600" />, category: 'Billing', generated: 'Not generated', dataset: 'bills' },
];

const datasets = {
  projects: { label: 'Project MIS', rows: mockProjects, columns: ['id', 'name', 'status'] },
  budgetHeads: { label: 'Financial Statements', rows: mockBudgetHeads, columns: ['head', 'subHead', 'sanctionedAmount', 'utilizedAmount', 'percentage'] },
  bills: { label: 'Billing Summaries', rows: mockBills, columns: Object.keys(mockBills[0] ?? {}) },
};

function downloadCSV(filename, rows, columns) {
  const cols = columns?.length ? columns : Object.keys(rows[0] ?? {});
  const escape = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const lines = [cols.join(','), ...rows.map((row) => cols.map((col) => escape(row[col])).join(','))];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function exportPDF(title) {
  const previous = document.title;
  document.title = title;
  window.print();
  document.title = previous;
}

const scheduledDefaults = [
  { id: 1, name: 'Project MIS reports', frequency: 'Monthly', format: 'Excel / PDF', enabled: true },
  { id: 2, name: 'Financial statements', frequency: 'Quarterly', format: 'Excel / PDF', enabled: true },
  { id: 3, name: 'Billing summaries', frequency: 'Weekly', format: 'Excel', enabled: false },
];

export default function Reports() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCapability = searchParams.get('capability');
  const clearCapability = () => setSearchParams({});
  const [schedules, setSchedules] = useState(scheduledDefaults);
  const [builderDataset, setBuilderDataset] = useState('projects');
  const [builderColumns, setBuilderColumns] = useState(['id', 'name', 'status']);
  const [generated, setGenerated] = useState(false);

  const avgUtil = mockBudgetHeads.length
    ? (mockBudgetHeads.reduce((s, b) => s + b.percentage, 0) / mockBudgetHeads.length).toFixed(1)
    : (0).toFixed(1);

  const breadcrumbItems = [
    { label: 'Dashboard', to: '/' },
    { label: 'Reports' },
    ...(activeCapability ? [{ label: activeCapability }] : []),
  ];

  const selectedDataset =
    activeCapability === 'Project MIS reports' ? 'projects' :
    activeCapability === 'Financial statements' ? 'budgetHeads' :
    activeCapability === 'Billing summaries' ? 'bills' : builderDataset;

  const toggleSchedule = (id) =>
    setSchedules((list) => list.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)));

  const toggleColumn = (column) =>
    setBuilderColumns((cols) =>
      cols.includes(column) ? cols.filter((c) => c !== column) : [...cols, column]
    );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <Breadcrumb items={breadcrumbItems} />
        {activeCapability && (
          <button
            type="button"
            onClick={clearCapability}
            className="btn-secondary flex items-center gap-1.5 text-xs"
          >
            <ChevronRight size={13} className="rotate-180" /> All Reports
          </button>
        )}
      </div>

      {activeCapability === 'Export to Excel / PDF' && (
        <div className="card">
          <h2 className="font-semibold text-[#212121] mb-4">Export to Excel / PDF</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(datasets).map(([key, ds]) => (
              <div key={key} className="border border-gray-200 rounded-xl p-4 flex flex-col gap-3">
                <p className="text-sm font-semibold text-[#212121]">{ds.label}</p>
                <p className="text-xs text-gray-500">{ds.rows.length} records available</p>
                <div className="flex gap-2 mt-auto">
                  <button
                    type="button"
                    className="btn-secondary flex items-center gap-1.5 text-xs"
                    onClick={() => downloadCSV(`${key}.csv`, ds.rows, ds.columns)}
                  >
                    <FileSpreadsheet size={13} /> Excel
                  </button>
                  <button
                    type="button"
                    className="btn-primary flex items-center gap-1.5 text-xs"
                    onClick={() => exportPDF(ds.label)}
                  >
                    <Printer size={13} /> PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeCapability === 'Scheduled reports' && (
        <div className="card">
          <h2 className="font-semibold text-[#212121] mb-4">Scheduled reports</h2>
          <div className="divide-y divide-gray-100">
            {schedules.map((s) => (
              <div key={s.id} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#212121]">{s.name}</p>
                  <p className="text-xs text-gray-500">{s.frequency} &middot; {s.format}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSchedule(s.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    s.enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {s.enabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeCapability === 'Custom report builder' && (
        <div className="card">
          <h2 className="font-semibold text-[#212121] mb-4">Custom report builder</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Dataset</label>
                <select
                  value={builderDataset}
                  onChange={(e) => {
                    setBuilderDataset(e.target.value);
                    setBuilderColumns(datasets[e.target.value].columns);
                    setGenerated(false);
                  }}
                  className="input"
                >
                  {Object.entries(datasets).map(([key, ds]) => (
                    <option key={key} value={key}>{ds.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Columns</label>
                <div className="flex flex-wrap gap-2">
                  {datasets[builderDataset].columns.map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => { toggleColumn(col); setGenerated(false); }}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                        builderColumns.includes(col)
                          ? 'border-[#084192] bg-blue-50 text-[#084192]'
                          : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
              <button type="button" onClick={() => setGenerated(true)} className="btn-primary text-xs">
                Generate Report
              </button>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 min-h-[140px]">
              {generated ? (
                <>
                  <p className="text-xs font-semibold text-gray-700 mb-3">
                    {datasets[builderDataset].label} &middot; {datasets[builderDataset].rows.length} records
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="btn-secondary flex items-center gap-1.5 text-xs"
                      onClick={() => downloadCSV('custom-report.csv', datasets[builderDataset].rows, builderColumns)}
                    >
                      <FileSpreadsheet size={13} /> Excel
                    </button>
                    <button
                      type="button"
                      className="btn-primary flex items-center gap-1.5 text-xs"
                      onClick={() => exportPDF('Custom Report')}
                    >
                      <Printer size={13} /> PDF
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-xs text-gray-500">Select a dataset and columns, then generate the report.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {activeCapability && ['Project MIS reports', 'Financial statements', 'Billing summaries'].includes(activeCapability) && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#212121]">{activeCapability}</h2>
            <div className="flex gap-2">
              <button
                type="button"
                className="btn-secondary flex items-center gap-1.5 text-xs"
                onClick={() => downloadCSV(`${selectedDataset}.csv`, datasets[selectedDataset].rows, datasets[selectedDataset].columns)}
              >
                <FileSpreadsheet size={13} /> Excel
              </button>
              <button
                type="button"
                className="btn-primary flex items-center gap-1.5 text-xs"
                onClick={() => exportPDF(activeCapability)}
              >
                <Printer size={13} /> PDF
              </button>
            </div>
          </div>
          {datasets[selectedDataset].rows.length === 0 ? (
            <p className="text-sm text-gray-500">No records available.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-gray-50 text-gray-600">
                    {datasets[selectedDataset].columns.map((col) => (
                      <th key={col} className="px-3 py-2 font-semibold capitalize">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {datasets[selectedDataset].rows.map((row, i) => (
                    <tr key={i} className="border-t border-gray-100">
                      {datasets[selectedDataset].columns.map((col) => (
                        <td key={col} className="px-3 py-2 text-gray-700">{String(row[col] ?? '')}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {!activeCapability && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { l: 'Total Projects', v: mockProjects.length, bg: 'bg-[#00308F]', lc: 'text-white/85', tc: 'text-white', icon: BarChart3 },
              { l: 'Bills This Month', v: mockBills.length, bg: 'bg-[#dff2fe]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: BarChart3 },
              { l: 'Budget Heads', v: mockBudgetHeads.length, bg: 'bg-[#dcfce7]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: BarChart3 },
              { l: 'Avg Utilization', v: `${avgUtil}%`, bg: 'bg-[#ffe4e6]', lc: 'text-[#212121]/75', tc: 'text-[#212121]', icon: BarChart3 },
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
            <h2 className="font-semibold text-[#212121] mb-5">Budget Head Utilization</h2>
            <div className="space-y-4">
              {mockBudgetHeads.length === 0 && <p className="text-sm text-gray-500">No budget heads available.</p>}
              {mockBudgetHeads.map((bh) => (
                <div key={bh.id} className="flex items-center gap-4">
                  <div className="w-44 flex-shrink-0">
                    <p className="text-xs font-semibold text-gray-700">{bh.head}</p>
                    <p className="text-xs text-gray-400">{bh.subHead}</p>
                  </div>
                  <div className="flex-1 bg-gray-100 rounded-full h-5 relative overflow-hidden">
                    <div
                      className={`h-5 rounded-full flex items-center justify-end pr-2 transition-all ${bh.percentage >= 90 ? 'bg-red-500' : bh.percentage >= 75 ? 'bg-orange-400' : 'bg-blue-500'}`}
                      style={{ width: `${Math.min(bh.percentage, 100)}%` }}
                    >
                      {bh.percentage > 15 && <span className="text-white text-xs font-bold">{bh.percentage.toFixed(0)}%</span>}
                    </div>
                  </div>
                  <div className="w-28 text-right flex-shrink-0">
                    <p className="text-xs font-mono font-semibold text-gray-700">₹{bh.utilizedAmount.toLocaleString('en-IN')}L</p>
                    <p className="text-xs text-gray-400">of ₹{bh.sanctionedAmount.toLocaleString('en-IN')}L</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="font-semibold text-[#212121] mb-4">Available Reports</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reports.map((r, i) => (
                <div key={i} className="flex items-start gap-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="p-2 bg-gray-100 rounded-xl flex-shrink-0">{r.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#212121] text-sm">{r.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{r.desc}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="badge-blue">{r.category}</span>
                      <span className="text-xs text-gray-400">Generated: {r.generated}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-shrink-0">
                    <button
                      type="button"
                      className="btn-secondary flex items-center gap-1.5 text-xs"
                      onClick={() => downloadCSV(`${r.title}.csv`, datasets[r.dataset].rows, datasets[r.dataset].columns)}
                    >
                      <Download size={13} /> Excel
                    </button>
                    <button
                      type="button"
                      className="btn-primary flex items-center gap-1.5 text-xs"
                      onClick={() => exportPDF(r.title)}
                    >
                      <FileText size={13} /> PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
