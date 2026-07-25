import React, { useState } from 'react';
import {
  Shield,
  Phone,
  Mail,
  MapPin,
  Clock,
  Building2,
  CheckCircle2,
  Send,
  AlertTriangle,
  Globe,
  Award
} from 'lucide-react';

interface AboutContactProps {
  onEmergencyClick: () => void;
}

export const AboutContact: React.FC<AboutContactProps> = ({ onEmergencyClick }) => {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
    }, 4000);
  };

  const emergencyNumbers = [
    { name: 'Police Helpline', number: '100', color: 'bg-blue-600' },
    { name: 'Medical Emergency / Ambulance', number: '108', color: 'bg-red-600' },
    { name: 'Women Safety Helpline', number: '181', color: 'bg-purple-600' },
    { name: 'Disaster Management Cell', number: '1070', color: 'bg-amber-600' },
    { name: 'Municipal Grievance Helpline', number: '1912', color: 'bg-emerald-600' },
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 animate-fade-in">
      {/* About Section */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 sm:p-12 shadow-xl space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0056B3]">
            About PrajaMitra Public Redressal Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Empowering Citizens Through AI Governance
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            PrajaMitra (report &bull; track &bull; resolve) is the unified national public grievance redressal portal designed to eliminate administrative delays, automate department classification using Artificial Intelligence, and guarantee time-bound SLA accountability across all public service sectors.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100 dark:border-slate-700">
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-700/50 space-y-2 border border-slate-100 dark:border-slate-600">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-[#0056B3]">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Automatic AI Classification</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Gemini AI models instantly parse complaint photos, audio clips, and text descriptions to route issues directly to responsible department heads.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-700/50 space-y-2 border border-slate-100 dark:border-slate-600">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-[#28A745]">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Strict SLA Timelines</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every complaint is assigned a binding Service Level Agreement (SLA) ranging from 6 to 48 hours depending on urgency.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-700/50 space-y-2 border border-slate-100 dark:border-slate-600">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center text-amber-600">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Direct Officer Allocation</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Ground officers receive instant mobile notifications, uploaded photo evidence, and GPS location pins for immediate site repair.
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Hotline Numbers Bar */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span>24x7 Government Emergency Hotline Numbers</span>
          </h2>

          <button
            onClick={onEmergencyClick}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
          >
            File Emergency Grievance &rarr;
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {emergencyNumbers.map((num) => (
            <div
              key={num.number}
              className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm text-center space-y-1"
            >
              <span className={`inline-block px-3 py-1 rounded-full text-white text-xs font-black ${num.color}`}>
                {num.number}
              </span>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{num.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Information */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#0056B3] to-[#0A2540] text-white p-8 rounded-3xl shadow-xl space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">
              State Secretariat
            </span>
            <h2 className="text-2xl font-extrabold">Contact Governance Portal</h2>
            <p className="text-xs text-blue-100 leading-relaxed">
              For administrative inquiries, government department onboarding, or public support cell:
            </p>
          </div>

          <div className="space-y-4 text-xs font-medium">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-300 flex-shrink-0 mt-0.5" />
              <span>PrajaMitra Central Redressal Cell, Block 4, AP State Secretariat, Amaravati, AP</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-amber-300 flex-shrink-0" />
              <span>Toll-Free Helpline: 1800-425-1912</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-amber-300 flex-shrink-0" />
              <span>grievance-support@prajamitra.gov.in</span>
            </div>
          </div>
        </div>

        {/* Contact Message Form */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Send Official Feedback or Inquiry
          </h3>

          {submitted ? (
            <div className="p-4 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 rounded-2xl font-bold text-xs flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#28A745]" />
              <span>Thank you! Your query has been logged with the Public Relations Cell.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Varma"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ramesh@example.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Message / Inquiry *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Write your message or inquiry..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-[#0056B3] hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
