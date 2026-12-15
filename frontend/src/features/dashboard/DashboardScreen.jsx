import React, { useState } from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { BottomNav } from '../../components/layout/BottomNav';
import { GreetingSection } from './components/GreetingSection';
import { MoodCheckIn } from './components/MoodCheckIn';
import { QuickActionsGrid } from './components/QuickActionsGrid';
import { RecentCommunityFeed } from './components/RecentCommunityFeed';
import { DashboardPrivacyNotice } from './components/DashboardPrivacyNotice';
import { PostConcernModal } from '../post-concern/PostConcernModal';
import { Modal } from '../../components/common/Modal';
import { Button } from '../../components/common/Button';

export const DashboardScreen = ({
  onBack,
  onNavigate = () => {},
  onOpenPostPage,
}) => {
  const [activeTab, setActiveTab] = useState('home');
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isSOSModalOpen, setIsSOSModalOpen] = useState(false);

  const handleOpenPost = () => {
    if (onOpenPostPage) {
      onOpenPostPage();
    } else {
      setIsPostModalOpen(true);
    }
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'post' && onOpenPostPage) {
      onOpenPostPage();
    } else {
      onNavigate(tabId);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col justify-between selection:bg-teal-100 selection:text-teal-900 pb-28 md:pb-16">
      
      {/* 1. Desktop Navbar Navigation */}
      <Navbar
        activeTab={activeTab}
        onBack={onBack}
        onTabChange={handleTabChange}
        onOpenSOS={() => setIsSOSModalOpen(true)}
      />

      {/* Main Dashboard Layout */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-8 sm:space-y-10">
        
        {/* Section 1: Welcoming Greeting */}
        <GreetingSection />

        {/* Section 2: Mood Section ("How are you feeling today?") */}
        <MoodCheckIn
          onNavigateToCalmRoom={() => handleTabChange('calm-room')}
        />

        {/* Section 3: Quick Actions Grid with Primary CTA "Share a Concern" */}
        <QuickActionsGrid
          onOpenPostConcern={handleOpenPost}
          onNavigateToCommunity={() => handleTabChange('community')}
          onNavigateToFindCommunity={() => handleTabChange('find-community')}
          onNavigateToCalmRoom={() => handleTabChange('calm-room')}
          onNavigateToMood={() => handleTabChange('mood')}
        />

        {/* Section 4: Small Community Support Feed (Strictly Anonymous) */}
        <RecentCommunityFeed
          onNavigateToCommunity={() => handleTabChange('community')}
          onOpenPostConcern={handleOpenPost}
        />

        {/* Section 5: Privacy Reminder (Zero-trace Guarantee) */}
        <DashboardPrivacyNotice />

      </main>

      {/* Footer reassurance */}
      <footer className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 text-center text-xs text-ink-muted border-t border-canvas-border/60 mt-10">
        <p>
          SafeSpace Wellbeing Community • Powered by anonymous student peer support • Confidential 24/7 campus care
        </p>
      </footer>

      {/* 2. Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onOpenPostModal={handleOpenPost}
      />

      {/* Modal: Share a Concern (Anonymous Composer) */}
      <PostConcernModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
      />

      {/* Modal: Confidential SOS Helpline */}
      <Modal
        isOpen={isSOSModalOpen}
        onClose={() => setIsSOSModalOpen(false)}
        title="Confidential Student Helpline"
        subtitle="Free, confidential mental wellbeing assistance available 24/7."
      >
        <div className="space-y-4 text-sm text-ink-secondary">
          <div className="p-3 rounded-calm bg-rose-50 border border-rose-200 text-rose-800 text-xs">
            <strong>Immediate Assistance:</strong> If you or someone you know is in crisis, support is always available.
          </div>
          <div className="space-y-2">
            <div className="p-3 rounded-calm border border-canvas-border bg-white flex justify-between items-center">
              <div>
                <p className="font-bold text-ink-primary">KIRAN Helpline</p>
                <p className="text-xs text-ink-muted">Toll-free 24/7 Support</p>
              </div>
              <a href="tel:18005990019" className="px-3 py-1.5 rounded-calm-pill bg-teal-50 text-teal-800 font-bold text-xs border border-teal-200">
                1800-599-0019
              </a>
            </div>
            <div className="p-3 rounded-calm border border-canvas-border bg-white flex justify-between items-center">
              <div>
                <p className="font-bold text-ink-primary">Tele-MANAS</p>
                <p className="text-xs text-ink-muted">Government Mental Health Initiative</p>
              </div>
              <a href="tel:14416" className="px-3 py-1.5 rounded-calm-pill bg-teal-50 text-teal-800 font-bold text-xs border border-teal-200">
                14416
              </a>
            </div>
          </div>
          <div className="pt-2 flex justify-end">
            <Button variant="outline" size="sm" onClick={() => setIsSOSModalOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
};
