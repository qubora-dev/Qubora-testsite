import React, { useMemo } from 'react';
import {
  Search,
  Star,
  ExternalLink,
  ArrowUpRight,
  Layers,
  Cpu,
  Gamepad2,
  Coins,
  Landmark,
  MessageSquare,
  Palette,
  GraduationCap,
  Music,
  Wrench,
  Sparkles,
  HeartPulse,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';
import {
  APPS_CATALOG,
  GAMES_CATALOG,
  CRYPTO_CATALOG,
  CATEGORIES,
  MarketplaceItem,
  AppCollectionTag,
  GameCollectionTag,
} from '../data/catalog';
import { AppIcon, ScreenshotImage } from './AppImage';
import { audioEngine } from '../utils/audio';

interface MarketplaceSectionsProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedAppCategory: string;
  onSelectAppCategory: (category: string) => void;
  selectedAppCollection: 'All' | AppCollectionTag;
  onSelectAppCollection: (col: 'All' | AppCollectionTag) => void;
  appSort: 'popular' | 'rating' | 'newest' | 'az';
  onAppSortChange: (sort: 'popular' | 'rating' | 'newest' | 'az') => void;
  selectedGameFilter: 'All' | GameCollectionTag;
  onSelectGameFilter: (filter: 'All' | GameCollectionTag) => void;
  onSelectItem: (item: MarketplaceItem) => void;
  onCategoryJump: (targetSection: 'apps' | 'games' | 'crypto', filterValue: string) => void;
}

const APP_COLLECTIONS: ('All' | AppCollectionTag)[] = [
  'All',
  'Featured',
  'Trending',
  'Most Popular',
  'Top Rated',
  "Editor's Picks",
  'Recently Added',
];

const APP_CATEGORIES = [
  'All',
  'Productivity',
  'AI',
  'Design',
  'Music',
  'Video',
  'Social',
  'Utilities',
  'Education',
  'Finance',
  'Lifestyle',
  'Health & Fitness',
];

const GAME_FILTERS: ('All' | GameCollectionTag)[] = [
  'All',
  'Featured',
  'Popular',
  'Competitive',
  'Open World',
  'Multiplayer',
  'Recently Updated',
];

const getCategoryIcon = (id: string) => {
  switch (id) {
    case 'productivity':
      return Layers;
    case 'ai':
      return Cpu;
    case 'gaming':
      return Gamepad2;
    case 'crypto':
      return Coins;
    case 'finance':
      return Landmark;
    case 'social':
      return MessageSquare;
    case 'design':
      return Palette;
    case 'education':
      return GraduationCap;
    case 'entertainment':
      return Music;
    case 'utilities':
      return Wrench;
    case 'lifestyle':
      return Sparkles;
    case 'health':
      return HeartPulse;
    default:
      return Layers;
  }
};

