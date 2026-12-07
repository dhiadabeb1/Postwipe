import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  UserCheck,
  ShieldCheck,
} from 'lucide-react';
import {
  BLOG_ARTICLES_DATA,
  type LongFormBlogArticle,
} from '../data/blogArticles';
import type { AppPageRoute } from '../utils/seoSchema';
import { BUSINESS_CONFIG } from '../config/business';

interface BlogSectionPageProps {
  selectedSlug: string;
  hasSlug: boolean;
  onSelectBlog: (slug?: string) => void;
  onNavigatePath: (href: string) => void;
  onNavigatePage: (page: AppPageRoute, targetHash?: string) => void;
}

function renderRichParagraph(
  paragraph: string,
  onNavigatePath: (href: string) => void
): React.ReactNode {
  const tokenRegex = /\[([^\]]+)\]\((\/[^\s)]+)\)/g;
  const nodes: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(paragraph)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(paragraph.slice(lastIdx, match.index));
    }
    const label = match[1];
    const href = match[2];
    nodes.push(
      <a
        key={`${match.index}-${href}`}
        href={href}
        onClick={(e) => {
          e.preventDefault();
          onNavigatePath(href);
        }}
        className="text-[#60A5FA] hover:text-blue-300 underline underline-offset-2 font-medium"
      >
        {label}
      </a>
    );
    lastIdx = match.index + match[0].length;
  }

  if (lastIdx < paragraph.length) {
    nodes.push(paragraph.slice(lastIdx));
  }

  return nodes;
}

