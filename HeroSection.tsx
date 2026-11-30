import React from 'react';
import { ArrowRight, Compass, Gamepad2, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { QuboraLogo, EcosystemMark } from './BrandMark';
import { AppIcon } from './AppImage';
import { APPS_CATALOG, ECOSYSTEM_PLATFORMS, MarketplaceItem } from '../data/catalog';
import { audioEngine } from '../utils/audio';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onSelectItem: (item: MarketplaceItem) => void;
}

const HERO_SHOWCASE_SLUGS = ['notion', 'canva', 'spotify', 'chatgpt', 'youtube'];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onSelectItem }) => {
  const heroApps = HERO_SHOWCASE_SLUGS.map((slug) =>
    APPS_CATALOG.find((a) => a.slug === slug)
  ).filter((item): item is MarketplaceItem => Boolean(item));

  return (
    <section id="home" className="relative overflow-hidden border-b border-white/[0.06]">
      {/* Subtle orbital rings & soft violet studio lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-40 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #7A5CFF 0%, rgba(21,19,31,0) 70%)' }}
        />
        <svg
          className="absolute right-[-12%] top-[-15%] h-[760px] w-[760px] opacity-25"
          viewBox="0 0 800 800"
          fill="none"
        >
          <circle cx="400" cy="400" r="340" stroke="url(#heroOrbit1)" strokeWidth="1" />
          <circle cx="400" cy="400" r="245" stroke="url(#heroOrbit2)" strokeWidth="0.8" />
          <defs>
            <linearGradient id="heroOrbit1" x1="100" y1="80" x2="700" y2="720" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F7F8FA" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#7A5CFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0A0A0E" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroOrbit2" x1="150" y1="150" x2="650" y2="650" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7A5CFF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#A7ADB8" stopOpacity="0.08" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Brand Statement & Focal CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="mb-7 flex flex-col items-start gap-2.5">
              <QuboraLogo size={46} showWordmark />
              <p className="text-xs font-medium tracking-[0.28em] text-[#A7ADB8] uppercase">
                Discover. Download. Enjoy.
              </p>
            </div>

            <h1
              className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              <span className="metallic-text">Your World of Apps, </span>
              <span className="text-[#7A5CFF]">Unified.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A7ADB8] sm:text-lg">
              Discover, download and explore the applications, games and digital tools that power your world.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onNavigate('apps');
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#7A5CFF] px-6 py-3 text-sm font-semibold text-[#F7F8FA] shadow-lg shadow-[#7A5CFF]/20 hover:bg-[#6A4AEE] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF]"
              >
                <span>Explore Apps</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onNavigate('games');
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#15131F]/80 px-5 py-3 text-sm font-medium text-[#F7F8FA] hover:border-white/30 hover:bg-[#15131F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF]"
              >
                <Gamepad2 className="w-4 h-4 text-[#A7ADB8]" />
                <span>Explore Games</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onNavigate('trust');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[#A7ADB8] hover:text-[#F7F8FA] transition-colors whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4" />
                <span>Discover Qubora</span>
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-6 text-xs text-[#A7ADB8]">
              <span>Direct Official Destinations</span>
              <span aria-hidden="true">·</span>
              <span>Curated Apps &amp; Major Games</span>
              <span aria-hidden="true">·</span>
              <span>Cross-Platform Catalog</span>
            </div>
          </motion.div>

          {/* Right Column: Cinematic Qubora Storefront Visual + Live Interactive App Bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#15131F] shadow-2xl">
              {/* Atmospheric Studio Reference Backdrop */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0E]">
                <img
                  src="./assets/aistudio/heroReference_75c2fffe.jpg"
                  alt="Qubora multi-device digital marketplace ecosystem showcase"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15131F] via-[#15131F]/25 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A7ADB8]">
                      Unified Storefront Preview
                    </p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-[#F7F8FA]">
                      Trending Across Qubora
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      onNavigate('apps');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#A7ADB8] hover:text-[#F7F8FA] transition-colors whitespace-nowrap"
                  >
                    <span>Browse Directory</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Interactive Live Play Store App Strip inside Hero Frame */}
              <div className="grid grid-cols-5 gap-2 border-t border-white/[0.08] bg-[#100F18] p-4 sm:gap-3 sm:p-5">
                {heroApps.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playModalOpen();
                      onSelectItem(app);
                    }}
                    className="group flex flex-col items-center rounded-xl p-2 text-center transition-colors hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF]"
                  >
                    <AppIcon
                      src={app.icon}
                      name={app.name}
                      type={app.type}
                      accentColor={app.accentColor}
                      sizeClass="w-11 h-11 sm:w-12 sm:h-12"
                      roundedClass="rounded-xl"
                    />
                    <span className="mt-2 w-full truncate text-xs font-medium text-[#F7F8FA] group-hover:text-[#7A5CFF] transition-colors">
                      {app.name}
                    </span>
                    <span className="mt-0.5 hidden sm:block text-[11px] text-[#A7ADB8] tabular-nums">
                      ★ {app.rating.toFixed(1)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Ecosystem & Supported Platforms Strip */}
      <div className="border-t border-white/[0.06] bg-[#0D0C14]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A7ADB8] shrink-0">
              Featured Ecosystem &amp; Supported Platforms
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:flex lg:flex-wrap lg:items-center lg:gap-7">
              {ECOSYSTEM_PLATFORMS.map((brand) => (
                <a
                  key={brand.name}
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 text-[#A7ADB8] hover:text-[#F7F8FA] transition-colors"
                  title={`${brand.name} — ${brand.role}`}
                >
                  <span className="text-[#A7ADB8]/80 group-hover:text-[#F7F8FA] transition-colors">
                    <EcosystemMark brand={brand.name} />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-xs font-semibold text-[#F7F8FA]/90 group-hover:text-[#F7F8FA] inline-flex items-center gap-1">
                      {brand.name}
                      <ExternalLink className="w-2.5 h-2.5 opacity-0 group-hover:opacity-60 transition-opacity" />
                    </span>
                    <span className="text-[10px] text-[#A7ADB8]/75">{brand.role}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
