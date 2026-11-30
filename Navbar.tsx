import React, { useState, useEffect, useRef } from 'react';
import { Search, Volume2, VolumeX, Menu, X, Music, User, Check } from 'lucide-react';
import { QuboraLogo } from './BrandMark';
import { audioEngine } from '../utils/audio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenSearch: () => void;
  onOpenSignIn: () => void;
  signedInUser: { name: string; email: string } | null;
  onSignOut: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'apps', label: 'Apps' },
  { id: 'games', label: 'Games' },
  { id: 'crypto', label: 'Crypto' },
  { id: 'categories', label: 'Categories' },
  { id: 'grant', label: 'Grant' },
  { id: 'community', label: 'Community' },
  { id: 'developers', label: 'Developers' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenSearch,
  onOpenSignIn,
  signedInUser,
  onSignOut,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audioMenuOpen, setAudioMenuOpen] = useState(false);
  const [ambientPlaying, setAmbientPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.25);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const audioRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (audioRef.current && !audioRef.current.contains(e.target as Node)) {
        setAudioMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleAmbient = () => {
    const playing = audioEngine.toggleAmbient();
    setAmbientPlaying(playing);
    if (playing && muted) {
      setMuted(false);
      audioEngine.setMuted(false);
    }
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    audioEngine.setMuted(next);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    audioEngine.setVolume(val);
    if (val > 0 && muted) {
      setMuted(false);
      audioEngine.setMuted(false);
    }
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    audioEngine.setSfxEnabled(next);
  };

  const handleNavClick = (id: string) => {
    audioEngine.playClick();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#0A0A0E]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF] rounded-lg"
          aria-label="Qubora Home"
        >
          <QuboraLogo size={28} showWordmark />
        </a>

        {/* Zone 2: Primary Text Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative py-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF] rounded ${
                  isActive ? 'text-[#F7F8FA]' : 'text-[#A7ADB8] hover:text-[#F7F8FA]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#7A5CFF] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Actions (Search, Audio Control, Sign In) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onOpenSearch();
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#15131F]/80 px-3 py-2 text-xs font-medium text-[#A7ADB8] hover:border-white/20 hover:text-[#F7F8FA] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF]"
            aria-label="Search applications, games, and crypto"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden xl:inline-block rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-mono text-[#A7ADB8]">
              ⌘K
            </kbd>
          </button>

          {/* Ambient Audio & Sound Controls */}
          <div className="relative" ref={audioRef}>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setAudioMenuOpen((prev) => !prev);
              }}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF] ${
                ambientPlaying && !muted
                  ? 'border-[#7A5CFF]/50 bg-[#7A5CFF]/15 text-[#F7F8FA]'
                  : 'border-white/10 bg-[#15131F]/80 text-[#A7ADB8] hover:text-[#F7F8FA]'
              }`}
              aria-label="Audio & ambient music settings"
              aria-expanded={audioMenuOpen}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {audioMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl border border-white/10 bg-[#15131F] p-4 shadow-2xl">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Music className="w-4 h-4 text-[#7A5CFF]" />
                    <span className="text-xs font-semibold text-[#F7F8FA]">Ambient Soundscape</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleAmbient}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      ambientPlaying
                        ? 'bg-[#7A5CFF] text-[#F7F8FA]'
                        : 'bg-white/10 text-[#A7ADB8] hover:text-[#F7F8FA]'
                    }`}
                  >
                    {ambientPlaying ? 'Pause' : 'Play'}
                  </button>
                </div>

                <div className="mb-3">
                  <div className="flex items-center justify-between text-[11px] text-[#A7ADB8] mb-1.5">
                    <span>Volume</span>
                    <span className="tabular-nums">{Math.round((muted ? 0 : volume) * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={muted ? 0 : volume}
                    onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                    className="w-full accent-[#7A5CFF] cursor-pointer"
                    aria-label="Audio volume"
                  />
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-white/[0.08]">
                  <button
                    type="button"
                    onClick={handleToggleSfx}
                    className="flex items-center gap-2 text-xs text-[#A7ADB8] hover:text-[#F7F8FA]"
                  >
                    <span
                      className={`inline-flex h-4 w-4 items-center justify-center rounded border ${
                        sfxEnabled ? 'border-[#7A5CFF] bg-[#7A5CFF] text-white' : 'border-white/20'
                      }`}
                    >
                      {sfxEnabled && <Check className="w-3 h-3" />}
                    </span>
                    <span>Subtle UI sounds</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleMute}
                    className="text-xs font-medium text-[#A7ADB8] hover:text-[#F7F8FA]"
                  >
                    {muted ? 'Unmute' : 'Mute all'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {signedInUser ? (
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#15131F] px-3.5 py-2 text-xs font-semibold text-[#F7F8FA] hover:border-[#7A5CFF]/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF]"
              title="Click to sign out"
            >
              <User className="w-3.5 h-3.5 text-[#7A5CFF]" />
              <span className="max-w-[100px] truncate">{signedInUser.name}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                audioEngine.playModalOpen();
                onOpenSignIn();
              }}
              className="inline-flex items-center justify-center rounded-lg bg-[#7A5CFF] px-4 py-2 text-xs font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF]"
            >
              Sign In
            </button>
          )}

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setMobileOpen((prev) => !prev);
            }}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#15131F] text-[#F7F8FA]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/[0.08] bg-[#0A0A0E]/95 backdrop-blur-xl px-4 py-4">
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#7A5CFF]/15 text-[#F7F8FA] border border-[#7A5CFF]/40'
                      : 'text-[#A7ADB8] hover:bg-white/[0.04] hover:text-[#F7F8FA]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
