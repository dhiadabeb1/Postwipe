import type { AeoBlogPostData } from '../components/AeoBlogPostTemplate';
import { BUSINESS_CONFIG } from '../config/business';

export type InsightTopicTag =
  | 'Reddit Policy'
  | 'Search Results'
  | 'Escrow & Pricing';

export type InsightArticle = AeoBlogPostData & {
  tags: InsightTopicTag[];
  executiveSummary: string;
};

export const INSIGHTS_ARTICLES_DATA: InsightArticle[] = [
  {
    id: 'guide-01',
    slug: 'how-to-remove-a-reddit-post-about-you',
    publicationType: 'Q&A Guide',
    title: 'How to remove a Reddit post about you',
    subheadline:
      'A straightforward walkthrough of when a Reddit post or comment can be removed through Reddit official reporting and legal channels, what steps you can take yourself first, and when paid help makes sense.',
    quickAnswer:
      'To remove a Reddit post about you, check whether it violates Reddit Rules or applicable law such as doxxing, impersonation, harassment, copyright, or actionable defamation. Submit evidence through Reddit official reporting or legal forms rather than arguing in replies or messaging volunteer moderators. Truthful criticism generally stays live.',
    publishedDate: BUSINESS_CONFIG.lastUpdatedDisplay,
    publishedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    updatedDate: BUSINESS_CONFIG.lastUpdatedDisplay,
    updatedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    readTime: '5 Min Read',
    tags: ['Reddit Policy', 'Search Results'],
    executiveSummary:
      'Check whether a Reddit post about you violates Reddit Rules or law, avoid public comment disputes or volunteer moderator arguments, and submit clear evidence through official Reddit reporting or legal forms.',
    sections: [
      {
        heading: 'What should you check first before trying to remove a Reddit post?',
        paragraphs: [
          'Start by saving a clean link to the exact thread or specific comment and noting which claims are actually harmful. Reddit does not remove posts simply because they are unflattering, so separating opinions from rule-breaking facts determines whether a removal request has a real chance.',
          'Review whether the post exposes private personal details, impersonates you or your business, threatens or harasses individuals, infringes copyright or trademarks, or states false facts presented as truth. You can also review our [Eligibility & Ethics Policy](/eligibility) before taking action.',
        ],
      },
      {
        heading: 'Should you reply in the thread or message subreddit moderators?',
        paragraphs: [
          'In most situations, replying defensively in the thread or sending stern demands to volunteer subreddit moderators increases attention on the post. Volunteer moderators are not bound by confidentiality and sometimes publish takedown requests inside the community.',
          'Using Reddit official sitewide reporting and legal forms keeps requests inside structured review queues and helps avoid drawing extra attention to the thread, though outcomes still depend on Reddit and are not guaranteed.',
        ],
        calloutQuote: {
          label: 'Practical Rule',
          quote:
            'Focus on documented Reddit Content Policy or legal grounds in official forms rather than debating anonymous commenters.',
          citation: 'Reddit Help & Reporting Standards',
        },
      },
      {
        heading: 'How can PostWipe assist if you want help handling the submission?',
        paragraphs: [
          'If the situation involves multiple comments, subtle policy violations, or legal documentation, you can [submit your Reddit link for a free audit](/#audit-form). Our team checks eligibility first, provides a fixed Escrow.com quote starting from $300 if eligible, and works through Reddit official reporting and legal channels. We decline takedowns of truthful reviews.',
        ],
      },
    ],
    sources: [
      {
        label: 'Reddit Rules (Sitewide Content Policy)',
        url: 'https://redditinc.com/policies/reddit-rules',
        note: 'Official platform rules on harassment, privacy, impersonation, and manipulation',
      },
      {
        label: 'Reddit Official Report Form',
        url: 'https://www.reddit.com/report',
        note: 'Self-service reporting portal for content policy violations',
      },
      {
        label: 'Reddit Help Center',
        url: 'https://support.reddithelp.com/hc/en-us',
        note: 'Legal, privacy, and copyright submission instructions',
      },
    ],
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
    publicationType: 'Policy Reference',
    title: 'What Reddit content policy violations qualify for removal',
    subheadline:
      'Understand the boundary between enforceable Reddit Rules and legal violations on one side, and protected opinions or negative reviews on the other.',
    quickAnswer:
      'Posts qualify for removal when they violate Reddit sitewide Rules or law: doxxing and private contact details, impersonation, targeted harassment or threats, non-consensual intimate media, copyright or trademark infringement, and certain unlawful defamation. Honest customer reviews and negative opinions usually do not qualify and are declined.',
    publishedDate: BUSINESS_CONFIG.lastUpdatedDisplay,
    publishedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    updatedDate: BUSINESS_CONFIG.lastUpdatedDisplay,
    updatedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    readTime: '6 Min Read',
    tags: ['Reddit Policy'],
    executiveSummary:
      'Reddit removes content that breaks sitewide rules or applicable law such as privacy leaks, harassment, impersonation, non-consensual media, and IP infringement, while leaving lawful opinions intact.',
    sections: [
      {
        heading: 'Which Reddit policy and legal issues commonly support a removal request?',
        paragraphs: [
          'Reddit reviews content against its published Rules and legal request procedures. Clear, verifiable infractions carry significantly stronger weight than broad complaints.',
        ],
        frameworkPoints: [
          {
            title: 'Doxxing & Private Info (Rule 3)',
            detail:
              'Home addresses, private phone numbers, confidential IDs, or non-public personal data shared to expose an individual.',
          },
          {
            title: 'Targeted Harassment (Rule 1)',
            detail:
              'Direct threats, intimidation, encouraging real-world harm, or repeated targeted abuse against people.',
          },
          {
            title: 'Impersonation (Rule 5)',
            detail:
              'Accounts or posts deceptively pretending to represent a real person, executive, or brand to mislead users.',
          },
          {
            title: 'Copyright, Trademark & Non-Consensual Content',
            detail:
              'DMCA copyright notices, brand trademark misuse, or private media shared without consent.',
          },
        ],
      },
      {
        heading: 'What types of Reddit posts normally stay online?',
        paragraphs: [
          'Genuine customer complaints, disappointed buyer reviews, price critiques, and fair commentary rarely violate Reddit Rules. Neither PostWipe nor standard platform reporting can remove lawful customer feedback.',
          'Our [Eligibility & Ethics Policy](/eligibility) states clearly that PostWipe turns down requests targeting truthful reviews or legitimate criticism.',
        ],
      },
    ],
    sources: [
      {
        label: 'Reddit Rules Overview',
        url: 'https://redditinc.com/policies/reddit-rules',
        note: 'Rules 1 through 8 governing sitewide behavior',
      },
      {
        label: 'Reddit Help Center: Legal & Copyright',
        url: 'https://support.reddithelp.com/hc/en-us',
        note: 'Platform guidance for privacy, trademark, DMCA, and defamation inquiries',
      },
    ],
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
    publicationType: 'Timeline FAQ',
    title: 'How long does Reddit removal take',
    subheadline:
      'Realistic expectations for Reddit policy and legal review queues, why some cases move faster than others, and how Escrow.com timeframes work.',
    quickAnswer:
      'Reddit removal timelines vary widely because Reddit reviews reports internally. Straightforward privacy or copyright violations may be reviewed in a few days, while complex harassment, impersonation, or legal filings often take one to three weeks or longer. Search engine snippet updates happen separately after source removal and depend on Google.',
    publishedDate: BUSINESS_CONFIG.lastUpdatedDisplay,
    publishedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    updatedDate: BUSINESS_CONFIG.lastUpdatedDisplay,
    updatedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    readTime: '4 Min Read',
    tags: ['Reddit Policy', 'Escrow & Pricing'],
    executiveSummary:
      'Reddit review times typically range from several days to a few weeks depending on violation clarity and legal documentation, followed separately by search engine recrawling.',
    sections: [
      {
        heading: 'Why does Reddit removal timing vary from case to case?',
        paragraphs: [
          'Only Reddit controls internal ticket queues. Straightforward violations with unambiguous evidence, such as exposed personal contact details or valid DMCA copyright notices, typically receive faster decisions than nuanced multi-comment disputes.',
          'Providing complete URLs, clear policy citations, and factual context during the first submission reduces unnecessary back-and-forth delays.',
        ],
      },
      {
        heading: 'What happens if a removal takes longer than the agreed Escrow.com window?',
        paragraphs: [
          'Every PostWipe engagement funded via Escrow.com sets a written completion window in advance. If the target content is not removed within the agreed timeframe, you are not obligated to release funds, and the deposit is returned under Escrow.com terms. Read our [Refund & Escrow Policy](/escrow-policy) for full details.',
        ],
      },
    ],
    sources: [
      {
        label: 'Reddit Official Report Portal',
        url: 'https://www.reddit.com/report',
        note: 'Intake portal for policy reports',
      },
      {
        label: 'Google Search Central: Outdated Content',
        url: 'https://search.google.com/search-console/remove-outdated-content',
        note: 'Separate Google tool used after a page is deleted at the source',
      },
    ],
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
    publicationType: 'Search Guide',
    title: "Reddit post vs Google search result: what's the difference",
    subheadline:
      'Why a deleted Reddit post can keep appearing in Google Search or AI answer summaries for days or weeks, and how search index refreshes work.',
    quickAnswer:
      'A Reddit post lives on Reddit servers, while a Google search result is a cached index entry stored by Google. Deleting the Reddit post removes the original content, but Google and AI search tools keep showing old titles and snippets until they recrawl the page or process an Outdated Content Removal request.',
    publishedDate: BUSINESS_CONFIG.lastUpdatedDisplay,
    publishedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    updatedDate: BUSINESS_CONFIG.lastUpdatedDisplay,
    updatedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    readTime: '5 Min Read',
    tags: ['Search Results', 'Reddit Policy'],
    executiveSummary:
      'Deleting content on Reddit removes the source URL, while clearing cached snippets in Google and AI search requires waiting for recrawls or submitting Google Outdated Content Removal.',
    sections: [
      {
        heading: 'Why does Google still show a Reddit thread after Reddit deleted it?',
        paragraphs: [
          'Search engines do not update continuously in real time with every website on the internet. When Reddit removes a post or replaces its body with a filter notice, Google continues serving its last saved title and snippet until Googlebot revisits that exact URL.',
          'AI answer tools such as ChatGPT search features and Perplexity also rely on web indexes and periodic refreshes, so old text can linger even after the Reddit page has changed.',
        ],
      },
      {
        heading: 'How can you request a faster Google search update after removal?',
        paragraphs: [
          'Once the Reddit post or comment is visibly removed on Reddit itself, anyone can submit the URL to Google’s public Remove Outdated Content tool. When Google confirms the live page no longer contains the old text, it updates or drops the snippet on its own schedule.',
          'When PostWipe handles an eligible removal, we submit these Outdated Content refresh requests once source removal is confirmed. However, search engine recrawl and AI answer update timing remains up to Google and third-party providers and is not guaranteed.',
        ],
      },
    ],
    sources: [
      {
        label: 'Google Remove Outdated Content Tool',
        url: 'https://search.google.com/search-console/remove-outdated-content',
        note: 'Official Google tool to request cache/snippet updates for deleted or changed pages',
      },
      {
        label: 'Reddit Rules',
        url: 'https://redditinc.com/policies/reddit-rules',
        note: 'Source platform policies governing post visibility',
      },
    ],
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
    publicationType: 'Escrow Guide',
    title: 'How escrow works for pay-on-success services',
    subheadline:
      'A clear explanation of how Escrow.com protects buyers hiring a content removal service, what triggers payment release, and what happens if removal does not occur.',
    quickAnswer:
      'In a pay-on-success escrow transaction, you deposit the agreed fee with Escrow.com, an independent licensed escrow service, instead of paying the agency upfront. Funds remain held while the work is performed. You release payment only after verifying the agreed target post is removed, or funds return under Escrow.com rules.',
    publishedDate: BUSINESS_CONFIG.lastUpdatedDisplay,
    publishedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    updatedDate: BUSINESS_CONFIG.lastUpdatedDisplay,
    updatedDateIso: BUSINESS_CONFIG.lastUpdatedIso,
    readTime: '5 Min Read',
    tags: ['Escrow & Pricing'],
    executiveSummary:
      'Escrow.com holds client funds neutrally during an agreed removal window so payment only transfers after verified delivery, avoiding upfront agency retainers.',
    sections: [
      {
        heading: 'Why use Escrow.com instead of paying upfront invoices or retainers?',
        paragraphs: [
          'Traditional online reputation agencies often require multi-month retainers paid upfront regardless of whether a Reddit thread moves or gets removed. With independent escrow, incentives stay aligned around a measurable written deliverable.',
          'Because Escrow.com holds the funds neutrally, PostWipe knows the budget is committed for an eligible case while you know money is not released without proof of delivery.',
        ],
      },
      {
        heading: 'What happens step by step during an Escrow.com engagement?',
        paragraphs: [
          'After our free audit confirms your link appears eligible, you receive a written scope and fixed price starting from $300. Once both parties agree on the target URL and timeline in Escrow.com, you fund the escrow transaction. Standard Escrow.com transaction fees are paid by the buyer unless otherwise agreed in writing prior to funding.',
          'If the target post or comment is removed as defined in the written agreement, you inspect the live URL and approve release. If it is not removed within the agreed period, Escrow.com returns your deposit per its transaction terms. Full terms are detailed in our [Refund & Escrow Policy](/escrow-policy).',
        ],
      },
    ],
    sources: [
      {
        label: 'Escrow.com: What Is Escrow?',
        url: 'https://www.escrow.com/what-is-escrow',
        note: 'Official overview of Escrow.com buyer and seller protection steps',
      },
      {
        label: 'PostWipe Refund & Escrow Policy',
        url: '/escrow-policy',
        note: 'PostWipe specific definitions of success, inspection, and failure return flow',
      },
    ],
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
