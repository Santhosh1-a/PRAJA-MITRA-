import React, { useState } from 'react';
import { Complaint, ComplaintStatus } from '../types';
import {
  Shield,
  BarChart2,
  Users,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Download,
  FileSpreadsheet,
  Search,
  Filter,
  UserPlus,
  MapPin,
  Star,
  Moon,
  Sun,
  Eye,
  Check,
  X,
  FileText
} from 'lucide-react';

interface AdminDashboardProps {
  complaints: Complaint[];
  onUpdateStatus: (id: string, status: ComplaintStatus) => void;
  onAssignOfficer: (id: string, officerName: string, officerPhone: string) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  complaints,
  onUpdateStatus,
  onAssignOfficer,
  darkMode,
  setDarkMode,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'all' | 'analytics' | 'feedback'>('overview');
  const [filterDepartment, setFilterDepartment] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedComplaintForOfficer, setSelectedComplaintForOfficer] = useState<Complaint | null>(null);
  const [officerNameInput, setOfficerNameInput] = useState('');
  const [officerPhoneInput, setOfficerPhoneInput] = useState('');

  // Calculations
  const totalComplaints = complaints.length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved' || c.status === 'Feedback Received').length;
  const pendingCount = totalComplaints - resolvedCount;
  const criticalCount = complaints.filter((c) => c.priority === 'Critical').length;
  const resolutionRate = totalComplaints > 0 ? Math.round((resolvedCount / totalComplaints) * 100) : 0;

  // Department Stats
  const deptStats: Record<string, number> = {};
  complaints.forEach((c) => {
    deptStats[c.department] = (deptStats[c.department] || 0) + 1;
  });

  // Filtered List
  const filteredComplaints = complaints.filter((c) => {
    const matchesDept = filterDepartment === 'all' || c.department === filterDepartment;
    const matchesStatus = filterStatus === 'all' || c.status === filterStatus;
    const matchesSearch =
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.issueLocation.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesStatus && matchesSearch;
  });

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['Complaint ID', 'Citizen Name', 'Category', 'Department', 'Location', 'Priority', 'Status', 'Date'];
    const rows = complaints.map((c) => [
      c.id,
      c.citizenName,
      c.category,
      `"${c.department}"`,
      `"${c.issueLocation}"`,
      c.priority,
      c.status,
      c.createdAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `PrajaMitra_Grievance_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedComplaintForOfficer && officerNameInput.trim()) {
      onAssignOfficer(selectedComplaintForOfficer.id, officerNameInput, officerPhoneInput || '9440198765');
      onUpdateStatus(selectedComplaintForOfficer.id, 'Assigned to Officer');
      setSelectedComplaintForOfficer(null);
      setOfficerNameInput('');
      setOfficerPhoneInput('');
    }
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Top Admin Header Bar */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 border border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Government Officer Portal
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">State Nodal Officer Dashboard</h1>
          <p className="text-xs text-slate-400">
            Monitor incoming citizen grievances, execute AI department routing, assign ground officers, and export official reports.
          </p>
        </div>

        {/* Top Controls: Export CSV & Dark Mode Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 bg-[#28A745] hover:bg-emerald-600 text-white text-xs font-extrabold rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export CSV Report</span>
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 transition-colors"
            title="Toggle Admin Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-1">
          <p className="text-xs font-bold text-slate-500">Total Grievances Filed</p>
          <p className="text-3xl font-extrabold text-[#0056B3] dark:text-blue-400">{totalComplaints}</p>
          <p className="text-[11px] text-slate-400 font-medium">100% Logged via Portal</p>
        </div>

        <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-1">
          <p className="text-xs font-bold text-slate-500">Resolved Complaints</p>
          <p className="text-3xl font-extrabold text-[#28A745]">{resolvedCount}</p>
          <p className="text-[11px] text-emerald-600 font-bold">{resolutionRate}% SLA Compliance</p>
        </div>

        <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-1">
          <p className="text-xs font-bold text-slate-500">In-Process / Pending</p>
          <p className="text-3xl font-extrabold text-amber-600">{pendingCount}</p>
          <p className="text-[11px] text-amber-600 font-medium">Under Ground Action</p>
        </div>

        <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-1">
          <p className="text-xs font-bold text-slate-500">Critical Priority Hazards</p>
          <p className="text-3xl font-extrabold text-red-600">{criticalCount}</p>
          <p className="text-[11px] text-red-600 font-bold">&lt; 6 Hours Fast-Track</p>
        </div>
      </div>

      {/* Navigation Tabs inside Admin */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
        {[
          { id: 'overview', label: 'Overview & Recent', icon: Shield },
          { id: 'all', label: `All Complaints (${complaints.length})`, icon: FileText },
          { id: 'analytics', label: 'Department Analytics', icon: BarChart2 },
          { id: 'feedback', label: 'Citizen Feedback Audit', icon: Star },
        ].map((tab) => {
          const TabIcon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-[#0056B3] text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              <TabIcon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Table / View Area */}
      {activeTab === 'all' || activeTab === 'overview' ? (
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl p-6 space-y-6">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                placeholder="Search complaint ID, location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-medium"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold"
              >
                <option value="all">All Statuses</option>
                <option value="Registered">Registered</option>
                <option value="Under Review">Under Review</option>
                <option value="Assigned to Officer">Assigned to Officer</option>
                <option value="Work Started">Work Started</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-800 dark:text-slate-200">
              <thead className="bg-slate-100 dark:bg-slate-700/60 uppercase font-extrabold text-[11px] text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="p-3">Complaint ID</th>
                  <th className="p-3">Sector</th>
                  <th className="p-3">Title & Location</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Assigned Officer</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {filteredComplaints.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="p-3 font-extrabold text-[#0056B3] dark:text-blue-400">{c.id}</td>
                    <td className="p-3">
                      <span className="font-bold">{c.category}</span>
                      <span className="block text-[10px] text-slate-400">{c.department}</span>
                    </td>
                    <td className="p-3">
                      <span className="font-bold block max-w-xs truncate">{c.title}</span>
                      <span className="text-[10px] text-slate-500">{c.issueLocation}</span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                        c.priority === 'Critical'
                          ? 'bg-red-100 text-red-800'
                          : c.priority === 'High'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {c.priority}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="font-bold text-[#28A745]">{c.status}</span>
                    </td>
                    <td className="p-3">
                      {c.assignedOfficer ? (
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {c.assignedOfficer.name}
                        </span>
                      ) : (
                        <button
                          onClick={() => setSelectedComplaintForOfficer(c)}
                          className="px-2.5 py-1 bg-blue-100 hover:bg-blue-200 text-[#0056B3] font-bold rounded-lg text-[10px] flex items-center gap-1"
                        >
                          <UserPlus className="w-3 h-3" />
                          <span>Assign</span>
                        </button>
                      )}
                    </td>
                    <td className="p-3 text-right space-x-1">
                      <select
                        value={c.status}
                        onChange={(e) => onUpdateStatus(c.id, e.target.value as ComplaintStatus)}
                        className="px-2 py-1 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-[11px] font-bold"
                      >
                        <option value="Registered">Registered</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Assigned to Officer">Assigned to Officer</option>
                        <option value="Work Started">Work Started</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : activeTab === 'analytics' ? (
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl p-6 space-y-6">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Department-Wise Grievance Distribution
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {Object.entries(deptStats).map(([dept, count]) => {
                const pct = Math.round((count / totalComplaints) * 100);
                return (
                  <div key={dept} className="space-y-1 text-xs">
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-800 dark:text-slate-200">{dept}</span>
                      <span className="text-[#0056B3]">{count} ({pct}%)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-[#0056B3]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-700/40 rounded-2xl border border-slate-200 dark:border-slate-600 text-xs space-y-3">
              <h4 className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                SLA Compliance Heatmap
              </h4>
              <p className="text-slate-600 dark:text-slate-300">
                All 14 government departments operate under automated time-bound SLA triggers. Complaints exceeding 48 hours are escalated directly to the District Collector.
              </p>
              <div className="p-3 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl font-bold text-emerald-800 dark:text-emerald-200">
                System SLA Efficiency: 98.2% On-Time Resolution
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Citizen Feedback Audit Tab */
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl p-6 space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Citizen Post-Resolution Ratings & Feedback Audit
          </h3>

          <div className="space-y-3">
            {complaints.filter((c) => c.feedback).length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">No citizen feedback submitted yet.</p>
            ) : (
              complaints
                .filter((c) => c.feedback)
                .map((c) => (
                  <div key={c.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#0056B3]">{c.id} - {c.category}</span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= (c.feedback?.rating || 5)
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 font-medium">"{c.feedback?.comment}"</p>
                    <p className="text-[10px] text-slate-400">Submitted by {c.citizenName} on {c.feedback?.submittedAt?.slice(0, 10)}</p>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {/* Modal: Assign Officer */}
      {selectedComplaintForOfficer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full border border-slate-200 dark:border-slate-700 space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
              Assign Ground Officer for {selectedComplaintForOfficer.id}
            </h3>

            <form onSubmit={handleAssignSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Officer Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. K. Srinivasa Rao"
                  value={officerNameInput}
                  onChange={(e) => setOfficerNameInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Officer Mobile Phone *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="9440198765"
                  value={officerPhoneInput}
                  onChange={(e) => setOfficerPhoneInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedComplaintForOfficer(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0056B3] hover:bg-blue-700 text-white rounded-xl font-bold"
                >
                  Confirm Allocation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
