import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
  darkBackground?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showTagline = true,
  className = '',
  darkBackground = false,
}) => {
  const iconSize = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  }[size];

  const titleSize = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl',
  }[size];

  const subtitleSize = {
    sm: 'text-[9px]',
    md: 'text-xs',
    lg: 'text-sm',
    xl: 'text-base',
  }[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* PrajaMitra Vector Emblem */}
      <div className={`relative ${iconSize} flex-shrink-0 flex items-center justify-center`}>
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          <defs>
            <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0056B3" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#28A745" />
            </linearGradient>
            <linearGradient id="handGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0A2540" />
              <stop offset="100%" stopColor="#0056B3" />
            </linearGradient>
          </defs>

          {/* Outer Arc with Location Pin & Checkmark Nodes */}
          <path
            d="M 25 100 A 75 75 0 1 1 175 100"
            fill="none"
            stroke="url(#arcGrad)"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Nodes */}
          <circle cx="25" cy="100" r="12" fill="#0056B3" />
          <circle cx="25" cy="100" r="5" fill="#FFFFFF" />

          <circle cx="100" cy="25" r="12" fill="#D97706" />
          <path d="M 96 22 L 104 22 M 100 18 L 100 28" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />

          <circle cx="175" cy="100" r="12" fill="#28A745" />
          <path d="M 170 100 L 174 104 L 180 96" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* People Group & Government Building Center Motif */}
          {/* Orange Citizen Left */}
          <path d="M 70 110 C 70 85 85 85 85 110 Z" fill="#E67E22" />
          <circle cx="77.5" cy="80" r="7" fill="#E67E22" />

          {/* Center Dark Blue Citizen */}
          <path d="M 88 120 C 88 78 112 78 112 120 Z" fill="#0A2540" />
          <circle cx="100" cy="72" r="9" fill="#0A2540" />

          {/* Green Citizen Right */}
          <path d="M 115 110 C 115 85 130 85 130 110 Z" fill="#27AE60" />
          <circle cx="122.5" cy="80" r="7" fill="#27AE60" />

          {/* Government Building Pillars */}
          <path d="M 85 135 L 115 135 L 115 122 L 100 114 L 85 122 Z" fill="#0056B3" />
          <rect x="88" y="125" width="4" height="10" fill="#FFFFFF" />
          <rect x="98" y="125" width="4" height="10" fill="#FFFFFF" />
          <rect x="108" y="125" width="4" height="10" fill="#FFFFFF" />

          {/* Supporting Palm Hand */}
          <path
            d="M 30 130 C 40 170 160 170 170 130 C 150 155 50 155 30 130 Z"
            fill="url(#handGrad)"
          />
        </svg>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col">
        <div className={`font-extrabold tracking-tight ${titleSize} leading-none flex items-center`}>
          <span className={darkBackground ? "text-white" : "text-[#0A2540]"}>Praja</span>
          <span className="text-[#28A745] font-black">Mitra</span>
          <span className="inline-block w-2 h-2 rounded-full bg-[#D97706] ml-1"></span>
        </div>
        {showTagline && (
          <div className={`font-bold tracking-widest uppercase ${subtitleSize} mt-1 flex items-center gap-1.5`}>
            <span className="text-[#0056B3]">report</span>
            <span className="text-slate-400 font-normal">|</span>
            <span className="text-[#D97706]">track</span>
            <span className="text-slate-400 font-normal">|</span>
            <span className="text-[#28A745]">resolve</span>
          </div>
        )}
      </div>
    </div>
  );
};
