import React, { useState } from 'react';
import { SectorCategory } from '../types';
import { ArrowLeft, Clock, Shield, CheckCircle2, ChevronRight, AlertCircle, FilePlus } from 'lucide-react';

interface SectorComplaintPageProps {
  sector: SectorCategory;
  onBack: () => void;
  onOpenFormForComplaintType: (sector: SectorCategory, complaintType: string) => void;
}

export const SectorComplaintPage: React.FC<SectorComplaintPageProps> = ({
  sector,
  onBack,
  onOpenFormForComplaintType,
}) => {
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const handleComplaintTypeClick = (type: string) => {
    setSelectedType(type);
    onOpenFormForComplaintType(sector, type);
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8 animate-fade-in">
      {/* Back Navigation Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-bold text-[#0056B3] hover:text-blue-800 bg-blue-50 dark:bg-blue-900/30 px-3.5 py-2 rounded-xl transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Sectors</span>
      </button>

      {/* Sector Header Banner */}
      <div className={`p-8 rounded-3xl bg-gradient-to-r ${sector.bgGradient} text-white shadow-xl space-y-4`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl p-3 bg-white/20 backdrop-blur-md rounded-2xl shadow-inner">
              {sector.emoji}
            </span>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                Official Department Portal
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold">{sector.name} Grievance Cell</h1>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-xs font-bold">
            <Clock className="w-4 h-4 text-amber-300" />
            <span>Guaranteed SLA: {sector.sla}</span>
          </div>
        </div>

        <p className="text-sm text-slate-100 max-w-3xl leading-relaxed">
          {sector.description} Managed directly by <strong className="text-white underline">{sector.department}</strong>.
        </p>

        <div className="flex items-center gap-6 pt-2 text-xs font-medium text-slate-200">
          <span className="flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-amber-300" />
            {sector.activeCount} Active Issues In Process
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            {sector.resolvedCount} Resolved Complaints
          </span>
        </div>
      </div>

      {/* Instructions Banner */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4 rounded-2xl flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
        <Shield className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold">Step 1 of 2: Select Complaint Category Below</strong>
          <p className="mt-0.5">
            Click on any complaint button below to immediately open the evidence submission form for {sector.name}.
          </p>
        </div>
      </div>

      {/* Complaint Types Buttons Grid as explicitly requested */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <span>Choose Specific Complaint Type for {sector.name}:</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {sector.allComplaints.map((type) => {
            const isOthers = type === 'Others';
            return (
              <button
                key={type}
                onClick={() => handleComplaintTypeClick(type)}
                className={`p-5 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between group active:scale-95 shadow-xs ${
                  isOthers
                    ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-amber-600 hover:shadow-lg'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#0056B3] hover:text-white text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-[#0056B3]'
                }`}
              >
                <div className="space-y-1">
                  <span className="font-bold text-sm block group-hover:text-white">
                    {type}
                  </span>
                  <span className={`text-[11px] ${isOthers ? 'text-amber-100' : 'text-slate-500 dark:text-slate-400 group-hover:text-blue-100'}`}>
                    {isOthers ? 'Custom problem description' : `File ${type} grievance`}
                  </span>
                </div>

                <div className={`p-2 rounded-xl ${isOthers ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-700 group-hover:bg-white/20'} transition-colors`}>
                  <ChevronRight className={`w-4 h-4 ${isOthers ? 'text-white' : 'text-slate-600 dark:text-slate-300 group-hover:text-white'}`} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
