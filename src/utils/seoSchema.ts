import { BUSINESS_CONFIG } from '../config/business';

export type AppPageRoute =
  | 'reddit'
  | 'news'
  | 'reviews'
  | 'about'
  | 'eligibility'
  | 'escrow'
  | 'terms'
  | 'privacy'
  | 'insights'
  | 'audit-checker'
  | 'blog'
  | 'remove-reddit-post-from-google'
  | 'remove-reddit-comment-defamation'
  | 'suppress-negative-news-articles'
  | 'google-search-deindexing-service'
  | 'online-reputation-management-escrow';

export interface SchemaFaqItem {
  q: string;
  a: string;
}

export interface ArticleSchemaInput {
  id: string;
  slug: string;
  title: string;
  subheadline: string;
  executiveSummary: string;
  publishedDateIso: string;
  updatedDateIso: string;
  tags: string[];
  wordCount?: number;
  sections?: {
    heading: string;
    paragraphs: string[];
  }[];
  faqs: SchemaFaqItem[];
}

export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
}

/**
 * Route-level SEO metadata.
 * Every title is strictly 50-60 characters and every description is strictly 140-160 characters.
 */
export const ROUTE_SEO: Record<Exclude<AppPageRoute, 'insights' | 'blog'>, RouteSeoEntry> = {
  reddit: {
    path: '/',
    title: 'Reddit Post Removal Service | Escrow Protected | PostWipe',
    description:
      'Submit a Reddit post or comment for free eligibility review. We file via official Reddit reporting and legal channels, using Escrow.com pay on success.',
    canonicalUrl: 'https://postwipe.com/',
    ogType: 'website',
  },
  news: {
    path: '/news-removal',
    title: 'News & Media Article Removal Help | Escrow.com | PostWipe',
    description:
      'Targeted removal requests for eligible online news articles via publisher and legal channels. Pay via Escrow.com only if the agreed removal succeeds.',
    canonicalUrl: 'https://postwipe.com/news-removal',
    ogType: 'website',
  },
  reviews: {
    path: '/reviews',
    title: 'Review Removal & Reputation Support | Escrow | PostWipe',
    description:
      'Eligibility review and takedown filings for policy violating Google Maps, Trustpilot, Glassdoor, and Sitejabber reviews via Escrow.com pay on success.',
    canonicalUrl: 'https://postwipe.com/reviews',
    ogType: 'website',
  },
  about: {
    path: '/about',
    title: 'About & Contact PostWipe | Policy Removal via Escrow.com',
    description:
      'PostWipe is a solo online reputation management practice based in Tunisia offering policy based removals via Escrow.com. Email support@postwipe.com.',
    canonicalUrl: 'https://postwipe.com/about',
    ogType: 'website',
  },
  eligibility: {
    path: '/eligibility',
    title: 'Eligibility & Ethics Policy | Content Rules | PostWipe',
    description:
      'Read PostWipe eligibility and ethics rules. We only handle content violating Reddit rules or law, and we decline takedowns of truthful customer reviews.',
    canonicalUrl: 'https://postwipe.com/eligibility',
    ogType: 'website',
  },
  escrow: {
    path: '/escrow-policy',
    title: 'Refund & Escrow.com Policy | Pay on Success | PostWipe',
    description:
      'Understand how Escrow.com holds funds during a removal request, what counts as verified success, and how deposits are returned if removal does not occur.',
    canonicalUrl: 'https://postwipe.com/escrow-policy',
    ogType: 'website',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Service | Engagement Scope & Limits | PostWipe',
    description:
      'Review PostWipe Terms of Service covering eligibility audits, Escrow.com settlement, third party platform independence, and no guarantee disclaimers.',
    canonicalUrl: 'https://postwipe.com/terms',
    ogType: 'website',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy | Case Intake & Data Rules | PostWipe',
    description:
      'Learn what information PostWipe collects during free link audits, how intake data is routed, and how to request deletion of your submitted details.',
    canonicalUrl: 'https://postwipe.com/privacy',
    ogType: 'website',
  },
  'audit-checker': {
    path: '/audit-checker',
    title: 'Free Reddit & News Link Deindex Audit Tool | PostWipe',
    description:
      'Paste a Reddit thread, comment, or news URL to check link format, open live Google index and cache checks, and request an Escrow.com removal quote.',
    canonicalUrl: 'https://postwipe.com/audit-checker',
    ogType: 'website',
  },
  'remove-reddit-post-from-google': {
    path: '/remove-reddit-post-from-google',
    title: 'Remove a Reddit Post From Google | Escrow.com | PostWipe',
    description:
      'Eligible Reddit post removal via official policy and legal channels, followed by Google snippet refresh requests. Pay via Escrow.com only on success.',
    canonicalUrl: 'https://postwipe.com/remove-reddit-post-from-google',
    ogType: 'website',
  },
  'remove-reddit-comment-defamation': {
    path: '/remove-reddit-comment-defamation',
    title: 'Remove Defamatory Reddit Comments | Escrow | PostWipe',
    description:
      'Targeted removal filings for defamatory or policy violating Reddit comments starting from $300. Confidential screening via Escrow.com pay on success.',
    canonicalUrl: 'https://postwipe.com/remove-reddit-comment-defamation',
    ogType: 'website',
  },
  'suppress-negative-news-articles': {
    path: '/suppress-negative-news-articles',
    title: 'Suppress or Remove Negative News Articles | PostWipe',
    description:
      'Structured editorial correction, privacy outreach, and search deindexing support for eligible negative news articles backed by Escrow.com protection.',
    canonicalUrl: 'https://postwipe.com/suppress-negative-news-articles',
    ogType: 'website',
  },
  'google-search-deindexing-service': {
    path: '/google-search-deindexing-service',
    title: 'Google Search Deindexing Service | Escrow | PostWipe',
    description:
      'Post removal Google Outdated Content filings and privacy search deindexing requests for eligible URLs. Pay via Escrow.com only on verified delivery.',
    canonicalUrl: 'https://postwipe.com/google-search-deindexing-service',
    ogType: 'website',
  },
  'online-reputation-management-escrow': {
    path: '/online-reputation-management-escrow',
    title: 'Escrow Online Reputation Management Service | PostWipe',
    description:
      'Pay on success online reputation management secured by Escrow.com. Free 24 hour eligibility check with deposits released only after verified removal.',
    canonicalUrl: 'https://postwipe.com/online-reputation-management-escrow',
    ogType: 'website',
  },
};

