import React, { useState, useMemo, useEffect } from 'react';
import {
  X,
  Star,
  ExternalLink,
  Search,
  CheckCircle2,
  Award,
  Clock,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { ALL_MARKETPLACE_ITEMS, MarketplaceItem } from '../data/catalog';
import { AppIcon, ScreenshotImage } from './AppImage';
import { QuboraLogo } from './BrandMark';
import { audioEngine } from '../utils/audio';

/* 1. APP / GAME / CRYPTO DETAIL MODAL */
interface AppDetailModalProps {
  item: MarketplaceItem | null;
  onClose: () => void;
}

export const AppDetailModal: React.FC<AppDetailModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} details`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#15131F] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-[#A7ADB8] hover:bg-white/10 hover:text-[#F7F8FA]"
          aria-label="Close details"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <AppIcon
            src={item.icon}
            name={item.name}
            type={item.type}
            accentColor={item.accentColor}
            sizeClass="w-20 h-20"
            roundedClass="rounded-2xl"
          />
          <div className="min-w-0 flex-1 pr-6">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#7A5CFF]">
              {item.category}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F7F8FA]">
              {item.name}
            </h2>
            <p className="text-sm text-[#A7ADB8]">{item.developer}</p>
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl border border-white/[0.08] bg-[#0A0A0E]/80 p-4 text-xs">
          <div>
            <span className="block text-[#A7ADB8]">Rating</span>
            <span className="mt-1 inline-flex items-center gap-1 font-display text-sm font-bold text-[#F7F8FA] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#7A5CFF] text-[#7A5CFF]" />
              {item.rating.toFixed(1)} ({item.reviewsCount})
            </span>
          </div>
          <div>
            <span className="block text-[#A7ADB8]">Version</span>
            <span className="mt-1 block font-display text-sm font-bold text-[#F7F8FA] tabular-nums">
              v{item.version}
            </span>
          </div>
          <div>
            <span className="block text-[#A7ADB8]">Updated</span>
            <span className="mt-1 block font-display text-sm font-bold text-[#F7F8FA] tabular-nums">
              {item.releaseDate}
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A7ADB8]">
            Overview
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#F7F8FA]/90">
            {item.description}
          </p>
        </div>

        {/* Play Store Screenshots */}
        {item.screenshots.length > 0 && (
          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A7ADB8]">
              Play Store Previews
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {item.screenshots.map((shot, idx) => (
                <div
                  key={shot}
                  className="aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0E]"
                >
                  <ScreenshotImage
                    src={shot}
                    alt={`${item.name} screenshot ${idx + 1}`}
                    title={item.name}
                    accentColor={item.accentColor}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Platforms */}
        <div className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A7ADB8]">
            Available Platforms
          </h3>
          <p className="mt-1.5 text-sm text-[#F7F8FA]">
            {item.platforms.join(' · ')}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
          <a
            href={item.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => audioEngine.playClick()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#7A5CFF] px-5 py-2.5 text-sm font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE] transition-colors"
          >
            <span>Open Official Website</span>
            <ExternalLink className="h-4 w-4" />
          </a>

          {item.playStoreUrl && (
            <a
              href={item.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => audioEngine.playClick()}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0A0A0E] px-4 py-2.5 text-sm font-semibold text-[#F7F8FA] hover:border-[#7A5CFF]/50 transition-colors"
            >
              <Smartphone className="h-4 w-4 text-[#A7ADB8]" />
              <span>View on Google Play</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

/* 2. GRANT APPLICATION MULTI-STEP MODAL */
export interface GrantSubmission {
  referenceId: string;
  fullName: string;
  email: string;
  country: string;
  reason: string;
  submittedAt: string;
}

interface GrantApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingSubmission: GrantSubmission | null;
  onSubmitApplication: (data: GrantSubmission) => void;
}

const COUNTRIES = [
  'United States',
  'United Kingdom',
  'Canada',
  'Germany',
  'France',
  'Nigeria',
  'India',
  'Australia',
  'Brazil',
  'Japan',
  'South Africa',
  'Philippines',
  'Kenya',
  'Netherlands',
  'Singapore',
  'Spain',
  'Sweden',
  'Other Country',
];

export const GrantApplicationModal: React.FC<GrantApplicationModalProps> = ({
  isOpen,
  onClose,
  existingSubmission,
  onSubmitApplication,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('United States');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [statusPreviewMode, setStatusPreviewMode] = useState<'submitted' | 'approved'>('submitted');

  useEffect(() => {
    if (!isOpen) setError('');
  }, [isOpen]);

  if (!isOpen) return null;

  const validateStep1 = () => {
    if (!fullName.trim() || fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return false;
    }
    if (!email.trim() || !email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!country) {
      setError('Please select your country.');
      return false;
    }
    setError('');
    return true;
  };

  const validateStep2 = () => {
    if (reason.trim().length < 20) {
      setError('Please write at least 20 characters explaining how the Christmas grant would help.');
      return false;
    }
    setError('');
    return true;
  };

  const handleFinalSubmit = () => {
    audioEngine.playSuccess();
    const submission: GrantSubmission = {
      referenceId: `QBG-2026-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName: fullName.trim(),
      email: email.trim(),
      country,
      reason: reason.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setStatusPreviewMode('submitted');
    onSubmitApplication(submission);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Qubora Christmas Community Grant Application"
    >
      <div className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#15131F] p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-[#A7ADB8] hover:bg-white/10 hover:text-[#F7F8FA]"
          aria-label="Close application modal"
        >
          <X className="h-5 w-5" />
        </button>

        {existingSubmission ? (
          <div>
            {/* Distinct Status Preview Switcher (Submitted vs Approved Award) */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 pr-8">
              <span className="text-xs font-medium text-[#A7ADB8]">
                Confirmation View Mode
              </span>
              <div className="flex rounded-lg border border-white/10 bg-[#0A0A0E] p-1">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setStatusPreviewMode('submitted');
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    statusPreviewMode === 'submitted'
                      ? 'bg-[#7A5CFF] text-[#F7F8FA]'
                      : 'text-[#A7ADB8] hover:text-[#F7F8FA]'
                  }`}
                >
                  Submitted Status
                </button>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setStatusPreviewMode('approved');
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    statusPreviewMode === 'approved'
                      ? 'bg-[#7A5CFF] text-[#F7F8FA]'
                      : 'text-[#A7ADB8] hover:text-[#F7F8FA]'
                  }`}
                >
                  Preview Approved Award
                </button>
              </div>
            </div>

            {statusPreviewMode === 'submitted' ? (
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0A0A0E] text-[#A7ADB8]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#A7ADB8]">
                      Application Received · Under Review
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#F7F8FA]">
                      Grant Application Submitted
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#A7ADB8]">
                  Thank you, <strong className="text-[#F7F8FA]">{existingSubmission.fullName}</strong>. Your application has been recorded for review—it is <strong className="text-[#F7F8FA]">pending selection</strong> and is not an award approval.
                </p>

                <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#0A0A0E] p-4 text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#A7ADB8]">Reference ID</span>
                    <span className="font-mono font-semibold text-[#F7F8FA]">{existingSubmission.referenceId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A7ADB8]">Status</span>
                    <span className="font-semibold text-[#A7ADB8]">Submitted — Pending Review</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A7ADB8]">Submitted Date</span>
                    <span className="text-[#F7F8FA]">{existingSubmission.submittedAt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A7ADB8]">Applicant Email</span>
                    <span className="text-[#F7F8FA]">{existingSubmission.email}</span>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#A7ADB8]">
                  Demonstration notice: No fees, unlocking deposits, or banking details are required or collected.
                </p>
              </div>
            ) : (
              <div>
                <div className="rounded-2xl border border-[#7A5CFF]/50 bg-gradient-to-br from-[#1C1730] to-[#0A0A0E] p-6">
                  <div className="flex items-center justify-between">
                    <QuboraLogo size={26} showWordmark />
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5CFF]">
                      Simulated Award Preview
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#7A5CFF]/20 text-[#7A5CFF]">
                      <Award className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#A7ADB8]">
                        Approved Community Grant Confirmation
                      </p>
                      <h3 className="font-display text-2xl font-bold metallic-text">
                        $1,000 Christmas Grant Approved
                      </h3>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl border border-white/10 bg-black/40 p-4 text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-[#A7ADB8]">Recipient</span>
                      <span className="font-semibold text-[#F7F8FA]">{existingSubmission.fullName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A7ADB8]">Award Reference</span>
                      <span className="font-mono font-semibold text-[#7A5CFF]">{existingSubmission.referenceId}-AWD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A7ADB8]">Grant Value</span>
                      <span className="font-semibold text-[#F7F8FA] tabular-nums">$1,000.00 USD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A7ADB8]">Review Outcome</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#F7F8FA]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#7A5CFF]" />
                        Approved (Preview Template)
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#A7ADB8]">
                    This screen illustrates Qubora&apos;s distinct award confirmation experience for approved recipients. No financial details are collected in this web preview, and Qubora never charges unlocking or verification fees.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[#7A5CFF] px-5 py-2.5 text-xs font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE]"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A5CFF]">
              Qubora Christmas Community Grant
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F7F8FA]">
              $1,000 Grant Application
            </h3>

            {/* Animated Progress Indicator */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs text-[#A7ADB8] mb-2">
                <span>Step {step} of 3</span>
                <span>
                  {step === 1
                    ? 'Applicant Details'
                    : step === 2
                    ? 'Your Holiday Story'
                    : 'Review & Submit'}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0A0A0E]">
                <div
                  className="h-full rounded-full bg-[#7A5CFF] transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300">
                {error}
              </p>
            )}

            {step === 1 && (
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#A7ADB8] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jordan Taylor"
                    className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#A7ADB8] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@example.com"
                    className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#A7ADB8] mb-1.5">
                    Country
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (validateStep1()) {
                        audioEngine.playClick();
                        setStep(2);
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#7A5CFF] px-5 py-2.5 text-sm font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE]"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-[#F7F8FA] mb-2">
                    What would you use this Christmas grant for?
                  </label>
                  <textarea
                    rows={5}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Share how a $1,000 seasonal grant would help you or your household this Christmas (groceries, winter utilities, family essentials, gifts, or education)..."
                    className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] p-3.5 text-sm text-[#F7F8FA] placeholder-[#A7ADB8]/60 focus:border-[#7A5CFF] focus:outline-none"
                  />
                  <p className="mt-1.5 text-xs text-[#A7ADB8] tabular-nums">
                    {reason.trim().length} characters (minimum 20)
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      setStep(1);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A7ADB8] hover:text-[#F7F8FA]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (validateStep2()) {
                        audioEngine.playClick();
                        setStep(3);
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#7A5CFF] px-5 py-2.5 text-sm font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE]"
                  >
                    <span>Review Application</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-white/10 bg-[#0A0A0E] p-4 text-sm space-y-3">
                  <div>
                    <span className="block text-xs text-[#A7ADB8]">Full Name</span>
                    <span className="font-semibold text-[#F7F8FA]">{fullName}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#A7ADB8]">Email Address</span>
                    <span className="font-semibold text-[#F7F8FA]">{email}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#A7ADB8]">Country</span>
                    <span className="font-semibold text-[#F7F8FA]">{country}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#A7ADB8]">How the Grant Would Help</span>
                    <p className="mt-1 text-xs leading-relaxed text-[#F7F8FA]/90">{reason}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#A7ADB8]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#7A5CFF] mt-0.5" />
                  <p>
                    Interactive preview submission: no payment details are collected, and zero fees or referral actions exist.
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      setStep(2);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A7ADB8] hover:text-[#F7F8FA]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Edit Response</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#7A5CFF] px-6 py-2.5 text-sm font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE]"
                  >
                    <span>Submit Application</span>
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* 3. GLOBAL COMMAND SEARCH MODAL */
interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectItem: (item: MarketplaceItem) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectItem,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_MARKETPLACE_ITEMS.slice(0, 8);
    return ALL_MARKETPLACE_ITEMS.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.developer.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.tagline.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Global Qubora Search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#15131F] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#A7ADB8]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps, games, crypto wallets, or developers..."
            className="flex-1 bg-transparent text-sm text-[#F7F8FA] placeholder-[#A7ADB8]/65 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-xs text-[#A7ADB8] hover:bg-white/10 hover:text-[#F7F8FA]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#A7ADB8]">
              No matching apps, games, or Web3 platforms found.
            </p>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  audioEngine.playModalOpen();
                  onClose();
                  onSelectItem(item);
                }}
                className="flex w-full items-center gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-white/[0.06]"
              >
                <AppIcon
                  src={item.icon}
                  name={item.name}
                  type={item.type}
                  accentColor={item.accentColor}
                  sizeClass="w-10 h-10"
                  roundedClass="rounded-xl"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#F7F8FA]">{item.name}</p>
                  <p className="truncate text-xs text-[#A7ADB8]">
                    {item.category} · {item.developer}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#A7ADB8] tabular-nums">
                  ★ {item.rating.toFixed(1)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* 4. SIGN IN MODAL */
interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignIn: (user: { name: string; email: string }) => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({ isOpen, onClose, onSignIn }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) return;
    audioEngine.playSuccess();
    onSignIn({ name: name.trim(), email: email.trim() });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sign in to Qubora"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-2xl border border-white/15 bg-[#15131F] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-[#A7ADB8] hover:bg-white/10 hover:text-[#F7F8FA]"
          aria-label="Close sign in"
        >
          <X className="h-4 w-4" />
        </button>

        <QuboraLogo size={28} showWordmark />
        <h3 className="mt-4 font-display text-xl font-bold text-[#F7F8FA]">
          Sign in to Qubora
        </h3>
        <p className="mt-1 text-xs text-[#A7ADB8]">
          Personalize your community profile and comments in this preview.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-[#A7ADB8] mb-1">Display Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Morgan Reid"
              className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#A7ADB8] mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="morgan@example.com"
              className="w-full rounded-lg border border-white/10 bg-[#0A0A0E] px-3.5 py-2.5 text-sm text-[#F7F8FA] focus:border-[#7A5CFF] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-[#7A5CFF] py-2.5 text-sm font-semibold text-[#F7F8FA] hover:bg-[#6A4AEE]"
          >
            Continue to Qubora
          </button>
        </form>
      </div>
    </div>
  );
};
