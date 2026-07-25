import React, { useState } from 'react';
import { SECTOR_CATEGORIES } from '../data/categories';
import { SectorCategory } from '../types';
import {
  UtensilsCrossed,
  Building2,
  School,
  GraduationCap,
  Hospital,
  Droplets,
  Zap,
  Trash2,
  Milestone,
  TrafficCone,
  Trees,
  ShieldAlert,
  Briefcase,
  Landmark,
  Clock,
  CheckCircle,
  ChevronRight
} from 'lucide-react';

interface ComplaintCategoriesProps {
  onSelectSector: (sector: SectorCategory, complaintType?: string) => void;
  categories?: SectorCategory[];
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  UtensilsCrossed,
  Building2,
  School,
  GraduationCap,
  Hospital,
  Droplets,
  Zap,
  Trash2,
  Milestone,
  TrafficCone,
  Trees,
  ShieldAlert,
  Briefcase,
  Landmark,
};

export const ComplaintCategories: React.FC<ComplaintCategoriesProps> = ({
  onSelectSector,
  categories = SECTOR_CATEGORIES
}) => {
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  const filteredCategories =
    selectedCategoryFilter === 'all'
      ? categories
      : categories.filter((cat) => cat.id === selectedCategoryFilter);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#F5F7FA] dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Section Header with Left Vertical Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white flex items-center">
              <span className="w-1.5 h-6 bg-[#28A745] rounded-full mr-3 inline-block"></span>
              Quick Categories & Sectors
            </h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
              Select a department or specific issue below for instant AI routing.
            </p>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedCategoryFilter('all')}
              className={`text-xs font-bold px-3 py-1.5 rounded border transition-all ${
                selectedCategoryFilter === 'all'
                  ? 'text-[#0056B3] bg-white border-blue-200 shadow-xs'
                  : 'text-gray-500 bg-transparent border-transparent hover:text-gray-800'
              }`}
            >
              All Sectors
            </button>
            {categories.slice(0, 5).map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategoryFilter(cat.id)}
                className={`text-xs font-bold px-3 py-1.5 rounded transition-all whitespace-nowrap ${
                  selectedCategoryFilter === cat.id
                    ? 'text-[#0056B3] bg-white border border-blue-200 shadow-xs'
                    : 'text-gray-400 hover:text-gray-700 dark:hover:text-slate-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredCategories.map((cat) => {
            const IconComponent = iconMap[cat.iconName] || Building2;

            return (
              <div
                key={cat.id}
                className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-xs border border-gray-100 dark:border-slate-700 hover:border-[#0056B3] transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  {/* Icon & Priority Badge */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 bg-blue-50 dark:bg-slate-700 rounded-xl flex items-center justify-center text-xl shadow-xs">
                      <span>{cat.emoji}</span>
                    </div>
                    {cat.id === 'anna-canteen' ? (
                      <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded">
                        High Priority
                      </span>
                    ) : (
                      <span className="bg-blue-50 text-[#0056B3] text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" /> SLA {cat.sla}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-bold text-gray-800 dark:text-white mb-1 group-hover:text-[#0056B3] transition-colors text-base">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mb-4 line-clamp-2 min-h-[32px]">
                    {cat.description}
                  </p>

                  {/* Quick Tags Buttons */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cat.main4Complaints.slice(0, 3).map((type) => (
                      <button
                        key={type}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectSector(cat, type);
                        }}
                        className="text-[10px] font-medium bg-gray-50 dark:bg-slate-700/60 hover:bg-blue-50 hover:text-[#0056B3] dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-600 px-2 py-1 rounded transition-colors"
                      >
                        {type}
                      </button>
                    ))}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectSector(cat, 'Other');
                      }}
                      className="text-[10px] font-bold bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-700 px-2 py-1 rounded transition-colors"
                    >
                      Other +
                    </button>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="pt-3 border-t border-gray-100 dark:border-slate-700 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-gray-400 font-medium flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-[#28A745]" />
                    {cat.resolvedCount}+ Resolved
                  </span>

                  <button
                    onClick={() => onSelectSector(cat)}
                    className="text-[#0056B3] font-bold group-hover:underline flex items-center text-xs"
                  >
                    <span>Register</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