export const INSIGHTS_INDEX_SEO: RouteSeoEntry = {
  path: '/insights',
  title: 'Reddit Removal & Search Deindexing Guides | PostWipe',
  description:
    'Plain language Q&A guides explaining Reddit content policy reporting, Google search result updates, and Escrow.com protection for removal engagements.',
  canonicalUrl: 'https://postwipe.com/insights',
  ogType: 'website',
};

export const BLOG_INDEX_SEO: RouteSeoEntry = {
  path: '/blog',
  title: 'Reddit Removal & Reputation Blog Guides | PostWipe',
  description:
    'In depth articles on Reddit post removal pricing, how long Google takes to update deleted thread results, and using Escrow.com safely for ORM cases.',
  canonicalUrl: 'https://postwipe.com/blog',
  ogType: 'website',
};

export const GUIDE_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  'how-to-remove-a-reddit-post-about-you': {
    title: 'How to Remove a Reddit Post About You | Guide | PostWipe',
    description:
      'Step by step guide to checking if a Reddit post qualifies for removal via Reddit reporting or legal channels, and when to handle it yourself or hire help.',
  },
  'what-reddit-content-policy-violations-qualify-for-removal': {
    title: 'Which Reddit Violations Qualify for Removal | PostWipe',
    description:
      'Learn which Reddit Rules and legal grounds support removal, including doxxing, harassment, impersonation, and copyright, versus criticism that stays live.',
  },
  'how-long-does-reddit-removal-take': {
    title: 'How Long Does Reddit Post Removal Take? | FAQ | PostWipe',
    description:
      'Realistic timelines for Reddit policy and legal reviews, what slows down moderation decisions, and why Google search results update separately afterwards.',
  },
  'reddit-post-vs-google-search-result-difference': {
    title: 'Reddit Post vs Google Search Result Explained | PostWipe',
    description:
      'Why deleting a Reddit post does not immediately update Google search snippets, and how Google Outdated Content Removal requests help refresh results.',
  },
  'how-escrow-works-for-pay-on-success-services': {
    title: 'How Escrow Works for Pay on Success Services | PostWipe',
    description:
      'Plain language breakdown of how Escrow.com holds funds during content removal, defines successful delivery, and returns deposits if a target stays live.',
  },
};

