/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarketplaceSections } from './components/MarketplaceSections';
import { HolidayCampaigns } from './components/HolidayCampaigns';
import { CommunityAndFooter } from './components/CommunityAndFooter';
import {
  AppDetailModal,
  GrantApplicationModal,
  GrantSubmission,
  GlobalSearchModal,
  SignInModal,
} from './components/Modals';
import { AppCollectionTag, GameCollectionTag, MarketplaceItem } from './data/catalog';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAppCategory, setSelectedAppCategory] = useState('All');
  const [selectedAppCollection, setSelectedAppCollection] = useState<'All' | AppCollectionTag>('All');
  const [appSort, setAppSort] = useState<'popular' | 'rating' | 'newest' | 'az'>('popular');
  const [selectedGameFilter, setSelectedGameFilter] = useState<'All' | GameCollectionTag>('All');

  const [selectedItem, setSelectedItem] = useState<MarketplaceItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isGrantModalOpen, setIsGrantModalOpen] = useState(false);
  const [grantSubmission, setGrantSubmission] = useState<GrantSubmission | null>(null);
  const [signedInUser, setSignedInUser] = useState<{ name: string; email: string } | null>(null);

  const navigateToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCategoryJump = useCallback(
    (targetSection: 'apps' | 'games' | 'crypto', filterValue: string) => {
      if (targetSection === 'apps') {
        setSelectedAppCategory(filterValue);
        setSelectedAppCollection('All');
      } else if (targetSection === 'games') {
        setSelectedGameFilter('All');
      }
      navigateToSection(targetSection);
    },
    [navigateToSection]
  );

  // Cmd/Ctrl+K global search shortcut + Escape handler
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setSelectedItem(null);
        setIsSignInOpen(false);
        setIsGrantModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Track active scroll section cleanly
  useEffect(() => {
    const ids = ['home', 'apps', 'categories', 'games', 'crypto', 'grant', 'charity', 'community', 'developers'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0E] text-[#F7F8FA]">
      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSignIn={() => setIsSignInOpen(true)}
        signedInUser={signedInUser}
        onSignOut={() => setSignedInUser(null)}
      />

      <main>
        <HeroSection
          onNavigate={navigateToSection}
          onSelectItem={(item) => setSelectedItem(item)}
        />

        <MarketplaceSections
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedAppCategory={selectedAppCategory}
          onSelectAppCategory={setSelectedAppCategory}
          selectedAppCollection={selectedAppCollection}
          onSelectAppCollection={setSelectedAppCollection}
          appSort={appSort}
          onAppSortChange={setAppSort}
          selectedGameFilter={selectedGameFilter}
          onSelectGameFilter={setSelectedGameFilter}
          onSelectItem={(item) => setSelectedItem(item)}
          onCategoryJump={handleCategoryJump}
        />

        <HolidayCampaigns
          onOpenGrantModal={() => setIsGrantModalOpen(true)}
          hasSubmittedGrant={Boolean(grantSubmission)}
        />

        <CommunityAndFooter
          onNavigate={navigateToSection}
          signedInUser={signedInUser}
        />
      </main>

      {/* Modals */}
      <AppDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />

      <GrantApplicationModal
        isOpen={isGrantModalOpen}
        onClose={() => setIsGrantModalOpen(false)}
        existingSubmission={grantSubmission}
        onSubmitApplication={(data) => setGrantSubmission(data)}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectItem={(item) => setSelectedItem(item)}
      />

      <SignInModal
        isOpen={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
        onSignIn={(user) => setSignedInUser(user)}
      />
    </div>
  );
}