export const MarketplaceSections: React.FC<MarketplaceSectionsProps> = ({
  searchQuery,
  onSearchChange,
  selectedAppCategory,
  onSelectAppCategory,
  selectedAppCollection,
  onSelectAppCollection,
  appSort,
  onAppSortChange,
  selectedGameFilter,
  onSelectGameFilter,
  onSelectItem,
  onCategoryJump,
}) => {
  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = APPS_CATALOG.filter((app) => {
      const matchesQuery =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.developer.toLowerCase().includes(q) ||
        app.category.toLowerCase().includes(q) ||
        app.tagline.toLowerCase().includes(q);
      const matchesCategory =
        selectedAppCategory === 'All' ||
        (selectedAppCategory === 'Music & Video'
          ? app.category === 'Music' || app.category === 'Video'
          : app.category === selectedAppCategory);
      const matchesCollection =
        selectedAppCollection === 'All' || app.collections.includes(selectedAppCollection);
      return matchesQuery && matchesCategory && matchesCollection;
    });

    list = [...list].sort((a, b) => {
      if (appSort === 'rating') return b.rating - a.rating;
      if (appSort === 'newest') return b.releaseDate.localeCompare(a.releaseDate);
      if (appSort === 'az') return a.name.localeCompare(b.name);
      return a.downloadsRank - b.downloadsRank;
    });

    return list;
  }, [searchQuery, selectedAppCategory, selectedAppCollection, appSort]);

  const filteredGames = useMemo(() => {
    if (selectedGameFilter === 'All') return GAMES_CATALOG;
    return GAMES_CATALOG.filter((g) => g.collections.includes(selectedGameFilter));
  }, [selectedGameFilter]);

  const trendingAppsList = useMemo(
    () => APPS_CATALOG.filter((a) => a.collections.includes('Trending')).slice(0, 5),
    []
  );
  const trendingGamesList = useMemo(
    () => GAMES_CATALOG.filter((g) => g.collections.includes('Popular')).slice(0, 5),
    []
  );
  const newReleasesList = useMemo(
    () => [...APPS_CATALOG, ...GAMES_CATALOG].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate)).slice(0, 5),
    []
  );

  return (
    <>
      {/* APPLICATION MARKETPLACE */}
      <section id="apps" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
              Application Directory
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F7F8FA] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Essential Software &amp; Everyday Tools
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A7ADB8] sm:text-base">
              Verified listings linking straight to official publisher pages and Google Play Store releases.
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-[260px]">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A7ADB8]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search apps, developers..."
                aria-label="Filter applications by name or developer"
                className="w-full rounded-lg border border-white/10 bg-[#15131F] py-2.5 pl-10 pr-4 text-sm text-[#F7F8FA] placeholder-[#A7ADB8]/70 focus:border-[#7A5CFF] focus:outline-none focus:ring-1 focus:ring-[#7A5CFF]"
              />
            </div>

            <select
              value={appSort}
              onChange={(e) => {
                audioEngine.playClick();
                onAppSortChange(e.target.value as 'popular' | 'rating' | 'newest' | 'az');
              }}
              aria-label="Sort applications"
              className="rounded-lg border border-white/10 bg-[#15131F] px-3.5 py-2.5 text-sm font-medium text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
            >
              <option value="popular">Sort: Most Popular</option>
              <option value="rating">Sort: Top Rated</option>
              <option value="newest">Sort: Recently Added</option>
              <option value="az">Sort: Name (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Collection Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-1.5 border-b border-white/[0.08] pb-4">
          {APP_COLLECTIONS.map((col) => {
            const active = selectedAppCollection === col;
            return (
              <button
                key={col}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onSelectAppCollection(col);
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF] ${
                  active
                    ? 'bg-[#7A5CFF] text-[#F7F8FA]'
                    : 'bg-[#15131F] text-[#A7ADB8] hover:text-[#F7F8FA]'
                }`}
              >
                {col === 'All' ? 'All Collections' : col}
              </button>
            );
          })}
        </div>

        {/* Category Filter Bar */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {APP_CATEGORIES.map((cat) => {
            const active = selectedAppCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onSelectAppCategory(cat);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                  active
                    ? 'border-[#7A5CFF]/60 bg-[#7A5CFF]/15 text-[#F7F8FA]'
                    : 'border-white/[0.06] bg-transparent text-[#A7ADB8] hover:border-white/15 hover:text-[#F7F8FA]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* App Grid */}
        {filteredApps.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#15131F]/60 p-12 text-center">
            <p className="font-display text-lg font-semibold text-[#F7F8FA]">
              No applications match your current filters
            </p>
            <p className="mt-1.5 text-sm text-[#A7ADB8]">
              Try clearing your search query or switching back to all collections.
            </p>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onSearchChange('');
                onSelectAppCategory('All');
                onSelectAppCollection('All');
              }}
              className="mt-5 rounded-lg bg-[#7A5CFF] px-4 py-2 text-xs font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredApps.map((app) => (
              <article
                key={app.id}
                onClick={() => {
                  audioEngine.playModalOpen();
                  onSelectItem(app);
                }}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#15131F]/80 p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#7A5CFF]/40"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <AppIcon
                      src={app.icon}
                      name={app.name}
                      type={app.type}
                      accentColor={app.accentColor}
                      sizeClass="w-14 h-14"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-display text-base font-semibold text-[#F7F8FA] group-hover:text-[#7A5CFF] transition-colors">
                        {app.name}
                      </h3>
                      <p className="truncate text-xs text-[#A7ADB8]">{app.developer}</p>
                      <div className="mt-1.5 flex items-center gap-2 text-xs text-[#A7ADB8] tabular-nums">
                        <span>{app.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#F7F8FA]">
                          <Star className="h-3 w-3 fill-[#7A5CFF] text-[#7A5CFF]" />
                          {app.rating.toFixed(1)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>v{app.version}</span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-[#A7ADB8]">
                    {app.tagline}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                  <span className="text-xs text-[#A7ADB8] truncate max-w-[55%]">
                    {app.platforms.slice(0, 3).join(' · ')}
                  </span>

                  <div className="flex items-center gap-2">
                    <a
                      href={app.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        audioEngine.playClick();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[#F7F8FA] hover:border-[#7A5CFF] hover:bg-[#7A5CFF] transition-colors whitespace-nowrap"
                    >
                      <span>Visit</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* APP CATEGORIES */}
      <section id="categories" className="border-y border-white/[0.06] bg-[#0D0C14]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
                Browse By Domain
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F7F8FA] sm:text-3xl">
                Curated Categories
              </h2>
            </div>
            <p className="text-sm text-[#A7ADB8]">
              Select any category to filter the marketplace directory.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const Icon = getCategoryIcon(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onCategoryJump(cat.targetSection, cat.filterValue);
                  }}
                  className="group flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-[#15131F]/70 p-4 text-left transition-colors hover:border-[#7A5CFF]/50 hover:bg-[#15131F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0A0A0E] text-[#A7ADB8] group-hover:text-[#7A5CFF] transition-colors">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate font-display text-sm font-semibold text-[#F7F8FA]">
                        {cat.name}
                      </span>
                      <span className="text-xs text-[#A7ADB8] tabular-nums">{cat.count}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-[#A7ADB8]/80">
                      {cat.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* GAMES MARKETPLACE */}
      <section id="games" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
              Flagship Titles
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F7F8FA] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Major Games &amp; Competitive Worlds
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A7ADB8] sm:text-base">
              Globally recognized titles verified with official publisher links and Play Store media.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {GAME_FILTERS.map((filter) => {
              const active = selectedGameFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onSelectGameFilter(filter);
                  }}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#7A5CFF] text-[#F7F8FA]'
                      : 'bg-[#15131F] text-[#A7ADB8] hover:text-[#F7F8FA]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredGames.map((game) => (
            <article
              key={game.id}
              onClick={() => {
                audioEngine.playModalOpen();
                onSelectItem(game);
              }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#15131F] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#7A5CFF]/50"
            >
              {/* Real Play Store Cover / Screenshot Media */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0A0E]">
                <ScreenshotImage
                  src={game.screenshots[0] || game.icon}
                  alt={`${game.name} gameplay preview`}
                  title={game.name}
                  accentColor={game.accentColor}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15131F] via-[#15131F]/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <AppIcon
                      src={game.icon}
                      name={game.name}
                      type="game"
                      accentColor={game.accentColor}
                      sizeClass="w-11 h-11"
                      roundedClass="rounded-xl"
                    />
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-bold text-[#F7F8FA]">
                        {game.name}
                      </h3>
                      <p className="truncate text-xs text-[#A7ADB8]">
                        {game.category} · {game.developer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 pt-3">
                <p className="line-clamp-2 text-sm leading-relaxed text-[#A7ADB8]">
                  {game.tagline}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5 text-xs">
                  <div className="flex items-center gap-2 text-[#A7ADB8] tabular-nums">
                    <span className="inline-flex items-center gap-1 text-[#F7F8FA] font-semibold">
                      <Star className="h-3.5 w-3.5 fill-[#7A5CFF] text-[#7A5CFF]" />
                      {game.rating.toFixed(1)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate max-w-[140px]">{game.platforms.join(', ')}</span>
                  </div>

                  <a
                    href={game.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      audioEngine.playClick();
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#7A5CFF] hover:text-[#9A82FF] whitespace-nowrap"
                  >
                    <span>Official Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CRYPTO & WEB3 APPLICATIONS */}
      <section id="crypto" className="border-y border-white/[0.06] bg-[#0D0C14]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
                Crypto &amp; Web3
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F7F8FA] sm:text-4xl">
                Established Exchanges &amp; Wallets
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#A7ADB8]">
                Direct access to major digital asset exchanges and self-custody wallets via official channels.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CRYPTO_CATALOG.map((item) => (
              <article
                key={item.id}
                onClick={() => {
                  audioEngine.playModalOpen();
                  onSelectItem(item);
                }}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#15131F] p-5 transition-colors hover:border-[#7A5CFF]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <AppIcon
                      src={item.icon}
                      name={item.name}
                      type="crypto"
                      accentColor={item.accentColor}
                      sizeClass="w-12 h-12"
                    />
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F7F8FA] tabular-nums">
                      <Star className="h-3 w-3 fill-[#7A5CFF] text-[#7A5CFF]" />
                      {item.rating.toFixed(1)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#F7F8FA] group-hover:text-[#7A5CFF] transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A7ADB8]">{item.category}</p>
                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#A7ADB8]">
                    {item.tagline}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/[0.06] pt-3.5 flex items-center justify-between">
                  <span className="text-[11px] text-[#A7ADB8] truncate max-w-[110px]">
                    {item.platforms.slice(0, 2).join(' · ')}
                  </span>
                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      audioEngine.playClick();
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#F7F8FA] hover:text-[#7A5CFF]"
                  >
                    <span>Visit</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Transparent Risk Disclaimer */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#0A0A0E]/80 p-4 text-xs leading-relaxed text-[#A7ADB8]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#A7ADB8]" />
            <p>
              <strong className="font-semibold text-[#F7F8FA]">Risk &amp; Independence Notice:</strong>{' '}
              Qubora provides informational directory links to official publisher websites for convenience only. Qubora does not endorse cryptocurrency investments, provide financial advice, or guarantee financial outcomes. Digital assets carry substantial market risk; always verify URLs and publisher authenticity independently.
            </p>
          </div>
        </div>
      </section>

      {/* TRENDING & POPULAR DISCOVERY SHELF */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>Discovery Charts</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F7F8FA] sm:text-3xl">
          Trending &amp; New Releases
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {[
            { title: 'Trending Applications', items: trendingAppsList },
            { title: 'Popular Games', items: trendingGamesList },
            { title: 'New & Updated Releases', items: newReleasesList },
          ].map((col) => (
            <div
              key={col.title}
              className="rounded-2xl border border-white/[0.08] bg-[#15131F]/60 p-5"
            >
              <h3 className="font-display text-base font-semibold text-[#F7F8FA] pb-3.5 border-b border-white/[0.07]">
                {col.title}
              </h3>
              <div className="mt-2 divide-y divide-white/[0.05]">
                {col.items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playModalOpen();
                      onSelectItem(item);
                    }}
                    className="group flex w-full items-center gap-3.5 py-3 text-left transition-colors hover:bg-white/[0.02] rounded-lg px-1"
                  >
                    <span className="w-5 text-xs font-semibold text-[#A7ADB8] tabular-nums">
                      0{idx + 1}
                    </span>
                    <AppIcon
                      src={item.icon}
                      name={item.name}
                      type={item.type}
                      accentColor={item.accentColor}
                      sizeClass="w-10 h-10"
                      roundedClass="rounded-xl"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-[#F7F8FA] group-hover:text-[#7A5CFF] transition-colors">
                        {item.name}
                      </span>
                      <span className="block truncate text-xs text-[#A7ADB8]">
                        {item.category} · ★ {item.rating.toFixed(1)}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#A7ADB8] opacity-60 group-hover:opacity-100 group-hover:text-[#F7F8FA]" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