export const BLOG_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  'how-much-does-it-cost-to-remove-a-reddit-post': {
    title: 'How Much Does It Cost to Remove a Reddit Post? | PostWipe',
    description:
      'Realistic pricing breakdown for Reddit post removal, from free official self reporting to $300+ comment scopes and full thread Escrow.com engagements.',
  },
  'how-long-does-google-take-to-deindex-deleted-reddit-thread': {
    title: 'How Long Google Takes to Deindex Deleted Reddit Threads',
    description:
      'Why deleted Reddit threads stay visible in Google search and AI summaries, realistic recrawl windows, and how Outdated Content requests accelerate it.',
  },
  'using-escrow-for-online-reputation-management': {
    title: 'Using Escrow for Online Reputation Management | PostWipe',
    description:
      'How third party Escrow.com contracts protect buyers hiring reputation services, how to define success milestones, and how refunds work on failure.',
  },
};

export const HOMEPAGE_ORGANIZATION_SCHEMA = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': 'https://postwipe.com/#organization',
  name: BUSINESS_CONFIG.brandName,
  alternateName: 'PostWipe Content Removal & Search Snippet Support',
  url: 'https://postwipe.com/',
  logo: {
    '@type': 'ImageObject',
    url: 'https://postwipe.com/favicon-96x96.png',
    width: 96,
    height: 96,
  },
  image: 'https://postwipe.com/og-image.png',
  description:
    'Solo online reputation management practice operated by Dhia Dabbebi in Tunis, Tunisia. Policy based takedowns for Reddit posts, comments, articles, and reviews plus Google outdated snippet refresh via Escrow.com pay on success.',
  founder: {
    '@type': 'Person',
    name: BUSINESS_CONFIG.ownerOrPrincipalName,
    jobTitle: 'Founder & Solo Operator',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Tunis',
    addressCountry: 'TN',
  },
  email: BUSINESS_CONFIG.supportEmail,
  priceRange: 'From $300',
  areaServed: 'Worldwide',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Case Intake & Support Desk',
    email: BUSINESS_CONFIG.supportEmail,
    availableLanguage: ['English'],
  },
  knowsAbout: [
    'Reddit Content Removal',
    'Google Search Deindexing',
    'Negative News Article Suppression',
    'Reddit Content Policy Reporting',
    'Reddit Legal & Privacy Removal Requests',
    'Escrow.com Pay on Success Protection',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Pay on Success Content Removal Services (Escrow.com)',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': 'https://postwipe.com/#reddit-service',
          name: 'Reddit Content Removal',
          serviceType: 'Reddit Policy & Legal Removal Filing Assistance',
          provider: { '@id': 'https://postwipe.com/#organization' },
          url: 'https://postwipe.com/remove-reddit-post-from-google',
          description:
            'Targeted removal requests for eligible Reddit posts and comments submitted through official Reddit reporting and legal channels via Escrow.com pay on success.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': 'https://postwipe.com/google-search-deindexing-service#service',
          name: 'Search Deindexing',
          serviceType: 'Google Outdated Content & Privacy Search Deindexing',
          provider: { '@id': 'https://postwipe.com/#organization' },
          url: 'https://postwipe.com/google-search-deindexing-service',
          description:
            'Post removal Google Outdated Content filings and eligible privacy/legal search deindexing submissions backed by Escrow.com.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': 'https://postwipe.com/suppress-negative-news-articles#service',
          name: 'News Suppression & Publisher Removal',
          serviceType: 'Publisher Outreach, Corrections & Search Suppression',
          provider: { '@id': 'https://postwipe.com/#organization' },
          url: 'https://postwipe.com/suppress-negative-news-articles',
          description:
            'Editorial correction, privacy outreach, and search suppression support for eligible negative news coverage via Escrow.com pay on success.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': 'https://postwipe.com/reviews#service',
          name: 'Review Reporting & Reputation Support',
          serviceType: 'Platform Policy Review Reporting',
          provider: { '@id': 'https://postwipe.com/#organization' },
          url: 'https://postwipe.com/reviews',
          description:
            'Evaluation and reporting of fake, conflict of interest, or policy violating reviews across Google Maps, Trustpilot, Glassdoor, and Sitejabber via Escrow.com.',
        },
      },
    ],
  },
};

