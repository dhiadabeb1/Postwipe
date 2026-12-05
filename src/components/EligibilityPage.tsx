import React from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Scale,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

interface EligibilityPageProps {
  onRequestAudit: () => void;
  onNavigateEscrow: () => void;
}

export function EligibilityPage({
  onRequestAudit,
  onNavigateEscrow,
}: EligibilityPageProps) {
  const acceptedCategories = [
    {
      title: 'Doxxing and Private Personal Information',
      detail:
        'Content exposing non-public residential addresses, personal phone numbers, government identification details, financial records, or private employee contact details.',
    },
    {
      title: 'Impersonation and Fraudulent Accounts',
      detail:
        'Posts or profiles posing as your company, an executive, or an employee in a deceptive or misleading way that breaches Reddit Rules.',
    },
    {
      title: 'Targeted Harassment and Threats',
      detail:
        'Coordinated harassment, threats, intimidation, or targeted abuse directed at named individuals or staff members.',
    },
    {
      title: 'Defamation and Actionable Falsehoods',
      detail:
        'Verifiably false statements of fact (not protected personal opinions) backed by documentation or legal basis for platform or statutory review.',
    },
    {
      title: 'Non-Consensual Content',
      detail:
        'Private images, confidential documents, or intimate media shared without consent.',
    },
    {
      title: 'Copyright and Trademark Infringement',
      detail:
        'Unauthorized reproduction of copyrighted material (DMCA) or unlawful trademark misuse creating consumer confusion.',
    },
  ];

  const declinedCategories = [
    {
      title: 'Truthful Customer Reviews and Experiences',
      detail:
        'Genuine dissatisfaction, pricing complaints, billing frustrations, or negative opinions from real customers or employees.',
    },
    {
      title: 'Legitimate Criticism and Public Commentary',
      detail:
        'Fair commentary, product comparisons, journalism, parody, or debate protected under platform speech norms or law.',
    },
    {
      title: 'Verified Regulatory or Consumer Warnings',
      detail:
        'Accurate summaries of public filings, recalls, regulatory actions, or verifiable disputes.',
    },
    {
      title: 'Coordinated Harassment or Silencing Attempts',
      detail:
        'Requests intended to silence whistleblowers, critics, or former staff raising lawful concerns without policy or legal violations.',
    },
  ];

  return (
    <main className="flex-1 bg-[#090D16] text-[#F8FAFC]">
      <section className="pt-14 pb-16 lg:pt-20 lg:pb-20 bg-gradient-to-b from-[#090D16] via-[#0B0F19] to-[#090D16] pw-grid-bg border-b border-slate-800">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
            Eligibility &amp; Ethics Policy
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] max-w-3xl">
            What Content PostWipe Accepts and What We Decline
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            We only submit removal requests for content that violates Reddit Content Policy or applicable law. We do not remove truthful customer reviews or legitimate criticism, and we decline those requests during our free initial review.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
            <span>Last updated: {BUSINESS_CONFIG.lastUpdatedDisplay}</span>
            <span aria-hidden="true">·</span>
            <span>Independent service; not affiliated with Reddit, Inc. or Google LLC</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0B0F19] border-b border-slate-800">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-blue-950/70 border border-blue-500/30 text-[#60A5FA] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-extrabold text-white">
                  Eligible Policy or Legal Issues
                </h2>
                <p className="text-xs text-slate-400">
                  Evaluated for Reddit official reporting and legal channels
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {acceptedCategories.map((item) => (
                <div key={item.title} className="space-y-1">
                  <h3 className="font-display text-sm font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#60A5FA] shrink-0" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-rose-950/60 border border-rose-500/30 text-rose-400 flex items-center justify-center shrink-0">
                <XCircle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-extrabold text-white">
                  Cases We Strictly Decline
                </h2>
                <p className="text-xs text-slate-400">
                  We refuse submissions targeting lawful feedback or opinion
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {declinedCategories.map((item) => (
                <div key={item.title} className="space-y-1">
                  <h3 className="font-display text-sm font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#090D16] border-b border-slate-800">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-9 space-y-4">
            <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-[#60A5FA]">
              <Scale className="w-4 h-4" />
              <span>Important Operational Boundaries</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">
              How Eligibility Decisions and Platform Outcomes Work
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Submitting a link for a free audit does not guarantee that PostWipe will accept the case or that Reddit or any publisher will remove the content. Final removal decisions belong solely to Reddit, individual publishers, and search engines.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              PostWipe does not bribe subreddit moderators, use automated mass-reporting bots, purchase fake reviews, or claim special insider access to platform employees. We prepare documented policy and legal submissions and work through official reporting channels using Escrow.com for eligible engagements.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-3.5">
              <button
                type="button"
                onClick={onRequestAudit}
                className="pw-btn-primary inline-flex items-center justify-center gap-2.5 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl border border-blue-500/40 cursor-pointer min-h-[44px]"
              >
                <span>Submit Reddit link for free audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="/escrow-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateEscrow();
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#0B0F19] hover:bg-slate-800 text-slate-200 font-bold text-sm px-6 py-3.5 rounded-xl border border-slate-700 transition-colors min-h-[44px]"
              >
                <span>Read Refund &amp; Escrow Policy</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default EligibilityPage;
