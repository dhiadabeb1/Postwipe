import type { ArticleSchemaInput } from '../utils/seoSchema';
import { BUSINESS_CONFIG } from '../config/business';

export const INSIGHTS_ARTICLES_META: ArticleSchemaInput[] = [
  {
    id: 'guide-01',
    slug: 'how-to-remove-a-reddit-post-about-you',
    title: 'How to remove a Reddit post about you',
    subheadline:
      'A straightforward walkthrough of when a Reddit post or comment can be removed through Reddit official reporting and legal channels, what steps you can take yourself first, and when paid help makes sense.',
    publishedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    updatedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    tags: ['Reddit Policy', 'Search Results'],
    executiveSummary:
      'Check whether a Reddit post about you violates Reddit Rules or law, avoid public comment disputes or volunteer moderator arguments, and submit clear evidence through official Reddit reporting or legal forms.',
    wordCount: 380,
    faqs: [
      {
        q: 'Can you get a Reddit post removed just because it mentions your name or company?',
        a: 'No. Simply mentioning a person or company does not violate Reddit Rules unless it includes private personal details, harassment, impersonation, copyright infringement, or actionable legal violations.',
      },
      {
        q: 'Does PostWipe contact the person who posted the thread?',
        a: 'No. PostWipe prepares submissions for Reddit official reporting and legal channels and does not reply in the thread or contact the original poster.',
      },
    ],
  },
  {
    id: 'guide-02',
    slug: 'what-reddit-content-policy-violations-qualify-for-removal',
    title: 'What Reddit content policy violations qualify for removal',
    subheadline:
      'Understand the boundary between enforceable Reddit Rules and legal violations on one side, and protected opinions or negative reviews on the other.',
    publishedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    updatedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    tags: ['Reddit Policy'],
    executiveSummary:
      'Reddit removes content that breaks sitewide rules or applicable law such as privacy leaks, harassment, impersonation, non-consensual media, and IP infringement, while leaving lawful opinions intact.',
    wordCount: 340,
    faqs: [
      {
        q: 'What if a post combines one rule-breaking comment with an otherwise normal discussion?',
        a: 'In that case, you can focus the request on removing the specific violating comment rather than the entire thread.',
      },
      {
        q: 'Does PostWipe check eligibility before quoting?',
        a: 'Yes. Every link receives a free initial review before any fee or Escrow.com transaction is proposed.',
      },
    ],
  },
  {
    id: 'guide-03',
    slug: 'how-long-does-reddit-removal-take',
    title: 'How long does Reddit removal take',
    subheadline:
      'Realistic expectations for Reddit policy and legal review queues, why some cases move faster than others, and how Escrow.com timeframes work.',
    publishedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    updatedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    tags: ['Reddit Policy', 'Escrow & Pricing'],
    executiveSummary:
      'Reddit review times typically range from several days to a few weeks depending on violation clarity and legal documentation, followed separately by search engine recrawling.',
    wordCount: 310,
    faqs: [
      {
        q: 'How long does PostWipe initial link audit take?',
        a: `Our team reviews submitted Reddit links ${BUSINESS_CONFIG.auditTurnaround} at no charge to tell you whether the case appears eligible.`,
      },
      {
        q: 'Can anyone guarantee an exact removal hour or day?',
        a: 'No. Because Reddit and Google operate independently, exact turnaround times and outcomes cannot be guaranteed by any outside firm.',
      },
    ],
  },
  {
    id: 'guide-04',
    slug: 'reddit-post-vs-google-search-result-difference',
    title: "Reddit post vs Google search result: what's the difference",
    subheadline:
      'Why a deleted Reddit post can keep appearing in Google Search or AI answer summaries for days or weeks, and how search index refreshes work.',
    publishedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    updatedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    tags: ['Search Results', 'Reddit Policy'],
    executiveSummary:
      'Deleting content on Reddit removes the source URL, while clearing cached snippets in Google and AI search requires waiting for recrawls or submitting Google Outdated Content Removal.',
    wordCount: 330,
    faqs: [
      {
        q: 'Can you remove a Google search result while the Reddit post is still live and unchanged?',
        a: 'Usually no, unless the page meets strict legal removal criteria under local law (such as personal doxxing or court-ordered defamation). Otherwise, Google keeps indexing public live pages until the source changes.',
      },
      {
        q: 'Does PostWipe control ChatGPT or Perplexity indexes?',
        a: 'No third party controls external AI providers. Removing the source post and updating search indexes stops live retrieval over time, but timing depends on each provider.',
      },
    ],
  },
  {
    id: 'guide-05',
    slug: 'how-escrow-works-for-pay-on-success-services',
    title: 'How escrow works for pay-on-success services',
    subheadline:
      'A clear explanation of how Escrow.com protects buyers hiring a content removal service, what triggers payment release, and what happens if removal does not occur.',
    publishedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    updatedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    tags: ['Escrow & Pricing'],
    executiveSummary:
      'Escrow.com holds client funds neutrally during an agreed removal window so payment only transfers after verified delivery, avoiding upfront agency retainers.',
    wordCount: 320,
    faqs: [
      {
        q: 'Does PostWipe charge a fee if the free audit says my link is not eligible?',
        a: 'No. The initial eligibility check is free and involves no escrow deposit.',
      },
      {
        q: 'Who defines what counts as success in the Escrow transaction?',
        a: 'Success criteria, target URL(s), and completion timeframe are written clearly into the Escrow.com transaction terms before you deposit funds.',
      },
    ],
  },
];
