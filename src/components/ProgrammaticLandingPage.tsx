import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  Scale,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import type { ProgrammaticLandingData } from '../data/programmaticPages';
import type { AppPageRoute } from '../utils/seoSchema';
import { BUSINESS_CONFIG } from '../config/business';
import {
  buildWhatsAppUrl,
  WEB3FORMS_ACCESS_KEY,
  type SubmittedCaseDetails,
} from '../types/caseDetails';

interface ProgrammaticLandingPageProps {
  data: ProgrammaticLandingData;
  initialUrl?: string;
  onNavigatePath: (href: string, prefillUrl?: string) => void;
  onNavigatePage: (page: AppPageRoute, targetHash?: string) => void;
}

export function ProgrammaticLandingPage({
  data,
  initialUrl = '',
  onNavigatePath,
  onNavigatePage,
}: ProgrammaticLandingPageProps) {
  const [urlInput, setUrlInput] = useState(initialUrl);
  const [issueInput, setIssueInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedCase, setSubmittedCase] = useState<SubmittedCaseDetails | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim() || !issueInput.trim() || !emailInput.trim()) return;

    setIsSubmitting(true);
    setSubmitError('');

    const generatedCaseId = `PW-${Math.floor(100000 + Math.random() * 900000)}`;
    const cleanName = nameInput.trim() || 'Not provided';
    const cleanEmail = emailInput.trim();
    const cleanUrl = urlInput.trim();
    const cleanIssue = issueInput.trim();

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New PostWipe Audit Request: ${data.defaultScopeLabel} (${generatedCaseId})`,
          from_name: 'PostWipe Audit Desk',
          replyto: cleanEmail,
          case_reference: generatedCaseId,
          service_type: data.serviceType,
          audit_scope: data.defaultScopeLabel,
          source_page: data.routePath,
          name: cleanName,
          email: cleanEmail,
          target_url: cleanUrl,
          context: cleanIssue,
          botcheck: '',
        }),
      });

      const resData = await response.json();
      if (response.status === 200 && resData.success) {
        setSubmittedCase({
          caseId: generatedCaseId,
          name: cleanName,
          email: cleanEmail,
          url: cleanUrl,
          company: data.defaultScopeLabel,
          context: cleanIssue,
        });
      } else {
        setSubmitError(
          resData.message ||
            'Submission could not be completed. Please try again or reach out directly via WhatsApp.'
        );
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error';
      setSubmitError(`${msg}. Please verify your connection or message us via WhatsApp.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeWhatsAppUrl = buildWhatsAppUrl(submittedCase);

  return (
    <main className="flex-1 bg-[#090D16] text-[#F8FAFC]">
      {/* Hero */}
      <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-20 bg-gradient-to-b from-[#090D16] via-[#0B0F19] to-[#090D16] pw-grid-bg border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
              {data.eyebrow}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] text-balance">
              {data.h1}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[68ch]">
              {data.heroSummary}
            </p>

            <ul className="space-y-2.5 text-sm text-slate-200 pt-1">
              {data.scopeBullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#landing-audit-form"
                className="pw-btn-primary inline-flex items-center justify-center gap-2 text-white font-bold text-sm px-6 py-3.5 rounded-xl border border-blue-500/40 cursor-pointer min-h-[44px]"
              >
                <span>Submit Link for Free Eligibility Review</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/audit-checker"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('audit-checker');
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors min-h-[44px]"
              >
                <span>Run Free Link &amp; Index Check</span>
              </a>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-200">Eligibility Rule:</strong> {data.ineligibleNote}{' '}
              <a
                href="/eligibility"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('eligibility');
                }}
                className="text-[#60A5FA] underline"
              >
                Read full Eligibility &amp; Ethics Policy
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 1. How It Works */}
      <section className="py-16 bg-[#0B0F19] border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
              01. PROCESS
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              How It Works
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {data.howItWorksIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="rounded-2xl bg-[#0F172A] border border-slate-800 p-6 space-y-3"
              >
                <div className="font-mono text-xs font-bold text-[#60A5FA]">
                  Step {step.stepNumber}
                </div>
                <h3 className="font-display text-lg font-extrabold text-white leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Escrow Protection & 3. Timeline */}
      <section className="py-16 bg-[#090D16] border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#60A5FA]">
              <Lock className="w-4 h-4" />
              <span>02. ESCROW PROTECTION</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">
              {data.escrowTitle}
            </h2>
            <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
              {data.escrowPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <a
                href="/escrow-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('escrow');
                }}
                className="text-xs font-mono font-bold text-[#60A5FA] underline"
              >
                Read full Refund &amp; Escrow.com Policy →
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#60A5FA]">
              <Clock className="w-4 h-4" />
              <span>03. REALISTIC TIMELINE</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">
              Typical Turnaround Windows
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">{data.timelineIntro}</p>

            <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl bg-[#090D16] overflow-hidden">
              {data.timelines.map((row) => (
                <div key={row.phase} className="p-4 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white">{row.phase}</span>
                    <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                      {row.window}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{row.notes}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ */}
      <section className="py-16 bg-[#0B0F19] border-b border-slate-800">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
              04. FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Common Questions About This Scope
            </h2>
          </div>

          <div className="space-y-3">
            {data.faqs.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl bg-[#0F172A] border border-slate-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer min-h-[48px]"
                  >
                    <span className="font-display text-base font-bold text-white">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#60A5FA] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Embedded Audit Request Form */}
      <section id="landing-audit-form" className="py-16 bg-[#090D16] border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
              05. FREE ELIGIBILITY AUDIT
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Request a Free Case Screening
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Submit the target URL and describe the factual or policy issue. We review your link{' '}
              {BUSINESS_CONFIG.auditTurnaround} at zero charge and let you know whether an Escrow.com
              engagement is viable.
            </p>

            <div className="rounded-xl bg-[#0F172A] border border-slate-800 p-5 space-y-3 text-xs text-slate-300">
              <div className="flex items-center gap-2 font-bold text-white">
                <Scale className="w-4 h-4 text-[#60A5FA]" />
                <span>Related Tools &amp; Policies</span>
              </div>
              <ul className="space-y-2">
                {data.relatedLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePath(link.href);
                      }}
                      className="text-[#60A5FA] hover:underline font-medium"
                    >
                      → {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-6 sm:p-8 shadow-xl">
              {submittedCase ? (
                <div className="space-y-4">
                  <div className="font-mono text-xs font-bold uppercase text-[#60A5FA]">
                    Submission Received · Ref {submittedCase.caseId}
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Audit Request Logged
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Thank you. Our team responds {BUSINESS_CONFIG.auditTurnaround} after evaluating
                    eligibility for your URL. For faster coordination, you can message us directly
                    with your reference ID below.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={activeWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pw-btn-primary inline-flex items-center gap-2 text-white font-bold text-sm px-5 py-3 rounded-xl"
                    >
                      <span>Open WhatsApp with Case Ref</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedCase(null)}
                      className="px-4 py-3 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
                    >
                      Submit Another Link
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAuditSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="landing-url"
                      className="block text-xs font-mono font-bold text-slate-300 mb-1.5"
                    >
                      1. Target URL *
                    </label>
                    <input
                      id="landing-url"
                      type="url"
                      required
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="https://www.reddit.com/r/... or article URL"
                      className="w-full px-4 py-3 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="landing-issue"
                      className="block text-xs font-mono font-bold text-slate-300 mb-1.5"
                    >
                      2. Policy Violation or Factual Issue *
                    </label>
                    <textarea
                      id="landing-issue"
                      required
                      rows={3}
                      value={issueInput}
                      onChange={(e) => setIssueInput(e.target.value)}
                      placeholder="Explain what policy rule or law applies (e.g., personal info, false statement of fact, impersonation, copyright)..."
                      className="w-full px-4 py-3 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="landing-email"
                        className="block text-xs font-mono font-bold text-slate-300 mb-1.5"
                      >
                        3. Work or Contact Email *
                      </label>
                      <input
                        id="landing-email"
                        type="email"
                        required
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="landing-name"
                        className="block text-xs font-mono font-bold text-slate-300 mb-1.5"
                      >
                        Your Name (Optional)
                      </label>
                      <input
                        id="landing-name"
                        type="text"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        placeholder="Name or company"
                        className="w-full px-4 py-3 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {submitError && (
                    <div className="flex items-start gap-2 rounded-xl bg-rose-950/50 border border-rose-500/40 p-3 text-xs text-rose-200">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="pw-btn-primary w-full inline-flex items-center justify-center gap-2 text-white font-bold text-sm px-6 py-3.5 rounded-xl border border-blue-500/40 cursor-pointer disabled:opacity-60 min-h-[46px]"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Link for Free Eligibility Audit'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] text-slate-400 leading-relaxed text-center">
                    No upfront fee charged. Quotes are issued in writing after screening via Escrow.com.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProgrammaticLandingPage;
