import React, { useState, useEffect, useRef } from 'react';
import {
  Gift,
  Calendar,
  CheckCircle2,
  ChevronDown,
  HeartHandshake,
  Utensils,
  ShoppingBasket,
  Package,
  Home,
  Users,
  ArrowRight,
  X,
  Mail,
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface HolidayCampaignsProps {
  onOpenGrantModal: () => void;
  hasSubmittedGrant: boolean;
}

const GRANT_FAQS = [
  {
    q: 'Who can apply for the $1,000 Qubora Christmas Community Grant?',
    a: 'Individuals and families aged 18 or older across supported regions can submit an application describing how seasonal support would assist their household during the holidays.',
  },
  {
    q: 'Are there any application fees, referrals, or unlocking charges?',
    a: 'Never. Qubora never charges processing fees, referral tasks, or payment unlocking requirements. Any site requesting payment to release a grant is fraudulent.',
  },
  {
    q: 'How are submitted applications reviewed?',
    a: 'Applications submitted before December 24, 2026 are reviewed sequentially by our community initiative team. Submitted entries are distinct from approved award confirmations.',
  },
  {
    q: 'Is sensitive banking information collected in this preview?',
    a: 'No. This interactive experience collects only basic contact details and your story for the demonstration workflow—never card numbers or banking credentials.',
  },
];

const OUTREACH_PILLARS = [
  {
    title: 'Food Support',
    share: 28,
    budget: '$3,486,000',
    desc: 'Warm seasonal meals and community kitchen staples distributed via local partners.',
    icon: Utensils,
  },
  {
    title: 'Essential Groceries',
    share: 24,
    budget: '$2,988,000',
    desc: 'Weekly pantry boxes stocked with fresh produce, grains, and household basics.',
    icon: ShoppingBasket,
  },
  {
    title: 'Family Care Packages',
    share: 18,
    budget: '$2,241,000',
    desc: 'Winter warmth kits, hygiene supplies, and children’s seasonal essentials.',
    icon: Package,
  },
  {
    title: 'Christmas Assistance',
    share: 12,
    budget: '$1,494,000',
    desc: 'Direct seasonal relief helping families cover December household pressures.',
    icon: Gift,
  },
  {
    title: 'Community Outreach',
    share: 10,
    budget: '$1,245,000',
    desc: 'Neighborhood drop-off drives coordinated with local civic volunteers.',
    icon: Users,
  },
  {
    title: 'Vulnerable Households',
    share: 8,
    budget: '$996,000',
    desc: 'Targeted winter utility and home-care support for seniors and single parents.',
    icon: Home,
  },
];

const CAMPAIGN_UPDATES = [
  {
    date: 'November 28, 2026',
    title: 'Regional Logistics & Pantry Coordination Underway',
    summary:
      'Outreach coordinators have mapped initial grocery distribution hubs and volunteer intake schedules ahead of December.',
  },
  {
    date: 'November 21, 2026',
    title: '2026 Holiday Budget Allocation Published',
    summary:
      'All six focus areas for the $12,450,000 planned outreach goal are publicly outlined with transparent program categories.',
  },
  {
    date: 'November 14, 2026',
    title: 'Qubora Christmas Community Grant Opens',
    summary:
      'Community applications are open through December 24, 2026 with a simple three-step submission flow.',
  },
];

export const HolidayCampaigns: React.FC<HolidayCampaignsProps> = ({
  onOpenGrantModal,
  hasSubmittedGrant,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showInitiativeModal, setShowInitiativeModal] = useState(false);
  const [showVolunteerModal, setShowVolunteerModal] = useState(false);
  const [volunteerSent, setVolunteerSent] = useState(false);
  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volCity, setVolCity] = useState('');
  const [volArea, setVolArea] = useState('Food & Grocery Distribution');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Subtle ambient snowfall canvas respecting prefers-reduced-motion
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const flakes = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.6,
      speedY: Math.random() * 0.45 + 0.2,
      drift: Math.random() * 0.3 - 0.15,
      alpha: Math.random() * 0.4 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const f of flakes) {
        f.y += f.speedY;
        f.x += f.drift;
        if (f.y > canvas.height) {
          f.y = -4;
          f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width) f.x = 0;
        if (f.x < 0) f.x = canvas.width;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 248, 250, ${f.alpha})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volName.trim() || !volEmail.includes('@')) return;
    audioEngine.playSuccess();
    setVolunteerSent(true);
  };

  return (
    <>
      {/* 12. CHRISTMAS COMMUNITY GRANT */}
      <section
        id="grant"
        className="relative overflow-hidden border-t border-white/[0.08] bg-[#0A0A0E]"
      >
        {/* Subtle Snow Canvas */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          {/* Top Campaign Showcase Card */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#15131F]/80 shadow-2xl">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Visual Reference Column */}
              <div className="relative min-h-[280px] lg:col-span-6">
                <img
                  src="./assets/aistudio/grantReference_032d3ec7.jpg"
                  alt="Qubora Christmas Community Grant festive showcase with dark gift boxes and purple ribbons"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15131F] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#15131F]" />
              </div>

              {/* Campaign Details & Primary CTA */}
              <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6 lg:p-12">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#7A5CFF]">
                  Qubora Christmas Community Grant
                </p>

                <h2
                  className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
                  style={{ textWrap: 'balance' }}
                >
                  <span className="metallic-text">$1,000 Christmas </span>
                  <span className="text-[#7A5CFF]">Community Grant</span>
                </h2>

                <p className="mt-3 font-editorial text-xl italic text-[#F7F8FA]/90 sm:text-2xl">
                  Making the holidays a little brighter.
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#A7ADB8] sm:text-base">
                  Christmas should be a time of hope, generosity and community. Through the Qubora Christmas Community Grant, we&apos;re creating an opportunity to support individuals and families during the holiday season.
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#F7F8FA]/85">
                  This holiday season, we&apos;re giving back through a community initiative focused on helping people make the most of Christmas.
                </p>

                {/* Clear Campaign Metadata (No Pill Clutter) */}
                <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/[0.08] py-4 text-xs sm:grid-cols-3">
                  <div>
                    <span className="block text-[#A7ADB8]">Grant Amount</span>
                    <span className="mt-1 block font-display text-base font-bold text-[#F7F8FA] tabular-nums">
                      $1,000 USD
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#A7ADB8]">Application Deadline</span>
                    <span className="mt-1 block font-display text-base font-bold text-[#F7F8FA]">
                      Dec 24, 2026
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="block text-[#A7ADB8]">Application Fee</span>
                    <span className="mt-1 block font-display text-base font-bold text-[#F7F8FA]">
                      None ($0)
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playModalOpen();
                      onOpenGrantModal();
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#7A5CFF] px-6 py-3 text-sm font-semibold text-[#F7F8FA] shadow-lg shadow-[#7A5CFF]/25 hover:bg-[#6A4AEE] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5CFF]"
                  >
                    <Gift className="h-4 w-4" />
                    <span>{hasSubmittedGrant ? 'View Application Status' : 'Apply for the Grant'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <span className="text-xs text-[#A7ADB8]">
                    3-step application · Interactive preview experience
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Eligibility, 3 Steps, and FAQ */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Eligibility & Steps */}
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-2xl border border-white/[0.08] bg-[#15131F]/60 p-6">
                <h3 className="font-display text-lg font-semibold text-[#F7F8FA]">
                  Eligibility &amp; Application Steps
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7ADB8]">
                  Open to individuals and households aged 18+ worldwide. One submission per person or household. No fees, referrals, or social sharing tasks required.
                </p>

                <ol className="mt-5 space-y-4">
                  {[
                    {
                      step: '01',
                      title: 'Share Your Details',
                      detail: 'Provide your full name, contact email address, and country of residence.',
                    },
                    {
                      step: '02',
                      title: 'Tell Us Your Holiday Goal',
                      detail: 'Explain how the $1,000 seasonal grant would support you or your family this Christmas.',
                    },
                    {
                      step: '03',
                      title: 'Review & Submit',
                      detail: 'Verify your entry and receive a distinct submission confirmation reference.',
                    },
                  ].map((item) => (
                    <li key={item.step} className="flex items-start gap-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#7A5CFF]/40 bg-[#7A5CFF]/15 text-xs font-bold text-[#F7F8FA] tabular-nums">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#F7F8FA]">{item.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#A7ADB8]">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right: FAQ Accordion */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#15131F]/60 p-6 lg:col-span-6">
              <h3 className="font-display text-lg font-semibold text-[#F7F8FA]">
                Grant Questions &amp; Transparency
              </h3>
              <div className="mt-4 divide-y divide-white/[0.07]">
                {GRANT_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.q} className="py-3.5 first:pt-1 last:pb-0">
                      <button
                        type="button"
                        onClick={() => {
                          audioEngine.playClick();
                          setOpenFaqIdx(isOpen ? null : idx);
                        }}
                        className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium text-[#F7F8FA] hover:text-[#7A5CFF] transition-colors"
                        aria-expanded={isOpen}
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#A7ADB8] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#7A5CFF]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-xs leading-relaxed text-[#A7ADB8]">{faq.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. CHRISTMAS COMMUNITY OUTREACH (CHARITY CAMPAIGN) */}
      <section
        id="charity"
        className="relative border-t border-white/[0.08] bg-gradient-to-b from-[#0E0D17] to-[#0A0A0E]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#7A5CFF]">
                Christmas Community Outreach
              </p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F7F8FA] sm:text-4xl lg:text-5xl lg:leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Giving Back. Sharing Hope.{' '}
                <span className="font-editorial italic font-medium text-[#D6D9E0]">
                  Making Christmas Brighter.
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A7ADB8] sm:text-base">
                This Christmas, Qubora is extending its community support beyond the digital world. Our holiday outreach initiative is focused on helping people and families who may be struggling during the festive season, through essential supplies, food assistance and community support.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playModalOpen();
                    setShowInitiativeModal(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7A5CFF] px-5 py-3 text-sm font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE] transition-colors whitespace-nowrap"
                >
                  <HeartHandshake className="h-4 w-4" />
                  <span>Learn About Our Initiative</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playModalOpen();
                    setVolunteerSent(false);
                    setShowVolunteerModal(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#15131F] px-5 py-3 text-sm font-semibold text-[#F7F8FA] hover:border-[#7A5CFF]/50 transition-colors whitespace-nowrap"
                >
                  <span>Volunteer With Us</span>
                </button>
              </div>
            </div>

            {/* Prominent Campaign Budget / Goal Visualization */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#15131F] p-6 sm:p-8 shadow-xl">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#A7ADB8]">
                  Qubora Christmas Community Outreach
                </p>
                <p className="mt-3 font-display text-4xl font-extrabold tracking-tight metallic-text tabular-nums sm:text-5xl">
                  $12,450,000
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#A7ADB8]">
                  Planned 2026 Holiday Fundraising Goal &amp; Illustrative Outreach Program Budget across six core community assistance pillars.
                </p>

                {/* Allocation Bar Visualization */}
                <div className="mt-6">
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#0A0A0E]">
                    <div className="bg-[#7A5CFF]" style={{ width: '28%' }} title="Food Support 28%" />
                    <div className="bg-[#9A82FF]" style={{ width: '24%' }} title="Essential Groceries 24%" />
                    <div className="bg-[#C2B4FF]" style={{ width: '18%' }} title="Family Care Packages 18%" />
                    <div className="bg-[#A7ADB8]" style={{ width: '12%' }} title="Christmas Assistance 12%" />
                    <div className="bg-[#6E7685]" style={{ width: '10%' }} title="Community Outreach 10%" />
                    <div className="bg-[#484D59]" style={{ width: '8%' }} title="Vulnerable Households 8%" />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#A7ADB8]">
                    <span>100% Planned Program Allocation</span>
                    <span>Illustrative Goal Breakdown</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 6 Outreach Focus Areas */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OUTREACH_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#15131F]/65 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0A0A0E] text-[#7A5CFF]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold text-[#A7ADB8] tabular-nums">
                      {pillar.share}% · {pillar.budget}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#F7F8FA]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A7ADB8]">{pillar.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Campaign Updates & Operational Transparency */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/[0.08] bg-[#15131F]/50 p-6 lg:col-span-5">
              <h3 className="font-display text-lg font-semibold text-[#F7F8FA]">
                How the Initiative Operates
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A7ADB8]">
                Qubora partners conceptually with neighborhood pantries, community volunteer coordinators, and family support centers so seasonal resources reach vulnerable households directly—focusing on nutrition, winter warmth, and practical holiday relief.
              </p>
              <div className="mt-5 border-t border-white/[0.07] pt-4 text-xs text-[#A7ADB8] space-y-1.5">
                <p>Outreach Contact: outreach@qubora.example</p>
                <p>Volunteer Coordination: December 1 – December 28, 2026</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#15131F]/50 p-6 lg:col-span-7">
              <h3 className="font-display text-lg font-semibold text-[#F7F8FA]">
                Campaign Updates
              </h3>
              <div className="mt-4 divide-y divide-white/[0.06]">
                {CAMPAIGN_UPDATES.map((upd) => (
                  <div key={upd.title} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center gap-2 text-xs text-[#7A5CFF]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{upd.date}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#F7F8FA]">{upd.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A7ADB8]">{upd.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learn About Initiative Modal */}
      {showInitiativeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="About Qubora Christmas Community Outreach"
        >
          <div className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#15131F] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowInitiativeModal(false)}
              className="absolute right-4 top-4 rounded-lg p-2 text-[#A7ADB8] hover:bg-white/10 hover:text-[#F7F8FA]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
              Initiative Brief
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#F7F8FA]">
              Qubora Christmas Community Outreach
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#A7ADB8]">
              <p>
                <strong className="text-[#F7F8FA]">Who it aims to support:</strong> Families experiencing seasonal financial strain, elderly residents needing winter grocery deliveries, and households seeking basic holiday supplies.
              </p>
              <p>
                <strong className="text-[#F7F8FA]">What assistance is provided:</strong> Essential grocery boxes, hot meal distributions, family care packages, and winter community support coordinated locally.
              </p>
              <p>
                <strong className="text-[#F7F8FA]">Budget transparency:</strong> The $12,450,000 figure represents the illustrative 2026 holiday fundraising goal and planned program allocation across six outreach categories.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowInitiativeModal(false)}
                className="rounded-lg bg-[#7A5CFF] px-5 py-2.5 text-xs font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE]"
              >
                Close Brief
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Volunteer With Us Modal */}
      {showVolunteerModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Volunteer for Christmas Community Outreach"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#15131F] p-6 sm:p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowVolunteerModal(false)}
              className="absolute right-4 top-4 rounded-lg p-2 text-[#A7ADB8] hover:bg-white/10 hover:text-[#F7F8FA]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {volunteerSent ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#7A5CFF]" />
                <h3 className="mt-4 font-display text-xl font-bold text-[#F7F8FA]">
                  Volunteer Interest Recorded
                </h3>
                <p className="mt-2 text-sm text-[#A7ADB8]">
                  Thank you, {volName}. Regional outreach coordinators will reach out to{' '}
                  <span className="text-[#F7F8FA]">{volEmail}</span> with December scheduling options.
                </p>
                <button
                  type="button"
                  onClick={() => setShowVolunteerModal(false)}
                  className="mt-6 rounded-lg bg-[#7A5CFF] px-5 py-2.5 text-xs font-semibold text-[#F7F8FA]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleVolunteerSubmit}>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
                  Community Volunteers
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#F7F8FA]">
                  Volunteer With Us
                </h3>
                <p className="mt-1.5 text-xs text-[#A7ADB8]">
                  Register your availability to assist with food drives and family care packages.
                </p>

                <div className="mt-5 space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-[#A7ADB8] mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={volName}
                      onChange={(e) => setVolName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#A7ADB8] mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A7ADB8]" />
                      <input
                        type="email"
                        required
                        value={volEmail}
                        onChange={(e) => setVolEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] py-2.5 pl-9 pr-3.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#A7ADB8] mb-1">City / Region</label>
                    <input
                      type="text"
                      required
                      value={volCity}
                      onChange={(e) => setVolCity(e.target.value)}
                      placeholder="Toronto, London, Austin..."
                      className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#A7ADB8] mb-1">Focus Area</label>
                    <select
                      value={volArea}
                      onChange={(e) => setVolArea(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                    >
                      <option>Food &amp; Grocery Distribution</option>
                      <option>Family Care Package Assembly</option>
                      <option>Local Logistics &amp; Delivery</option>
                      <option>Community Outreach Coordination</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full rounded-lg bg-[#7A5CFF] py-2.5 text-sm font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE] transition-colors"
                >
                  Submit Volunteer Form
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
