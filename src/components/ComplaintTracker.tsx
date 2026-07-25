import React, { useState } from 'react';
import { Complaint, ComplaintStatus } from '../types';
import {
  Search,
  CheckCircle2,
  Clock,
  UserCheck,
  Wrench,
  Star,
  Download,
  FileText,
  MapPin,
  Phone,
  Mail,
  Shield,
  Sparkles,
  AlertCircle,
  QrCode,
  Image as ImageIcon,
  Volume2
} from 'lucide-react';

interface ComplaintTrackerProps {
  complaints: Complaint[];
  initialSearchQuery?: string;
  onOpenFeedback: (complaint: Complaint) => void;
  onDownloadReceipt: (complaint: Complaint) => void;
}

export const ComplaintTracker: React.FC<ComplaintTrackerProps> = ({
  complaints,
  initialSearchQuery = '',
  onOpenFeedback,
  onDownloadReceipt,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(() => {
    if (initialSearchQuery) {
      const match = complaints.find(
        (c) =>
          c.id.toLowerCase() === initialSearchQuery.toLowerCase() ||
          c.phone.includes(initialSearchQuery)
      );
      if (match) return match;
    }
    return complaints[0] || null;
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const query = searchQuery.trim().toLowerCase();
    const found = complaints.find(
      (c) =>
        c.id.toLowerCase() === query ||
        c.phone.includes(query) ||
        c.citizenName.toLowerCase().includes(query)
    );

    if (found) {
      setSelectedComplaint(found);
    } else {
      alert(`No complaint found matching ID or Phone number: "${searchQuery}". Try PM-2026-1042 or 9848012345.`);
    }
  };

  // Timeline Steps
  const timelineSteps: { status: ComplaintStatus; label: string; icon: React.FC<{ className?: string }> }[] = [
    { status: 'Registered', label: 'Complaint Registered', icon: FileText },
    { status: 'Under Review', label: 'Under Review', icon: Clock },
    { status: 'Assigned to Officer', label: 'Assigned to Officer', icon: UserCheck },
    { status: 'Work Started', label: 'Work Started', icon: Wrench },
    { status: 'Resolved', label: 'Resolved', icon: CheckCircle2 },
    { status: 'Feedback Received', label: 'Citizen Feedback', icon: Star },
  ];

  const getStepIndex = (status: ComplaintStatus) => {
    const idx = timelineSteps.findIndex((s) => s.status === status);
    return idx === -1 ? 0 : idx;
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Search Header */}
      <div className="bg-gradient-to-r from-[#0056B3] via-[#0A2540] to-blue-900 p-8 rounded-3xl text-white shadow-xl space-y-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
            Real-Time Grievance Tracking Engine
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Track Complaint Status</h1>
          <p className="text-xs sm:text-sm text-blue-100">
            Search using your official 11-digit Complaint ID (e.g., PM-2026-1042) or registered Phone Number.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-2xl">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Enter Complaint ID (e.g. PM-2026-1042) or Phone Number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white text-slate-800 text-sm font-medium shadow-md focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-4" />
          </div>

          <button
            type="submit"
            className="px-8 py-3.5 bg-[#28A745] hover:bg-emerald-600 text-white font-extrabold text-sm rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>Track Now</span>
          </button>
        </form>

        {/* Quick Sample Suggestions */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-blue-200">
          <span>Sample Complaint IDs:</span>
          {complaints.slice(0, 3).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSearchQuery(c.id);
                setSelectedComplaint(c);
              }}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-bold text-amber-300 transition-colors"
            >
              {c.id} ({c.category})
            </button>
          ))}
        </div>
      </div>

      {/* Tracked Complaint Details Display */}
      {selectedComplaint ? (
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden space-y-8 p-6 sm:p-8">
          {/* Top Info Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-2xl font-black text-[#0056B3] dark:text-blue-400 tracking-wider">
                  {selectedComplaint.id}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase ${
                  selectedComplaint.priority === 'Critical'
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                    : selectedComplaint.priority === 'High'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300'
                }`}>
                  Priority: {selectedComplaint.priority}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                {selectedComplaint.title}
              </h2>
            </div>

            {/* Action Buttons: PDF Receipt & Feedback */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => onDownloadReceipt(selectedComplaint)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 border border-slate-200 dark:border-slate-600"
              >
                <Download className="w-4 h-4 text-[#0056B3]" />
                <span>Receipt PDF</span>
              </button>

              {selectedComplaint.status === 'Resolved' && !selectedComplaint.feedback && (
                <button
                  onClick={() => onOpenFeedback(selectedComplaint)}
                  className="px-4 py-2 bg-[#28A745] hover:bg-emerald-600 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 animate-pulse"
                >
                  <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
                  <span>Give Citizen Feedback</span>
                </button>
              )}
            </div>
          </div>

          {/* TIMELINE PROGRESS INDICATORS as specified in prompt */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Live Progress Status Timeline
            </h3>

            <div className="relative py-4">
              {/* Connecting Bar */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-700 -translate-y-1/2 z-0" />

              <div className="grid grid-cols-2 md:grid-cols-6 gap-4 relative z-10">
                {timelineSteps.map((step, idx) => {
                  const currentIdx = getStepIndex(selectedComplaint.status);
                  const isCompleted = idx <= currentIdx;
                  const isCurrent = idx === currentIdx;
                  const StepIcon = step.icon;

                  return (
                    <div
                      key={step.status}
                      className={`flex flex-col items-center text-center p-3 rounded-2xl transition-all ${
                        isCurrent
                          ? 'bg-blue-50 dark:bg-blue-900/40 border-2 border-[#0056B3] scale-105 shadow-md'
                          : isCompleted
                          ? 'bg-emerald-50/50 dark:bg-emerald-900/20'
                          : 'opacity-50'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 shadow-sm font-bold text-sm ${
                          isCompleted
                            ? 'bg-[#28A745] text-white'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        <StepIcon className="w-5 h-5" />
                      </div>

                      <span className={`text-xs font-bold ${
                        isCurrent
                          ? 'text-[#0056B3] dark:text-blue-300'
                          : isCompleted
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-slate-500'
                      }`}>
                        {step.label}
                      </span>
                      {isCurrent && (
                        <span className="text-[10px] text-[#0056B3] font-bold mt-0.5 animate-pulse">
                          Active Phase
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Detailed Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-slate-100 dark:border-slate-700">
            {/* Left Column: Complaint Metadata & Location */}
            <div className="lg:col-span-7 space-y-4 text-xs">
              <div className="p-4 bg-slate-50 dark:bg-slate-700/40 rounded-2xl space-y-2 border border-slate-100 dark:border-slate-700">
                <p className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                  Grievance Information
                </p>
                <div className="grid grid-cols-2 gap-2 text-slate-700 dark:text-slate-300">
                  <div><strong>Category:</strong> {selectedComplaint.category}</div>
                  <div><strong>Department:</strong> {selectedComplaint.department}</div>
                  <div><strong>Issue Location:</strong> {selectedComplaint.issueLocation}</div>
                  <div><strong>Date Registered:</strong> {new Date(selectedComplaint.createdAt).toLocaleDateString()}</div>
                </div>
              </div>

              {/* Description */}
              <div className="p-4 bg-slate-50 dark:bg-slate-700/40 rounded-2xl space-y-1 border border-slate-100 dark:border-slate-700">
                <p className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                  Description
                </p>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedComplaint.description}
                </p>
              </div>

              {/* Evidence Attachments */}
              <div className="p-4 bg-slate-50 dark:bg-slate-700/40 rounded-2xl space-y-2 border border-slate-100 dark:border-slate-700">
                <p className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px] flex items-center gap-1">
                  <ImageIcon className="w-3.5 h-3.5 text-[#0056B3]" />
                  Attached Physical Proofs ({selectedComplaint.evidence?.images.length || 0} Images)
                </p>

                {selectedComplaint.evidence?.images.length > 0 ? (
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {selectedComplaint.evidence.images.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt="Evidence"
                        className="w-24 h-24 object-cover rounded-xl border border-slate-200 shadow-xs hover:scale-105 transition-transform"
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 italic">No image evidence provided.</p>
                )}
              </div>
            </div>

            {/* Right Column: Assigned Officer & AI Analysis */}
            <div className="lg:col-span-5 space-y-4 text-xs">
              {/* Officer Card */}
              <div className="p-5 bg-blue-50/80 dark:bg-blue-900/30 rounded-2xl border border-blue-200 dark:border-blue-800 space-y-2">
                <p className="font-extrabold text-[#0056B3] dark:text-blue-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4" />
                  Assigned Nodal Officer
                </p>

                {selectedComplaint.assignedOfficer ? (
                  <div className="space-y-1 text-slate-800 dark:text-slate-200">
                    <p className="font-bold text-sm text-slate-900 dark:text-white">
                      {selectedComplaint.assignedOfficer.name}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300">
                      {selectedComplaint.assignedOfficer.designation}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300">
                      Phone: <strong className="text-[#0056B3]">{selectedComplaint.assignedOfficer.phone}</strong>
                    </p>
                  </div>
                ) : (
                  <p className="text-slate-500 italic">Officer allocation in progress by Department Head.</p>
                )}
              </div>

              {/* AI Analysis Summary */}
              {selectedComplaint.aiAnalysis && (
                <div className="p-5 bg-purple-50 dark:bg-purple-900/30 rounded-2xl border border-purple-200 dark:border-purple-800 space-y-2">
                  <p className="font-extrabold text-purple-900 dark:text-purple-200 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    AI Auto-Analysis ({selectedComplaint.aiAnalysis.confidenceScore}% Confidence)
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selectedComplaint.aiAnalysis.summary}
                  </p>
                </div>
              )}

              {/* Resolution Note if resolved */}
              {selectedComplaint.resolutionNote && (
                <div className="p-5 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl border border-emerald-200 dark:border-emerald-800 space-y-2">
                  <p className="font-extrabold text-emerald-800 dark:text-emerald-200 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Official Resolution Note
                  </p>
                  <p className="text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                    {selectedComplaint.resolutionNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700">
          <p className="text-slate-500 font-medium">Enter a Complaint ID above to view real-time progress.</p>
        </div>
      )}
    </div>
  );
};
