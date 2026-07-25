import React, { useState } from 'react';
import { Logo } from './Logo';
import {
  Search,
  Globe,
  Sun,
  Moon,
  Eye,
  Bell,
  User,
  Shield,
  Menu,
  X,
  FileText,
  AlertTriangle,
  Bot
} from 'lucide-react';
import { Language, AppNotification } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab?: (tab: string) => void;
  onNavigate?: (tab: string) => void;
  onSearch?: (query: string) => void;
  onSearchComplaint?: (query: string) => void;
  onOpenLogin: () => void;
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  accessibilityMode?: boolean;
  setAccessibilityMode?: (val: boolean) => void;
  loggedInUser: any;
  onLogout?: () => void;
  notifications?: AppNotification[];
  onMarkNotificationRead?: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onNavigate,
  onSearch,
  onSearchComplaint,
  onOpenLogin,
  currentLanguage,
  setLanguage,
  darkMode,
  setDarkMode,
  accessibilityMode = false,
  setAccessibilityMode = (_val: boolean) => {},
  loggedInUser,
  onLogout = () => {},
  notifications = [],
  onMarkNotificationRead = (_id: string) => {},
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const navigateTo = (tab: string) => {
    if (onNavigate) onNavigate(tab);
    if (setActiveTab) setActiveTab(tab);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      const q = searchInput.trim();
      if (onSearchComplaint) onSearchComplaint(q);
      if (onSearch) onSearch(q);
      navigateTo('track');
      setSearchInput('');
    }
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  const langNames = {
    en: 'English',
    te: 'తెలుగు (Telugu)',
    hi: 'हिंदी (Hindi)',
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
      {/* Top Government Banner Line */}
      <div className="bg-gradient-to-r from-[#0056B3] via-[#0A2540] to-[#28A745] text-white text-[11px] py-1 px-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="font-semibold tracking-wide flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-amber-300" />
            Government of Andhra Pradesh &bull; Public Grievance Redressal Portal
          </span>
          <span className="hidden sm:inline-block text-slate-300">|</span>
          <span className="hidden sm:inline-block text-slate-200">
            Helpline: <strong className="text-amber-300">1912 / 1070</strong>
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          {/* High Contrast Accessibility Toggle */}
          <button
            onClick={() => setAccessibilityMode(!accessibilityMode)}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
              accessibilityMode
                ? 'bg-amber-400 text-slate-900'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
            title="Toggle Accessibility High Contrast Mode"
          >
            <Eye className="w-3 h-3" />
            <span>A+ Contrast</span>
          </button>

          {/* Dark / Light Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 transition-colors text-white"
            title="Toggle Dark / Light Theme"
          >
            {darkMode ? <Sun className="w-3 h-3 text-amber-300" /> : <Moon className="w-3 h-3" />}
            <span className="hidden md:inline">{darkMode ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: PrajaMitra Logo */}
        <div
          className="cursor-pointer py-1"
          onClick={() => navigateTo('home')}
        >
          <Logo size="md" showTagline={true} darkBackground={darkMode} />
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 font-medium text-sm">
          {[
            { id: 'home', label: 'Home' },
            { id: 'register', label: 'Register' },
            { id: 'track', label: 'Track' },
            { id: 'ai-assistant', label: 'AI Assistant', icon: Bot, live: true },
            { id: 'about', label: 'About' },
            { id: 'admin', label: 'Admin Portal', badge: 'Officer' },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id === 'register' ? 'categories' : item.id)}
                className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'text-[#0056B3] font-bold border-b-2 border-[#0056B3] pb-1 rounded-none'
                    : 'text-gray-600 dark:text-slate-200 hover:text-[#0056B3] font-semibold'
                }`}
              >
                {Icon && <Icon className="w-4 h-4 text-emerald-500" />}
                <span>{item.label}</span>
                {item.live && (
                  <span className="ml-1 bg-green-100 text-green-600 text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                    LIVE
                  </span>
                )}
                {item.badge && (
                  <span className="ml-1 text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold uppercase">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Search ID & Login Button */}
        <div className="hidden sm:flex items-center space-x-3">
          {/* Quick Complaint ID Search Bar */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search Complaint ID / Phone..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-44 xl:w-56 pl-9 pr-3 py-1.5 text-xs rounded-full border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0056B3] transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2" />
            <button
              type="submit"
              className="sr-only"
            >
              Search
            </button>
          </form>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="p-2 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-1 text-xs font-semibold"
              title="Change Language"
            >
              <Globe className="w-4 h-4 text-[#0056B3]" />
              <span className="uppercase">{currentLanguage}</span>
            </button>

            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1.5 z-50 animate-fade-in">
                {(['en', 'te', 'hi'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang);
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs font-medium hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-between ${
                      currentLanguage === lang ? 'text-[#0056B3] font-bold bg-blue-50/50' : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <span>{langNames[lang]}</span>
                    {currentLanguage === lang && <span className="w-1.5 h-1.5 rounded-full bg-[#0056B3]"></span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="p-2 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 relative transition-colors"
              title="View Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            {/* Notification Drawer */}
            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-4 z-50 max-h-96 overflow-y-auto animate-fade-in">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100 dark:border-slate-700">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 dark:text-slate-100">
                    Live Portal Notifications
                  </h4>
                  <span className="text-[10px] bg-blue-100 dark:bg-blue-900/50 text-[#0056B3] dark:text-blue-300 font-bold px-2 py-0.5 rounded-full">
                    {unreadNotificationsCount} New
                  </span>
                </div>

                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-6">No notifications yet.</p>
                ) : (
                  <div className="space-y-2">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          if (onMarkNotificationRead) onMarkNotificationRead(n.id);
                          if (n.complaintId) {
                            if (onSearchComplaint) onSearchComplaint(n.complaintId);
                            if (onSearch) onSearch(n.complaintId);
                            navigateTo('track');
                            setIsNotificationsOpen(false);
                          }
                        }}
                        className={`p-2.5 rounded-xl text-xs cursor-pointer transition-all border ${
                          n.read
                            ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                            : 'bg-blue-50/80 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 text-slate-900 dark:text-white font-medium'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-bold text-xs text-[#0056B3] dark:text-blue-400">{n.title}</span>
                          <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                        </div>
                        <p className="text-[11px] mt-1 leading-snug">{n.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Auth Button */}
          {loggedInUser ? (
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 pl-3 pr-1 py-1 rounded-full border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 max-w-[100px] truncate">
                {loggedInUser.name}
              </span>
              <button
                onClick={onLogout}
                className="text-[11px] bg-red-600 hover:bg-red-700 text-white font-bold px-2.5 py-1 rounded-full transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className="flex items-center gap-2 bg-[#0056B3] hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-full shadow-xs transition-all transform active:scale-95"
            >
              <User className="w-3.5 h-3.5" />
              <span>Login / Register</span>
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-fade-in">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search Complaint ID or Phone..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </form>

          <div className="flex flex-col space-y-1 pt-2">
            {[
              { id: 'home', label: 'Home' },
              { id: 'register', label: 'Register Complaint' },
              { id: 'track', label: 'Track Complaint' },
              { id: 'ai-assistant', label: 'AI Assistant' },
              { id: 'about', label: 'About' },
              { id: 'admin', label: 'Admin Portal' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  navigateTo(item.id === 'register' ? 'categories' : item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? 'bg-[#0056B3] text-white font-bold'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            {loggedInUser ? (
              <button
                onClick={onLogout}
                className="w-full text-center py-2 bg-red-600 text-white font-bold rounded-xl text-xs"
              >
                Logout ({loggedInUser.name})
              </button>
            ) : (
              <button
                onClick={() => {
                  onOpenLogin();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 bg-[#0056B3] text-white font-bold rounded-xl text-xs"
              >
                Login / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
