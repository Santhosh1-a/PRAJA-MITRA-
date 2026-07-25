import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';

interface SplashScreenProps {
  onComplete?: () => void;
  onFinish?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, onFinish }) => {
  const [progress, setProgress] = useState(0);

  const handleComplete = () => {
    if (onComplete) onComplete();
    if (onFinish) onFinish();
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleComplete();
    }, 3000);

    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 3.3));
    }, 100);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [onComplete, onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0A2540] to-slate-900 text-white animate-fade-in px-4">
      <div className="flex flex-col items-center text-center max-w-md mx-auto space-y-6">
        {/* Animated Government Emblem Badge */}
        <div className="relative p-6 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl animate-pulse">
          <Logo size="xl" showTagline={true} darkBackground={true} />
        </div>

        {/* Official Portal Subtext */}
        <div className="space-y-1">
          <p className="text-xs font-semibold tracking-widest text-emerald-400 uppercase">
            Government of Andhra Pradesh / India
          </p>
          <p className="text-sm text-slate-300">
            National AI Public Grievance Redressal System
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-64 h-1.5 bg-slate-700/80 rounded-full overflow-hidden shadow-inner mt-4">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-amber-500 to-emerald-500 transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Skip button for quick access */}
        <button
          onClick={handleComplete}
          className="mt-6 text-xs text-slate-400 hover:text-white underline underline-offset-4 transition-colors"
        >
          Skip Introduction &rarr;
        </button>
      </div>
    </div>
  );
};
