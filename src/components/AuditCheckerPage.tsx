import React, { useState } from 'react';
import {
  Search,
  ExternalLink,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Globe,
  FileSearch,
  Lock,
} from 'lucide-react';
import type { AppPageRoute } from '../utils/seoSchema';
import { BUSINESS_CONFIG } from '../config/business';

interface AuditCheckerPageProps {
  onRequestQuote: (prefilledUrl: string) => void;
  onNavigatePage: (page: AppPageRoute) => void;
}

type DetectedPlatformType = 'Reddit Thread' | 'Reddit Comment' | 'News / Media Article';

interface LinkInspectionResult {
  normalizedUrl: string;
  hostname: string;
  platformType: DetectedPlatformType;
  subreddit?: string;
  commentId?: string;
  googleSiteCheckUrl: string;
  googlePhraseCheckUrl: string;
  waybackUrl: string;
  probeStatus: 'checking' | 'live-confirmed' | 'source-removed' | 'cors-restricted';
  probeMessage: string;
  eligibilityGuidance: string;
}

function classifyAndBuildLinks(rawUrl: string): { error?: string; base?: Omit<LinkInspectionResult, 'probeStatus' | 'probeMessage'> } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { error: 'Please paste a full http:// or https:// URL to inspect.' };
  }

  let parsed: URL;
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    parsed = new URL(withProtocol);
  } catch {
    return { error: 'That does not look like a valid URL. Paste the full web address starting with https://.' };
  }

  if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname.includes('.')) {
    return { error: 'Please enter a valid web domain URL (for example https://www.reddit.com/r/...).' };
  }

  const host = parsed.hostname.toLowerCase();
  const isRedditHost =
    host === 'reddit.com' || host.endsWith('.reddit.com') || host === 'redd.it';

  const cleanNoHash = `${parsed.origin}${parsed.pathname}${parsed.search}`;
  const pathSegments = parsed.pathname.split('/').filter(Boolean);

  let platformType: DetectedPlatformType = 'News / Media Article';
  let subreddit: string | undefined;
  let commentId: string | undefined;

  if (isRedditHost) {
    const rIndex = pathSegments.findIndex((seg) => seg.toLowerCase() === 'r');
    if (rIndex !== -1 && pathSegments[rIndex + 1]) {
      subreddit = `r/${pathSegments[rIndex + 1]}`;
    }

    const commentsIdx = pathSegments.findIndex((seg) => seg.toLowerCase() === 'comments');
    // Reddit comment permalinks normally match /r/<sub>/comments/<postId>/<slug>/<commentId>
    // or /r/<sub>/comments/<postId>/comment/<commentId> or have ?context=
    if (
      (commentsIdx !== -1 && pathSegments.length >= commentsIdx + 4 && pathSegments[commentsIdx + 2] !== 'comment') ||
      (commentsIdx !== -1 && pathSegments[commentsIdx + 2] === 'comment' && Boolean(pathSegments[commentsIdx + 3])) ||
      parsed.searchParams.has('context')
    ) {
      platformType = 'Reddit Comment';
      commentId =
        pathSegments[commentsIdx + 2] === 'comment'
          ? pathSegments[commentsIdx + 3]
          : pathSegments[commentsIdx + 3];
    } else {
      platformType = 'Reddit Thread';
    }
  }

  const cleanHostPath = `${parsed.hostname.replace(/^www\./i, '')}${parsed.pathname.replace(/\/$/, '')}`;
  const googleSiteCheckUrl = `https://www.google.com/search?q=${encodeURIComponent(`site:${cleanHostPath}`)}`;
  const googlePhraseCheckUrl = `https://www.google.com/search?q=${encodeURIComponent(`"${cleanNoHash}" OR "${cleanHostPath}"`)}`;
  const waybackUrl = `https://web.archive.org/web/*/${encodeURIComponent(cleanNoHash)}`;

  const eligibilityGuidance =
    platformType === 'Reddit Comment'
      ? `Targeted Reddit comment scopes start from ${BUSINESS_CONFIG.startingPrice} via Escrow.com when the comment violates Reddit Content Policy or applicable law (e.g., doxxing, harassment, impersonation, copyright, or actionable defamation).`
      : platformType === 'Reddit Thread'
      ? 'Full Reddit thread removal requires identifiable Reddit Content Policy or legal grounds. Truthful reviews or ordinary community criticism are declined.'
      : 'News and publisher articles are reviewed for factual inaccuracy, privacy exposure, expunged/dismissed records, or noindex/correction feasibility before quoting.';

  return {
    base: {
      normalizedUrl: cleanNoHash,
      hostname: parsed.hostname,
      platformType,
      subreddit,
      commentId,
      googleSiteCheckUrl,
      googlePhraseCheckUrl,
      waybackUrl,
      eligibilityGuidance,
    },
  };
}

