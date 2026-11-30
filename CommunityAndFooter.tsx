import React, { useState, useMemo } from 'react';
import {
  ThumbsUp,
  MessageSquare,
  Send,
  ShieldCheck,
  Compass,
  ExternalLink,
  Layers,
  Code2,
  HeartHandshake,
  CheckCircle2,
  BarChart3,
  Upload,
  RefreshCw,
  Mail,
  X,
} from 'lucide-react';
import { CommunityComment, generateSimulated156Comments } from '../data/community';
import { QuboraLogo } from './BrandMark';
import { audioEngine } from '../utils/audio';

interface CommunityAndFooterProps {
  onNavigate: (sectionId: string) => void;
  signedInUser: { name: string; email: string } | null;
}

export const CommunityAndFooter: React.FC<CommunityAndFooterProps> = ({
  onNavigate,
  signedInUser,
}) => {
  // Community Comments State (156 total simulated comments)
  const [comments, setComments] = useState<CommunityComment[]>(() =>
    generateSimulated156Comments()
  );
  const [sortBy, setSortBy] = useState<'newest' | 'liked'>('newest');
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState(8);
  const [newCommentText, setNewCommentText] = useState('');
  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentTopic, setNewCommentTopic] =
    useState<CommunityComment['topic']>('Holiday');
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Developer Portal Dashboard Preview Tabs + Modal
  const [devTab, setDevTab] = useState<'overview' | 'releases' | 'onboarding'>('overview');
  const [showDevModal, setShowDevModal] = useState(false);
  const [devAppSubmitted, setDevAppSubmitted] = useState(false);
  const [devStudioName, setDevStudioName] = useState('');
  const [devAppName, setDevAppName] = useState('');
  const [devAppUrl, setDevAppUrl] = useState('');
  const [devEmail, setDevEmail] = useState('');

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');

  // Info Dialog for Legal/Company links
  const [legalModal, setLegalModal] = useState<{ title: string; body: string } | null>(null);

  const displayedComments = useMemo(() => {
    let list =
      topicFilter === 'All'
        ? comments
        : comments.filter((c) => c.topic === topicFilter);

    list = [...list].sort((a, b) => {
      if (sortBy === 'liked') return b.likes - a.likes;
      return b.createdAtMs - a.createdAtMs;
    });
    return list;
  }, [comments, sortBy, topicFilter]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    const text = newCommentText.trim();
    if (!text) return;

    const displayName =
      signedInUser?.name || newCommentName.trim() || 'Community Member';
    const parts = displayName.split(' ');
    const initials = `${parts[0]?.[0] ?? 'C'}${parts[1]?.[0] ?? ''}`.toUpperCase();
    const handle = `@${displayName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14) || 'member'}`;

    const entry: CommunityComment = {
      id: `c-user-${Date.now()}`,
      author: displayName,
      username: handle,
      initials,
      avatarColor: 'bg-[#7A5CFF]/30 text-[#F7F8FA]',
      timestamp: 'Just now',
      createdAtMs: Date.now(),
      topic: newCommentTopic,
      text,
      likes: 1,
      likedByMe: true,
      replies: [],
    };

    audioEngine.playSuccess();
    setComments((prev) => [entry, ...prev]);
    setNewCommentText('');
  };

  const handleToggleLike = (commentId: string) => {
    audioEngine.playClick();
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== commentId) return c;
        const liked = !c.likedByMe;
        return { ...c, likedByMe: liked, likes: c.likes + (liked ? 1 : -1) };
      })
    );
  };

  const handlePostReply = (commentId: string) => {
    const text = replyText.trim();
    if (!text) return;
    const author = signedInUser?.name || 'Community Member';
    const parts = author.split(' ');
    const initials = `${parts[0]?.[0] ?? 'C'}${parts[1]?.[0] ?? ''}`.toUpperCase();

    audioEngine.playSuccess();
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== commentId) return c;
        return {
          ...c,
          replies: [
            ...c.replies,
            {
              id: `r-${Date.now()}`,
              author,
              username: `@${author.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12)}`,
              initials,
              avatarColor: 'bg-[#7A5CFF]/25 text-[#C7BAFF]',
              timestamp: 'Just now',
              text,
              likes: 1,
              likedByMe: true,
            },
          ],
        };
      })
    );
    setReplyText('');
    setReplyingToId(null);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email || !email.includes('@') || !email.includes('.')) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    audioEngine.playSuccess();
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  const handleDevSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!devStudioName.trim() || !devAppName.trim() || !devEmail.includes('@')) return;
    audioEngine.playSuccess();
    setDevAppSubmitted(true);
  };

  return (
    <>
      {/* 14. COMMUNITY COMMENTS */}
      <section id="community" className="border-t border-white/[0.08] bg-[#0A0A0E]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
                Holiday Grant Discussion
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F7F8FA] sm:text-4xl">
                Community Comments
              </h2>
              <p className="mt-2 text-xs text-[#A7ADB8]">
                <span className="font-semibold text-[#F7F8FA] tabular-nums">
                  {comments.length} Comments
                </span>{' '}
                · Simulated preview discussion connected to the Qubora Christmas Community Grant
              </p>
            </div>

            {/* Sort Controls */}
            <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#15131F] p-1 self-start">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setSortBy('newest');
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  sortBy === 'newest'
                    ? 'bg-[#7A5CFF] text-[#F7F8FA]'
                    : 'text-[#A7ADB8] hover:text-[#F7F8FA]'
                }`}
              >
                Newest
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setSortBy('liked');
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  sortBy === 'liked'
                    ? 'bg-[#7A5CFF] text-[#F7F8FA]'
                    : 'text-[#A7ADB8] hover:text-[#F7F8FA]'
                }`}
              >
                Most Liked
              </button>
            </div>
          </div>

          {/* Topic Filters */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {['All', 'Holiday', 'Eligibility', 'Outreach', 'Marketplace', 'Feedback'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setTopicFilter(t);
                  setVisibleCount(8);
                }}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  topicFilter === t
                    ? 'border-[#7A5CFF]/60 bg-[#7A5CFF]/15 text-[#F7F8FA]'
                    : 'border-white/[0.06] text-[#A7ADB8] hover:border-white/15 hover:text-[#F7F8FA]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Comment Composer */}
          <form
            onSubmit={handleAddComment}
            className="mt-6 rounded-2xl border border-white/10 bg-[#15131F]/80 p-5"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 mb-3">
              {!signedInUser && (
                <input
                  type="text"
                  value={newCommentName}
                  onChange={(e) => setNewCommentName(e.target.value)}
                  placeholder="Your display name (optional)"
                  aria-label="Your display name"
                  className="rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2 text-sm text-[#F7F8FA] placeholder-[#A7ADB8]/60 focus:border-[#7A5CFF] focus:outline-none"
                />
              )}
              <select
                value={newCommentTopic}
                onChange={(e) =>
                  setNewCommentTopic(e.target.value as CommunityComment['topic'])
                }
                aria-label="Comment topic"
                className="rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
              >
                <option value="Holiday">Topic: Holiday Support</option>
                <option value="Eligibility">Topic: Grant Eligibility</option>
                <option value="Outreach">Topic: Community Outreach</option>
                <option value="Marketplace">Topic: App Marketplace</option>
                <option value="Feedback">Topic: Platform Feedback</option>
              </select>
            </div>
            <textarea
              rows={3}
              value={newCommentText}
              onChange={(e) => setNewCommentText(e.target.value)}
              placeholder="Share a question about grant eligibility, feedback on Qubora, or thoughts on the holiday outreach..."
              aria-label="Write a community comment"
              className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] p-3.5 text-sm text-[#F7F8FA] placeholder-[#A7ADB8]/60 focus:border-[#7A5CFF] focus:outline-none"
            />
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="text-[11px] text-[#A7ADB8]">
                Simulated preview feed — comments update live locally.
              </span>
              <button
                type="submit"
                disabled={!newCommentText.trim()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#7A5CFF] px-4 py-2 text-xs font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE] disabled:opacity-40 transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Post Comment</span>
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div className="mt-6 space-y-4">
            {displayedComments.slice(0, visibleCount).map((comment) => (
              <div
                key={comment.id}
                className="rounded-2xl border border-white/[0.08] bg-[#15131F]/60 p-5"
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${comment.avatarColor}`}
                  >
                    {comment.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-sm font-semibold text-[#F7F8FA]">
                        {comment.author}
                      </span>
                      <span className="text-xs text-[#A7ADB8]">{comment.username}</span>
                      <span aria-hidden="true" className="text-[#A7ADB8]/50">
                        ·
                      </span>
                      <span className="text-xs text-[#A7ADB8]">{comment.timestamp}</span>
                      <span aria-hidden="true" className="text-[#A7ADB8]/50">
                        ·
                      </span>
                      <span className="text-xs text-[#7A5CFF]">{comment.topic}</span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#F7F8FA]/90">
                      {comment.text}
                    </p>

                    <div className="mt-3 flex items-center gap-5 text-xs">
                      <button
                        type="button"
                        onClick={() => handleToggleLike(comment.id)}
                        className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                          comment.likedByMe
                            ? 'text-[#7A5CFF]'
                            : 'text-[#A7ADB8] hover:text-[#F7F8FA]'
                        }`}
                      >
                        <ThumbsUp className="h-3.5 w-3.5" />
                        <span className="tabular-nums">{comment.likes}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          audioEngine.playClick();
                          setReplyingToId(replyingToId === comment.id ? null : comment.id);
                        }}
                        className="inline-flex items-center gap-1.5 font-medium text-[#A7ADB8] hover:text-[#F7F8FA] transition-colors"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>Reply</span>
                      </button>
                    </div>

                    {/* Inline Reply Box */}
                    {replyingToId === comment.id && (
                      <div className="mt-3 flex gap-2">
                        <input
                          type="text"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder={`Reply to ${comment.author}...`}
                          className="flex-1 rounded-lg border border-white/10 bg-[#0A0A0E] px-3 py-2 text-xs text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handlePostReply(comment.id)}
                          className="rounded-lg bg-[#7A5CFF] px-3.5 py-2 text-xs font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE]"
                        >
                          Send
                        </button>
                      </div>
                    )}

                    {/* Nested Replies */}
                    {comment.replies.length > 0 && (
                      <div className="mt-4 space-y-3 border-t border-white/[0.06] pt-3">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="flex items-start gap-3">
                            <div
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${reply.avatarColor}`}
                            >
                              {reply.initials}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-x-2 text-xs">
                                <span className="font-semibold text-[#F7F8FA]">{reply.author}</span>
                                <span className="text-[#A7ADB8]">{reply.username}</span>
                                <span className="text-[#A7ADB8]">· {reply.timestamp}</span>
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[#A7ADB8]">
                                {reply.text}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {visibleCount < displayedComments.length && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setVisibleCount((prev) => prev + 12);
                }}
                className="rounded-lg border border-white/15 bg-[#15131F] px-6 py-2.5 text-xs font-semibold text-[#F7F8FA] hover:border-[#7A5CFF]/50 transition-colors"
              >
                Load More Comments ({displayedComments.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 15. TRUST AND PLATFORM BENEFITS */}
      <section id="trust" className="border-t border-white/[0.06] bg-[#0D0C14]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
              Platform Principles
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F7F8FA] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Built for Discovery. Designed for Confidence.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Compass,
                title: 'Unified App Discovery',
                desc: 'Productivity, AI, creative suites, major games, and Web3 tools organized in a single calm interface.',
              },
              {
                icon: ExternalLink,
                title: 'Official Destinations',
                desc: 'Every application card connects directly to verified publisher websites or official Play Store listings—never wrapped installers.',
              },
              {
                icon: Layers,
                title: 'Clear Application Metadata',
                desc: 'Inspect developer names, version numbers, supported platforms, and real screenshots before visiting.',
              },
              {
                icon: ShieldCheck,
                title: 'Transparent Listings',
                desc: 'Clear distinctions between curated categories, platform capabilities, and financial risk notices.',
              },
              {
                icon: Code2,
                title: 'Developer Opportunities',
                desc: 'Independent teams and major publishers can submit official release links and track listing engagement.',
              },
              {
                icon: HeartHandshake,
                title: 'Community Initiatives',
                desc: 'Seasonal programs like the Christmas Community Grant and Outreach campaign connect technology with real-world care.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/[0.07] bg-[#15131F]/60 p-6"
                >
                  <Icon className="h-5 w-5 text-[#7A5CFF]" />
                  <h3 className="mt-4 font-display text-base font-semibold text-[#F7F8FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A7ADB8]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 16. DEVELOPER PORTAL */}
      <section id="developers" className="border-t border-white/[0.08] bg-[#0A0A0E]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
                Qubora For Creators
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F7F8FA] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Your Apps Deserve to Be Discovered.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A7ADB8] sm:text-base">
                Bring your digital products to Qubora and connect with a growing community of users looking for their next favorite application.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-[#A7ADB8]">
                <li className="flex items-center gap-2.5">
                  <Upload className="h-4 w-4 text-[#7A5CFF]" />
                  <span>Direct app submission with official store &amp; web links</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <RefreshCw className="h-4 w-4 text-[#7A5CFF]" />
                  <span>Release notes, changelog management &amp; platform tags</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <BarChart3 className="h-4 w-4 text-[#7A5CFF]" />
                  <span>Clean discovery analytics across categories and search</span>
                </li>
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playModalOpen();
                    setDevAppSubmitted(false);
                    setShowDevModal(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7A5CFF] px-6 py-3 text-sm font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE] transition-colors"
                >
                  <span>Become a Developer</span>
                </button>
              </div>
            </div>

            {/* Interactive Developer Dashboard Preview */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#15131F] shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#100F18] px-5 py-3.5">
                  <span className="text-xs font-semibold text-[#F7F8FA]">
                    Developer Console Preview
                  </span>
                  <div className="flex items-center gap-1 rounded-lg bg-[#0A0A0E] p-1">
                    {(['overview', 'releases', 'onboarding'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => {
                          audioEngine.playClick();
                          setDevTab(tab);
                        }}
                        className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors ${
                          devTab === tab
                            ? 'bg-[#7A5CFF] text-[#F7F8FA]'
                            : 'text-[#A7ADB8] hover:text-[#F7F8FA]'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  {devTab === 'overview' && (
                    <div>
                      <div className="grid grid-cols-3 gap-4">
                        {[
                          { label: 'Listing Views (30d)', value: '142,890' },
                          { label: 'Official Link Clicks', value: '38,410' },
                          { label: 'Average Rating', value: '4.8 / 5.0' },
                        ].map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-white/[0.07] bg-[#0A0A0E]/80 p-4"
                          >
                            <span className="block text-[11px] text-[#A7ADB8]">{m.label}</span>
                            <span className="mt-1.5 block font-display text-lg font-bold text-[#F7F8FA] tabular-nums sm:text-xl">
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>
                      {/* Subtle CSS Bar Preview */}
                      <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#0A0A0E]/60 p-4">
                        <div className="flex items-center justify-between text-xs text-[#A7ADB8] mb-3">
                          <span>Illustrative Weekly Discovery Traffic</span>
                          <span>Productivity Category</span>
                        </div>
                        <div className="flex h-24 items-end gap-2">
                          {[38, 52, 46, 68, 74, 62, 88, 94, 79, 85, 92, 100].map((h, i) => (
                            <div
                              key={i}
                              className="flex-1 rounded-t bg-gradient-to-t from-[#7A5CFF]/40 to-[#7A5CFF]"
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {devTab === 'releases' && (
                    <div className="divide-y divide-white/[0.06]">
                      {[
                        { ver: 'v2.4.0', platform: 'Android · iOS · Web', date: 'Nov 18, 2026', note: 'Performance & dark surface contrast update' },
                        { ver: 'v2.3.2', platform: 'macOS · Windows', date: 'Oct 29, 2026', note: 'Keyboard navigation & offline sync stability' },
                        { ver: 'v2.3.0', platform: 'All Platforms', date: 'Oct 04, 2026', note: 'Initial Qubora directory listing verification' },
                      ].map((rel) => (
                        <div key={rel.ver} className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                          <div>
                            <p className="text-sm font-semibold text-[#F7F8FA] tabular-nums">
                              {rel.ver} <span className="text-xs font-normal text-[#A7ADB8]">· {rel.platform}</span>
                            </p>
                            <p className="mt-0.5 text-xs text-[#A7ADB8]">{rel.note}</p>
                          </div>
                          <span className="text-xs text-[#A7ADB8] shrink-0">{rel.date}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {devTab === 'onboarding' && (
                    <div className="space-y-3 text-sm text-[#A7ADB8]">
                      <p className="text-[#F7F8FA] font-semibold">Publisher Verification Checklist</p>
                      <p>1. Submit your official domain and verified Google Play / App Store link.</p>
                      <p>2. Provide authentic icon assets, screenshots, and release notes.</p>
                      <p>3. Publish transparently across desktop, mobile, and Web3 categories.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 17. NEWSLETTER */}
      <section className="border-t border-white/[0.08] bg-[#0D0C14]">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
            Updates &amp; Releases
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F7F8FA]">
            Stay Connected With Qubora.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A7ADB8]">
            Discover new apps, explore featured releases, follow community initiatives and stay up to date with Qubora.
          </p>

          {newsletterSuccess ? (
            <div className="mx-auto mt-7 flex max-w-md items-center justify-center gap-2.5 rounded-xl border border-[#7A5CFF]/40 bg-[#7A5CFF]/15 px-5 py-4 text-sm font-medium text-[#F7F8FA]">
              <CheckCircle2 className="h-5 w-5 text-[#7A5CFF] shrink-0" />
              <span>You&apos;re subscribed to Qubora updates.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
              noValidate
            >
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A7ADB8]" />
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for Qubora newsletter"
                  className="w-full rounded-lg border border-white/10 bg-[#15131F] py-3 pl-10 pr-4 text-sm text-[#F7F8FA] placeholder-[#A7ADB8]/65 focus:border-[#7A5CFF] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#7A5CFF] px-6 py-3 text-sm font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE] transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
          {newsletterError && (
            <p className="mt-2 text-xs text-rose-400">{newsletterError}</p>
          )}
        </div>
      </section>

      {/* 18. FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#0A0A0E]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
            <div className="col-span-2 md:col-span-2">
              <QuboraLogo size={30} showWordmark />
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#A7ADB8]">
                Discover. Download. Enjoy. A unified digital marketplace for applications, flagship games, Web3 tools, and seasonal community outreach.
              </p>
              <div className="mt-5 flex items-center gap-3">
                {[
                  { label: 'X', href: 'https://x.com/', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                  { label: 'GitHub', href: 'https://github.com/', path: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' },
                  { label: 'YouTube', href: 'https://youtube.com/', path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#15131F] text-[#A7ADB8] hover:border-[#7A5CFF]/50 hover:text-[#F7F8FA] transition-colors"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F8FA]">
                Discover
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#A7ADB8]">
                <li><button type="button" onClick={() => onNavigate('apps')} className="hover:text-[#F7F8FA]">Apps</button></li>
                <li><button type="button" onClick={() => onNavigate('games')} className="hover:text-[#F7F8FA]">Games</button></li>
                <li><button type="button" onClick={() => onNavigate('crypto')} className="hover:text-[#F7F8FA]">Crypto</button></li>
                <li><button type="button" onClick={() => onNavigate('categories')} className="hover:text-[#F7F8FA]">Categories</button></li>
                <li><button type="button" onClick={() => onNavigate('apps')} className="hover:text-[#F7F8FA]">Trending</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F8FA]">
                Community
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#A7ADB8]">
                <li><button type="button" onClick={() => onNavigate('grant')} className="hover:text-[#F7F8FA]">Christmas Grant</button></li>
                <li><button type="button" onClick={() => onNavigate('charity')} className="hover:text-[#F7F8FA]">Charity</button></li>
                <li><button type="button" onClick={() => onNavigate('community')} className="hover:text-[#F7F8FA]">Community</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F8FA]">
                Developers
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#A7ADB8]">
                <li><button type="button" onClick={() => onNavigate('developers')} className="hover:text-[#F7F8FA]">Developer Portal</button></li>
                <li><button type="button" onClick={() => { setDevAppSubmitted(false); setShowDevModal(true); }} className="hover:text-[#F7F8FA]">Submit an App</button></li>
              </ul>

              <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F8FA]">
                Company
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#A7ADB8]">
                <li><button type="button" onClick={() => setLegalModal({ title: 'About Qubora', body: 'Qubora is a unified digital discovery platform connecting people directly to verified official websites and store releases across productivity, AI, design, gaming, and Web3.' })} className="hover:text-[#F7F8FA]">About</button></li>
                <li><button type="button" onClick={() => setLegalModal({ title: 'Contact Qubora', body: 'General & Publisher Inquiries: hello@qubora.example · Holiday Outreach: outreach@qubora.example' })} className="hover:text-[#F7F8FA]">Contact</button></li>
                <li><button type="button" onClick={() => setLegalModal({ title: 'Support Center', body: 'Qubora links directly to official publisher support portals. For directory corrections or broken link reports, contact support@qubora.example.' })} className="hover:text-[#F7F8FA]">Support</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F8FA]">
                Legal
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#A7ADB8]">
                <li><button type="button" onClick={() => setLegalModal({ title: 'Privacy Notice', body: 'In this preview, form submissions, community comments, and session states stay strictly inside your browser with zero third-party ad tracking.' })} className="hover:text-[#F7F8FA]">Privacy</button></li>
                <li><button type="button" onClick={() => setLegalModal({ title: 'Terms of Use', body: 'Qubora provides informational discovery links to official publishers. All third-party trademarks, icons, and software belong to their respective owners.' })} className="hover:text-[#F7F8FA]">Terms</button></li>
                <li><button type="button" onClick={() => setLegalModal({ title: 'App Guidelines', body: 'Listed applications must link to an authentic publisher domain or official app store listing, clearly state supported platforms, and provide transparent disclosures.' })} className="hover:text-[#F7F8FA]">App Guidelines</button></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-[#A7ADB8] sm:flex-row">
            <p>© 2026 Qubora. All third-party app trademarks belong to their respective publishers.</p>
            <p>Discover. Download. Enjoy.</p>
          </div>
        </div>
      </footer>

      {/* Developer Onboarding / Submit App Modal */}
      {showDevModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Become a Qubora Developer"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#15131F] p-6 sm:p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowDevModal(false)}
              className="absolute right-4 top-4 rounded-lg p-2 text-[#A7ADB8] hover:bg-white/10 hover:text-[#F7F8FA]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {devAppSubmitted ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#7A5CFF]" />
                <h3 className="mt-4 font-display text-xl font-bold text-[#F7F8FA]">
                  Developer Submission Received
                </h3>
                <p className="mt-2 text-sm text-[#A7ADB8]">
                  <strong className="text-[#F7F8FA]">{devAppName}</strong> by {devStudioName} has been queued for listing verification in this preview.
                </p>
                <button
                  type="button"
                  onClick={() => setShowDevModal(false)}
                  className="mt-6 rounded-lg bg-[#7A5CFF] px-5 py-2.5 text-xs font-semibold text-[#F7F8FA]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleDevSubmit}>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
                  Developer Portal
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#F7F8FA]">
                  Submit Your Application
                </h3>
                <div className="mt-5 space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-[#A7ADB8] mb-1">Publisher / Studio Name</label>
                    <input
                      type="text"
                      required
                      value={devStudioName}
                      onChange={(e) => setDevStudioName(e.target.value)}
                      placeholder="Northstar Labs"
                      className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#A7ADB8] mb-1">Application Name</label>
                    <input
                      type="text"
                      required
                      value={devAppName}
                      onChange={(e) => setDevAppName(e.target.value)}
                      placeholder="FocusFlow"
                      className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#A7ADB8] mb-1">Official Website or Play Store URL</label>
                    <input
                      type="url"
                      required
                      value={devAppUrl}
                      onChange={(e) => setDevAppUrl(e.target.value)}
                      placeholder="https://example.com"
                      className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#A7ADB8] mb-1">Developer Contact Email</label>
                    <input
                      type="email"
                      required
                      value={devEmail}
                      onChange={(e) => setDevEmail(e.target.value)}
                      placeholder="team@example.com"
                      className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-6 w-full rounded-lg bg-[#7A5CFF] py-2.5 text-sm font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE]"
                >
                  Submit Application Listing
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Legal / Info Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#15131F] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="absolute right-4 top-4 rounded-lg p-2 text-[#A7ADB8] hover:bg-white/10 hover:text-[#F7F8FA]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-display text-lg font-bold text-[#F7F8FA]">{legalModal.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A7ADB8]">{legalModal.body}</p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-lg bg-[#7A5CFF] px-4 py-2 text-xs font-semibold text-[#F7F8FA]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
