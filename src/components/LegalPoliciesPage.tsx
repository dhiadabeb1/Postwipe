import React from 'react';
import { Lock, FileText, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

export type LegalPolicyKind = 'escrow' | 'terms' | 'privacy';

interface LegalPoliciesPageProps {
  kind: LegalPolicyKind;
  onNavigatePolicy: (kind: LegalPolicyKind | 'eligibility' | 'about') => void;
  onRequestAudit: () => void;
}

export function LegalPoliciesPage({
  kind,
  onNavigatePolicy,
  onRequestAudit,
}: LegalPoliciesPageProps) {
  return (
    <main className="flex-1 bg-[#090D16] text-[#F8FAFC]">
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 bg-gradient-to-b from-[#090D16] via-[#0B0F19] to-[#090D16] pw-grid-bg border-b border-slate-800">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'escrow', href: '/escrow-policy', label: 'Refund & Escrow Policy' },
                { key: 'terms', href: '/terms', label: 'Terms of Service' },
                { key: 'privacy', href: '/privacy', label: 'Privacy Policy' },
              ] as const
            ).map((tab) => (
              <a
                key={tab.key}
                href={tab.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePolicy(tab.key);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono font-bold border transition-colors min-h-[40px] inline-flex items-center ${
                  kind === tab.key
                    ? 'bg-[#2563EB] text-white border-blue-500'
                    : 'bg-[#0F172A] text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                {tab.label}
              </a>
            ))}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08]">
            {kind === 'escrow'
              ? 'Refund & Escrow.com Policy'
              : kind === 'terms'
              ? 'Terms of Service'
              : 'Privacy Policy'}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
            <span>Last updated: {BUSINESS_CONFIG.lastUpdatedDisplay}</span>
            <span aria-hidden="true">·</span>
            <span>Operator: {BUSINESS_CONFIG.legalEntityName}</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0B0F19] border-b border-slate-800">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {kind === 'escrow' && (
            <>
              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-9 space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-[#60A5FA]">
                  <Lock className="w-4 h-4" />
                  <span>Step by Step Escrow.com Flow</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  How Pay on Success Works with Escrow.com
                </h2>
                <ol className="space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed list-decimal pl-5">
                  <li>
                    <strong className="text-white">Free eligibility review:</strong> You submit the target URL through our audit form. We review whether it appears eligible under Reddit Content Policy or applicable law ({BUSINESS_CONFIG.auditTurnaround}) and send a written scope and fixed price quote starting from {BUSINESS_CONFIG.startingPrice}.
                  </li>
                  <li>
                    <strong className="text-white">Escrow.com transaction setup:</strong> If you decide to proceed, we create an Escrow.com transaction stating the exact URL(s), target comment or post scope, agreed timeframe, and verification criteria. You deposit the agreed funds with Escrow.com directly. PostWipe does not hold your deposit in a private bank account prior to completion. Standard Escrow.com transaction fees are paid by the buyer unless otherwise agreed in writing prior to funding.
                  </li>
                  <li>
                    <strong className="text-white">Filing and review period:</strong> PostWipe prepares and submits the removal request through official reporting or legal channels. Outcomes and review speed depend on third party platforms and are not guaranteed.
                  </li>
                  <li>
                    <strong className="text-white">Inspection and release on success:</strong> When the target URL or comment is removed, you receive notice and an inspection window through Escrow.com to verify the live URL yourself before approving fund release.
                  </li>
                </ol>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-9 space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-white">
                  What &ldquo;Success&rdquo; Means
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Unless otherwise specified in writing in your Escrow.com agreement, &ldquo;success&rdquo; means the agreed target post or agreed specific comment is removed or inaccessible on the host platform (for example, displaying a Reddit filter/removal notice or a HTTP 404/deleted state) when inspected during the agreed Escrow.com inspection period.
                </p>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Where the scope includes search snippet cleanup, PostWipe also submits Google Outdated Content Removal / refresh requests after source deletion. Search engine and AI answer recrawl timing depends on Google and third party providers and cannot be controlled directly.
                </p>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-9 space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-white">
                  What Happens If the Removal Fails
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  If the agreed target content is not removed within the timeframe written in your Escrow.com transaction, PostWipe will not request release of funds and you may reject delivery / cancel under Escrow.com&apos;s standard transaction workflow so Escrow.com returns the escrowed funds to you in accordance with Escrow.com&apos;s terms of service (standard Escrow.com transaction fees are paid by the buyer unless otherwise agreed in writing prior to funding).
                </p>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  For official details on how Escrow.com operates, review{' '}
                  <a
                    href="https://www.escrow.com/what-is-escrow"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#60A5FA] underline inline-flex items-center gap-1"
                  >
                    <span>Escrow.com&apos;s Escrow Process</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  . Questions about your transaction terms can be sent to{' '}
                  <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`} className="text-[#60A5FA] underline">
                    {BUSINESS_CONFIG.supportEmail}
                  </a>
                  .
                </p>
              </div>
            </>
          )}

          {kind === 'terms' && (
            <>
              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-9 space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-[#60A5FA]">
                  <FileText className="w-4 h-4" />
                  <span>Plain Language Service Agreement</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  1. Contracting Entity and Independent Status
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  These Terms of Service govern your use of {BUSINESS_CONFIG.domain} and services provided by{' '}
                  <strong className="text-white">{BUSINESS_CONFIG.legalEntityName}</strong> (&ldquo;PostWipe&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), operated by{' '}
                  <strong className="text-white">{BUSINESS_CONFIG.ownerOrPrincipalName}</strong> ({BUSINESS_CONFIG.cityCountryLocation}).
                </p>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  PostWipe is an independent online content removal assistance service. We are not affiliated with, endorsed by, or acting as an agent of Reddit, Inc., Google LLC, Escrow.com, or any third party publisher or review platform.
                </p>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-9 space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-white">
                  2. Eligibility Screening and Right to Decline
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  All submissions are subject to our{' '}
                  <a
                    href="/eligibility"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePolicy('eligibility');
                    }}
                    className="text-[#60A5FA] underline"
                  >
                    Eligibility &amp; Ethics Policy
                  </a>
                  . You represent that all information and documentation you provide is accurate and that you have legal authority to act for yourself or the organization named in your submission. We reserve the right to decline any request, including requests targeting truthful customer reviews or lawful public commentary.
                </p>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-9 space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-white">
                  3. No Guarantee of Outcome &amp; Payment via Escrow.com
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  PostWipe does not control Reddit, publishers, review platforms, or search engines. Outcomes depend on third party platform decisions and applicable law and are not guaranteed. Because we operate on a pay on success basis via Escrow.com, fees agreed in your written Escrow.com scope are payable only upon completion of the defined removal milestone as explained in our{' '}
                  <a
                    href="/escrow-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePolicy('escrow');
                    }}
                    className="text-[#60A5FA] underline"
                  >
                    Refund &amp; Escrow Policy
                  </a>
                  .
                </p>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-9 space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-white">
                  4. Not Legal Representation &amp; Governing Law
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Information on this website and case assessments provided by PostWipe do not constitute formal attorney client legal representation unless explicitly stated in a separate written agreement with qualified legal counsel. Any disputes arising under these terms are governed by the laws of{' '}
                  <strong className="text-white">{BUSINESS_CONFIG.governingLawJurisdiction}</strong>.
                </p>
              </div>
            </>
          )}

          {kind === 'privacy' && (
            <>
              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-9 space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-[#60A5FA]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Plain Language Data Handling</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  1. Information We Collect When You Request an Audit
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  When you submit a link through our audit or call request forms, we collect only the details you enter: the target URL, a description of the policy or legal issue, your email address, and optional fields such as your name, company name, or preferred call details.
                </p>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-9 space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-white">
                  2. How Submissions Are Routed and Used
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  We use your submitted information strictly to evaluate content eligibility, respond with a quote, or coordinate an Escrow.com engagement. Form submissions on this site are transmitted via third party form delivery services (Web3Forms and backup FormSubmit delivery) or directly via your chosen email or WhatsApp message. Basic aggregate traffic measurement is handled via Google Analytics (`G-H22W3JWG9V`).
                </p>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  We do not publish submitted client URLs or sell contact information. A mutual NDA is available upon request prior to sharing sensitive supporting documentation.
                </p>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 sm:p-9 space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-white">
                  3. Data Retention and Deletion Requests
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  You may ask us to delete your submitted audit records or contact details at any time by emailing{' '}
                  <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`} className="text-[#60A5FA] underline">
                    {BUSINESS_CONFIG.supportEmail}
                  </a>
                  . Controller details: {BUSINESS_CONFIG.legalEntityName}, {BUSINESS_CONFIG.cityCountryLocation}.
                </p>
              </div>
            </>
          )}

          <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-bold text-white">
                Need clarification before submitting a link?
              </div>
              <p className="text-xs text-slate-400">
                Contact {BUSINESS_CONFIG.supportEmail} or submit your link for a free eligibility check.
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestAudit}
              className="pw-btn-primary inline-flex items-center justify-center gap-2 text-white font-bold text-sm px-5 py-3 rounded-xl border border-blue-500/40 cursor-pointer shrink-0 min-h-[44px]"
            >
              <span>Submit Reddit link for free audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default LegalPoliciesPage;
