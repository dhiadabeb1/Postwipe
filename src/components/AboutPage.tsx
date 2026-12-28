import React from 'react';
import {
  Lock,
  Scale,
  Globe,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  Video,
  Building2,
  Mail,
  MapPin,
  Phone,
  ExternalLink,
  Star,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

interface AboutPageProps {
  onRequestAudit: () => void;
  onScheduleCall: () => void;
  whatsAppUrl: string;
  onNavigateRoute: (route: 'eligibility' | 'escrow' | 'terms' | 'privacy') => void;
}

export function AboutPage({
  onRequestAudit,
  onScheduleCall,
  whatsAppUrl,
  onNavigateRoute,
}: AboutPageProps) {
  const pillars = [
    {
      icon: Scale,
      title: 'Official Reporting and Legal Channels',
      description:
        'PostWipe prepares evidence backed removal submissions for Reddit official reporting and legal channels, publisher editorial desks, and review platform compliance portals rather than contacting volunteer subreddit moderators or engaging in public thread arguments.',
    },
    {
      icon: Lock,
      title: 'Escrow.com Pay on Success',
      description:
        'There is no upfront service fee paid directly to PostWipe. Fixed quotes start from $300 for single comment scopes. Funds are held by Escrow.com until the agreed removal outcome is verified, or returned per Escrow.com rules if removal does not occur. Standard Escrow.com transaction fees are paid by the buyer unless agreed otherwise in writing prior to funding.',
    },
    {
      icon: Globe,
      title: 'Google Outdated Snippet Refresh',
      description:
        'After source content is deleted or edited, PostWipe can submit Google Outdated Content Removal and snippet refresh requests so stale cached descriptions update when Google and AI answer engines recrawl independently.',
    },
    {
      icon: EyeOff,
      title: 'Direct, Confidential Solo Handling',
      description:
        'Every case is reviewed and handled directly by Dhia Dabbebi, with no junior handoffs or outsourced call centers. Audit details and contact records stay confidential within the review workflow, and a mutual NDA is available upon request.',
    },
  ];

  return (
    <main className="flex-1 bg-[#090D16] text-[#F8FAFC]">
      <section className="relative pt-14 pb-16 lg:pt-20 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#090D16] via-[#0B0F19] to-[#090D16] pw-grid-bg border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-5">
              <Building2 className="w-4 h-4 shrink-0" />
              <span>About &amp; Contact PostWipe</span>
            </div>

            <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[52px] font-extrabold text-white tracking-tight leading-[1.06] mb-6">
              Honest, Policy Based <span className="pw-hl">Content Removal</span> Support via Escrow.com.
            </h1>

            <p className="text-[16px] sm:text-[18px] text-slate-300 leading-relaxed mb-8">
              PostWipe is a solo online reputation management practice operated by{' '}
              <strong className="text-white font-semibold">{BUSINESS_CONFIG.ownerOrPrincipalName}</strong>{' '}
              and based in {BUSINESS_CONFIG.cityCountryLocation}. PostWipe helps businesses and individuals submit policy based takedown requests for eligible Reddit posts, Reddit comments, online news articles, and policy violating third party reviews, followed by Google outdated snippet refresh requests after source removal. Payments are protected through Escrow.com pay on success, and direct inquiries can be sent to{' '}
              <a
                href={`mailto:${BUSINESS_CONFIG.supportEmail}`}
                className="text-[#60A5FA] underline font-semibold"
              >
                {BUSINESS_CONFIG.supportEmail}
              </a>
              . Outcomes depend on third party platforms, publishers, and search engines and are not guaranteed.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onRequestAudit}
                className="pw-btn-primary inline-flex items-center justify-center gap-2.5 text-white font-extrabold text-[15px] px-7 py-4 rounded-xl border border-blue-500/40 cursor-pointer min-h-[44px]"
              >
                <span>Submit Reddit link for free audit</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                type="button"
                onClick={onScheduleCall}
                className="inline-flex items-center justify-center gap-2.5 bg-[#0F172A] hover:bg-slate-800 text-slate-200 font-bold text-[14.5px] px-6 py-4 rounded-xl border border-slate-700 transition-all cursor-pointer min-h-[44px]"
              >
                <Video className="w-4 h-4 text-[#60A5FA]" />
                <span>Schedule a Call</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Company & Contact Details */}
      <section id="contact" className="py-20 bg-[#0B0F19] border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5 text-slate-300 text-[15.5px] leading-relaxed">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                HOW POSTWIPE WORKS
              </div>
              <h2 className="font-display text-3xl font-extrabold text-white">
                Solo Practice Focused on Qualifying Policy Violations, Not Blanket Promises
              </h2>
              <p>
                PostWipe is operated directly by {BUSINESS_CONFIG.ownerOrPrincipalName} as an independent solo online reputation management practice based in {BUSINESS_CONFIG.cityCountryLocation}. There are no monthly retainers or upfront service fees paid directly to PostWipe. Every submission receives a free initial eligibility review ({BUSINESS_CONFIG.auditTurnaround}) before any Escrow.com transaction is opened.
              </p>
              <p>
                Removals follow a policy based workflow across official reporting and legal channels for four core content types: Reddit posts, Reddit comments, online news or media articles, and policy violating reviews. Once source content is deleted or updated, PostWipe submits Google Outdated Content Removal requests to help clear stale search snippets. We only take on content that violates platform rules or applicable law, such as doxxing, impersonation, targeted harassment, copyright or trademark misuse, or actionable defamation. We decline requests aimed at suppressing truthful customer reviews or legitimate criticism.
              </p>
              <p>
                All paid work is protected via Escrow.com pay on success (fixed quotes starting from {BUSINESS_CONFIG.startingPrice.replace(/^From\s+/i, '')} for single comment scopes). Client funds sit inside Escrow.com and are released only after the agreed target outcome is verified. If removal does not occur within the agreed timeframe, the deposit is returned under Escrow.com rules. Standard Escrow.com transaction fees are paid by the buyer unless agreed otherwise in writing prior to funding.
              </p>
              <p>
                PostWipe is independent and is not affiliated with, endorsed by, or a partner of Reddit, Inc., Google LLC, or Escrow.com. Read the{' '}
                <a
                  href="/eligibility"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('eligibility');
                  }}
                  className="text-[#60A5FA] underline font-semibold"
                >
                  Eligibility &amp; Ethics Policy
                </a>{' '}
                and{' '}
                <a
                  href="/escrow-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('escrow');
                  }}
                  className="text-[#60A5FA] underline font-semibold"
                >
                  Refund &amp; Escrow Policy
                </a>{' '}
                for exact rules before submitting a URL.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="p-7 rounded-2xl bg-[#0F172A] border border-slate-800 shadow-xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <h2 className="font-display font-bold text-white text-lg">
                    Business &amp; Contact Information
                  </h2>
                  <span className="font-mono text-xs text-[#60A5FA] font-semibold">
                    postwipe.com
                  </span>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-[#60A5FA] mt-1 shrink-0" />
                    <div>
                      <div className="font-bold text-white">Practice Name</div>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {BUSINESS_CONFIG.legalEntityName} (Solo Online Reputation Management Practice)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#60A5FA] mt-1 shrink-0" />
                    <div>
                      <div className="font-bold text-white">Founder &amp; Operator</div>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {BUSINESS_CONFIG.ownerOrPrincipalName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#60A5FA] mt-1 shrink-0" />
                    <div>
                      <div className="font-bold text-white">Location &amp; Address</div>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {BUSINESS_CONFIG.cityCountryLocation}
                      </p>
                      {BUSINESS_CONFIG.registeredAddress.trim() &&
                        BUSINESS_CONFIG.registeredAddress.trim() !==
                          BUSINESS_CONFIG.cityCountryLocation.trim() && (
                          <p className="text-xs text-slate-400 mt-0.5">
                            {BUSINESS_CONFIG.registeredAddress}
                          </p>
                        )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#60A5FA] mt-1 shrink-0" />
                    <div>
                      <div className="font-bold text-white">Support &amp; Privacy Email</div>
                      <a
                        href={`mailto:${BUSINESS_CONFIG.supportEmail}`}
                        className="text-xs text-[#60A5FA] underline font-mono mt-0.5 inline-block"
                      >
                        {BUSINESS_CONFIG.supportEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#60A5FA] mt-1 shrink-0" />
                    <div>
                      <div className="font-bold text-white">
                        {BUSINESS_CONFIG.phoneNumber.trim() ? 'Phone / WhatsApp' : 'Direct WhatsApp'}
                      </div>
                      {BUSINESS_CONFIG.phoneNumber.trim() && (
                        <p className="text-xs text-slate-400 mt-0.5">
                          {BUSINESS_CONFIG.phoneNumber}
                        </p>
                      )}
                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#60A5FA] underline font-mono mt-1"
                      >
                        <span>Direct WhatsApp Desk</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {BUSINESS_CONFIG.trustpilotUrl.trim() && (
                    <div className="flex items-start gap-3">
                      <Star className="w-4 h-4 text-[#00B67A] fill-[#00B67A] mt-1 shrink-0" />
                      <div>
                        <div className="font-bold text-white">PostWipe on Trustpilot</div>
                        <a
                          href={BUSINESS_CONFIG.trustpilotUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[#00B67A] hover:underline font-mono mt-0.5"
                        >
                          <span>Read or leave a review on Trustpilot</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#090D16] border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-2">
              OPERATING STANDARDS
            </div>
            <h2 className="font-display text-3xl font-extrabold text-white">
              Core Principles Across Every Case
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-7 rounded-2xl bg-[#0F172A] border border-slate-800 shadow-lg space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-950/70 border border-blue-500/30 text-[#60A5FA] flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{pillar.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
