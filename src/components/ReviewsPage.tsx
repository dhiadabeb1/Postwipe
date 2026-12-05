import React, { useState } from 'react';
import {
  Star,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Lock,
  MapPin,
  Store,
  Briefcase,
  Check,
  ExternalLink,
  EyeOff,
  Video,
  ChevronDown,
  Mail,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { buildDirectEmailUrl } from '../services/formSubmission';
import { BUSINESS_CONFIG } from '../config/business';
import { buildWhatsAppUrl, type SubmittedCaseDetails } from '../types/caseDetails';

interface ReviewsPageProps {
  onScheduleCall: () => void;
  web3FormsKey: string;
  whatsAppUrl: string;
}

export const REVIEWS_PAGE_FAQS = [
  {
    q: 'What types of customer or employer reviews qualify for removal?',
    a: 'Platforms such as Google Maps, Trustpilot, Glassdoor, and Sitejabber only remove reviews that violate their published content guidelines or applicable law, such as conflict-of-interest competitor posts, harassment, private employee information, extortion, or fabricated non-customer spam. Truthful customer feedback cannot be removed and is declined.',
  },
  {
    q: 'Does PostWipe generate or buy fake positive reviews?',
    a: 'No. Buying or fabricating positive reviews violates platform rules and consumer protection laws. Any feedback improvement work focuses strictly on lawful invitations to real customers.',
  },
  {
    q: 'How does Escrow.com payment work for eligible review takedown cases?',
    a: 'After a free initial audit confirms whether specific reviews appear eligible, you receive a fixed quote. Payment is placed into Escrow.com and released only after you verify the agreed review has been removed, or returned per Escrow.com rules if it remains live.',
  },
  {
    q: 'Are review removal outcomes guaranteed?',
    a: 'No. Individual review platforms make all final moderation and legal decisions independently.',
  },
];

export function ReviewsPage({
  onScheduleCall,
  web3FormsKey,
  whatsAppUrl,
}: ReviewsPageProps) {
  const [reviewPreviewMode, setReviewPreviewMode] = useState<'after' | 'before'>('after');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [platform, setPlatform] = useState<'Trustpilot' | 'Google Maps' | 'Glassdoor' | 'Sitejabber' | 'Other'>('Google Maps');
  const [context, setContext] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedCase, setSubmittedCase] = useState<SubmittedCaseDetails | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !targetUrl.trim() || !context.trim()) return;

    setIsSubmitting(true);
    setSubmitError('');

    const generatedCaseId = `PW-REV-${Math.floor(100000 + Math.random() * 900000)}`;
    const cleanName = name.trim() || 'Not provided';
    const cleanEmail = email.trim();
    const cleanUrl = targetUrl.trim();
    const cleanCompany = company.trim();
    const cleanContext = context.trim();

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `New PostWipe Review Audit Request (${generatedCaseId}) - ${cleanName}`,
          from_name: 'PostWipe Review Desk',
          case_reference: generatedCaseId,
          service_type: 'Policy-Violating Review Assessment',
          platform,
          name: cleanName,
          email: cleanEmail,
          company: cleanCompany || 'Not provided',
          target_review_url: cleanUrl,
          target_url: cleanUrl,
          context: cleanContext,
          botcheck: '',
        }),
      });

      const data = await response.json();

      if (response.status === 200 && data.success) {
        setSubmittedCase({
          caseId: generatedCaseId,
          name: cleanName,
          email: cleanEmail,
          url: cleanUrl,
          company: cleanCompany,
          context: cleanContext,
        });
      } else {
        setSubmitError(
          data.message ||
            'Submission rejected by gateway. Please check your details or reach out via WhatsApp.'
        );
      }
    } catch {
      setSubmitError(
        'Network error while submitting your review audit request. Please contact our team on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const platforms = [
    {
      name: 'Google Maps & Business Profiles',
      icon: MapPin,
      accentColor: 'text-[#60A5FA]',
      description:
        'Evaluation and reporting of competitor conflict-of-interest posts, off-topic spam, or harassing content that breaches Google Maps Prohibited Content guidelines.',
    },
    {
      name: 'Trustpilot Profiles',
      icon: Star,
      accentColor: 'text-emerald-400',
      description:
        'Documentation and reporting for non-customer or fabricated entries, personal data exposure, or extortion attempts violating Trustpilot Guidelines.',
    },
    {
      name: 'Glassdoor Employer Pages',
      icon: Briefcase,
      accentColor: 'text-purple-400',
      description:
        'Submission of documented notices where posts reveal private personal information, confidential IP, or targeted threats against named employees.',
    },
    {
      name: 'Sitejabber & Consumer Hubs',
      icon: Store,
      accentColor: 'text-amber-400',
      description:
        'Review of unverified impersonation or harassment entries that violate published platform Terms of Use.',
    },
  ];

  return (
    <main className="flex-1 bg-[#090D16] text-[#F8FAFC]">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#090D16] via-[#0B0F19] to-[#090D16] pw-grid-bg border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-4">
                Policy-Violating Review Support
              </div>

              <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[52px] font-extrabold text-white tracking-tight leading-[1.06] mb-6">
                Eligibility Review &amp; Takedown Filings for <span className="pw-hl">Policy-Violating</span> Reviews.
              </h1>

              <div className="space-y-3.5 text-[16px] sm:text-[17.5px] text-slate-300 leading-relaxed max-w-2xl mb-8">
                <p>
                  We assist businesses with reporting fake, non-customer, harassing, or conflict-of-interest reviews on third-party platforms including Google Maps, Trustpilot, Glassdoor, and Sitejabber through official platform reporting and legal channels.
                </p>
                <p className="text-slate-400 text-sm">
                  We <strong className="text-white">do not remove truthful customer reviews</strong> or legitimate complaints. Eligible takedowns use <strong className="text-white">Escrow.com</strong> pay-on-success; outcomes depend on the review platform and are not guaranteed.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="#review-audit-form"
                  className="pw-btn-primary inline-flex items-center justify-center gap-2.5 text-white font-extrabold text-[15px] px-7 py-4 rounded-xl border border-blue-500/40 text-center min-h-[44px]"
                >
                  <span>Submit review link for free audit</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </a>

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

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-6 text-white overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <div className="font-mono text-[11px] font-bold tracking-widest text-[#60A5FA] uppercase">
                      ILLUSTRATIVE REVIEW EXAMPLE
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Illustrative example (not a real client)
                    </div>
                  </div>

                  <div className="inline-flex items-center p-1 rounded-lg bg-[#0B0F19] border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setReviewPreviewMode('before')}
                      className={`px-2.5 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                        reviewPreviewMode === 'before'
                          ? 'bg-rose-950/80 text-rose-300 border border-rose-500/40'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Before
                    </button>
                    <button
                      type="button"
                      onClick={() => setReviewPreviewMode('after')}
                      className={`px-2.5 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                        reviewPreviewMode === 'after'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Target State
                    </button>
                  </div>
                </div>

                <div className="pt-4 space-y-3">
                  <div className="p-4 rounded-xl bg-[#0B0F19] border border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-300 font-bold">Example Third-Party Listing</span>
                      <span
                        className={`px-2 py-0.5 rounded font-bold ${
                          reviewPreviewMode === 'after'
                            ? 'bg-blue-950 text-blue-300 border border-blue-500/40'
                            : 'bg-rose-950 text-rose-300 border border-rose-500/40'
                        }`}
                      >
                        {reviewPreviewMode === 'after' ? 'Violating Entry Removed' : 'Policy Dispute'}
                      </span>
                    </div>

                    {reviewPreviewMode === 'before' ? (
                      <div className="space-y-2 pt-1">
                        <p className="text-xs text-slate-300 leading-relaxed bg-rose-950/20 p-3 rounded-lg border border-rose-500/30">
                          Example non-customer or competitor conflict-of-interest post containing false allegations or private employee details.
                        </p>
                        <div className="flex items-center gap-2 text-[11px] text-amber-300 font-mono">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <span>Eligible if documented evidence violates platform guidelines</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2 pt-1">
                        <div className="p-3 rounded-lg bg-blue-950/25 border border-blue-500/30 text-xs text-blue-200 leading-relaxed">
                          Illustrative outcome: platform removes policy-violating review after formal evidence submission; client verifies prior to Escrow.com release.
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-[#60A5FA] font-mono">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Truthful negative reviews are not accepted</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>Platform Policy Channels</span>
                    <span className="text-[#60A5FA]">Escrow.com Pay-on-Success</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-20 bg-[#0B0F19] border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-2">
              SUPPORTED PLATFORMS
            </div>
            <h2 className="font-display text-3xl font-extrabold text-white">
              Platforms Evaluated During Review Screening
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {platforms.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.name}
                  className="p-7 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                      <IconComp className={`w-5 h-5 ${item.accentColor}`} />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{item.name}</h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Audit Form Section */}
      <section id="review-audit-form" className="py-24 bg-[#090D16] text-white border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                FREE REVIEW ELIGIBILITY CHECK
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Submit Your Review Link for a Free Assessment
              </h2>

              <p className="text-slate-300 text-[15.5px] leading-relaxed">
                Share the link and explain why the review breaks platform rules or law ({BUSINESS_CONFIG.auditTurnaround}). If it is a genuine negative experience from a real customer, we will let you know up front that we cannot accept it.
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#0F172A] border border-slate-800 flex items-start gap-3">
                  <Lock className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Escrow.com Pay-on-Success</h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      No upfront fee to PostWipe. If removal does not occur in the agreed timeframe, deposits return under Escrow.com terms.
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#0F172A] border border-slate-800 flex items-start gap-3">
                  <EyeOff className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Confidentiality</h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Submitted links stay confidential; mutual NDA is available on request.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-9 shadow-2xl border border-slate-800">
                {submittedCase ? (
                  <div className="py-4 space-y-5">
                    <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
                      <CheckCircle2 className="w-7 h-7 text-[#60A5FA]" />
                      <div>
                        <span className="font-mono text-xs uppercase font-bold text-[#60A5FA]">
                          Request Received
                        </span>
                        <h3 className="font-display text-2xl font-extrabold text-white">
                          Reference: {submittedCase.caseId}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      Thank you for your submission. Our team reviews requests {BUSINESS_CONFIG.auditTurnaround}. You can also message us on WhatsApp below.
                    </p>

                    <div className="space-y-3">
                      <a
                        href={buildWhatsAppUrl(submittedCase)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pw-btn-primary w-full inline-flex items-center justify-center gap-2.5 text-white font-extrabold text-sm py-3.5 px-6 rounded-xl min-h-[44px]"
                      >
                        <span>WhatsApp</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>

                      <a
                        href={buildDirectEmailUrl(submittedCase)}
                        className="w-full inline-flex items-center justify-center gap-2.5 bg-[#0B0F19] hover:bg-slate-800 text-white font-bold text-xs py-3.5 px-5 rounded-xl border border-slate-700 min-h-[44px]"
                      >
                        <Mail className="w-4 h-4 text-[#60A5FA]" />
                        <span>Open Direct Email Copy</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedCase(null);
                          setTargetUrl('');
                          setContext('');
                        }}
                        className="w-full text-center text-xs font-mono text-slate-400 hover:text-white py-2 cursor-pointer"
                      >
                        Submit another review URL
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                        Platform *
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {(['Google Maps', 'Trustpilot', 'Glassdoor', 'Sitejabber'] as const).map((plat) => (
                          <button
                            key={plat}
                            type="button"
                            onClick={() => setPlatform(plat)}
                            className={`p-2.5 rounded-lg border text-xs font-bold transition-all cursor-pointer text-center min-h-[42px] ${
                              platform === plat
                                ? 'bg-blue-950/80 text-white border-blue-500/50'
                                : 'bg-[#0B0F19] text-slate-400 border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            {plat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="rev-url" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                        Review Profile or Specific Review Link *
                      </label>
                      <input
                        id="rev-url"
                        type="url"
                        required
                        value={targetUrl}
                        onChange={(e) => setTargetUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm font-mono transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="rev-context" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                        What is wrong / policy issue *
                      </label>
                      <textarea
                        id="rev-context"
                        rows={3}
                        required
                        value={context}
                        onChange={(e) => setContext(e.target.value)}
                        placeholder="e.g. Competitor post, non-customer spam, private employee details..."
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm resize-none transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="rev-email" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                          Your Email *
                        </label>
                        <input
                          id="rev-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="rev-name" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                          Your Name (Optional)
                        </label>
                        <input
                          id="rev-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Optional"
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="rev-company" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                        Company Name (Optional)
                      </label>
                      <input
                        id="rev-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Optional"
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm transition-all"
                      />
                    </div>

                    {submitError && (
                      <div className="p-4 rounded-xl bg-rose-950/50 border border-rose-500/50 text-rose-200 text-xs flex items-start gap-3">
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="pw-btn-primary w-full py-4 px-6 rounded-xl text-white font-extrabold text-[15px] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 min-h-[44px]"
                    >
                      <span>{isSubmitting ? 'Submitting...' : 'Submit review link for free audit'}</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </button>

                    <p className="text-[11px] text-slate-400 text-center">
                      No upfront fee · We decline requests targeting truthful reviews · Outcomes depend on platforms.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#0B0F19] border-b border-slate-800">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-extrabold text-white mb-3">
              Review Removal FAQ
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Plain-language answers on eligibility and Escrow.com rules.
            </p>
          </div>

          <div className="space-y-4">
            {REVIEWS_PAGE_FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-md overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40 transition-colors min-h-[44px]"
                  >
                    <span className="font-display text-[16px] font-bold text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#60A5FA] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-300 leading-relaxed border-t border-slate-800 pt-3.5">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-xs font-mono text-[#60A5FA] underline"
            >
              <span>Questions? Message us on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ReviewsPage;
