import React, { useState } from 'react';
import { X, Lock, Mail, Phone, User, CheckCircle2, Shield, ArrowRight } from 'lucide-react';

interface LoginModalProps {
  onClose: () => void;
  onLoginSuccess: (user: { name: string; email: string; phone: string; role: 'citizen' | 'admin' }) => void;
  isMandatoryForComplaint?: boolean;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  onClose,
  onLoginSuccess,
  isMandatoryForComplaint = false,
}) => {
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  // Form States - BOTH EMAIL AND PHONE ARE REQUIRED as requested!
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !phone.trim() || !password.trim()) {
      alert('BOTH Email AND Phone Number are strictly required to log in and register your complaint!');
      return;
    }

    onLoginSuccess({
      name: fullName || email.split('@')[0] || 'Citizen',
      email,
      phone,
      role: email.includes('admin') ? 'admin' : 'citizen',
    });
    onClose();
  };

  const handleSendOtp = () => {
    if (!phone) {
      alert('Please enter your phone number first.');
      return;
    }
    setOtpSent(true);
    setOtp('5892'); // Mock OTP
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-slate-700/80 shadow-2xl p-6 sm:p-8 space-y-6 overflow-hidden">
        {/* Background Subtle Gradient Orb */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1 text-center">
          <div className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-[#0056B3] dark:text-blue-300 text-[10px] font-bold uppercase">
            <Shield className="w-3 h-3" />
            <span>Official Citizen Auth</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            {isRegisterMode ? 'Create Citizen Account' : 'PrajaMitra Citizen Login'}
          </h2>
          {isMandatoryForComplaint && (
            <p className="text-xs font-bold text-amber-600 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 p-2 rounded-xl border border-amber-200">
              Mandatory Step: Please enter BOTH Email & Phone Number to submit your complaint.
            </p>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          {isRegisterMode && (
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Varma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white"
                />
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>
          )}

          {/* Email Address FIELD (REQUIRED) */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Email Address * <span className="text-red-500 font-normal">(Required)</span>
            </label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="citizen@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white font-medium"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>
          </div>

          {/* Phone Number FIELD (REQUIRED) */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Phone Number * <span className="text-red-500 font-normal">(Required)</span>
            </label>
            <div className="relative">
              <input
                type="tel"
                required
                placeholder="10-digit mobile number (e.g. 9848012345)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white font-medium"
              />
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Password *
            </label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white font-medium"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>
          </div>

          {/* Registration Confirm Password & OTP */}
          {isRegisterMode && (
            <>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">
                    OTP Verification
                  </label>
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    className="text-[11px] font-bold text-[#0056B3] hover:underline"
                  >
                    {otpSent ? 'Resend OTP' : 'Get Mobile OTP'}
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Enter 4-digit OTP (e.g. 5892)"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white font-mono"
                />
              </div>
            </>
          )}

          {/* Remember Me & Forgot Password */}
          {!isRegisterMode && (
            <div className="flex items-center justify-between text-[11px]">
              <label className="flex items-center gap-1.5 cursor-pointer text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded text-[#0056B3]"
                />
                <span>Remember Me</span>
              </label>

              <button
                type="button"
                onClick={() => alert('Password reset link sent to your email.')}
                className="font-semibold text-[#0056B3] hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-[#0056B3] hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>{isRegisterMode ? 'Create Account & Continue' : 'Login & Submit Complaint'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Social Google Login Button */}
        <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-3 text-center">
          <button
            type="button"
            onClick={() => {
              setEmail('citizen.google@gmail.com');
              setPhone('9876543210');
              setPassword('google123');
            }}
            className="w-full py-2.5 border border-slate-300 dark:border-slate-600 rounded-xl font-bold text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Continue with Google</span>
          </button>

          <p className="text-[11px] text-slate-500">
            {isRegisterMode ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={() => setIsRegisterMode(!isRegisterMode)}
              className="font-bold text-[#0056B3] underline ml-1"
            >
              {isRegisterMode ? 'Login here' : 'Register now'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
