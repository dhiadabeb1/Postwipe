import React, { useState } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Globe,
  Sparkles,
  Scale,
  EyeOff,
  Check,
  ExternalLink,
  PhoneCall,
  Video,
  Mail,
} from 'lucide-react';
import { buildDirectEmailUrl } from '../services/formSubmission';
import { BUSINESS_CONFIG } from '../config/business';
import {
  buildWhatsAppUrl,
  WEB3FORMS_ACCESS_KEY,
  type SubmittedCaseDetails,
} from '../types/caseDetails';

interface NewsRemovalPageProps {
  onScheduleCall: () => void;
  onCaseSubmitted: (details: SubmittedCaseDetails) => void;
}

export function NewsRemovalPage({
  onScheduleCall,
  onCaseSubmitted,
}: NewsRemovalPageProps) {
  const [newsPreviewMode, setNewsPreviewMode] = useState<'after' | 'before'>('after');
  const [newsName, setNewsName] = useState('');
  const [newsEmail, setNewsEmail] = useState('');
  const [newsArticleUrl, setNewsArticleUrl] = useState('');
  const [newsKeywords, setNewsKeywords] = useState('');
  const [newsNotes, setNewsNotes] = useState('');
  const [isNewsSubmitting, setIsNewsSubmitting] = useState(false);
  const [newsError, setNewsError] = useState('');
  const [submittedNewsCase, setSubmittedNewsCase] = useState<SubmittedCaseDetails | null>(null);

  const handleNewsAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim() || !newsArticleUrl.trim()) return;

    setIsNewsSubmitting(true);
    setNewsError('');

    const generatedCaseId = `PW-NEWS-${Math.floor(100000 + Math.random() * 900000)}`;
    const cleanName = newsName.trim() || 'Not provided';
    const cleanEmail = newsEmail.trim();
    const cleanUrl = newsArticleUrl.trim();
    const cleanKeywords = newsKeywords.trim();
    const cleanNotes = newsNotes.trim();

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New PostWipe News Article Audit (${generatedCaseId}) - ${cleanName}`,
          from_name: 'PostWipe News Desk',
          case_reference: generatedCaseId,
          service_type: 'News & Media Article Removal Support',
          name: cleanName,
          email: cleanEmail,
          article_url_to_audit: cleanUrl,
          target_keywords: cleanKeywords || 'Not provided',
          additional_notes: cleanNotes || 'Not provided',
          botcheck: '',
        }),
      });

      const data = await response.json();

      if (response.status === 200 && data.success) {
        const newsDetails: SubmittedCaseDetails = {
          caseId: generatedCaseId,
          name: cleanName,
          email: cleanEmail,
          url: cleanUrl,
          company: cleanKeywords ? `Target Keywords: ${cleanKeywords}` : 'News & Media Article Removal',
          context: cleanNotes,
        };
        setSubmittedNewsCase(newsDetails);
        onCaseSubmitted(newsDetails);
      } else {
        setNewsError(
          data.message ||
            'Submission was not accepted by Web3Forms. Please check your details or use WhatsApp.'
        );
      }
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : 'Network error while sending article audit request';
      setNewsError(
        `${errorMsg}. Please verify your connection or reach out directly on WhatsApp.`
      );
    } finally {
      setIsNewsSubmitting(false);
    }
  };

  return (
    <main className="flex-1 bg-[#090D16] text-[#F8FAFC]">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#090D16] via-[#0B0F19] to-[#090D16] pw-grid-bg border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-4">
                News &amp; Media Article Removal Support
              </div>

              <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[52px] font-extrabold text-white tracking-tight leading-[1.06] mb-6">
                Targeted Removal Support for Eligible <span className="pw-hl">News Articles</span> &amp; Press Pages.
              </h1>

              <div className="space-y-3.5 text-[16px] sm:text-[17.5px] text-slate-300 leading-relaxed max-w-2xl mb-8">
                <p>
                  We assist with <strong className="text-white font-semibold">publisher outreach, editorial and privacy requests, and Google Outdated Content Removal submissions</strong> when online articles contain inaccurate facts, private personal information, or legal violations.
                </p>
                <p>
                  Pay-on-success pricing via <strong className="text-white font-semibold">Escrow.com</strong>: no upfront service fee paid directly to PostWipe; outcomes depend on publishers and search engines and are not guaranteed.
                </p>
              </div>

              <div className="space-y-4 mb-10">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                  <a
                    href="#news-audit-form"
                    className="pw-btn-primary inline-flex items-center justify-center gap-3 text-white font-extrabold text-[15.5px] px-7 py-4 rounded-xl border border-blue-500/40 cursor-pointer shrink-0 min-h-[44px]"
                  >
                    <span>Submit article link for free audit</span>
                    <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                  </a>

                  <button
                    type="button"
                    onClick={onScheduleCall}
                    className="inline-flex items-center justify-center gap-2.5 bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-[15px] px-6 py-4 rounded-xl border border-slate-700 hover:border-blue-400 shadow-xs transition-all cursor-pointer shrink-0 min-h-[44px]"
                  >
                    <Video className="w-5 h-5 text-[#60A5FA]" />
                    <span>Schedule a Call</span>
                  </button>
                </div>

                <div className="inline-flex items-center gap-3.5 bg-[#0F172A] px-4 py-3 rounded-xl border border-slate-800 shadow-xs">
                  <div className="w-10 h-10 rounded-lg bg-blue-950/60 border border-blue-500/30 flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5 text-[#60A5FA]" />
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-[15px] text-white">
                      Escrow.com Pay-on-Success
                    </div>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      Deposit held in Escrow.com until agreed removal or de-indexing is verified (Escrow terms apply)
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800">
                <div className="bg-[#0F172A] p-4 rounded-xl border border-slate-800 shadow-xs flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-950/60 text-[#60A5FA] flex items-center justify-center shrink-0 mt-0.5">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-white">Escrow.com Terms</div>
                    <p className="text-[11.5px] text-slate-400 leading-snug mt-0.5">
                      Funds release only if agreed delivery is verified.
                    </p>
                  </div>
                </div>

                <div className="bg-[#0F172A] p-4 rounded-xl border border-slate-800 shadow-xs flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-950/60 text-[#60A5FA] flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-white">Ethics Screening</div>
                    <p className="text-[11.5px] text-slate-400 leading-snug mt-0.5">
                      We decline requests targeting accurate journalism or fair criticism.
                    </p>
                  </div>
                </div>

                <div className="bg-[#0F172A] p-4 rounded-xl border border-slate-800 shadow-xs flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-950/60 text-[#60A5FA] flex items-center justify-center shrink-0 mt-0.5">
                    <EyeOff className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-white">Confidential Intake</div>
                    <p className="text-[11.5px] text-slate-400 leading-snug mt-0.5">
                      Handled privately; mutual NDA available on request.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#0F172A] text-white rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
                <div className="px-5 py-3.5 bg-[#0B0F19] text-white border-b border-slate-800 flex items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] text-[#60A5FA] font-semibold tracking-wide block">
                      ILLUSTRATIVE WORKFLOW VIEW
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Illustrative example (not a real client)
                    </span>
                  </div>

                  <div className="inline-flex rounded-lg bg-[#0F172A] p-0.5 border border-slate-700 text-[11px] font-mono">
                    <button
                      type="button"
                      onClick={() => setNewsPreviewMode('before')}
                      className={`px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                        newsPreviewMode === 'before'
                          ? 'bg-rose-500/20 text-rose-300 font-bold border border-rose-400/30'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Before
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewsPreviewMode('after')}
                      className={`px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                        newsPreviewMode === 'after'
                          ? 'bg-[#2563EB] text-white font-bold shadow-xs'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Target State
                    </button>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div
                    className={`rounded-xl p-4 border transition-all ${
                      newsPreviewMode === 'after'
                        ? 'bg-blue-950/40 border-blue-500/30'
                        : 'bg-rose-950/30 border-rose-900/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-[11px] text-slate-400 truncate">
                        example-publisher.com/outdated-notice...
                      </span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded font-mono text-[10px] font-bold shrink-0 ${
                          newsPreviewMode === 'after'
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-rose-950 text-rose-300 border border-rose-800/60'
                        }`}
                      >
                        {newsPreviewMode === 'after' ? 'UPDATED / REMOVED' : 'LIVE ARTICLE'}
                      </span>
                    </div>

                    {newsPreviewMode === 'after' ? (
                      <div className="space-y-2.5">
                        <p className="text-sm font-semibold text-slate-400 line-through">
                          Example Sample Headline: Outdated Dispute Coverage
                        </p>
                        <div className="flex items-center gap-2 text-xs text-blue-300 font-mono bg-blue-950/70 border border-blue-500/30 rounded-lg px-3 py-2">
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#60A5FA]" />
                          <span>Illustrative status: URL removed or de-indexed by publisher</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-white">
                          Example Sample Headline: Outdated Dispute Coverage
                        </p>
                        <p className="text-xs text-rose-300">
                          Visible in search results for brand/person queries prior to publisher action
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="rounded-xl bg-[#0B0F19] border border-slate-800 p-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between py-1.5 border-b border-slate-800">
                      <span className="text-slate-300 font-medium flex items-center gap-2">
                        <Scale className="w-3.5 h-3.5 text-[#60A5FA]" />
                        Publisher Action
                      </span>
                      <span className="font-mono text-[11px] text-[#60A5FA] font-bold">
                        {newsPreviewMode === 'after' ? 'Removed / Noindex' : 'Live Page'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1.5 border-b border-slate-800">
                      <span className="text-slate-300 font-medium flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5 text-[#60A5FA]" />
                        Google Search Follow-Up
                      </span>
                      <span className="font-mono text-[11px] text-slate-300 font-semibold">
                        {newsPreviewMode === 'after' ? 'Refresh Requested' : 'Indexed'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-slate-300 font-medium flex items-center gap-2">
                        <Lock className="w-3.5 h-3.5 text-[#60A5FA]" />
                        Escrow.com Status
                      </span>
                      <span className="font-mono text-[11px] text-blue-300 font-semibold">
                        {newsPreviewMode === 'after' ? 'Released After Check' : 'Held During Review'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="news-process" className="py-20 bg-[#0B0F19] border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-3">
              01. PROCESS BREAKDOWN
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-4">
              How Publisher &amp; Search Refresh Requests Work
            </h2>
            <p className="text-slate-300 text-[16.5px] leading-relaxed">
              Every media inquiry starts with an eligibility review. Publishers and search engines make their own independent decisions, so outcomes depend on policy or legal merit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="pw-card bg-[#0F172A] rounded-2xl p-8 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs font-bold text-[#60A5FA] mb-4">STEP 01</div>
                <h3 className="font-display text-xl font-extrabold text-white mb-3">
                  Eligibility &amp; Publisher Review
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  We inspect the publication URL, editorial correction policies, privacy grounds, and indexing status to see if a factual, legal, or privacy pathway applies.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 font-mono text-[11px] font-bold text-slate-400 uppercase">
                Free check ({BUSINESS_CONFIG.auditTurnaround})
              </div>
            </div>

            <div className="pw-card bg-[#0F172A] rounded-2xl p-8 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs font-bold text-[#60A5FA] mb-4">STEP 02</div>
                <h3 className="font-display text-xl font-extrabold text-white mb-3">
                  Formal Publisher or Legal Submission
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  For eligible cases funded in Escrow.com, we submit documented correction, retraction, privacy, or legal notices through the publisher&apos;s official editorial or legal channels.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 font-mono text-[11px] font-bold text-slate-400 uppercase">
                No upfront fee to PostWipe
              </div>
            </div>

            <div className="pw-card bg-[#0F172A] rounded-2xl p-8 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs font-bold text-[#60A5FA] mb-4">STEP 03</div>
                <h3 className="font-display text-xl font-extrabold text-white mb-3">
                  Verification &amp; Search Refresh Request
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  If the publisher removes or noindexes the article, we submit Google Outdated Content Removal requests. Search and AI snippet updates depend on third-party recrawling.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 font-mono text-[11px] font-bold text-slate-400 uppercase">
                Paid on verified result
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Principles */}
      <section id="news-features" className="py-20 bg-[#090D16] border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-3">
              02. COMMERCIAL &amp; ETHICAL TERMS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Built Around Escrow.com &amp; Clear Scope Limits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="pw-card bg-[#0F172A] rounded-2xl p-8 border border-slate-800">
              <div className="w-11 h-11 rounded-xl bg-blue-950/60 border border-blue-500/30 text-[#60A5FA] flex items-center justify-center mb-5">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-white mb-3">
                Escrow.com Settlement
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Deposits stay in neutral Escrow.com custody during the agreed timeline. If the agreed target is not removed or de-indexed as written, Escrow.com returns the deposit per its terms.
              </p>
            </div>

            <div className="pw-card bg-[#0F172A] rounded-2xl p-8 border border-slate-800">
              <div className="w-11 h-11 rounded-xl bg-blue-950/60 border border-blue-500/30 text-[#60A5FA] flex items-center justify-center mb-5">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-white mb-3">
                Realistic Search Expectations
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Once a source article is removed or tagged noindex, we file Google Outdated Content requests. Exact search engine and AI answer timing is not guaranteed.
              </p>
            </div>

            <div className="pw-card bg-[#0F172A] rounded-2xl p-8 border border-slate-800">
              <div className="w-11 h-11 rounded-xl bg-blue-950/60 border border-blue-500/30 text-[#60A5FA] flex items-center justify-center mb-5">
                <EyeOff className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-white mb-3">
                Confidential Handling
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Submitted links and client details are kept confidential within our review desk, and a mutual NDA is available upon request prior to formal filing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intake Form Section */}
      <section id="news-audit-form" className="py-24 bg-[#0B0F19] border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                03. FREE ARTICLE AUDIT
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Submit an Article URL for a Free Eligibility Check
              </h2>
              <p className="text-slate-300 text-[16px] leading-relaxed">
                Share the article URL and explain what is factually inaccurate or unlawful. Our team reviews eligibility ({BUSINESS_CONFIG.auditTurnaround}) and sends a written quote if the case qualifies.
              </p>

              <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                  <span>No upfront payment required to evaluate the article link.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                  <span>We decline requests aimed at suppressing accurate public reporting.</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onScheduleCall}
                  className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-blue-300 font-extrabold text-xs px-4 py-3 rounded-xl border border-slate-700 transition-all cursor-pointer min-h-[44px]"
                >
                  <Video className="w-4 h-4 text-[#60A5FA]" />
                  <span>Schedule a Call First</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#0F172A] text-white rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
                <div className="px-6 py-4 bg-[#0B0F19] border-b border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#60A5FA] block">
                      NEWS &amp; MEDIA AUDIT
                    </span>
                    <h3 className="font-display text-lg font-extrabold text-white">
                      Submit Article for Free Audit
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-semibold text-slate-300">
                    Escrow.com Eligible
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  {submittedNewsCase ? (
                    <div className="space-y-5">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-blue-950/80 border border-blue-500/40 text-[#60A5FA] flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="font-mono text-xs font-bold uppercase text-[#60A5FA]">
                            Audit Request Logged
                          </div>
                          <h3 className="font-display text-xl font-extrabold text-white">
                            Case ID: {submittedNewsCase.caseId}
                          </h3>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#0B0F19] border border-slate-800 text-slate-300 text-sm leading-relaxed font-medium">
                        Thank you for your submission. We review new submissions {BUSINESS_CONFIG.auditTurnaround}. If you prefer, you can also reach us directly on WhatsApp below.
                      </div>

                      <a
                        href={buildWhatsAppUrl(submittedNewsCase)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pw-btn-primary w-full inline-flex items-center justify-center gap-2.5 text-white font-extrabold text-[15px] py-4 px-6 rounded-xl cursor-pointer min-h-[44px]"
                      >
                        <PhoneCall className="w-5 h-5" />
                        <span>WhatsApp</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>

                      <a
                        href={buildDirectEmailUrl(submittedNewsCase)}
                        className="w-full inline-flex items-center justify-center gap-2.5 bg-[#0B0F19] hover:bg-slate-800 text-white font-bold text-xs py-3.5 px-5 rounded-xl border border-slate-700 transition-all cursor-pointer min-h-[44px]"
                      >
                        <Mail className="w-4 h-4 text-[#60A5FA]" />
                        <span>Open Direct Email Copy</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedNewsCase(null);
                          setNewsArticleUrl('');
                          setNewsKeywords('');
                          setNewsNotes('');
                        }}
                        className="w-full text-center text-xs text-slate-400 hover:text-white underline cursor-pointer pt-1"
                      >
                        Submit another article URL
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleNewsAuditSubmit} className="space-y-4">
                      <div>
                        <label
                          htmlFor="news-article-url"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                        >
                          Article URL *
                        </label>
                        <input
                          id="news-article-url"
                          type="url"
                          required
                          value={newsArticleUrl}
                          onChange={(e) => setNewsArticleUrl(e.target.value)}
                          placeholder="https://publication.com/article-slug"
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm font-mono transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="news-notes"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                        >
                          What is wrong / policy or legal issue *
                        </label>
                        <textarea
                          id="news-notes"
                          rows={3}
                          required
                          value={newsNotes}
                          onChange={(e) => setNewsNotes(e.target.value)}
                          placeholder="Describe factual inaccuracies, privacy disclosures, or legal basis..."
                          className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm transition-all resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="news-email"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                          >
                            Your Email *
                          </label>
                          <input
                            id="news-email"
                            type="email"
                            required
                            value={newsEmail}
                            onChange={(e) => setNewsEmail(e.target.value)}
                            placeholder="you@company.com"
                            className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm transition-all"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="news-full-name"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                          >
                            Your Name (Optional)
                          </label>
                          <input
                            id="news-full-name"
                            type="text"
                            value={newsName}
                            onChange={(e) => setNewsName(e.target.value)}
                            placeholder="Optional"
                            className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="news-keywords"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                        >
                          Search Keywords / Company (Optional)
                        </label>
                        <input
                          id="news-keywords"
                          type="text"
                          value={newsKeywords}
                          onChange={(e) => setNewsKeywords(e.target.value)}
                          placeholder="Name or company appearing in search"
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm transition-all"
                        />
                      </div>

                      {newsError && (
                        <div className="p-3.5 rounded-xl bg-rose-950/70 border border-rose-800 text-rose-300 text-xs font-medium flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>{newsError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isNewsSubmitting}
                        className="pw-btn-primary w-full inline-flex items-center justify-center gap-2.5 disabled:opacity-60 text-white font-extrabold text-[15.5px] py-4 px-6 rounded-xl cursor-pointer min-h-[44px]"
                      >
                        <span>
                          {isNewsSubmitting ? 'Submitting...' : 'Submit article link for free audit'}
                        </span>
                        <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                      </button>

                      <p className="text-[11px] text-slate-400 text-center">
                        Handled confidentially · Mutual NDA available on request · Outcomes depend on publishers and search engines.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default NewsRemovalPage;