export const HOMEPAGE_FIVE_FAQS: SchemaFaqItem[] = [
  {
    q: 'What if the subreddit moderators already ignored or rejected our takedown request?',
    a: 'Subreddit moderators are community volunteers who are not obligated to remove posts or keep messages private. PostWipe does not contact volunteer subreddit moderators on your behalf. Instead, our team reviews whether the content violates Reddit Rules or applicable law and submits structured removal requests through Reddit official reporting and legal channels.',
  },
  {
    q: 'How does Escrow.com payment protection work?',
    a: 'After a free audit confirms whether your link appears eligible, we provide a fixed quote starting from $300 for single comment scopes. You deposit funds with Escrow.com, an independent licensed escrow provider. Payment is released to PostWipe only after you inspect and verify the agreed outcome. If removal does not occur within the agreed timeframe, the deposit is returned per Escrow.com rules.',
  },
  {
    q: 'What types of Reddit posts or comments do you decline?',
    a: 'We only accept content that violates Reddit Content Policy or applicable law, such as doxxing, impersonation, targeted harassment, nonconsensual media, copyright or trademark infringement, or actionable defamation. We do not remove truthful customer reviews or legitimate criticism, and we decline those requests during screening.',
  },
  {
    q: 'How do Google, ChatGPT, and Perplexity update after a Reddit post is removed?',
    a: 'Deleting a post on Reddit does not immediately erase cached text in search engines or AI summaries. Once source removal is confirmed, we can submit Google Outdated Content Removal and refresh requests. Search engines and AI tools decide when to recrawl pages independently, so exact timing is not guaranteed.',
  },
  {
    q: 'How confidential is the intake and removal process?',
    a: 'Submitted links and contact details are handled confidentially by our team, and a mutual NDA is available upon request. Because we submit through official Reddit reporting and legal channels rather than debating in thread comments or messaging moderators, we reduce the risk of public backlash, though outcomes and confidentiality across third parties are not guaranteed.',
  },
];

export const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': 'https://postwipe.com/#website',
  url: 'https://postwipe.com/',
  name: BUSINESS_CONFIG.brandName,
  publisher: { '@id': 'https://postwipe.com/#organization' },
  inLanguage: 'en-US',
};

function buildBreadcrumb(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildHomepageSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      WEBSITE_SCHEMA,
      HOMEPAGE_ORGANIZATION_SCHEMA,
      buildBreadcrumb([{ name: 'Home', url: 'https://postwipe.com/' }]),
      {
        '@type': 'FAQPage',
        '@id': 'https://postwipe.com/#faq',
        mainEntity: HOMEPAGE_FIVE_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function buildAboutPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      WEBSITE_SCHEMA,
      HOMEPAGE_ORGANIZATION_SCHEMA,
      buildBreadcrumb([
        { name: 'Home', url: 'https://postwipe.com/' },
        { name: 'About & Contact', url: 'https://postwipe.com/about' },
      ]),
      {
        '@type': 'AboutPage',
        '@id': 'https://postwipe.com/about#webpage',
        url: 'https://postwipe.com/about',
        name: ROUTE_SEO.about.title,
        description: ROUTE_SEO.about.description,
        inLanguage: 'en-US',
        about: { '@id': 'https://postwipe.com/#organization' },
        mainEntity: { '@id': 'https://postwipe.com/#organization' },
        publisher: { '@id': 'https://postwipe.com/#organization' },
      },
    ],
  };
}

export function buildStaticWebPageSchema(
  routeKey: 'eligibility' | 'escrow' | 'terms' | 'privacy',
  label: string
) {
  const seo = ROUTE_SEO[routeKey];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      WEBSITE_SCHEMA,
      HOMEPAGE_ORGANIZATION_SCHEMA,
      buildBreadcrumb([
        { name: 'Home', url: 'https://postwipe.com/' },
        { name: label, url: seo.canonicalUrl },
      ]),
      {
        '@type': 'WebPage',
        '@id': `${seo.canonicalUrl}#webpage`,
        url: seo.canonicalUrl,
        name: seo.title,
        description: seo.description,
        inLanguage: 'en-US',
        about: { '@id': 'https://postwipe.com/#organization' },
        publisher: { '@id': 'https://postwipe.com/#organization' },
      },
    ],
  };
}

