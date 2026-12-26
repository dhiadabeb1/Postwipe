import React, { Suspense, lazy, useState, useEffect } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Search,
  Globe,
  Scale,
  EyeOff,
  Check,
  ExternalLink,
  Zap,
  MessageSquareOff,
  Video,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  XCircle,
  Mail,
  Menu,
  X,
  Star,
} from 'lucide-react';
import { PostWipeLogoMark } from './components/PostWipeLogoMark';
import { InsightsAndCompliance } from './components/InsightsAndCompliance';
import { ReviewsPage, REVIEWS_PAGE_FAQS } from './components/ReviewsPage';
import { AboutPage } from './components/AboutPage';
import { NewsRemovalPage } from './components/NewsRemovalPage';
import { EligibilityPage } from './components/EligibilityPage';
import { LegalPoliciesPage } from './components/LegalPoliciesPage';
import { ProgrammaticLandingPage } from './components/ProgrammaticLandingPage';
import { AuditCheckerPage } from './components/AuditCheckerPage';
import { BlogSectionPage } from './components/BlogSectionPage';
import { AeoComparisonTable } from './components/AeoBlogPostTemplate';
import { INSIGHTS_ARTICLES_META } from './data/insightsMeta';
import { BLOG_ARTICLES_DATA } from './data/blogArticles';
import {
  PROGRAMMATIC_LANDING_PAGES,
  type ProgrammaticLandingSlug,
} from './data/programmaticPages';
import { BUSINESS_CONFIG } from './config/business';
import { buildDirectEmailUrl } from './services/formSubmission';
import {
  buildWhatsAppUrl,
  WEB3FORMS_ACCESS_KEY,
  WHATSAPP_BASE_URL,
  type SubmittedCaseDetails,
} from './types/caseDetails';
import {
  type AppPageRoute,
  ROUTE_SEO,
  INSIGHTS_INDEX_SEO,
  BLOG_INDEX_SEO,
  GUIDE_SEO_OVERRIDES,
  BLOG_SEO_OVERRIDES,
  HOMEPAGE_FIVE_FAQS,
  buildHomepageSchema,
  buildAboutPageSchema,
  buildStaticWebPageSchema,
  buildArticlePageSchema,
  buildServicePageSchema,
  buildInsightsIndexSchema,
  buildBlogIndexSchema,
  buildAuditCheckerSchema,
  buildProgrammaticLandingSchema,
  syncJsonLdSchema,
  syncPageHeadMetadata,
} from './utils/seoSchema';

const ScheduleCallModal = lazy(() => import('./components/ScheduleCallModal'));
const MobileMenuDrawer = lazy(() => import('./components/MobileMenuDrawer'));
const SolutionsDropdown = lazy(() =>
  import('./components/NavDropdownMenu').then((m) => ({ default: m.SolutionsDropdown }))
);
const ProtocolDropdown = lazy(() =>
  import('./components/NavDropdownMenu').then((m) => ({ default: m.ProtocolDropdown }))
);

interface RouteResolution {
  page: AppPageRoute;
  articleId: string;
  hasSlug: boolean;
  blogSlug: string;
  hasBlogSlug: boolean;
}

