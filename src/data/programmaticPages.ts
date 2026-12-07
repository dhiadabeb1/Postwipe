import { BUSINESS_CONFIG } from '../config/business';
import type { SchemaFaqItem } from '../utils/seoSchema';

export type ProgrammaticLandingSlug =
  | 'remove-reddit-post-from-google'
  | 'remove-reddit-comment-defamation'
  | 'suppress-negative-news-articles'
  | 'google-search-deindexing-service'
  | 'online-reputation-management-escrow';

export interface ProgrammaticStepItem {
  stepNumber: string;
  title: string;
  description: string;
}

export interface ProgrammaticTimelineRow {
  phase: string;
  window: string;
  notes: string;
}

export interface ProgrammaticLandingData {
  slug: ProgrammaticLandingSlug;
  routePath: `/${ProgrammaticLandingSlug}`;
  serviceType: string;
  eyebrow: string;
  h1: string;
  heroSummary: string;
  defaultScopeLabel: string;
  scopeBullets: string[];
  ineligibleNote: string;
  howItWorksIntro: string;
  steps: ProgrammaticStepItem[];
  escrowTitle: string;
  escrowPoints: string[];
  timelineIntro: string;
  timelines: ProgrammaticTimelineRow[];
  relatedLinks: { label: string; href: string }[];
  faqs: SchemaFaqItem[];
}

export const PROGRAMMATIC_LANDING_PAGES: Record<
  ProgrammaticLandingSlug,
  ProgrammaticLandingData
