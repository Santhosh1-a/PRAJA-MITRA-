import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ComplaintCategories } from './components/ComplaintCategories';
import { SectorComplaintPage } from './components/SectorComplaintPage';
import { ComplaintForm } from './components/ComplaintForm';
import { ComplaintTracker } from './components/ComplaintTracker';
import { AdminDashboard } from './components/AdminDashboard';
import { AboutContact } from './components/AboutContact';
import { AIChatbot } from './components/AIChatbot';
import { LoginModal } from './components/LoginModal';
import { CitizenFeedbackModal } from './components/CitizenFeedbackModal';
import { ReceiptPDFModal } from './components/ReceiptPDFModal';
import { Footer } from './components/Footer';

import { sectorCategories } from './data/categories';
import { initialComplaints } from './data/initialComplaints';
import { SectorCategory, Complaint, Language, ComplaintStatus } from './types';
import { CheckCircle2, ShieldCheck, X } from 'lucide-react';

export function App() {
  // 1. Splash Screen State (3 Seconds Auto-Navigation)
  const [showSplash, setShowSplash] = useState(true);

  // 2. Active Tab / Navigation State
  const [currentTab, setCurrentTab] = useState<
    'home' | 'categories' | 'sector-detail' | 'form' | 'track' | 'admin' | 'about'
  >('home');

  // 3. Active Sector & Complaint Type Selection State
  const [selectedSector, setSelectedSector] = useState<SectorCategory | null>(null);
  const [selectedComplaintType, setSelectedComplaintType] = useState<string | null>(null);

  // 4. Global Search State
  const [globalSearchId, setGlobalSearchId] = useState<string>('');

  // 5. Dark Mode, Accessibility & Language Preferences
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [accessibilityMode, setAccessibilityMode] = useState<boolean>(false);
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  // 6. Citizen Authentication State
  const [loggedInUser, setLoggedInUser] = useState<any>(null);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [pendingComplaintDraft, setPendingComplaintDraft] = useState<Partial<Complaint> | null>(null);

  // 7. Complaint Repository
  const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);

  // 8. Modals (Feedback & PDF Receipt)
  const [showFeedbackModalFor, setShowFeedbackModalFor] = useState<Complaint | null>(null);
  const [showReceiptModalFor, setShowReceiptModalFor] = useState<Complaint | null>(null);

  // 9. Success Notification Toast
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Sync Dark Mode class on documentElement
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Sync Accessibility High Contrast class on body
  useEffect(() => {
    if (accessibilityMode) {
      document.body.classList.add('accessibility-mode');
    } else {
      document.body.classList.remove('accessibility-mode');
    }
  }, [accessibilityMode]);

  // Handle Sector Click from Categories Grid
  const handleSelectSector = (sector: SectorCategory) => {
    setSelectedSector(sector);
    setCurrentTab('sector-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open Form for Specific Complaint Type
  const handleOpenFormForComplaintType = (sector: SectorCategory, complaintType: string) => {
    setSelectedSector(sector);
    setSelectedComplaintType(complaintType);
    setCurrentTab('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global Complaint ID Search Submission from Header
  const handleGlobalSearch = (id: string) => {
    setGlobalSearchId(id);
    setCurrentTab('track');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Final Submit Handler for Complaint
  const handleFinalSubmitComplaint = (complaintData: Partial<Complaint>) => {
    const newComplaint: Complaint = {
      id: complaintData.id || `PM-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      citizenName: complaintData.citizenName || 'Citizen',
      phone: complaintData.phone || '9848012345',
      email: complaintData.email || 'citizen@example.com',
      issueLocation: complaintData.issueLocation || 'Main Ward',
      department: complaintData.department || 'Municipal Administration',
      category: complaintData.category || 'Municipality',
      complaintType: complaintData.complaintType || 'General',
      title: complaintData.title || 'Grievance',
      description: complaintData.description || '',
      priority: complaintData.priority || 'High',
      status: 'Registered',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isAnonymous: complaintData.isAnonymous || false,
      evidence: complaintData.evidence || { images: [], videos: [] },
      gpsCoords: complaintData.gpsCoords || { lat: 16.5062, lng: 80.6480 },
      aiAnalysis: complaintData.aiAnalysis
    };

    setComplaints((prev) => [newComplaint, ...prev]);
    setPendingComplaintDraft(null);

    // Show Success Toast
    setSuccessToast(`Complaint ${newComplaint.id} registered successfully! Generating digital receipt...`);
    setShowReceiptModalFor(newComplaint);

    // Navigate to Tracker
    setGlobalSearchId(newComplaint.id);
    setCurrentTab('track');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Called when user clicks Submit in ComplaintForm without login
  const handleRequireLogin = (pendingDraft: Partial<Complaint>) => {
    setPendingComplaintDraft(pendingDraft);
    setShowLoginModal(true);
  };

  // Called when user completes login
  const handleLoginSuccess = (user: any) => {
    setLoggedInUser(user);
    setShowLoginModal(false);

    // If there was a pending draft, auto-complete registration now!
    if (pendingComplaintDraft) {
      const updatedDraft = {
        ...pendingComplaintDraft,
        citizenName: pendingComplaintDraft.isAnonymous ? 'Anonymous Citizen' : user.name,
        email: user.email,
        phone: user.phone,
      };
      handleFinalSubmitComplaint(updatedDraft);
    }
  };

  // Admin Actions
  const handleUpdateComplaintStatus = (id: string, status: ComplaintStatus) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status, updatedAt: new Date().toISOString() } : c))
    );
  };

  const handleAssignOfficer = (id: string, officerName: string, officerPhone: string) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              assignedOfficer: {
                name: officerName,
                designation: 'Assistant Executive Engineer',
                phone: officerPhone,
              },
              updatedAt: new Date().toISOString(),
            }
          : c
      )
    );
  };

  const handleSubmitFeedback = (id: string, feedbackData: any) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: 'Feedback Received', feedback: feedbackData } : c
      )
    );
    setSuccessToast('Thank you for rating the resolution! Your feedback has been recorded.');
  };

  // Render Splash Screen if active
  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Sticky Header Navigation */}
      <Header
        activeTab={currentTab}
        onNavigate={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSearchComplaint={handleGlobalSearch}
        loggedInUser={loggedInUser}
        onOpenLogin={() => setShowLoginModal(true)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        accessibilityMode={accessibilityMode}
        setAccessibilityMode={setAccessibilityMode}
        currentLanguage={currentLanguage}
        setLanguage={setCurrentLanguage}
      />

      {/* Success Notification Toast */}
      {successToast && (
        <div className="fixed top-20 right-4 z-50 bg-[#28A745] text-white p-4 rounded-2xl shadow-2xl font-bold text-xs flex items-center gap-3 animate-slide-in max-w-md border border-emerald-400">
          <ShieldCheck className="w-5 h-5 text-white flex-shrink-0" />
          <p className="flex-1">{successToast}</p>
          <button onClick={() => setSuccessToast(null)} className="p-1 hover:bg-white/20 rounded-full">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <div className="space-y-12">
            <Hero
              onRegisterClick={() => {
                setCurrentTab('categories');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTrackClick={() => {
                setCurrentTab('track');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onEmergencyClick={() => {
                const annaCanteen = sectorCategories.find((s) => s.id === 'anna-canteen') || sectorCategories[0];
                handleSelectSector(annaCanteen);
              }}
            />

            <ComplaintCategories
              categories={sectorCategories}
              onSelectSector={handleSelectSector}
            />
          </div>
        )}

        {currentTab === 'categories' && (
          <ComplaintCategories
            categories={sectorCategories}
            onSelectSector={handleSelectSector}
          />
        )}

        {currentTab === 'sector-detail' && selectedSector && (
          <SectorComplaintPage
            sector={selectedSector}
            onBack={() => setCurrentTab('categories')}
            onOpenFormForComplaintType={handleOpenFormForComplaintType}
          />
        )}

        {currentTab === 'form' && (
          <ComplaintForm
            initialSector={selectedSector}
            initialComplaintType={selectedComplaintType}
            onSubmitComplaint={handleFinalSubmitComplaint}
            loggedInUser={loggedInUser}
            onRequireLogin={handleRequireLogin}
            allSectors={sectorCategories}
          />
        )}

        {currentTab === 'track' && (
          <ComplaintTracker
            complaints={complaints}
            initialSearchQuery={globalSearchId}
            onOpenFeedback={(c) => setShowFeedbackModalFor(c)}
            onDownloadReceipt={(c) => setShowReceiptModalFor(c)}
          />
        )}

        {currentTab === 'admin' && (
          <AdminDashboard
            complaints={complaints}
            onUpdateStatus={handleUpdateComplaintStatus}
            onAssignOfficer={handleAssignOfficer}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        )}

        {currentTab === 'about' && (
          <AboutContact
            onEmergencyClick={() => {
              const municipal = sectorCategories.find((s) => s.id === 'municipality') || sectorCategories[0];
              handleSelectSector(municipal);
            }}
          />
        )}
      </main>

      {/* Floating AI Chatbot Assistant */}
      <AIChatbot currentLanguage={currentLanguage} />

      {/* Auth Login / Registration Modal */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={handleLoginSuccess}
          isMandatoryForComplaint={!!pendingComplaintDraft}
        />
      )}

      {/* Citizen Feedback Modal */}
      {showFeedbackModalFor && (
        <CitizenFeedbackModal
          complaint={showFeedbackModalFor}
          onClose={() => setShowFeedbackModalFor(null)}
          onSubmitFeedback={handleSubmitFeedback}
        />
      )}

      {/* Digital Receipt PDF Modal */}
      {showReceiptModalFor && (
        <ReceiptPDFModal
          complaint={showReceiptModalFor}
          onClose={() => setShowReceiptModalFor(null)}
        />
      )}

      {/* Footer */}
      <Footer onNavigate={(tab) => setCurrentTab(tab)} />
    </div>
  );
}
export default App;
