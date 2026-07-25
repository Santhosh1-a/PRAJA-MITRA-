import React from 'react';
import { Logo } from './Logo';
import { Shield, Lock } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#141414] text-gray-300 border-t border-gray-800 text-xs mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand */}
          <div className="space-y-3 md:col-span-1">
            <Logo size="md" darkBackground={true} />
            <p className="text-gray-400 text-xs leading-relaxed">
              Public Grievance & Redressal Portal. AI-powered department routing and SLA resolution.
            </p>
            <p className="text-[11px] text-amber-400 font-bold">
              Toll-Free Helpline: 1800-425-1912
            </p>
          </div>

          {/* Col 2: Fast Navigation */}
          <div className="space-y-3">
            <h4 className="text-white font-extrabold uppercase tracking-wider text-xs">
              Quick Links
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">
                  Home Portal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('categories')} className="hover:text-white transition-colors">
                  All Complaint Sectors
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('track')} className="hover:text-white transition-colors">
                  Track Complaint Status
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admin')} className="hover:text-white transition-colors">
                  Officer Login
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Departments */}
          <div className="space-y-3">
            <h4 className="text-white font-extrabold uppercase tracking-wider text-xs">
              Key Sectors
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>Anna Canteen Quality</li>
              <li>Municipal Roads & Drainage</li>
              <li>School Facilities</li>
              <li>Hospital & Healthcare</li>
              <li>Water Supply & Sanitation</li>
            </ul>
          </div>

          {/* Col 4: Legal & Security */}
          <div className="space-y-3">
            <h4 className="text-white font-extrabold uppercase tracking-wider text-xs">
              Governance & Policies
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Privacy & Data Protection</span>
              </li>
              <li>Terms & Conditions</li>
              <li>Citizen Charter & SLAs</li>
              <li>Accessibility Statement</li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 font-medium gap-4">
          <div className="flex items-center space-x-6">
            <span>&copy; {new Date().getFullYear()} Praja Mitra. Govt. Portal</span>
            <a href="#" className="hover:text-[#0056B3] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#0056B3] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#0056B3] transition-colors">Accessibility</a>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-green-950/80 px-2.5 py-1 rounded text-green-400 border border-green-800/50">
              <span className="w-2 h-2 rounded-full bg-green-400 mr-1.5 animate-pulse"></span>
              AI Health: Normal
            </div>
            <div className="flex space-x-2 text-gray-400">
              <span className="cursor-pointer hover:text-white">English</span>
              <span>|</span>
              <span className="cursor-pointer hover:text-white">తెలుగు</span>
              <span>|</span>
              <span className="cursor-pointer hover:text-white">हिन्दी</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