export function resolveRouteFromLocation(pathname: string, hash = ''): RouteResolution {
  const path =
    pathname
      .toLowerCase()
      .replace(/\/+$/, '')
      .replace(/\.html$/, '') || '/';
  const cleanHash = hash.toLowerCase();

  if (path === '/audit-checker') {
    return {
      page: 'audit-checker',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path === '/remove-reddit-post-from-google') {
    return {
      page: 'remove-reddit-post-from-google',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path === '/remove-reddit-comment-defamation') {
    return {
      page: 'remove-reddit-comment-defamation',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path === '/suppress-negative-news-articles') {
    return {
      page: 'suppress-negative-news-articles',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path === '/google-search-deindexing-service') {
    return {
      page: 'google-search-deindexing-service',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path === '/online-reputation-management-escrow') {
    return {
      page: 'online-reputation-management-escrow',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path.startsWith('/blog')) {
    const matchedBlog = BLOG_ARTICLES_DATA.find((post) => path.includes(post.slug));
    return {
      page: 'blog',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: matchedBlog ? matchedBlog.slug : BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: Boolean(matchedBlog),
    };
  }
  if (path.startsWith('/eligibility')) {
    return {
      page: 'eligibility',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path.startsWith('/escrow-policy')) {
    return {
      page: 'escrow',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path.startsWith('/terms')) {
    return {
      page: 'terms',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path.startsWith('/privacy')) {
    return {
      page: 'privacy',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path.startsWith('/about') || cleanHash.includes('about')) {
    return {
      page: 'about',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path.startsWith('/insights') || cleanHash.includes('insights')) {
    const matched = INSIGHTS_ARTICLES_META.find((art) => path.includes(art.slug));
    return {
      page: 'insights',
      articleId: matched ? matched.id : INSIGHTS_ARTICLES_META[0].id,
      hasSlug: Boolean(matched),
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path.startsWith('/news-removal') || cleanHash.includes('news')) {
    return {
      page: 'news',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }
  if (path.startsWith('/reviews') || cleanHash.includes('review')) {
    return {
      page: 'reviews',
      articleId: INSIGHTS_ARTICLES_META[0].id,
      hasSlug: false,
      blogSlug: BLOG_ARTICLES_DATA[0].slug,
      hasBlogSlug: false,
    };
  }

  return {
    page: 'reddit',
    articleId: INSIGHTS_ARTICLES_META[0].id,
    hasSlug: false,
    blogSlug: BLOG_ARTICLES_DATA[0].slug,
    hasBlogSlug: false,
  };
}

export function App({ initialPath }: { initialPath?: string }) {
  const initialResolution = resolveRouteFromLocation(
    initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'),
    typeof window !== 'undefined' && !initialPath ? window.location.hash : ''
  );

  const [urlInput, setUrlInput] = useState('');
  const [issueInput, setIssueInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [companyInput, setCompanyInput] = useState('');
  const [removalScope, setRemovalScope] = useState<'full-thread' | 'comment-only' | 'review-audit'>('full-thread');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedCase, setSubmittedCase] = useState<SubmittedCaseDetails | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [previewMode, setPreviewMode] = useState<'after' | 'before'>('after');
  const [activeProofIndex, setActiveProofIndex] = useState<number>(0);

  const exampleSlides = [
    {
      id: 'EX-01',
      subreddit: 'r/Lighting',
      caption: 'Redacted example post showing Reddit filter removal notice',
      image: '/assets/aistudio/Screenshot_2026-10-26_at_02.55.40_4bfa1df0.webp',
    },
    {
      id: 'EX-02',
      subreddit: 'r/IndianEngineers',
      caption: 'Redacted example post showing Reddit filter removal notice',
      image: '/assets/aistudio/Screenshot_2026-10-26_at_03.24.49_b07a1d32.webp',
    },
    {
      id: 'EX-03',
      subreddit: 'r/IndiaCareers',
      caption: 'Redacted example post showing moderator removal notice on Reddit',
      image: '/assets/aistudio/Screenshot_2026-10-26_at_03.24.43_6ad6a35b.webp',
    },
    {
      id: 'EX-04',
      subreddit: 'r/cscareerquestions',
      caption: 'Redacted example post showing moderator removal notice on Reddit',
      image: '/assets/aistudio/Screenshot_2026-10-26_at_03.24.56_496a2012.webp',
    },
    {
      id: 'EX-05',
      subreddit: 'r/gambling',
      caption: 'Redacted example post showing moderator removal notice on Reddit',
      image: '/assets/aistudio/Screenshot_2026-10-26_at_03.23.27_a3d91ed2.webp',
    },
    {
      id: 'EX-06',
      subreddit: 'r/website',
      caption: 'Example post showing Reddit filter removal notice',
      image: '/assets/aistudio/Screenshot_2026-10-26_at_03.24.08_848815a3.webp',
    },
    {
      id: 'EX-07',
      subreddit: 'r/PiracyArchive',
      caption: 'Example post showing Reddit filter removal notice',
      image: '/assets/aistudio/Screenshot_2026-10-26_at_03.24.19_e5af89ad.webp',
    },
    {
      id: 'EX-08',
      subreddit: 'r/PiratingWebsites',
      caption: 'Example post showing Reddit filter removal notice',
      image: '/assets/aistudio/Screenshot_2026-10-26_at_03.24.30_ebca3f99.webp',
    },
  ];
  const currentExampleSlide = exampleSlides[activeProofIndex] || exampleSlides[0];

  const [activePage, setActivePage] = useState<AppPageRoute>(initialResolution.page);
  const [selectedInsightId, setSelectedInsightId] = useState<string>(initialResolution.articleId);
  const [hasInsightSlug, setHasInsightSlug] = useState<boolean>(initialResolution.hasSlug);
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string>(initialResolution.blogSlug);
  const [hasBlogSlug, setHasBlogSlug] = useState<boolean>(initialResolution.hasBlogSlug);

  useEffect(() => {
    const handlePopState = () => {
      const next = resolveRouteFromLocation(window.location.pathname, window.location.hash);
      setActivePage(next.page);
      setSelectedInsightId(next.articleId);
      setHasInsightSlug(next.hasSlug);
      setSelectedBlogSlug(next.blogSlug);
      setHasBlogSlug(next.hasBlogSlug);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const switchPage = (
    page: AppPageRoute,
    targetHash?: string,
    articleSlug?: string
  ) => {
    setActivePage(page);
    setHasInsightSlug(page === 'insights' && Boolean(articleSlug));
    if (page === 'blog') {
      setHasBlogSlug(Boolean(articleSlug));
      if (articleSlug) {
        setSelectedBlogSlug(articleSlug);
      }
    } else {
      setHasBlogSlug(false);
    }

    if (typeof window !== 'undefined') {
      const basePath =
        page === 'reddit'
          ? '/'
          : page === 'insights'
          ? `/insights${articleSlug ? `/${articleSlug}` : ''}`
          : page === 'blog'
          ? `/blog${articleSlug ? `/${articleSlug}` : ''}`
          : ROUTE_SEO[page].path;
      const newUrl = `${basePath}${targetHash ? targetHash : ''}`;
      try {
        window.history.pushState({ page }, '', newUrl);
      } catch {
        // Ignore history restrictions in sandboxed environments
      }
      if (targetHash) {
        setTimeout(() => {
          const el = document.querySelector(targetHash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleNavigateHref = (href: string) => {
    const [rawPath, hashPart] = href.split('#');
    const clean = rawPath.replace(/\.html$/, '') || '/';
    const targetHash = hashPart ? `#${hashPart}` : undefined;
    if (clean.startsWith('/blog')) {
      const matched = BLOG_ARTICLES_DATA.find((b) => clean.includes(b.slug));
      switchPage('blog', targetHash, matched ? matched.slug : undefined);
    } else if (clean.startsWith('/insights')) {
      const matched = INSIGHTS_ARTICLES_META.find((art) => clean.includes(art.slug));
      if (matched) setSelectedInsightId(matched.id);
      switchPage('insights', targetHash, matched ? matched.slug : undefined);
    } else if (clean.startsWith('/audit-checker')) {
      switchPage('audit-checker', targetHash);
    } else if (clean.startsWith('/remove-reddit-post-from-google')) {
      switchPage('remove-reddit-post-from-google', targetHash);
    } else if (clean.startsWith('/remove-reddit-comment-defamation')) {
      switchPage('remove-reddit-comment-defamation', targetHash);
    } else if (clean.startsWith('/suppress-negative-news-articles')) {
      switchPage('suppress-negative-news-articles', targetHash);
    } else if (clean.startsWith('/google-search-deindexing-service')) {
      switchPage('google-search-deindexing-service', targetHash);
    } else if (clean.startsWith('/online-reputation-management-escrow')) {
      switchPage('online-reputation-management-escrow', targetHash);
    } else if (clean.startsWith('/news-removal')) {
      switchPage('news', targetHash);
    } else if (clean.startsWith('/reviews')) {
      switchPage('reviews', targetHash);
    } else if (clean.startsWith('/about')) {
      switchPage('about', targetHash);
    } else if (clean.startsWith('/eligibility')) {
      switchPage('eligibility', targetHash);
    } else if (clean.startsWith('/escrow-policy')) {
      switchPage('escrow', targetHash);
    } else if (clean.startsWith('/terms')) {
      switchPage('terms', targetHash);
    } else if (clean.startsWith('/privacy')) {
      switchPage('privacy', targetHash);
    } else {
      switchPage('reddit', targetHash);
    }
  };

  useEffect(() => {
    if (activePage === 'about') {
      syncPageHeadMetadata(ROUTE_SEO.about);
      syncJsonLdSchema(buildAboutPageSchema());
    } else if (activePage === 'audit-checker') {
      syncPageHeadMetadata(ROUTE_SEO['audit-checker']);
      syncJsonLdSchema(buildAuditCheckerSchema());
    } else if (
      activePage === 'remove-reddit-post-from-google' ||
      activePage === 'remove-reddit-comment-defamation' ||
      activePage === 'suppress-negative-news-articles' ||
      activePage === 'google-search-deindexing-service' ||
      activePage === 'online-reputation-management-escrow'
    ) {
      const pageData = PROGRAMMATIC_LANDING_PAGES[activePage];
      syncPageHeadMetadata(ROUTE_SEO[activePage]);
      syncJsonLdSchema(
        buildProgrammaticLandingSchema(activePage, pageData.serviceType, pageData.faqs)
      );
    } else if (activePage === 'eligibility') {
      syncPageHeadMetadata(ROUTE_SEO.eligibility);
      syncJsonLdSchema(buildStaticWebPageSchema('eligibility', 'Eligibility & Ethics Policy'));
    } else if (activePage === 'escrow') {
      syncPageHeadMetadata(ROUTE_SEO.escrow);
      syncJsonLdSchema(buildStaticWebPageSchema('escrow', 'Refund & Escrow Policy'));
    } else if (activePage === 'terms') {
      syncPageHeadMetadata(ROUTE_SEO.terms);
      syncJsonLdSchema(buildStaticWebPageSchema('terms', 'Terms of Service'));
    } else if (activePage === 'privacy') {
      syncPageHeadMetadata(ROUTE_SEO.privacy);
      syncJsonLdSchema(buildStaticWebPageSchema('privacy', 'Privacy Policy'));
    } else if (activePage === 'blog') {
      const activeBlogPost =
        BLOG_ARTICLES_DATA.find((post) => post.slug === selectedBlogSlug) || BLOG_ARTICLES_DATA[0];
      if (hasBlogSlug) {
        const override = BLOG_SEO_OVERRIDES[activeBlogPost.slug];
        syncPageHeadMetadata({
          title: override?.title || `${activeBlogPost.title} | PostWipe`,
          description: override?.description || activeBlogPost.executiveSummary,
          canonicalUrl: `https://postwipe.com/blog/${activeBlogPost.slug}`,
          ogType: 'article',
        });
        syncJsonLdSchema(buildArticlePageSchema(activeBlogPost, 'blog'));
      } else {
        syncPageHeadMetadata(BLOG_INDEX_SEO);
        syncJsonLdSchema(buildBlogIndexSchema());
      }
    } else if (activePage === 'insights') {
      const activeArticle =
        INSIGHTS_ARTICLES_META.find((art) => art.id === selectedInsightId) ||
        INSIGHTS_ARTICLES_META[0];
      if (hasInsightSlug) {
        const override = GUIDE_SEO_OVERRIDES[activeArticle.slug];
        syncPageHeadMetadata({
          title: override?.title || `${activeArticle.title} | PostWipe`,
          description: override?.description || activeArticle.executiveSummary,
          canonicalUrl: `https://postwipe.com/insights/${activeArticle.slug}`,
          ogType: 'article',
        });
        syncJsonLdSchema(buildArticlePageSchema(activeArticle, 'insights'));
      } else {
        syncPageHeadMetadata(INSIGHTS_INDEX_SEO);
        syncJsonLdSchema(buildInsightsIndexSchema());
      }
    } else if (activePage === 'news') {
      syncPageHeadMetadata(ROUTE_SEO.news);
      syncJsonLdSchema(buildServicePageSchema('news'));
    } else if (activePage === 'reviews') {
      syncPageHeadMetadata(ROUTE_SEO.reviews);
      syncJsonLdSchema(buildServicePageSchema('reviews', REVIEWS_PAGE_FAQS));
    } else {
      syncPageHeadMetadata(ROUTE_SEO.reddit);
      syncJsonLdSchema(buildHomepageSchema());
    }
  }, [activePage, selectedInsightId, hasInsightSlug, selectedBlogSlug, hasBlogSlug]);

  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openNavDropdown, setOpenNavDropdown] = useState<'solutions' | 'protocol' | null>(null);

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim() || !issueInput.trim() || !emailInput.trim()) return;

    setIsSubmitting(true);
    setSubmitError('');

    const generatedCaseId = `PW-${Math.floor(100000 + Math.random() * 900000)}`;
    const cleanName = nameInput.trim() || 'Not provided';
    const cleanEmail = emailInput.trim();
    const cleanUrl = urlInput.trim();
    const cleanCompany = companyInput.trim();
    const cleanIssue = issueInput.trim();
    const cleanScope =
      removalScope === 'full-thread'
        ? 'Full Thread Removal + Search Snippet Refresh'
        : removalScope === 'comment-only'
        ? 'Targeted Comment Removal'
        : 'Review Policy Evaluation';

    const isReviewScope = removalScope === 'review-audit';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New PostWipe ${isReviewScope ? 'Review' : 'Reddit'} Audit Request (${generatedCaseId})`,
          from_name: 'PostWipe Audit Desk',
          case_reference: generatedCaseId,
          service_type: isReviewScope ? 'Review Policy Evaluation' : 'Reddit Post & Comment Removal',
          name: cleanName,
          email: cleanEmail,
          company: cleanCompany || 'Not provided',
          target_url: cleanUrl,
          target_reddit_url: cleanUrl,
          audit_scope: cleanScope,
          context: cleanIssue,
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
          context: cleanIssue,
        });
      } else {
        setSubmitError(
          data.message ||
            'Submission was not accepted by Web3Forms. Please check your details or use WhatsApp.'
        );
      }
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : 'Network error while sending audit request';
      setSubmitError(
        `${errorMsg}. Please verify your connection or reach out directly on WhatsApp.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeWhatsAppUrl = buildWhatsAppUrl(submittedCase);

  return (
    <div className="min-h-screen flex flex-col bg-[#090D16] text-[#F8FAFC] selection:bg-blue-600/30 selection:text-white">
      {/* Header */}
      <header
        className="sticky top-0 z-50 bg-[#090D16]/95 backdrop-blur-xl border-b border-slate-800/80 shadow-md"
        onMouseLeave={() => setOpenNavDropdown(null)}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setOpenNavDropdown(null);
              switchPage('reddit');
            }}
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
          >
            <PostWipeLogoMark className="w-9 h-9 shadow-sm shadow-blue-600/20 group-hover:scale-[1.03] transition-transform duration-200" />
            <span className="font-display text-[22px] font-extrabold tracking-tight text-white leading-none">
              Post<span className="text-[#60A5FA]">Wipe</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1.5 text-[13.5px] font-semibold text-slate-300" aria-label="Primary navigation">
            <div
              className="relative"
              onMouseEnter={() => setOpenNavDropdown('solutions')}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenNavDropdown(openNavDropdown === 'solutions' ? null : 'solutions')
                }
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer min-h-[42px] whitespace-nowrap shrink-0 ${
                  activePage === 'reddit' ||
                  activePage === 'news' ||
                  activePage === 'reviews' ||
                  activePage === 'remove-reddit-post-from-google' ||
                  activePage === 'remove-reddit-comment-defamation' ||
                  activePage === 'suppress-negative-news-articles' ||
                  activePage === 'google-search-deindexing-service' ||
                  activePage === 'online-reputation-management-escrow'
                    ? 'text-white bg-slate-800/90 border border-slate-700/60'
                    : 'hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                    openNavDropdown === 'solutions' ? 'rotate-180 text-blue-400' : ''
                  }`}
                />
              </button>

              {openNavDropdown === 'solutions' && (
                <Suspense fallback={null}>
                  <SolutionsDropdown
                    activePage={activePage}
                    onSelectPage={(page) => {
                      setOpenNavDropdown(null);
                      switchPage(page);
                    }}
                  />
                </Suspense>
              )}
            </div>

            <a
              href="/audit-checker"
              onClick={(e) => {
                e.preventDefault();
                setOpenNavDropdown(null);
                switchPage('audit-checker');
              }}
              className={`px-3 py-2 rounded-lg transition-all cursor-pointer min-h-[42px] inline-flex items-center whitespace-nowrap shrink-0 ${
                activePage === 'audit-checker'
                  ? 'text-blue-400 bg-blue-950/60 font-bold border border-blue-500/30'
                  : 'hover:text-white hover:bg-slate-800/50'
              }`}
            >
              Audit Checker
            </a>

            <div
              className="relative"
              onMouseEnter={() => setOpenNavDropdown('protocol')}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenNavDropdown(openNavDropdown === 'protocol' ? null : 'protocol')
                }
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer min-h-[42px] whitespace-nowrap shrink-0 ${
                  activePage === 'eligibility' || activePage === 'escrow' || activePage === 'insights'
                    ? 'text-white bg-slate-800/90 border border-slate-700/60'
                    : 'hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <span>Escrow &amp; Rules</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                    openNavDropdown === 'protocol' ? 'rotate-180 text-blue-400' : ''
                  }`}
                />
              </button>

              {openNavDropdown === 'protocol' && (
                <Suspense fallback={null}>
                  <ProtocolDropdown
                    onClose={() => setOpenNavDropdown(null)}
                    onSwitchPage={(page, targetHash) => {
                      setOpenNavDropdown(null);
                      switchPage(page, targetHash);
                    }}
                  />
                </Suspense>
              )}
            </div>

            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                setOpenNavDropdown(null);
                switchPage('blog');
              }}
              className={`px-3 py-2 rounded-lg transition-all cursor-pointer min-h-[42px] inline-flex items-center whitespace-nowrap shrink-0 ${
                activePage === 'blog'
                  ? 'text-blue-400 bg-blue-950/60 font-bold border border-blue-500/30'
                  : 'hover:text-white hover:bg-slate-800/50'
              }`}
            >
              Blog
            </a>

            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                setOpenNavDropdown(null);
                switchPage('about');
              }}
              className={`px-3 py-2 rounded-lg transition-all cursor-pointer min-h-[42px] inline-flex items-center whitespace-nowrap shrink-0 ${
                activePage === 'about'
                  ? 'text-blue-400 bg-blue-950/60 font-bold border border-blue-500/30'
                  : 'hover:text-white hover:bg-slate-800/50'
              }`}
            >
              About
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 hover:text-white hover:border-slate-700 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <a
              href={
                activePage === 'news'
                  ? '#news-audit-form'
                  : activePage === 'reviews'
                  ? '#review-audit-form'
                  : '/#audit-form'
              }
              onClick={(e) => {
                e.preventDefault();
                switchPage(
                  activePage === 'news'
                    ? 'news'
                    : activePage === 'reviews'
                    ? 'reviews'
                    : 'reddit',
                  activePage === 'news'
                    ? '#news-audit-form'
                    : activePage === 'reviews'
                    ? '#review-audit-form'
                    : '#audit-form'
                );
              }}
              className="pw-btn-primary inline-flex items-center gap-2 text-white font-bold text-[13px] px-4 sm:px-5 py-2.5 rounded-xl border border-blue-500/40 cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              <span>Free Eligibility Audit</span>
              <ArrowRight className="w-4 h-4 text-blue-100 hidden sm:inline shrink-0" />
            </a>
          </div>
        </div>
      </header>

      {activePage === 'reddit' ? (
        <main className="flex-1">
          {/* SECTION 1: HERO */}
          <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-24 overflow-hidden bg-[#090D16] pw-grid-bg border-b border-slate-800">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7">
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-4">
                    Reddit Policy &amp; Legal Removal Support
                  </div>

                  <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.05] mb-6">
                    Removal Support for Policy Violating <span className="pw-hl">Reddit Posts</span> via Escrow.com.
                  </h1>

                  <div className="space-y-3.5 text-[16px] sm:text-[17.5px] text-slate-300 leading-relaxed max-w-2xl mb-8">
                    <p>
                      When a Reddit post or comment violates Reddit&apos;s Content Policy or applicable law, we submit documented removal requests through <strong className="text-white font-semibold">Reddit&apos;s official reporting and legal channels</strong> rather than arguing with commenters or volunteer moderators.
                    </p>
                    <p>
                      <strong className="text-white font-semibold">Pay on success via Escrow.com ({BUSINESS_CONFIG.startingPrice}):</strong> no upfront fee paid directly to us. Once source content is removed, we can submit Google Outdated Content Removal requests. Outcomes depend on Reddit and search engines and are not guaranteed.
                    </p>
                  </div>

                  <div className="space-y-4 mb-10">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                      <a
                        href="#audit-form"
                        className="pw-btn-primary inline-flex items-center justify-center gap-3 text-white font-extrabold text-[15.5px] px-7 py-4 rounded-xl border border-blue-500/40 cursor-pointer shrink-0 min-h-[48px]"
                      >
                        <span>Submit Reddit link for free audit</span>
                        <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setIsCallModalOpen(true)}
                        className="inline-flex items-center justify-center gap-2.5 bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-[15px] px-6 py-4 rounded-xl border border-slate-700 hover:border-slate-600 shadow-sm transition-all cursor-pointer shrink-0 min-h-[48px]"
                      >
                        <Video className="w-5 h-5 text-[#60A5FA]" />
                        <span>Schedule a Call</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="inline-flex items-center gap-3.5 bg-[#0F172A] px-4 py-3 rounded-xl border border-slate-800 shadow-md">
                        <div className="w-10 h-10 rounded-lg bg-blue-950/60 border border-blue-500/30 flex items-center justify-center shrink-0">
                          <Lock className="w-5 h-5 text-[#60A5FA]" />
                        </div>
                        <div>
                          <div className="font-display font-extrabold text-[15px] text-white">
                            Starts {BUSINESS_CONFIG.startingPrice} · Held by Escrow.com
                          </div>
                          <p className="text-xs text-slate-400 font-medium mt-0.5">
                            Free audit ({BUSINESS_CONFIG.auditTurnaround}) · Released on verified outcome or returned per Escrow terms
                          </p>
                        </div>
                      </div>

                      {BUSINESS_CONFIG.trustpilotUrl.trim() && (
                        <a
                          href={BUSINESS_CONFIG.trustpilotUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-3.5 bg-gradient-to-br from-[#0F172A] to-[#0B1E18] hover:from-[#11231D] hover:to-[#0E2920] px-4 py-3 rounded-xl border border-[#00B67A]/35 hover:border-[#00B67A]/75 shadow-md hover:shadow-[0_10px_28px_-10px_rgba(0,182,122,0.4)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B67A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16] min-h-[48px]"
                        >
                          <span className="w-10 h-10 rounded-lg bg-[#00B67A]/15 border border-[#00B67A]/35 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                            <Star className="w-5 h-5 text-[#00B67A] fill-[#00B67A]" />
                          </span>
                          <span className="flex flex-col text-left">
                            <span className="inline-flex items-center gap-1.5 font-display font-extrabold text-[15px] text-white leading-tight whitespace-nowrap">
                              <span>PostWipe on Trustpilot</span>
                              <ExternalLink className="w-3.5 h-3.5 text-[#00B67A] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                            <span className="text-xs text-[#6EE7B7]/85 group-hover:text-[#6EE7B7] font-medium mt-0.5 leading-tight transition-colors whitespace-nowrap">
                              Read or leave a review
                            </span>
                          </span>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800/80">
                    <div className="bg-[#0F172A] p-4 rounded-xl border border-slate-800 shadow-sm flex items-start gap-3">
                      <ShieldCheck className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                      <div>
                        <div className="text-[13px] font-bold text-white">Escrow.com Protection</div>
                        <p className="text-[11.5px] text-slate-400 leading-snug mt-0.5">
                          No upfront payment to PostWipe; third party escrow holds funds.
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#0F172A] p-4 rounded-xl border border-slate-800 shadow-sm flex items-start gap-3">
                      <Scale className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                      <div>
                        <div className="text-[13px] font-bold text-white">Official Channels Only</div>
                        <p className="text-[11.5px] text-slate-400 leading-snug mt-0.5">
                          Submitted via Reddit reporting &amp; legal forms, not mod DMs.
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#0F172A] p-4 rounded-xl border border-slate-800 shadow-sm flex items-start gap-3">
                      <EyeOff className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                      <div>
                        <div className="text-[13px] font-bold text-white">Strict Eligibility Rules</div>
                        <p className="text-[11.5px] text-slate-400 leading-snug mt-0.5">
                          We decline takedowns targeting truthful reviews or criticism.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Illustrative Workflow Widget */}
                <div className="lg:col-span-5">
                  <div className="bg-[#0F172A] text-white rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
                    <div className="px-5 py-3.5 bg-[#0B0F19] text-white border-b border-slate-800 flex items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-[11px] text-[#60A5FA] font-semibold tracking-wide block">
                          EXAMPLE WORKFLOW PREVIEW
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Illustrative example (not a real client)
                        </span>
                      </div>

                      <div className="inline-flex rounded-lg bg-slate-900 p-0.5 border border-slate-700/80 text-[11px] font-mono">
                        <button
                          type="button"
                          onClick={() => setPreviewMode('before')}
                          className={`px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                            previewMode === 'before'
                              ? 'bg-rose-500/25 text-rose-300 font-bold border border-rose-500/40'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          Before
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewMode('after')}
                          className={`px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                            previewMode === 'after'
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
                          previewMode === 'after'
                            ? 'bg-blue-950/30 border-blue-500/30'
                            : 'bg-rose-950/30 border-rose-500/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="font-mono text-[11px] text-slate-400 truncate">
                            reddit.com/r/example/comments/abc123/sample_post
                          </span>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded font-mono text-[10px] font-bold shrink-0 ${
                              previewMode === 'after'
                                ? 'bg-[#2563EB] text-white'
                                : 'bg-rose-950/80 text-rose-300 border border-rose-500/40'
                            }`}
                          >
                            {previewMode === 'after' ? 'REMOVED BY REDDIT' : 'INDEXED EXAMPLE'}
                          </span>
                        </div>

                        {previewMode === 'after' ? (
                          <div className="space-y-2.5">
                            <p className="text-sm font-semibold text-slate-400 line-through">
                              Illustrative Sample Post Involving Doxxing / Impersonation
                            </p>
                            <div className="flex items-center gap-2 text-xs text-blue-200 font-mono bg-blue-950/60 border border-blue-500/30 rounded-lg px-3 py-2">
                              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#60A5FA]" />
                              <span>Illustrative state: removed by Reddit following official report</span>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <p className="text-sm font-semibold text-white">
                              Illustrative Sample Post Involving Doxxing / Impersonation
                            </p>
                            <p className="text-xs text-rose-300">
                              Example URL with private employee details or policy violating impersonation
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="rounded-xl bg-[#0B0F19] border border-slate-800 p-4 space-y-2.5 text-xs">
                        <div className="flex items-center justify-between py-1.5 border-b border-slate-800">
                          <span className="text-slate-300 font-medium flex items-center gap-2">
                            <Scale className="w-3.5 h-3.5 text-[#60A5FA]" />
                            Submission Path
                          </span>
                          <span className="font-mono text-[11px] text-[#60A5FA] font-semibold">
                            Reddit Reporting / Legal Form
                          </span>
                        </div>

                        <div className="flex items-center justify-between py-1.5 border-b border-slate-800">
                          <span className="text-slate-300 font-medium flex items-center gap-2">
                            <Globe className="w-3.5 h-3.5 text-[#60A5FA]" />
                            Google Search Follow Up
                          </span>
                          <span className="font-mono text-[11px] text-slate-300 font-semibold">
                            {previewMode === 'after' ? 'Outdated Content Request Filed' : 'Pending Source'}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <span className="text-slate-300 font-medium flex items-center gap-2">
                            <Lock className="w-3.5 h-3.5 text-[#60A5FA]" />
                            Escrow.com Settlement
                          </span>
                          <span className="font-mono text-[11px] text-blue-300 font-semibold">
                            {previewMode === 'after' ? 'Released Upon Inspection' : 'Held Until Delivery'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ELIGIBILITY & ETHICS STRIP (HOMEPAGE) */}
          <section className="py-8 bg-[#0B0F19] border-b border-slate-800" aria-label="Eligibility and ethics notice">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-4xl">
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                    Eligibility &amp; Ethics Standard
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-white">
                    We Only Accept Violations of Reddit Content Policy or Law
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Accepted grounds include <strong className="text-white">doxxing/personal info, impersonation, targeted harassment, actionable defamation, nonconsensual content, and copyright/trademark infringement</strong>. We do <strong className="text-white">not</strong> remove truthful customer reviews or legitimate criticism, and we decline those submissions during screening.
                  </p>
                </div>
                <a
                  href="/eligibility"
                  onClick={(e) => {
                    e.preventDefault();
                    switchPage('eligibility');
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-[#0B0F19] hover:bg-slate-800 text-blue-300 font-bold text-xs px-5 py-3 rounded-xl border border-slate-700 shrink-0 min-h-[44px] whitespace-nowrap"
                >
                  <span>Read Full Eligibility Policy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </section>

          {/* SECTION 2: WHY TRADITIONAL RESPONSES FAIL & HOW WE FILE */}
          <section id="why-postwipe" className="py-20 bg-[#090D16] border-b border-slate-800">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-12">
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-3">
                  01. HOW REDDIT &amp; SEARCH INTERACT
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-4">
                  Why Replying or Messaging Volunteer Moderators Often Backfires
                </h2>
                <p className="text-slate-300 text-[16.5px] leading-relaxed">
                  Reddit posts frequently rank prominently on Google and feed AI answer engines. How you respond affects whether the issue escalates publicly.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="pw-card bg-[#0F172A] rounded-2xl p-8 border border-slate-800 shadow-md">
                  <div className="w-11 h-11 rounded-xl bg-rose-500/15 border border-rose-500/25 text-rose-400 flex items-center justify-center mb-5">
                    <Search className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-3">
                    High Visibility in Branded Searches
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Google routinely surfaces Reddit threads in search results for brand or founder names, meaning burying a live rule breaking post with blog articles often fails to fix the problem.
                  </p>
                </div>

                <div className="pw-card bg-[#0F172A] rounded-2xl p-8 border border-slate-800 shadow-md">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/25 text-[#60A5FA] flex items-center justify-center mb-5">
                    <MessageSquareOff className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-3">
                    Reduces Public Backlash Risk
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Volunteer subreddit moderators have no obligation to keep private messages confidential. Filing through Reddit&apos;s official reporting and legal channels reduces the risk of public backlash, though outcomes and privacy across third parties are not guaranteed.
                  </p>
                </div>

                <div className="pw-card bg-[#0F172A] rounded-2xl p-8 border border-slate-800 shadow-md">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/25 text-[#60A5FA] flex items-center justify-center mb-5">
                    <Globe className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-3">
                    Post Removal Google Refresh Requests
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Once source content is removed on Reddit, we submit Google&apos;s Outdated Content Removal / refresh requests. Search engine and AI answer updates depend on third party recrawling and are not guaranteed.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: REMOVAL SCOPES & VISIBLE PRICING EXPLAINER */}
          <section id="pricing-explainer" className="py-20 bg-[#0B0F19] border-b border-slate-800">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-3">
                    02. SCOPE &amp; VISIBLE PRICING
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                    Simple Scope Options Starting {BUSINESS_CONFIG.startingPrice}
                  </h2>
                </div>
                <p className="text-slate-300 text-sm max-w-md">
                  Exact pricing depends on whether only one comment or an entire thread is affected, and the policy or legal basis required. You receive a written quote before any Escrow.com deposit.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="pw-card bg-[#0F172A] rounded-2xl border border-slate-800 p-8 flex flex-col justify-between shadow-xl">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#0B0F19] text-slate-200 border border-slate-700 font-mono text-xs font-bold">
                        <MessageSquareOff className="w-4 h-4 text-[#60A5FA]" />
                        TARGETED COMMENT REMOVAL
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#60A5FA]">
                        {BUSINESS_CONFIG.startingPrice}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold text-white mb-3">
                      Single Comment or Specific Reply
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6">
                      Used when a Reddit post itself is benign and only specific policy violating replies contain private information, harassment, impersonation, or actionable falsehoods.
                    </p>
                  </div>

                  <a
                    href="#audit-form"
                    onClick={() => setRemovalScope('comment-only')}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#0B0F19] hover:bg-slate-800 border border-slate-700 text-white font-bold text-sm transition-all min-h-[44px]"
                  >
                    <span>Check comment eligibility</span>
                    <ArrowRight className="w-4 h-4 text-blue-400" />
                  </a>
                </div>

                <div className="pw-card bg-[#0F172A] rounded-2xl border border-blue-500/40 p-8 flex flex-col justify-between shadow-xl">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-950/70 text-blue-300 border border-blue-500/40 font-mono text-xs font-bold">
                        <Zap className="w-4 h-4 text-[#60A5FA]" />
                        FULL THREAD REMOVAL
                      </span>
                      <span className="font-mono text-xs font-semibold text-blue-300">
                        Quoted per link
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold text-white mb-3">
                      Targeted Removal of Eligible Root Threads
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6">
                      Used when the main Reddit post title or body itself violates Reddit Content Policy or law and appears in Google search results. Includes Google Outdated Content filing if removed.
                    </p>
                  </div>

                  <a
                    href="#audit-form"
                    onClick={() => setRemovalScope('full-thread')}
                    className="pw-btn-primary w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-white font-extrabold text-sm min-h-[44px]"
                  >
                    <span>Submit Reddit link for free audit</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </a>
                </div>
              </div>

              {/* What is Included vs What is Not Included */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 space-y-3">
                  <h3 className="font-display text-lg font-extrabold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#60A5FA]" />
                    <span>What Is Included</span>
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                      <span>Free initial policy &amp; legal eligibility review ({BUSINESS_CONFIG.auditTurnaround})</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                      <span>Written scope, timeframe, and fixed fee quote in Escrow.com</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                      <span>Preparation and submission via Reddit official reporting and legal channels</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                      <span>Google Outdated Content Removal / refresh request after source removal</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-7 space-y-3">
                  <h3 className="font-display text-lg font-extrabold text-white flex items-center gap-2">
                    <X className="w-5 h-5 text-rose-400" />
                    <span>What Is Not Included</span>
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-1" />
                      <span>No removal of truthful customer reviews or lawful negative criticism</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-1" />
                      <span>No guarantee of outcome (Reddit and search engines make final decisions)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-1" />
                      <span>Third party Escrow.com processing fees if charged under Escrow.com terms</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-1" />
                      <span>Formal attorney client court litigation or subpoena proceedings</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: ESCROW WORKFLOW */}
          <section id="escrow-workflow" className="py-20 bg-[#090D16] border-b border-slate-800">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-12">
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-3">
                  03. ESCROW.COM PROCESS
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-4">
                  How Pay on Success via Escrow.com Works
                </h2>
                <p className="text-slate-300 text-[16px]">
                  You pay no upfront fee directly to PostWipe. If removal does not succeed within the agreed timeframe, deposits are handled according to our{' '}
                  <a
                    href="/escrow-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      switchPage('escrow');
                    }}
                    className="text-[#60A5FA] underline"
                  >
                    Refund &amp; Escrow Policy
                  </a>
                  .
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    step: 'STEP 01',
                    time: BUSINESS_CONFIG.auditTurnaround,
                    title: 'Free Eligibility Review',
                    desc: 'Our team reviews your link against Reddit Content Policy and legal grounds, and declines cases targeting truthful criticism.',
                  },
                  {
                    step: 'STEP 02',
                    time: `Starts ${BUSINESS_CONFIG.startingPrice}`,
                    title: 'Written Quote & Escrow.com',
                    desc: 'If eligible, you receive a fixed quote and Escrow.com transaction defining the target URL and inspection timeframe.',
                  },
                  {
                    step: 'STEP 03',
                    time: 'Varies by case',
                    title: 'Official Channel Submission',
                    desc: 'We submit documented filings through Reddit official reporting and legal channels without messaging community moderators.',
                  },
                  {
                    step: 'STEP 04',
                    time: 'Post removal',
                    title: 'Verification & Search Refresh',
                    desc: 'You verify the live Reddit result, we file a Google Outdated Content request when applicable, and Escrow.com releases payment.',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="pw-card bg-[#0F172A] rounded-2xl p-7 border border-slate-800 flex flex-col justify-between shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded bg-[#2563EB] text-white">
                          {item.step}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400 font-semibold">
                          {item.time}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-white mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 5: FAIR COMPARISON TABLE (DIY VS HIRE POSTWIPE) */}
          <section className="py-20 bg-[#0B0F19] border-b border-slate-800">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
              <AeoComparisonTable />
            </div>
          </section>

          {/* SECTION 6: REDACTED REMOVAL EXAMPLES */}
          <section id="case-results" className="py-20 bg-[#090D16] border-b border-slate-800">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-10 space-y-3">
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                  05. REDACTED EXAMPLES
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                  Redacted Reddit Removal Examples
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  These redacted screenshots show Reddit posts displaying standard Reddit filter or moderator removal notices.{' '}
                  {!BUSINESS_CONFIG.portfolioExamplesConfirmedByOwner &&
                    'Note: client provenance, timelines, and Escrow settlement status for these examples are pending owner confirmation.'}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8 shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden bg-[#090D16] px-4 sm:px-6 py-4 sm:py-5 border border-slate-800">
                  <div className="relative w-full aspect-[2940/1608] flex items-center justify-center">
                    {exampleSlides.map((slide, idx) => {
                      const total = exampleSlides.length;
                      const prevIdx = (activeProofIndex - 1 + total) % total;
                      const nextIdx = (activeProofIndex + 1) % total;
                      const isVisibleSlide =
                        idx === activeProofIndex || idx === prevIdx || idx === nextIdx;

                      let positionClasses =
                        'opacity-0 scale-75 translate-x-0 z-0 pointer-events-none';
                      if (idx === activeProofIndex) {
                        positionClasses = 'opacity-100 scale-100 translate-x-0 z-20 ring-1 ring-white/15';
                      } else if (idx === prevIdx) {
                        positionClasses =
                          'opacity-50 scale-[0.88] -translate-x-[10%] z-10 brightness-75 cursor-pointer';
                      } else if (idx === nextIdx) {
                        positionClasses =
                          'opacity-50 scale-[0.88] translate-x-[10%] z-10 brightness-75 cursor-pointer';
                      }

                      return (
                        <div
                          key={slide.id}
                          onClick={() => {
                            if (idx === prevIdx || idx === nextIdx) {
                              setActiveProofIndex(idx);
                            }
                          }}
                          className={`absolute inset-0 rounded-lg overflow-hidden bg-[#0B0F19] transition-all duration-700 ${positionClasses}`}
                        >
                          {isVisibleSlide && (
                            <img
                              src={slide.image}
                              alt={`${slide.caption} (${slide.subreddit})`}
                              width={1470}
                              height={804}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover"
                              draggable={false}
                            />
                          )}
                        </div>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() =>
                        setActiveProofIndex((prev) =>
                          prev === 0 ? exampleSlides.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous example slide"
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg border border-blue-400/50 bg-black/75 hover:bg-blue-950/90 text-white flex items-center justify-center transition-colors cursor-pointer z-30 shadow-md"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveProofIndex((prev) =>
                          prev === exampleSlides.length - 1 ? 0 : prev + 1
                        )
                      }
                      aria-label="Next example slide"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg border border-blue-400/50 bg-black/75 hover:bg-blue-950/90 text-white flex items-center justify-center transition-colors cursor-pointer z-30 shadow-md"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
                    <span>
                      {currentExampleSlide.subreddit} · {currentExampleSlide.caption}
                    </span>
                    <span>
                      Example {activeProofIndex + 1} of {exampleSlides.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {BUSINESS_CONFIG.trustpilotUrl.trim() && (
            <section className="py-10 bg-[#090D16] border-b border-slate-800">
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl bg-[#0F172A] border border-slate-800 px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#00B67A]/15 border border-[#00B67A]/35 flex items-center justify-center shrink-0">
                      <Star className="w-5 h-5 text-[#00B67A] fill-[#00B67A]" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="font-display text-lg sm:text-xl font-extrabold text-white">
                        PostWipe Reviews on Trustpilot
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                        Visit our Trustpilot page to read client feedback or share an honest review of your experience working with PostWipe.
                      </p>
                    </div>
                  </div>

                  <a
                    href={BUSINESS_CONFIG.trustpilotUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00B67A] hover:bg-[#009f6b] text-[#090D16] font-extrabold text-sm transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <Star className="w-4 h-4 fill-[#090D16] shrink-0" />
                    <span>Review us on Trustpilot</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </section>
          )}

          {/* SECTION 7: SIMPLIFIED FREE AUDIT INTAKE FORM */}
          <section id="audit-form" className="py-24 bg-[#0B0F19] text-white border-b border-slate-800">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5 space-y-6">
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                    06. FREE LINK AUDIT
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                    Submit Your Reddit Link for a Free Audit
                  </h2>

                  <div className="space-y-3 text-slate-300 text-[15.5px] leading-relaxed">
                    <p>
                      <strong className="text-white">What the free audit includes:</strong> We review the linked post or comment against Reddit Content Policy and applicable law, confirm whether we can accept the case, and send a fixed Escrow.com quote if eligible.
                    </p>
                    <p>
                      <strong className="text-white">How long it takes:</strong> {BUSINESS_CONFIG.auditTurnaround}. No upfront fee is charged.
                    </p>
                    <p className="text-xs text-slate-400">
                      <strong className="text-slate-200">Privacy note:</strong> Submitted links are reviewed confidentially. We never share your request with subreddit moderators or the original poster. A mutual NDA is available on request.
                    </p>
                  </div>

                  <div className="pt-2 space-y-3">
                    <button
                      type="button"
                      onClick={() => setIsCallModalOpen(true)}
                      className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl bg-[#0F172A] hover:bg-slate-800 border border-slate-700 text-white font-bold text-sm transition-all cursor-pointer shadow-md min-h-[44px]"
                    >
                      <Video className="w-4 h-4 text-[#60A5FA]" />
                      <span>Schedule a Call Instead</span>
                    </button>

                    <a
                      href={WHATSAPP_BASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#090D16] hover:bg-slate-800 border border-slate-800 text-slate-200 font-bold text-sm transition-all min-h-[44px]"
                    >
                      <span>Message Us on WhatsApp</span>
                      <ExternalLink className="w-4 h-4 text-[#60A5FA]" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-9 shadow-2xl border border-slate-800">
                    {submittedCase ? (
                      <div className="py-4 space-y-6">
                        <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
                          <CheckCircle2 className="w-7 h-7 text-[#60A5FA]" />
                          <div>
                            <span className="font-mono text-xs uppercase font-bold text-[#60A5FA]">
                              Audit Request Received
                            </span>
                            <h3 className="font-display text-2xl font-extrabold text-white">
                              Reference: {submittedCase.caseId}
                            </h3>
                          </div>
                        </div>

                        <p className="p-4 rounded-xl bg-[#0B0F19] border border-slate-800 text-slate-200 text-sm leading-relaxed">
                          Thank you for your submission. Our team responds {BUSINESS_CONFIG.auditTurnaround}. If you do not see an email reply in your inbox or spam folder, you can also chat with us directly on WhatsApp below.
                        </p>

                        <div className="rounded-xl bg-[#0B0F19] border border-blue-500/30 text-slate-300 p-4 font-mono text-xs space-y-1.5">
                          <div>
                            <span className="text-slate-400">Reference ID:</span>{' '}
                            <span className="text-[#60A5FA] font-bold">{submittedCase.caseId}</span>
                          </div>
                          <div>
                            <span className="text-slate-400">Email:</span>{' '}
                            <span className="text-white">{submittedCase.email}</span>
                          </div>
                          <div className="truncate">
                            <span className="text-slate-400">Target URL:</span>{' '}
                            <span className="text-slate-300">{submittedCase.url}</span>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <a
                            href={activeWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pw-btn-primary w-full inline-flex items-center justify-center gap-3 text-white font-extrabold text-base py-4 px-6 rounded-xl cursor-pointer min-h-[44px]"
                          >
                            <span>WhatsApp</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>

                          <a
                            href={buildDirectEmailUrl(submittedCase)}
                            className="w-full inline-flex items-center justify-center gap-2.5 bg-[#0B0F19] hover:bg-slate-800 text-white font-bold text-xs py-3.5 px-5 rounded-xl border border-slate-700 transition-all cursor-pointer min-h-[44px]"
                          >
                            <Mail className="w-4 h-4 text-[#60A5FA]" />
                            <span>Open Direct Email Copy</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => {
                              setSubmittedCase(null);
                              setUrlInput('');
                              setIssueInput('');
                            }}
                            className="w-full text-center text-xs font-mono text-slate-400 hover:text-white py-2 cursor-pointer"
                          >
                            Submit another link
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleAuditSubmit} className="space-y-5">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                          <div>
                            <h3 className="font-display text-xl font-extrabold text-white">
                              Free Link Eligibility Audit
                            </h3>
                            <p className="text-xs text-slate-400 mt-0.5">
                              Responds {BUSINESS_CONFIG.auditTurnaround} · Starts {BUSINESS_CONFIG.startingPrice} if eligible
                            </p>
                          </div>
                          <span className="font-mono text-xs font-semibold text-blue-300">
                            Escrow.com
                          </span>
                        </div>

                        {/* 1. Reddit Link */}
                        <div>
                          <label htmlFor="audit-url" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                            1. Reddit link *
                          </label>
                          <input
                            id="audit-url"
                            type="url"
                            required
                            value={urlInput}
                            onChange={(e) => setUrlInput(e.target.value)}
                            placeholder="https://www.reddit.com/r/..."
                            className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm font-mono transition-all"
                          />
                        </div>

                        {/* 2. What's wrong */}
                        <div>
                          <label htmlFor="audit-issue" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                            2. What&apos;s wrong (policy or legal issue) *
                          </label>
                          <textarea
                            id="audit-issue"
                            rows={3}
                            required
                            value={issueInput}
                            onChange={(e) => setIssueInput(e.target.value)}
                            placeholder="e.g. Exposes private employee address, impersonates company, harassing statements, or false defamatory claims..."
                            className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm resize-none transition-all"
                          />
                        </div>

                        {/* 3. Your email */}
                        <div>
                          <label htmlFor="audit-email" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                            3. Your email *
                          </label>
                          <input
                            id="audit-email"
                            type="email"
                            required
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            placeholder="you@company.com"
                            className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/20 outline-none text-sm transition-all"
                          />
                        </div>

                        {/* Optional fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="audit-name" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                              Your name (Optional)
                            </label>
                            <input
                              id="audit-name"
                              type="text"
                              value={nameInput}
                              onChange={(e) => setNameInput(e.target.value)}
                              placeholder="Optional"
                              className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] outline-none text-sm transition-all"
                            />
                          </div>

                          <div>
                            <label htmlFor="audit-company" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                              Company / Brand (Optional)
                            </label>
                            <input
                              id="audit-company"
                              type="text"
                              value={companyInput}
                              onChange={(e) => setCompanyInput(e.target.value)}
                              placeholder="Optional"
                              className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-[#0B0F19] text-white placeholder:text-slate-500 focus:border-[#2563EB] outline-none text-sm transition-all"
                            />
                          </div>
                        </div>

                        {submitError && (
                          <div className="p-3.5 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-300 text-xs font-medium flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            <span>{submitError}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="pw-btn-primary w-full inline-flex items-center justify-center gap-2.5 disabled:opacity-60 text-white font-extrabold text-[15.5px] py-4 px-6 rounded-xl cursor-pointer min-h-[48px]"
                        >
                          <span>
                            {isSubmitting ? 'Submitting...' : 'Submit Reddit link for free audit'}
                          </span>
                          <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                        </button>

                        <p className="text-[11px] text-slate-400 leading-relaxed text-center">
                          We only accept content violating Reddit Rules or law and decline truthful criticism. Outcomes depend on Reddit and search engines and are not guaranteed.
                        </p>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 8: FAQ */}
          <section id="faq" className="py-20 bg-[#090D16] border-b border-slate-800">
            <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-3">
                  07. FREQUENTLY ASKED QUESTIONS
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                  Common Questions About Removal &amp; Escrow.com
                </h2>
              </div>

              <div className="space-y-3.5">
                {HOMEPAGE_FIVE_FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-md overflow-hidden transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40 transition-colors min-h-[48px]"
                      >
                        <span className="font-display text-[17px] font-bold text-white">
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
            </div>
          </section>
        </main>
      ) : activePage === 'news' ? (
        <NewsRemovalPage
          onScheduleCall={() => setIsCallModalOpen(true)}
          onCaseSubmitted={(details) => setSubmittedCase(details)}
        />
      ) : activePage === 'reviews' ? (
        <ReviewsPage
          onScheduleCall={() => setIsCallModalOpen(true)}
          web3FormsKey={WEB3FORMS_ACCESS_KEY}
          whatsAppUrl={WHATSAPP_BASE_URL}
        />
      ) : activePage === 'about' ? (
        <AboutPage
          onRequestAudit={() => switchPage('reddit', '#audit-form')}
          onScheduleCall={() => setIsCallModalOpen(true)}
          whatsAppUrl={WHATSAPP_BASE_URL}
          onNavigateRoute={(route) => switchPage(route)}
        />
      ) : activePage === 'audit-checker' ? (
        <AuditCheckerPage
          onRequestQuote={(prefilledUrl) => {
            setSubmittedCase(null);
            setSubmitError('');
            setUrlInput(prefilledUrl);
            const isCommentUrl =
              /\/comments\/[^/]+\/[^/]+\/[^/?#]+/i.test(prefilledUrl) ||
              /\/comments\/[^/]+\/comment\/[^/?#]+/i.test(prefilledUrl) ||
              /[?&]context=/i.test(prefilledUrl);
            setRemovalScope(isCommentUrl ? 'comment-only' : 'full-thread');
            switchPage('reddit', '#audit-form');
          }}
          onNavigatePage={(page) => switchPage(page)}
        />
      ) : activePage === 'remove-reddit-post-from-google' ||
        activePage === 'remove-reddit-comment-defamation' ||
        activePage === 'suppress-negative-news-articles' ||
        activePage === 'google-search-deindexing-service' ||
        activePage === 'online-reputation-management-escrow' ? (
        <ProgrammaticLandingPage
          key={activePage}
          data={PROGRAMMATIC_LANDING_PAGES[activePage as ProgrammaticLandingSlug]}
          initialUrl={urlInput}
          onNavigatePath={handleNavigateHref}
          onNavigatePage={(page, targetHash) => switchPage(page, targetHash)}
        />
      ) : activePage === 'blog' ? (
        <BlogSectionPage
          selectedSlug={selectedBlogSlug}
          hasSlug={hasBlogSlug}
          onSelectBlog={(slug) => switchPage('blog', undefined, slug)}
          onNavigatePath={handleNavigateHref}
          onNavigatePage={(page, targetHash) => switchPage(page, targetHash)}
        />
      ) : activePage === 'eligibility' ? (
        <EligibilityPage
          onRequestAudit={() => switchPage('reddit', '#audit-form')}
          onNavigateEscrow={() => switchPage('escrow')}
        />
      ) : activePage === 'escrow' || activePage === 'terms' || activePage === 'privacy' ? (
        <LegalPoliciesPage
          kind={activePage}
          onNavigatePolicy={(target) => switchPage(target)}
          onRequestAudit={() => switchPage('reddit', '#audit-form')}
        />
      ) : (
        <main className="flex-1 bg-[#090D16]">
          <InsightsAndCompliance
            selectedArticleId={selectedInsightId}
            onSelectArticle={(article) => {
              setSelectedInsightId(article.id);
              switchPage('insights', undefined, article.slug);
            }}
            onRequestAudit={(articleTitle) => {
              if (articleTitle && !issueInput) {
                setIssueInput(`Guide question: ${articleTitle}`);
              }
              switchPage('reddit', '#audit-form');
            }}
            onNavigatePath={handleNavigateHref}
          />
        </main>
      )}

      {/* Footer */}
      <footer className="bg-[#050811] text-slate-400 py-14 border-t border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
            <div className="lg:col-span-4 space-y-4">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  switchPage('reddit');
                }}
                className="flex items-center gap-3 w-fit"
              >
                <PostWipeLogoMark className="w-9 h-9" />
                <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                  Post<span className="text-[#60A5FA]">Wipe</span>
                </span>
              </a>

              <p className="text-xs text-slate-300 leading-relaxed">
                PostWipe helps organizations and individuals submit documented removal requests for eligible Reddit posts, comments, articles, and policy violating reviews through official reporting and legal channels using Escrow.com pay on success. Outcomes depend on platforms and search engines and are not guaranteed.
              </p>

              <p className="text-xs text-slate-400 font-mono">
                {BUSINESS_CONFIG.legalEntityName} · {BUSINESS_CONFIG.supportEmail}
              </p>

              {BUSINESS_CONFIG.trustpilotUrl.trim() && (
                <a
                  href={BUSINESS_CONFIG.trustpilotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0F172A] hover:bg-slate-800 border border-[#00B67A]/40 text-xs font-bold text-white transition-colors w-fit"
                >
                  <Star className="w-3.5 h-3.5 text-[#00B67A] fill-[#00B67A] shrink-0" />
                  <span>PostWipe on Trustpilot</span>
                  <ExternalLink className="w-3 h-3 text-[#00B67A] shrink-0" />
                </a>
              )}
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
              <div className="space-y-2.5">
                <div className="font-mono uppercase text-[11px] font-bold text-slate-300">
                  Services
                </div>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('reddit');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Reddit Post Removal
                    </a>
                  </li>
                  <li>
                    <a
                      href="/remove-reddit-post-from-google"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('remove-reddit-post-from-google');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Remove Reddit From Google
                    </a>
                  </li>
                  <li>
                    <a
                      href="/remove-reddit-comment-defamation"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('remove-reddit-comment-defamation');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Remove Reddit Comments
                    </a>
                  </li>
                  <li>
                    <a
                      href="/google-search-deindexing-service"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('google-search-deindexing-service');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Google Deindexing Service
                    </a>
                  </li>
                  <li>
                    <a
                      href="/suppress-negative-news-articles"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('suppress-negative-news-articles');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Suppress Negative News
                    </a>
                  </li>
                  <li>
                    <a
                      href="/online-reputation-management-escrow"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('online-reputation-management-escrow');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Escrow.com ORM Service
                    </a>
                  </li>
                  <li>
                    <a
                      href="/news-removal"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('news');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      News Article Removal
                    </a>
                  </li>
                  <li>
                    <a
                      href="/reviews"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('reviews');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Review Support
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="font-mono uppercase text-[11px] font-bold text-slate-300">
                  Blog &amp; Tools
                </div>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/audit-checker"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('audit-checker');
                      }}
                      className="hover:text-white inline-block py-0.5 font-semibold text-[#60A5FA]"
                    >
                      Free Link Audit Checker
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('blog');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Blog Articles
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog/how-much-does-it-cost-to-remove-a-reddit-post"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('blog', undefined, 'how-much-does-it-cost-to-remove-a-reddit-post');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Reddit Removal Cost Guide
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog/how-long-does-google-take-to-deindex-deleted-reddit-thread"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage(
                          'blog',
                          undefined,
                          'how-long-does-google-take-to-deindex-deleted-reddit-thread'
                        );
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Google Deindex Timeline
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog/using-escrow-for-online-reputation-management"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('blog', undefined, 'using-escrow-for-online-reputation-management');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Using Escrow for ORM
                    </a>
                  </li>
                  <li>
                    <a
                      href="/insights"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('insights');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Q&amp;A Guides
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('about');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      About &amp; Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="font-mono uppercase text-[11px] font-bold text-slate-300">
                  Policies &amp; Legal
                </div>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/#audit-form"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('reddit', '#audit-form');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Free Eligibility Audit
                    </a>
                  </li>
                  <li>
                    <a
                      href="/eligibility"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('eligibility');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Eligibility &amp; Ethics
                    </a>
                  </li>
                  <li>
                    <a
                      href="/escrow-policy"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('escrow');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Refund &amp; Escrow Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="/terms"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('terms');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a
                      href="/privacy"
                      onClick={(e) => {
                        e.preventDefault();
                        switchPage('privacy');
                      }}
                      className="hover:text-white inline-block py-0.5"
                    >
                      Privacy Policy
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {BUSINESS_CONFIG.copyrightYear} PostWipe (postwipe.com).</p>
            <p className="font-mono text-[11px]">
              Independent service · Not affiliated with Reddit, Inc. or Google LLC
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Widget */}
      <aside className="fixed bottom-5 right-5 z-50">
        <a
          href={activeWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with PostWipe on WhatsApp"
          className="group flex items-center gap-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs px-4 py-3 rounded-full shadow-xl shadow-blue-900/30 border border-blue-400/30 transition-all min-h-[44px]"
        >
          <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.124.556 4.119 1.528 5.847l-1.528 5.583 5.714-1.499c1.688.918 3.621 1.442 5.686 1.442 6.627 0 12-5.373 12-12 0-6.627-5.373-12-12-12z" />
          </svg>
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </aside>

      {isMobileMenuOpen && (
        <Suspense fallback={null}>
          <MobileMenuDrawer
            activePage={activePage}
            onClose={() => setIsMobileMenuOpen(false)}
            onSelectPage={(page, targetHash) => switchPage(page, targetHash)}
          />
        </Suspense>
      )}

      {isCallModalOpen && (
        <Suspense fallback={null}>
          <ScheduleCallModal onClose={() => setIsCallModalOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}

export default App;