export function buildAuditCheckerSchema() {
  const seo = ROUTE_SEO['audit-checker'];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      WEBSITE_SCHEMA,
      HOMEPAGE_ORGANIZATION_SCHEMA,
      buildBreadcrumb([
        { name: 'Home', url: 'https://postwipe.com/' },
        { name: 'Free Link Audit Checker', url: seo.canonicalUrl },
      ]),
      {
        '@type': 'WebApplication',
        '@id': `${seo.canonicalUrl}#webapp`,
        name: 'PostWipe Free Link & Deindex Audit Checker',
        url: seo.canonicalUrl,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        description: seo.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        provider: { '@id': 'https://postwipe.com/#organization' },
      },
    ],
  };
}

export function buildProgrammaticLandingSchema(
  routeKey:
    | 'remove-reddit-post-from-google'
    | 'remove-reddit-comment-defamation'
    | 'suppress-negative-news-articles'
    | 'google-search-deindexing-service'
    | 'online-reputation-management-escrow',
  serviceName: string,
  faqs: SchemaFaqItem[]
) {
  const seo = ROUTE_SEO[routeKey];
  const graph: Record<string, unknown>[] = [
    WEBSITE_SCHEMA,
    HOMEPAGE_ORGANIZATION_SCHEMA,
    buildBreadcrumb([
      { name: 'Home', url: 'https://postwipe.com/' },
      { name: serviceName, url: seo.canonicalUrl },
    ]),
    {
      '@type': 'WebPage',
      '@id': `${seo.canonicalUrl}#webpage`,
      url: seo.canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en-US',
      about: { '@id': 'https://postwipe.com/#organization' },
      publisher: { '@id': 'https://postwipe.com/#organization' },
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${seo.canonicalUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildServicePageSchema(page: 'news' | 'reviews', faqs: SchemaFaqItem[] = []) {
  const isNews = page === 'news';
  const seo = isNews ? ROUTE_SEO.news : ROUTE_SEO.reviews;
  const label = isNews ? 'News Removal' : 'Review Support';

  const graph: Record<string, unknown>[] = [
    WEBSITE_SCHEMA,
    HOMEPAGE_ORGANIZATION_SCHEMA,
    buildBreadcrumb([
      { name: 'Home', url: 'https://postwipe.com/' },
      { name: label, url: seo.canonicalUrl },
    ]),
    {
      '@type': 'WebPage',
      '@id': `${seo.canonicalUrl}#webpage`,
      url: seo.canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en-US',
      about: { '@id': 'https://postwipe.com/#organization' },
      publisher: { '@id': 'https://postwipe.com/#organization' },
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${seo.canonicalUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildInsightsIndexSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      WEBSITE_SCHEMA,
      HOMEPAGE_ORGANIZATION_SCHEMA,
      buildBreadcrumb([
        { name: 'Home', url: 'https://postwipe.com/' },
        { name: 'Guides', url: INSIGHTS_INDEX_SEO.canonicalUrl },
      ]),
      {
        '@type': 'CollectionPage',
        '@id': 'https://postwipe.com/insights#webpage',
        url: INSIGHTS_INDEX_SEO.canonicalUrl,
        name: INSIGHTS_INDEX_SEO.title,
        description: INSIGHTS_INDEX_SEO.description,
        inLanguage: 'en-US',
        publisher: { '@id': 'https://postwipe.com/#organization' },
      },
    ],
  };
}

export function buildBlogIndexSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      WEBSITE_SCHEMA,
      HOMEPAGE_ORGANIZATION_SCHEMA,
      buildBreadcrumb([
        { name: 'Home', url: 'https://postwipe.com/' },
        { name: 'Blog', url: BLOG_INDEX_SEO.canonicalUrl },
      ]),
      {
        '@type': 'Blog',
        '@id': 'https://postwipe.com/blog#blog',
        url: BLOG_INDEX_SEO.canonicalUrl,
        name: BLOG_INDEX_SEO.title,
        description: BLOG_INDEX_SEO.description,
        inLanguage: 'en-US',
        publisher: { '@id': 'https://postwipe.com/#organization' },
      },
    ],
  };
}

export function buildArticlePageSchema(
  article: ArticleSchemaInput,
  sectionPrefix: 'insights' | 'blog' = 'insights'
) {
  const articleUrl = `https://postwipe.com/${sectionPrefix}/${article.slug}`;
  const bodyWords =
    article.wordCount ??
    (article.sections || [])
      .flatMap((sec) => sec.paragraphs)
      .join(' ')
      .trim()
      .split(/\s+/).length;

  const hasNamedAuthor = BUSINESS_CONFIG.guideAuthorName.trim().length > 0;
  const authorSchema = hasNamedAuthor
    ? {
        '@type': 'Person',
        name: BUSINESS_CONFIG.guideAuthorName,
        jobTitle: BUSINESS_CONFIG.guideAuthorRole,
        worksFor: { '@id': 'https://postwipe.com/#organization' },
      }
    : {
        '@type': 'Organization',
        '@id': 'https://postwipe.com/#organization',
        name: 'PostWipe Editorial Team',
      };

  const parentLabel = sectionPrefix === 'blog' ? 'Blog' : 'Guides';
  const parentUrl =
    sectionPrefix === 'blog' ? 'https://postwipe.com/blog' : 'https://postwipe.com/insights';

  const graph: Record<string, unknown>[] = [
    WEBSITE_SCHEMA,
    HOMEPAGE_ORGANIZATION_SCHEMA,
    buildBreadcrumb([
      { name: 'Home', url: 'https://postwipe.com/' },
      { name: parentLabel, url: parentUrl },
      { name: article.title, url: articleUrl },
    ]),
    {
      '@type': 'Article',
      '@id': `${articleUrl}#article`,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
      url: articleUrl,
      headline: article.title,
      description: article.executiveSummary,
      image: 'https://postwipe.com/og-image.png',
      datePublished: article.publishedDateIso,
      dateModified: article.updatedDateIso,
      articleSection: article.tags[0] || 'Reddit Policy & Escrow Guides',
      keywords: article.tags.join(', '),
      wordCount: bodyWords,
      author: authorSchema,
      publisher: { '@id': 'https://postwipe.com/#organization' },
    },
  ];

  if (article.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${articleUrl}#faq`,
      mainEntity: article.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

const MANAGED_SCHEMA_SCRIPT_ID = 'postwipe-jsonld';

export function syncJsonLdSchema(schemaPayload: Record<string, unknown>): void {
  if (typeof document === 'undefined') return;

  const allJsonLdScripts = Array.from(
    document.querySelectorAll('script[type="application/ld+json"]')
  ) as HTMLScriptElement[];

  let primaryScript = document.getElementById(
    MANAGED_SCHEMA_SCRIPT_ID
  ) as HTMLScriptElement | null;

  for (const scriptEl of allJsonLdScripts) {
    if (scriptEl !== primaryScript) {
      if (!primaryScript) {
        scriptEl.id = MANAGED_SCHEMA_SCRIPT_ID;
        primaryScript = scriptEl;
      } else {
        scriptEl.remove();
      }
    }
  }

  if (!primaryScript) {
    primaryScript = document.createElement('script');
    primaryScript.id = MANAGED_SCHEMA_SCRIPT_ID;
    primaryScript.type = 'application/ld+json';
    document.head.appendChild(primaryScript);
  }

  primaryScript.textContent = JSON.stringify(schemaPayload, null, 2);
}

export interface PageHeadMetadataInput {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType?: 'website' | 'article';
}

function upsertMetaTag(
  selectorAttr: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  const existing = document.querySelectorAll(
    `meta[${selectorAttr}="${attrValue}"]`
  ) as NodeListOf<HTMLMetaElement>;

  let target: HTMLMetaElement | null = null;
  existing.forEach((el, index) => {
    if (index === 0) {
      target = el;
    } else {
      el.remove();
    }
  });

  if (!target) {
    target = document.createElement('meta');
    target.setAttribute(selectorAttr, attrValue);
    document.head.appendChild(target);
  }

  target.content = content;
}

export function syncPageHeadMetadata({
  title,
  description,
  canonicalUrl,
  ogType = 'website',
}: PageHeadMetadataInput): void {
  if (typeof document === 'undefined') return;

  if (document.title !== title) {
    document.title = title;
  }

  const canonicalNodes = document.querySelectorAll(
    'link[rel="canonical"]'
  ) as NodeListOf<HTMLLinkElement>;
  let canonicalEl: HTMLLinkElement | null = null;
  canonicalNodes.forEach((el, index) => {
    if (index === 0) {
      canonicalEl = el;
    } else {
      el.remove();
    }
  });
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.rel = 'canonical';
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.href = canonicalUrl;

  upsertMetaTag('name', 'description', description);
  upsertMetaTag('property', 'og:type', ogType);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
}
