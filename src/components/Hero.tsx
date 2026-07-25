import React from 'react';
import { Logo } from './Logo';
import { FilePlus, Search, Sparkles, CheckCircle2, ShieldAlert, ArrowRight, Shield } from 'lucide-react';

interface HeroProps {
  onRegisterClick: () => void;
  onTrackClick: () => void;
  onEmergencyClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onRegisterClick,
  onTrackClick,
  onEmergencyClick,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0056B3] via-[#0A2540] to-[#0056B3] text-white py-14 lg:py-20 px-4 sm:px-6 lg:px-8 shadow-md">
      {/* Geometric Grid Line Pattern Backdrop */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Headline, Badges, Dual CTA Buttons */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* AI-POWERED E-GOVERNANCE Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-50 text-[#0056B3] px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#0056B3] animate-pulse"></span>
              <span>AI-POWERED E-GOVERNANCE</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.15] tracking-tight">
              Public Complaint & <br className="hidden sm:inline" />
              <span className="text-emerald-400">Grievance System</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-blue-100 max-w-2xl font-normal leading-relaxed">
              Report issues quickly. Our AI automatically identifies the correct department to help resolve problems faster with time-bound SLAs.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onRegisterClick}
                className="w-full sm:w-auto bg-[#28A745] hover:bg-emerald-600 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group"
              >
                <FilePlus className="w-5 h-5" />
                <span>Register Complaint</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onTrackClick}
                className="w-full sm:w-auto bg-white border-2 border-[#0056B3] text-[#0056B3] hover:bg-blue-50 px-8 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <Search className="w-5 h-5 text-[#0056B3]" />
                <span>Track Progress</span>
              </button>
            </div>

            {/* Key Governance Metrics */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <p className="text-2xl font-black text-amber-300">99.4%</p>
                <p className="text-xs text-blue-200 font-medium">AI Routing Accuracy</p>
              </div>
              <div>
                <p className="text-2xl font-black text-emerald-400">&lt; 24 Hrs</p>
                <p className="text-xs text-blue-200 font-medium">Average SLA Time</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">12,450+</p>
                <p className="text-xs text-blue-200 font-medium">Resolved Grievances</p>
              </div>
            </div>
          </div>

          {/* Right Column: Geometric Card Container */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="absolute w-72 h-72 bg-blue-400/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
            <div className="relative bg-white text-gray-800 p-8 sm:p-10 rounded-[36px] shadow-2xl border border-gray-100 flex flex-col items-center text-center max-w-sm w-full">
              <div className="w-28 h-28 bg-blue-50 rounded-full flex items-center justify-center mb-4 shadow-inner">
                <Logo size="lg" showTagline={false} darkBackground={false} />
              </div>

              <div className="text-center mb-4">
                <div className="text-[#0056B3] font-black text-2xl tracking-tight uppercase">praja mitra</div>
                <div className="text-xs text-gray-400 font-bold tracking-wider uppercase mt-0.5">Official Portal Seal</div>
              </div>

              <p className="text-xs text-gray-500 mb-5 leading-relaxed">
                Direct citizen empowerment with automated government escalation and verified tracking.
              </p>

              <button
                onClick={onEmergencyClick}
                className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <ShieldAlert className="w-4 h-4 animate-bounce" />
                <span>File 24x7 Emergency Grievance</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