export function BlogSectionPage({
  selectedSlug,
  hasSlug,
  onSelectBlog,
  onNavigatePath,
  onNavigatePage,
}: BlogSectionPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const activeArticle: LongFormBlogArticle =
    BLOG_ARTICLES_DATA.find((a) => a.slug === selectedSlug) || BLOG_ARTICLES_DATA[0];

  if (!hasSlug) {
    return (
      <main className="flex-1 bg-[#090D16] text-[#F8FAFC]">
        <section className="pt-14 pb-16 lg:pt-20 lg:pb-20 bg-gradient-to-b from-[#090D16] via-[#0B0F19] to-[#090D16] pw-grid-bg border-b border-slate-800">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
              POSTWIPE EDITORIAL BLOG
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] max-w-3xl">
              In Depth Reddit Removal, Google Deindexing &amp; Escrow Guides
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[68ch]">
              Long form reference guides covering realistic removal pricing, how Google updates
              deleted Reddit URLs, and how Escrow.com buyer protection operates. Also browse our{' '}
              <a
                href="/insights"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('insights');
                }}
                className="text-[#60A5FA] underline"
              >
                Q&amp;A Reference Guides
              </a>{' '}
              or test your URL in our{' '}
              <a
                href="/audit-checker"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('audit-checker');
                }}
                className="text-[#60A5FA] underline"
              >
                Free Link Audit Checker
              </a>
              .
            </p>
          </div>
        </section>

        <section className="py-16 bg-[#0B0F19] border-b border-slate-800">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {BLOG_ARTICLES_DATA.map((post) => (
              <article
                key={post.id}
                className="pw-card rounded-2xl border border-slate-800 bg-[#0F172A] p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                    <span>{post.updatedDateDisplay}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.tags[0]}</span>
                  </div>

                  <h2 className="font-display text-xl font-extrabold text-white leading-snug">
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectBlog(post.slug);
                      }}
                      className="hover:text-[#60A5FA] transition-colors"
                    >
                      {post.title}
                    </a>
                  </h2>

                  <p className="text-sm text-slate-300 leading-relaxed">{post.quickAnswer}</p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-slate-400">
                    By {BUSINESS_CONFIG.guideAuthorName}
                  </span>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectBlog(post.slug);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#60A5FA] hover:text-blue-300 min-h-[40px]"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-[#090D16] text-[#F8FAFC]">
      <article className="py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb & Header */}
          <div className="space-y-5 border-b border-slate-800 pb-8 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectBlog(undefined);
                }}
                className="text-[#60A5FA] hover:underline"
              >
                Blog
              </a>
              <span aria-hidden="true">/</span>
              <span>{activeArticle.tags.join(' · ')}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {activeArticle.updatedDateDisplay}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.12] text-balance">
              {activeArticle.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[70ch]">
              {activeArticle.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span>
                  Author:{' '}
                  <strong className="text-slate-200">{BUSINESS_CONFIG.guideAuthorName}</strong>
                </span>
              </span>
              {BUSINESS_CONFIG.guideReviewerName.trim() && (
                <span>
                  Reviewer:{' '}
                  <strong className="text-slate-200">{BUSINESS_CONFIG.guideReviewerName}</strong>
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#60A5FA]">
                  <BookOpen className="w-4 h-4" />
                  <span>Related Service Pages</span>
                </div>
                <ul className="space-y-2.5 text-xs">
                  {activeArticle.relatedLandingLinks.map((lnk) => (
                    <li key={lnk.href}>
                      <a
                        href={lnk.href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigatePath(lnk.href);
                        }}
                        className="text-slate-200 hover:text-[#60A5FA] underline underline-offset-2 font-medium inline-block py-1"
                      >
                        → {lnk.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#60A5FA]">
                  <Lock className="w-4 h-4" />
                  <span>Free Link Screening</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Unsure whether a Reddit post, comment, or news article qualifies? Submit it for a
                  free initial review ({BUSINESS_CONFIG.auditTurnaround}). Starting from{' '}
                  {BUSINESS_CONFIG.startingPrice} via Escrow.com if eligible.
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="/#audit-form"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePage('reddit', '#audit-form');
                    }}
                    className="pw-btn-primary w-full inline-flex items-center justify-center gap-2 text-white font-bold text-xs py-3 px-4 rounded-xl min-h-[44px]"
                  >
                    <span>Submit Link for Free Audit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/audit-checker"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePage('audit-checker');
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#090D16] hover:bg-slate-900 border border-slate-700 text-slate-200 font-semibold text-xs py-2.5 px-4 rounded-xl min-h-[42px]"
                  >
                    <span>Run Free Audit Checker Tool</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Body */}
            <div className="lg:col-span-8 space-y-10">
              {/* Quick Answer */}
              <div className="rounded-2xl bg-[#0F172A] border border-blue-500/30 p-6 sm:p-7 space-y-2.5">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Quick Summary</span>
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
                  {activeArticle.quickAnswer}
                </p>
              </div>

              {/* Long form sections */}
              <div className="space-y-9">
                {activeArticle.sections.map((sec) => (
                  <section key={sec.heading} className="space-y-4">
                    <h2 className="font-display text-2xl sm:text-[26px] font-extrabold text-white tracking-tight">
                      {sec.heading}
                    </h2>
                    <div className="space-y-4 text-[15.5px] sm:text-base text-slate-300 leading-[1.75] max-w-[72ch]">
                      {sec.paragraphs.map((p, idx) => (
                        <p key={idx}>{renderRichParagraph(p, onNavigatePath)}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              {/* FAQs */}
              <section className="pt-8 border-t border-slate-800 space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-white">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {activeArticle.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={faq.q}
                        className="rounded-xl bg-[#0F172A] border border-slate-800 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer min-h-[46px]"
                        >
                          <span className="font-display text-base font-bold text-white">{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#60A5FA] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 pt-2 text-sm text-slate-300 leading-relaxed border-t border-slate-800/80">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Other Articles Strip */}
              <section className="pt-8 border-t border-slate-800 space-y-4">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                  Continue Reading
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BLOG_ARTICLES_DATA.filter((a) => a.slug !== activeArticle.slug).map((other) => (
                    <a
                      key={other.id}
                      href={`/blog/${other.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectBlog(other.slug);
                      }}
                      className="rounded-xl bg-[#0F172A] hover:bg-slate-900 border border-slate-800 hover:border-slate-700 p-5 space-y-2 transition-colors"
                    >
                      <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                        <Clock className="w-3 h-3 text-[#60A5FA]" />
                        <span>{other.readTime}</span>
                      </div>
                      <div className="font-display text-base font-bold text-white leading-snug">
                        {other.title}
                      </div>
                    </a>
                  ))}
                </div>
              </section>

              {/* Bottom CTA */}
              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#60A5FA]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Zero Upfront Retainers · Escrow.com Only</span>
                  </div>
                  <div className="font-display text-lg font-extrabold text-white">
                    Ready for a Free Eligibility Audit?
                  </div>
                </div>
                <a
                  href="/#audit-form"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('reddit', '#audit-form');
                  }}
                  className="pw-btn-primary inline-flex items-center justify-center gap-2 text-white font-bold text-sm px-5 py-3 rounded-xl border border-blue-500/40 shrink-0 min-h-[44px]"
                >
                  <span>Request Free Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}

export default BlogSectionPage;