> = {
  'remove-reddit-post-from-google': {
    slug: 'remove-reddit-post-from-google',
    routePath: '/remove-reddit-post-from-google',
    serviceType: 'Reddit Content Removal & Search Deindexing Support',
    eyebrow: 'REDDIT THREAD REMOVAL & SEARCH REFRESH',
    h1: 'Remove a Reddit Post From Google Search Results',
    heroSummary:
      'When an eligible Reddit thread violates Reddit Rules or applicable law, PostWipe submits documented requests through official Reddit reporting and legal channels, then files Google Outdated Content Removal requests once the source thread is taken down. Fixed quotes start from $300 via Escrow.com pay on success.',
    defaultScopeLabel: 'Full Reddit Thread + Google Search Refresh',
    scopeBullets: [
      'Free initial policy and legal eligibility screening before any fee is quoted',
      'Direct filings through official Reddit reporting, privacy, IP, or legal channels without contacting volunteer subreddit moderators',
      'Google Outdated Content Removal requests submitted after verified source deletion',
      'Protected by Escrow.com with release only upon verified delivery; outcomes depend on third party platforms and are not guaranteed',
    ],
    ineligibleNote:
      'We decline takedown requests targeting truthful customer reviews, fair commentary, or compliant subreddit discussions.',
    howItWorksIntro:
      'Removing a damaging Reddit thread from Google normally happens in two distinct stages: first addressing the live source thread on Reddit, then prompting Google to clear its outdated snippet.',
    steps: [
      {
        stepNumber: '01',
        title: 'Eligibility Review & Quote (Within 24 Hours)',
        description:
          'Submit your Reddit URL through our form. We evaluate whether the post breaks Reddit Content Policy (such as personal information exposure, harassment, impersonation, copyright/trademark infringement, or actionable defamation) and issue a fixed quote.',
      },
      {
        stepNumber: '02',
        title: 'Escrow.com Agreement & Deposit',
        description:
          'Before work begins, both sides agree in writing inside Escrow.com on the exact target URL, success definition, and timeframe. You fund Escrow.com rather than paying an upfront agency invoice.',
      },
      {
        stepNumber: '03',
        title: 'Official Reddit Policy or Legal Filing',
        description:
          'We prepare a structured evidentiary submission through Reddit’s official reporting, privacy, intellectual property, or legal escalation workflows, never messaging community moderators or engaging in public thread comments.',
      },
      {
        stepNumber: '04',
        title: 'Google Search Refresh & Escrow Verification',
        description:
          'Once Reddit removes or blocks the source post, we submit Google Outdated Content Removal requests so cached snippets update faster, and you inspect the outcome before releasing Escrow.com funds.',
      },
    ],
    escrowTitle: 'How Escrow.com Protects Your Engagement',
    escrowPoints: [
      `No upfront agency retainers paid directly to ${BUSINESS_CONFIG.brandName}. Fixed quotes vary by complexity (comment scopes start from ${BUSINESS_CONFIG.startingPrice}).`,
      'Your funds remain locked in a licensed Escrow.com transaction until you inspect the target URL and verify the agreed removal condition.',
      'Standard Escrow.com transaction fees are paid by the buyer unless otherwise agreed in writing prior to funding.',
      'If the agreed target post stays live past the agreed Escrow.com window, the deposit returns under Escrow.com terms.',
    ],
    timelineIntro:
      'Timelines vary significantly depending on the strength of the policy trigger, Reddit queue volume, and Google recrawling schedules.',
    timelines: [
      {
        phase: 'Initial Eligibility Audit',
        window: 'Usually within 24 hours',
        notes: 'Complimentary written eligibility check and fixed quote if actionable.',
      },
      {
        phase: 'Reddit Official Channel Review',
        window: 'Typically several days to 3 weeks',
        notes: 'Straightforward privacy/IP violations tend to resolve faster than complex legal disputes.',
      },
      {
        phase: 'Google Snippet & AI Search Refresh',
        window: 'Typically days to several weeks after source deletion',
        notes: 'Outdated Content requests prompt recrawls, though Google and AI search engines refresh independently.',
      },
    ],
    relatedLinks: [
      { label: 'Free Link Audit Checker', href: '/audit-checker' },
      { label: 'Google Search Deindexing Service', href: '/google-search-deindexing-service' },
      { label: 'Blog: How Long Does Google Take to Deindex a Deleted Thread?', href: '/blog/how-long-does-google-take-to-deindex-deleted-reddit-thread' },
      { label: 'Eligibility & Ethics Policy', href: '/eligibility' },
    ],
    faqs: [
      {
        q: 'Can you remove a Reddit post from Google if Reddit leaves the post online?',
        a: 'In most situations, no. Google indexes live public pages, so removing the underlying post on Reddit first is normally required unless the URL qualifies under narrow legal removal rules (such as exposed government IDs, financial data, or court ordered removal).',
      },
      {
        q: 'Why not message the subreddit moderators to delete the post?',
        a: 'Subreddit moderators are volunteers with no obligation to honor business takedown requests, and private outreach is sometimes posted publicly inside the community. We submit documented claims only through Reddit’s official policy and legal channels.',
      },
      {
        q: 'What happens if Reddit declines the removal request?',
        a: 'If the target post is not removed within the written Escrow.com deadline, we do not request payout and the escrowed funds return to you per Escrow.com transaction rules.',
      },
      {
        q: 'How much does it cost to remove a full Reddit thread?',
        a: 'Single comment removal scopes typically start from $300, while full thread or multiple URL scopes depend on violation documentation and thread complexity. Every eligible link receives a fixed written quote before you deposit anything.',
      },
    ],
  },

  'remove-reddit-comment-defamation': {
    slug: 'remove-reddit-comment-defamation',
    routePath: '/remove-reddit-comment-defamation',
    serviceType: 'Targeted Reddit Comment Removal Assistance',
    eyebrow: 'TARGETED COMMENT REMOVAL · FROM $300',
    h1: 'Remove Defamatory Reddit Comments via Official Channels',
    heroSummary:
      'When an otherwise routine Reddit discussion contains a specific comment with false factual allegations, harassment, impersonation, or private contact data, a targeted single comment filing avoids unnecessary escalation. Scopes start from $300 and settle through Escrow.com only on success.',
    defaultScopeLabel: 'Targeted Defamatory Reddit Comment',
    scopeBullets: [
      'Surgical focus on one or more violating comment permalinks instead of the entire thread',
      'Evaluated under Reddit privacy, harassment, impersonation, IP, or actionable defamation criteria',
      'Starting from $300 for single comment scopes via Escrow.com',
      'Truthful negative consumer opinions and protected commentary are not accepted',
    ],
    ineligibleNote:
      'Protected opinions ("I disliked their customer service") are declined during screening; filings require identifiable policy or legal grounds.',
    howItWorksIntro:
      'Targeting individual comment permalinks allows precise policy filings focused strictly on the rule breaking reply rather than uninvolved community discussion.',
    steps: [
      {
        stepNumber: '01',
        title: 'Comment Permalink & Context Check',
        description:
          'Share the exact Reddit comment permalink (use the "Share" -> "Copy Link" URL on the specific reply) along with why the statement is false or violates Reddit Rules.',
      },
      {
        stepNumber: '02',
        title: 'Documentation Review & Fixed Scope',
        description:
          'Usually within 24 hours, we confirm whether the comment shows actionable policy or legal triggers and send a written quote starting from $300.',
      },
      {
        stepNumber: '03',
        title: 'Escrow.com Setup & Policy Filing',
        description:
          'Once you fund the Escrow.com transaction covering that comment permalink, PostWipe submits a targeted notice to Reddit’s official reporting or legal intake team.',
      },
      {
        stepNumber: '04',
        title: 'Verification & Snippet Update',
        description:
          'You inspect the permalink directly to confirm the comment displays as removed. If indexed separately in search snippets, we file a Google refresh request.',
      },
    ],
    escrowTitle: 'Transparent Pay on Success Escrow Terms',
    escrowPoints: [
      `Single comment removal scopes begin at ${BUSINESS_CONFIG.startingPrice}; complex legal documentation or multiple comments are quoted upfront in writing.`,
      'Funds are deposited with independent Escrow.com and held safely during the filing window.',
      'Standard Escrow.com transaction fees are paid by the buyer unless otherwise agreed in writing prior to funding.',
      'If the specified comment stays visible after the agreed window closes, you reject delivery and funds return per Escrow.com policy.',
    ],
    timelineIntro:
      'Comment level reviews follow Reddit’s internal policy and legal review queues, which vary based on evidence clarity.',
    timelines: [
      {
        phase: 'Permalink Screening',
        window: 'Usually within 24 hours',
        notes: 'Free check confirming eligibility and exact quote.',
      },
      {
        phase: 'Reddit Comment Evaluation',
        window: 'Typically several days to 3 weeks',
        notes: 'Clear personal data leaks or impersonation often review faster than disputed factual claims.',
      },
      {
        phase: 'Search Engine Snippet Refresh',
        window: 'Typically days to several weeks',
        notes: 'Search caches refresh separately once the comment is gone at source.',
      },
    ],
    relatedLinks: [
      { label: 'Free Link Audit Checker', href: '/audit-checker' },
      { label: 'Remove a Reddit Post From Google', href: '/remove-reddit-post-from-google' },
      { label: 'Blog: How Much Does It Cost to Remove a Reddit Post?', href: '/blog/how-much-does-it-cost-to-remove-a-reddit-post' },
      { label: 'Refund & Escrow.com Policy', href: '/escrow-policy' },
    ],
    faqs: [
      {
        q: 'Can you remove a single comment without deleting the whole Reddit post?',
        a: 'Yes. Submitting the exact comment permalink lets us target only the violating reply when the rest of the discussion is harmless or unrelated.',
      },
      {
        q: 'What evidence helps a defamation or harassment comment filing?',
        a: 'Clear identification of the specific false statements of fact (rather than subjective opinion), supporting business/identity records where applicable, and screenshots showing the exact permalink.',
      },
      {
        q: 'What if the user edits or reposts their comment elsewhere?',
        a: 'Your Escrow.com agreement defines the exact target permalink(s) covered. Because third parties act independently, we cannot guarantee an author will not post new content elsewhere later.',
      },
      {
        q: 'Do you notify the commenter or ask subreddit mods for permission?',
        a: 'No. We work strictly through official platform reporting and legal forms and never engage in public comment arguments.',
      },
    ],
  },

  'suppress-negative-news-articles': {
    slug: 'suppress-negative-news-articles',
    routePath: '/suppress-negative-news-articles',
    serviceType: 'News Article Removal & Search Suppression Support',
    eyebrow: 'NEWS & MEDIA OUTREACH · ESCROW PROTECTED',
    h1: 'Suppress or Remove Eligible Negative News Articles',
    heroSummary:
      'Outdated arrest blotters, factually corrected disputes, privacy exposing articles, and syndicate reprints can overshadow legitimate reputations. PostWipe evaluates eligibility for direct publisher removal/anonymization requests or compliant search suppression, structured via Escrow.com.',
    defaultScopeLabel: 'News Article Removal / Suppression Audit',
    scopeBullets: [
      'Free preliminary review of publisher policies, factual inaccuracies, and search visibility',
      'Direct editorial correction, deindexing (noindex), or removal outreach to publishers where valid grounds exist',
      'Clear separation between eligible legal/editorial removals and legitimate public interest journalism',
      'Pay on success escrow milestones agreed upfront through Escrow.com',
    ],
    ineligibleNote:
      'Major news organizations generally maintain public interest reporting unless clear factual inaccuracy, legal expungement, or privacy grounds apply; in those cases, only lawful search suppression or right of reply alternatives may exist.',
    howItWorksIntro:
      'Press links require realistic assessment before spending budget: some publications consider privacy updates or deindexing, while others decline removal outright.',
    steps: [
      {
        stepNumber: '01',
        title: 'Publication & Legal Context Screening',
        description:
          'Submit the article URL and factual context (e.g., dismissed charges, inaccurate quote, outdated settlement, or impersonation). We respond usually within 24 hours.',
      },
      {
        stepNumber: '02',
        title: 'Removal vs. Suppression Feasibility Plan',
        description:
          'We advise candidly whether direct publisher removal/noindex outreach looks viable or whether long term compliant authority building is the realistic path.',
      },
      {
        stepNumber: '03',
        title: 'Defined Milestone in Escrow.com',
        description:
          'For eligible source removal or deindexing scopes, exact verification terms (such as 404/removed article or noindex tag confirmed) are written into Escrow.com before you deposit.',
      },
      {
        stepNumber: '04',
        title: 'Outreach, Google Refresh & Verification',
        description:
          'Following any approved editorial update or removal, we file Google Outdated Content requests so updated snippets reflect in search results.',
      },
    ],
    escrowTitle: 'Milestone Clarity via Escrow.com',
    escrowPoints: [
      'Quotes are scoped per publisher and domain complexity after free initial screening.',
      'Funds sit with licensed third party Escrow.com rather than as open ended retainers with vague promises.',
      'Standard Escrow.com transaction fees are paid by the buyer unless otherwise agreed in writing prior to funding.',
      'Because independent publishers control editorial decisions, outcomes are never guaranteed; unmet Escrow.com milestones return your deposit.',
    ],
    timelineIntro:
      'Editorial desks and legal compliance teams respond on widely varying schedules depending on outlet size and jurisdiction.',
    timelines: [
      {
        phase: 'Feasibility Audit',
        window: 'Usually within 24 hours',
        notes: 'Clear yes/no assessment on publisher outreach or suppression options.',
      },
      {
        phase: 'Editorial / Legal Publisher Review',
        window: 'Typically 2 to 6 weeks',
        notes: 'Small regional or syndicate blogs often respond sooner than national news desks.',
      },
      {
        phase: 'Search Index Recrawl',
        window: 'Typically days to weeks after update',
        notes: 'Depends on Google’s independent crawl frequency and Outdated Content queue.',
      },
    ],
    relatedLinks: [
      { label: 'News & Media Removal Overview', href: '/news-removal' },
      { label: 'Free Link Audit Checker', href: '/audit-checker' },
      { label: 'Google Search Deindexing Service', href: '/google-search-deindexing-service' },
      { label: 'Using Escrow for ORM Guide', href: '/blog/using-escrow-for-online-reputation-management' },
    ],
    faqs: [
      {
        q: 'Can you force an independent newspaper to delete a true article?',
        a: 'No. Neither PostWipe nor any reputable agency can compel independent publishers to delete accurate journalism. Outreach is reserved for factually inaccurate claims, expunged/dismissed matters, privacy violations, or outdated syndications.',
      },
      {
        q: 'What if a publisher declines removal but agrees to add a noindex tag or name redaction?',
        a: 'Name redaction or a meta noindex tag often removes the article from branded Google searches without forcing full story deletion. That milestone is defined clearly in writing before Escrow funding.',
      },
      {
        q: 'How does syndicated press complicate news suppression?',
        a: 'If one wire release was copied to multiple domains, removing or updating the primary source must be paired with follow up requests to mirror sites.',
      },
      {
        q: 'Why does PostWipe use Escrow.com instead of monthly retainers?',
        a: 'Many agencies charge ongoing monthly retainers regardless of whether an article is ever removed or deindexed. Escrow.com ties payment directly to a verifiable outcome.',
      },
    ],
  },

  'google-search-deindexing-service': {
    slug: 'google-search-deindexing-service',
    routePath: '/google-search-deindexing-service',
    serviceType: 'Google Search Deindexing & Outdated Content Support',
    eyebrow: 'SEARCH SNIPPET REFRESH & DEINDEXING',
    h1: 'Google Search Deindexing Service for Eligible URLs',
    heroSummary:
      'Deleted Reddit threads, removed forum pages, and exposed personal records often linger in Google Search results long after the source page disappears or updates. PostWipe prepares verified Google Outdated Content and privacy/legal deindexing submissions via Escrow.com.',
    defaultScopeLabel: 'Google Search Deindexing / Snippet Refresh',
    scopeBullets: [
      'Targets lingering dead URLs (404/410/removed posts) still displaying cached titles and snippets on Google',
      'Evaluates privacy and legal deindexing options (exposed personal details, financial data, court orders)',
      'Clear honesty: live lawful third party pages cannot simply be erased from Google on preference alone',
      'Escrow.com pay on success structure with transparent verification',
    ],
    ineligibleNote:
      'Google rarely deindexes active, public pages that contain lawful commentary or verified reviews. Unless personal data/legal grounds apply, source removal comes first.',
    howItWorksIntro:
      'Effective search cleanup pairs verified source level changes with formal Google Search Console / Outdated Content Removal and legal removal workflows.',
    steps: [
      {
        stepNumber: '01',
        title: 'Live Source vs. Cache Check',
        description:
          'We verify whether the underlying URL is already deleted (HTTP 404/410 or text removed) or still live. You can also preview this right now with our Audit Checker tool.',
      },
      {
        stepNumber: '02',
        title: 'Deindexing Pathway Selection',
        description:
          'For deleted/edited pages, we prepare Refresh Outdated Content filings. For active pages leaking sensitive PII or nonconsensual material, we assess Google’s direct privacy removal criteria.',
      },
      {
        stepNumber: '03',
        title: 'Submission & Index Monitoring',
        description:
          'Structured deindexing requests are submitted with exact snippet and URL evidence while monitoring Google search visibility across target queries.',
      },
      {
        stepNumber: '04',
        title: 'Verification & Escrow Completion',
        description:
          'You verify the updated or removed search result directly on Google before approving Escrow.com payout.',
      },
    ],
    escrowTitle: 'Clear Criteria Before You Fund Escrow',
    escrowPoints: [
      'Every submission receives a candid eligibility review usually within 24 hours before any Escrow.com quote is issued.',
      'Your written Escrow.com scope specifies the exact URL and search behavior required for completion.',
      'Standard Escrow.com transaction fees are paid by the buyer unless otherwise agreed in writing prior to funding.',
      'Google operates independently; if Google declines deindexing within the agreed timeframe, escrowed funds return under Escrow.com rules.',
    ],
    timelineIntro:
      'Google processes Outdated Content Removal requests separately from privacy/legal escalations, and AI engines update on their own schedules.',
    timelines: [
      {
        phase: 'URL & Index Inspection',
        window: 'Usually within 24 hours',
        notes: 'Confirming whether source removal is needed first or cache only cleanup applies.',
      },
      {
        phase: 'Outdated Content Requests (Dead Links)',
        window: 'Typically 24 hours to 14 days',
        notes: 'Applies once the source page returns 404/410 or key terms are absent from live HTML.',
      },
      {
        phase: 'Direct Google Privacy / Legal Review',
        window: 'Typically 1 to 4+ weeks',
        notes: 'Applies only to content meeting Google’s published PII, copyright, or legal removal policies.',
      },
    ],
    relatedLinks: [
      { label: 'Free Link & Deindex Audit Checker', href: '/audit-checker' },
      { label: 'Reddit Post vs Google Result Guide', href: '/insights/reddit-post-vs-google-search-result-difference' },
      { label: 'Blog: How Long Google Takes to Deindex Deleted Reddit Threads', href: '/blog/how-long-does-google-take-to-deindex-deleted-reddit-thread' },
      { label: 'Eligibility & Ethics Policy', href: '/eligibility' },
    ],
    faqs: [
      {
        q: 'Why does a deleted Reddit post still show up on Google?',
        a: 'Search engines store cached snapshots between crawls. Deleting a post on Reddit does not push an instant notification to Google’s live index, so outdated snippets can stay visible until Google recrawls the URL or processes a Refresh Outdated Content request.',
      },
      {
        q: 'Can Google remove a live Reddit thread without Reddit deleting it?',
        a: 'Usually no, unless the page exposes specific restricted data under Google’s personal info policies (such as bank details, government IDs, private contact info used for doxxing) or is subject to a valid legal removal order.',
      },
      {
        q: 'What about ChatGPT or Perplexity citations of old Reddit threads?',
        a: 'AI search tools frequently pull web results and search indexes. Once a URL is deleted at the source and refreshed in major search indexes, live retrieval stops surfacing that link over time, though exact AI provider refresh timing cannot be guaranteed.',
      },
      {
        q: 'Can I test whether my link is still indexed right now?',
        a: 'Yes. Use PostWipe’s Free Link & Deindex Audit Checker to run direct Google site: checks and phrase checks on your URL immediately.',
      },
    ],
  },

  'online-reputation-management-escrow': {
    slug: 'online-reputation-management-escrow',
    routePath: '/online-reputation-management-escrow',
    serviceType: 'Escrow Protected Online Reputation Management',
    eyebrow: 'PAY ON SUCCESS · ESCROW.COM SECURED',
    h1: 'Online Reputation Management Secured by Escrow.com',
    heroSummary:
      'Most reputation agencies lock clients into expensive multimonth retainers before delivering a single verified removal. PostWipe uses independent third party escrow through Escrow.com so payment stays protected until your agreed Reddit, review, or news outcome is verified.',
    defaultScopeLabel: 'Escrow.com Pay on Success Consultation',
    scopeBullets: [
      'Free initial case review usually within 24 hours; never pay for an audit or ineligible case',
      'Written Escrow.com milestone defining the exact target URL(s), required outcome, and deadline',
      'Client inspects the live result before approving Escrow.com payout (single comments start from $300)',
      'Strict ethical boundaries: we only handle rule violating or unlawful content and decline truthful reviews',
    ],
    ineligibleNote:
      'Escrow protection does not mean guaranteed deletion; it means you do not pay a service fee for an unmet removal milestone.',
    howItWorksIntro:
      'Replacing upfront agency retainers with neutral Escrow.com milestones removes guesswork and keeps incentives aligned around factual deliverables.',
    steps: [
      {
        stepNumber: '01',
        title: 'Free Screening & Honest Feasibility',
        description:
          'We review your submitted URL(s) against Reddit Rules, publisher policies, or review platform guidelines. If the link looks ineligible (such as lawful criticism), we tell you candidly and decline.',
      },
      {
        stepNumber: '02',
        title: 'Fixed Scope & Milestone Writing',
        description:
          'For eligible cases, you receive a clear written quote (from $300 for single comment scopes) detailing what constitutes "success" and the target timeframe.',
      },
      {
        stepNumber: '03',
        title: 'Buyer Deposits via Escrow.com',
        description:
          'Funds go to licensed Escrow.com rather than directly to PostWipe. Standard Escrow.com transaction fees are paid by the buyer unless otherwise agreed in writing prior to funding.',
      },
      {
        stepNumber: '04',
        title: 'Inspect Outcome or Receive Refund',
        description:
          'Once work concludes, you verify the target URL yourself. Approve release if removed, or cancel/reject for return under Escrow.com terms if the agreed target remains live.',
      },
    ],
    escrowTitle: 'What Escrow.com Protection Covers (and Does Not)',
    escrowPoints: [
      'Independent Custody: Escrow.com is a third party licensed escrow provider, not affiliated with or controlled by PostWipe.',
      'Objective Verification: Success is verified directly at the target URL (removed/404 or specified comment deleted).',
      'No Unspoken Retainers: No hidden recurring subscriptions or automatic rebilling.',
      'Fee Transparency: Standard Escrow.com transaction fees are paid by the buyer unless otherwise agreed in writing prior to funding.',
    ],
    timelineIntro:
      'Escrow.com inspection periods and filing windows are tailored to the platform and submission pathway involved.',
    timelines: [
      {
        phase: 'Free Screening & Quote',
        window: 'Usually within 24 hours',
        notes: 'No credit card or escrow account required during initial review.',
      },
      {
        phase: 'Escrow Funding & Verification',
        window: 'Typically 1 to 2 business days',
        notes: 'Depends on buyer payment method selected inside Escrow.com.',
      },
      {
        phase: 'Active Platform Filing Window',
        window: 'Typically 7 to 30+ days depending on channel',
        notes: 'Written into each transaction before funding; extensions occur only by mutual consent.',
      },
    ],
    relatedLinks: [
      { label: 'Full Refund & Escrow.com Policy', href: '/escrow-policy' },
      { label: 'Eligibility & Ethics Policy', href: '/eligibility' },
      { label: 'Blog: Using Escrow for Online Reputation Management', href: '/blog/using-escrow-for-online-reputation-management' },
      { label: 'Free Link Audit Checker', href: '/audit-checker' },
    ],
    faqs: [
      {
        q: 'Why does PostWipe use Escrow.com exclusively?',
        a: 'Escrow.com is an established, licensed third party escrow platform designed for service milestones. Keeping custody neutral means PostWipe cannot unilaterally claim funds without buyer inspection.',
      },
      {
        q: 'Who pays Escrow.com transaction fees?',
        a: 'Standard Escrow.com transaction fees are paid by the buyer unless otherwise agreed in writing prior to funding.',
      },
      {
        q: 'What if I am unsure whether my Reddit post qualifies?',
        a: 'Submit your link for our free initial review first. You never fund Escrow.com unless we confirm eligibility and you approve the written quote.',
      },
      {
        q: 'Do you accept payments directly or through other escrow marketplaces?',
        a: 'Standard pay on success engagements on this site are structured exclusively through Escrow.com so transaction terms, inspection windows, and refund rules stay consistent.',
      },
    ],
  },
};

export const PROGRAMMATIC_LANDING_LIST: ProgrammaticLandingData[] = Object.values(
  PROGRAMMATIC_LANDING_PAGES
);