export function AuditCheckerPage({
  onRequestQuote,
  onNavigatePage,
}: AuditCheckerPageProps) {
  const [inputUrl, setInputUrl] = useState('');
  const [validationError, setValidationError] = useState('');
  const [result, setResult] = useState<LinkInspectionResult | null>(null);

  const runInspection = async (rawValue: string) => {
    setValidationError('');
    const checked = classifyAndBuildLinks(rawValue);
    if (checked.error || !checked.base) {
      setResult(null);
      setValidationError(checked.error || 'Invalid URL.');
      return;
    }

    const base = checked.base;
    setResult({
      ...base,
      probeStatus: 'checking',
      probeMessage: 'Checking source reachability in browser...',
    });

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);

    try {
      // Attempt lightweight fetch; handle CORS gracefully if blocked by browser or remote host
      const isRedditTarget =
        base.platformType === 'Reddit Thread' || base.platformType === 'Reddit Comment';
      const probeTarget = isRedditTarget
        ? `${base.normalizedUrl.replace(/\/$/, '')}/.json`
        : base.normalizedUrl;

      const res = await fetch(probeTarget, {
        method: 'GET',
        mode: 'cors',
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (res.status === 404 || res.status === 410) {
        setResult({
          ...base,
          probeStatus: 'source-removed',
          probeMessage: `Remote endpoint returned HTTP ${res.status} (Not Found / Gone). If this URL still appears on Google, use the Google index link below or request Google Outdated Content cleanup.`,
        });
        return;
      }

      if (res.ok) {
        setResult({
          ...base,
          probeStatus: 'live-confirmed',
          probeMessage: `Source endpoint responded HTTP ${res.status}. Open the live link and Google checks below to inspect whether the post text is active or already displays a Reddit removal notice.`,
        });
        return;
      }

      setResult({
        ...base,
        probeStatus: 'cors-restricted',
        probeMessage: `Remote host responded HTTP ${res.status} or restricted cross origin browser inspection. Use the direct one click Google Index and Source checks below.`,
      });
    } catch {
      clearTimeout(timer);
      setResult({
        ...base,
        probeStatus: 'cors-restricted',
        probeMessage:
          'Direct browser inspection was blocked by the remote server’s CORS security headers (expected for most Reddit and news domains). Use the one click Google Index, Cache Phrase, and Source links below to verify status immediately.',
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runInspection(inputUrl);
  };

  return (
    <main className="flex-1 bg-[#090D16] text-[#F8FAFC]">
      <section className="pt-12 pb-14 lg:pt-20 lg:pb-16 bg-gradient-to-b from-[#090D16] via-[#0B0F19] to-[#090D16] pw-grid-bg border-b border-slate-800">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
            FREE CLIENT SIDE TOOL
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] text-balance">
            Free Link &amp; Deindex Audit Checker
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[68ch]">
            Paste any Reddit thread, Reddit comment permalink, or news article URL below to verify
            its structure, launch instant Google <code className="font-mono text-[#60A5FA]">site:</code>{' '}
            and cached phrase lookups, and review next steps for Escrow.com removal screening.
          </p>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-[#0F172A] border border-slate-800 p-5 sm:p-6 shadow-xl space-y-4"
          >
            <label
              htmlFor="audit-checker-url"
              className="block text-xs font-mono font-bold text-slate-300"
            >
              Paste Reddit Thread, Reddit Comment, or News Article URL
            </label>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="audit-checker-url"
                  type="text"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="https://www.reddit.com/r/subreddit/comments/..."
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>
              <button
                type="submit"
                className="pw-btn-primary inline-flex items-center justify-center gap-2 text-white font-bold text-sm px-6 py-3.5 rounded-xl border border-blue-500/40 cursor-pointer shrink-0 min-h-[46px]"
              >
                <FileSearch className="w-4 h-4" />
                <span>Inspect URL</span>
              </button>
            </div>

            {validationError && (
              <div className="flex items-start gap-2 text-xs text-rose-300 bg-rose-950/40 border border-rose-500/40 rounded-lg px-3.5 py-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{validationError}</span>
              </div>
            )}

            <p className="text-[11px] text-slate-400">
              Runs locally in your browser. URLs tested here are not stored or submitted until you
              click &ldquo;Request Removal Quote&rdquo; and complete the audit form.
            </p>
          </form>
        </div>
      </section>

      <section className="py-14 bg-[#0B0F19] border-b border-slate-800">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {result ? (
            <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-[#60A5FA] font-bold uppercase tracking-wider">
                    Audit Summary Card
                  </div>
                  <h2 className="font-display text-2xl font-extrabold text-white">
                    Detected Platform: {result.platformType}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 break-all">
                    <span>Host: {result.hostname}</span>
                    {result.subreddit && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Community: {result.subreddit}</span>
                      </>
                    )}
                    {result.commentId && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Comment ID: {result.commentId}</span>
                      </>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestQuote(result.normalizedUrl)}
                  className="pw-btn-primary inline-flex items-center justify-center gap-2 text-white font-bold text-sm px-5 py-3 rounded-xl border border-blue-500/40 cursor-pointer shrink-0 min-h-[44px]"
                >
                  <span>Request Removal Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Client side reachability note */}
              <div className="rounded-xl bg-[#090D16] border border-slate-800 p-4 space-y-1.5">
                <div className="text-xs font-mono font-bold text-slate-200 flex items-center gap-2">
                  {result.probeStatus === 'source-removed' ? (
                    <CheckCircle2 className="w-4 h-4 text-[#60A5FA]" />
                  ) : (
                    <Globe className="w-4 h-4 text-[#60A5FA]" />
                  )}
                  <span>Browser Fetch Status</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {result.probeMessage}
                </p>
              </div>

              {/* One Click Google Verification Links */}
              <div className="space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                  Direct Google Index &amp; Verification Links
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={result.googleSiteCheckUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#090D16] hover:bg-slate-900 border border-slate-700 hover:border-blue-500/50 p-4 flex items-center justify-between gap-3 transition-colors min-h-[48px]"
                  >
                    <div>
                      <div className="text-sm font-bold text-white">
                        1. Open Exact Google Index Check
                      </div>
                      <div className="text-xs text-slate-400 font-mono mt-0.5">
                        Runs live site: query on Google
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  </a>

                  <a
                    href={result.googlePhraseCheckUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#090D16] hover:bg-slate-900 border border-slate-700 hover:border-blue-500/50 p-4 flex items-center justify-between gap-3 transition-colors min-h-[48px]"
                  >
                    <div>
                      <div className="text-sm font-bold text-white">
                        2. Open Google Cache / Exact Phrase Check
                      </div>
                      <div className="text-xs text-slate-400 font-mono mt-0.5">
                        Checks quoted URL &amp; snippet traces
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  </a>

                  <a
                    href={result.normalizedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#090D16] hover:bg-slate-900 border border-slate-700 hover:border-slate-500 p-4 flex items-center justify-between gap-3 transition-colors min-h-[48px]"
                  >
                    <div>
                      <div className="text-sm font-bold text-white">
                        3. Open Source URL Directly
                      </div>
                      <div className="text-xs text-slate-400 font-mono mt-0.5">
                        Inspect live thread, comment, or 404 state
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                  </a>

                  <a
                    href={result.waybackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#090D16] hover:bg-slate-900 border border-slate-700 hover:border-slate-500 p-4 flex items-center justify-between gap-3 transition-colors min-h-[48px]"
                  >
                    <div>
                      <div className="text-sm font-bold text-white">
                        4. Check Public Archive Snapshots
                      </div>
                      <div className="text-xs text-slate-400 font-mono mt-0.5">
                        Opens Wayback Machine history check
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Next Steps & Escrow Guidance */}
              <div className="rounded-xl bg-[#090D16] border border-slate-800 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#60A5FA]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Eligibility &amp; Escrow Guidance</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {result.eligibilityGuidance}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                  <button
                    type="button"
                    onClick={() => onRequestQuote(result.normalizedUrl)}
                    className="text-[#60A5FA] font-bold underline cursor-pointer"
                  >
                    Pass this URL to Free Audit Form →
                  </button>
                  <a
                    href="/eligibility"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePage('eligibility');
                    }}
                    className="text-slate-300 hover:text-white underline"
                  >
                    Eligibility &amp; Ethics Rules
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-6 space-y-2.5">
                <div className="font-mono text-xs font-bold text-[#60A5FA]">01. URL DETECTION</div>
                <h2 className="font-display text-lg font-extrabold text-white">
                  Thread vs. Comment Scope
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Detects automatically whether your URL targets an entire Reddit post, a single
                  defamatory comment permalink (starting from {BUSINESS_CONFIG.startingPrice}), or an
                  external news article.
                </p>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-6 space-y-2.5">
                <div className="font-mono text-xs font-bold text-[#60A5FA]">02. INDEX VERIFICATION</div>
                <h2 className="font-display text-lg font-extrabold text-white">
                  Instant Google Checks
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Generates direct <code className="font-mono text-slate-200">site:</code> and exact
                  phrase search links so you can immediately verify whether Google still indexes a
                  removed or edited page.
                </p>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-6 space-y-2.5">
                <div className="font-mono text-xs font-bold text-[#60A5FA]">03. ESCROW HANDOFF</div>
                <h2 className="font-display text-lg font-extrabold text-white">
                  Prefilled Quote Request
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Pass your verified URL directly into our free 24 hour eligibility intake. Eligible
                  engagements settle only on verified delivery via{' '}
                  <span className="inline-flex items-center gap-1 text-white font-semibold">
                    <Lock className="w-3 h-3 text-[#60A5FA]" /> Escrow.com
                  </span>
                  .
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default AuditCheckerPage;
