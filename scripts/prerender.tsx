import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { INSIGHTS_ARTICLES_META } from '../src/data/insightsMeta';
import { BLOG_ARTICLES_DATA } from '../src/data/blogArticles';
import { PROGRAMMATIC_LANDING_LIST } from '../src/data/programmaticPages';
import { REVIEWS_PAGE_FAQS } from '../src/components/ReviewsPage';
import {
  ROUTE_SEO,
  INSIGHTS_INDEX_SEO,
  BLOG_INDEX_SEO,
  GUIDE_SEO_OVERRIDES,
  BLOG_SEO_OVERRIDES,
  buildHomepageSchema,
  buildAboutPageSchema,
  buildStaticWebPageSchema,
  buildServicePageSchema,
  buildInsightsIndexSchema,
  buildBlogIndexSchema,
  buildAuditCheckerSchema,
  buildProgrammaticLandingSchema,
  buildArticlePageSchema,
} from '../src/utils/seoSchema';

interface PrerenderTarget {
  routePath: string;
  emitHtmlAlias?: boolean;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  schema: Record<string, unknown>;
}

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function replaceMetaContent(
  html: string,
  attr: 'name' | 'property',
  key: string,
  content: string
): string {
  const escapedContent = escapeHtmlAttr(content);
  const regex = new RegExp(
    `(<meta\\s+[^>]*${attr}=["']${key}["'][^>]*content=["'])[^"']*(["'][^>]*>)`,
    'i'
  );
  if (regex.test(html)) {
    return html.replace(regex, `$1${escapedContent}$2`);
  }
  return html;
}

function buildPrerenderTargets(): PrerenderTarget[] {
  const targets: PrerenderTarget[] = [
    {
      routePath: '/',
      title: ROUTE_SEO.reddit.title,
      description: ROUTE_SEO.reddit.description,
      canonicalUrl: ROUTE_SEO.reddit.canonicalUrl,
      ogType: 'website',
      schema: buildHomepageSchema(),
    },
    {
      routePath: '/news-removal',
      emitHtmlAlias: true,
      title: ROUTE_SEO.news.title,
      description: ROUTE_SEO.news.description,
      canonicalUrl: ROUTE_SEO.news.canonicalUrl,
      ogType: 'website',
      schema: buildServicePageSchema('news'),
    },
    {
      routePath: '/reviews',
      emitHtmlAlias: true,
      title: ROUTE_SEO.reviews.title,
      description: ROUTE_SEO.reviews.description,
      canonicalUrl: ROUTE_SEO.reviews.canonicalUrl,
      ogType: 'website',
      schema: buildServicePageSchema('reviews', REVIEWS_PAGE_FAQS),
    },
    {
      routePath: '/audit-checker',
      emitHtmlAlias: true,
      title: ROUTE_SEO['audit-checker'].title,
      description: ROUTE_SEO['audit-checker'].description,
      canonicalUrl: ROUTE_SEO['audit-checker'].canonicalUrl,
      ogType: 'website',
      schema: buildAuditCheckerSchema(),
    },
    {
      routePath: '/about',
      emitHtmlAlias: true,
      title: ROUTE_SEO.about.title,
      description: ROUTE_SEO.about.description,
      canonicalUrl: ROUTE_SEO.about.canonicalUrl,
      ogType: 'website',
      schema: buildAboutPageSchema(),
    },
    {
      routePath: '/eligibility',
      emitHtmlAlias: true,
      title: ROUTE_SEO.eligibility.title,
      description: ROUTE_SEO.eligibility.description,
      canonicalUrl: ROUTE_SEO.eligibility.canonicalUrl,
      ogType: 'website',
      schema: buildStaticWebPageSchema('eligibility', 'Eligibility & Ethics'),
    },
    {
      routePath: '/escrow-policy',
      emitHtmlAlias: true,
      title: ROUTE_SEO.escrow.title,
      description: ROUTE_SEO.escrow.description,
      canonicalUrl: ROUTE_SEO.escrow.canonicalUrl,
      ogType: 'website',
      schema: buildStaticWebPageSchema('escrow', 'Refund & Escrow Policy'),
    },
    {
      routePath: '/terms',
      emitHtmlAlias: true,
      title: ROUTE_SEO.terms.title,
      description: ROUTE_SEO.terms.description,
      canonicalUrl: ROUTE_SEO.terms.canonicalUrl,
      ogType: 'website',
      schema: buildStaticWebPageSchema('terms', 'Terms of Service'),
    },
    {
      routePath: '/privacy',
      emitHtmlAlias: true,
      title: ROUTE_SEO.privacy.title,
      description: ROUTE_SEO.privacy.description,
      canonicalUrl: ROUTE_SEO.privacy.canonicalUrl,
      ogType: 'website',
      schema: buildStaticWebPageSchema('privacy', 'Privacy Policy'),
    },
    {
      routePath: '/insights',
      emitHtmlAlias: true,
      title: INSIGHTS_INDEX_SEO.title,
      description: INSIGHTS_INDEX_SEO.description,
      canonicalUrl: INSIGHTS_INDEX_SEO.canonicalUrl,
      ogType: 'website',
      schema: buildInsightsIndexSchema(),
    },
    {
      routePath: '/blog',
      emitHtmlAlias: true,
      title: BLOG_INDEX_SEO.title,
      description: BLOG_INDEX_SEO.description,
      canonicalUrl: BLOG_INDEX_SEO.canonicalUrl,
      ogType: 'website',
      schema: buildBlogIndexSchema(),
    },
  ];

  for (const landing of PROGRAMMATIC_LANDING_LIST) {
    const seo = ROUTE_SEO[landing.slug];
    targets.push({
      routePath: landing.routePath,
      emitHtmlAlias: true,
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: 'website',
      schema: buildProgrammaticLandingSchema(landing.slug, landing.serviceType, landing.faqs),
    });
  }

  for (const article of INSIGHTS_ARTICLES_META) {
    const seoOverride = GUIDE_SEO_OVERRIDES[article.slug];
    const title = seoOverride?.title ?? `${article.title} | PostWipe`;
    const description = seoOverride?.description ?? article.executiveSummary;
    const canonicalUrl = `https://postwipe.com/insights/${article.slug}`;
    targets.push({
      routePath: `/insights/${article.slug}`,
      emitHtmlAlias: true,
      title,
      description,
      canonicalUrl,
      ogType: 'article',
      schema: buildArticlePageSchema(article, 'insights'),
    });
  }

  for (const post of BLOG_ARTICLES_DATA) {
    const seoOverride = BLOG_SEO_OVERRIDES[post.slug];
    const title = seoOverride?.title ?? `${post.title} | PostWipe`;
    const description = seoOverride?.description ?? post.executiveSummary;
    const canonicalUrl = `https://postwipe.com/blog/${post.slug}`;
    targets.push({
      routePath: `/blog/${post.slug}`,
      emitHtmlAlias: true,
      title,
      description,
      canonicalUrl,
      ogType: 'article',
      schema: buildArticlePageSchema(post, 'blog'),
    });
  }

  return targets;
}

function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing built template at ${TEMPLATE_PATH}. Run "vite build" first.`);
  }

  const templateHtml = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  const targets = buildPrerenderTargets();

  for (const target of targets) {
    const renderedMarkup = renderToString(<App initialPath={target.routePath} />);
    let pageHtml = templateHtml;

    pageHtml = pageHtml.replace(/<div id="root"><\/div>/i, `<div id="root">${renderedMarkup}</div>`);
    pageHtml = pageHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtmlText(target.title)}</title>`
    );
    pageHtml = pageHtml.replace(
      /(<link\s+rel=["']canonical["']\s+href=["'])[^"']*(["'][^>]*>)/i,
      `$1${escapeHtmlAttr(target.canonicalUrl)}$2`
    );

    pageHtml = replaceMetaContent(pageHtml, 'name', 'description', target.description);
    pageHtml = replaceMetaContent(pageHtml, 'property', 'og:type', target.ogType);
    pageHtml = replaceMetaContent(pageHtml, 'property', 'og:url', target.canonicalUrl);
    pageHtml = replaceMetaContent(pageHtml, 'property', 'og:title', target.title);
    pageHtml = replaceMetaContent(pageHtml, 'property', 'og:description', target.description);
    pageHtml = replaceMetaContent(pageHtml, 'name', 'twitter:title', target.title);
    pageHtml = replaceMetaContent(pageHtml, 'name', 'twitter:description', target.description);

    const safeJsonLd = JSON.stringify(target.schema, null, 2).replace(/<\//g, '<\\/');
    pageHtml = pageHtml.replace(
      /<script\s+id=["']postwipe-jsonld["']\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/i,
      `<script id="postwipe-jsonld" type="application/ld+json">\n${safeJsonLd}\n    </script>`
    );

    const cleanRelative = target.routePath.replace(/^\//, '');
    const folderOutPath =
      target.routePath === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, cleanRelative, 'index.html');

    fs.mkdirSync(path.dirname(folderOutPath), { recursive: true });
    fs.writeFileSync(folderOutPath, pageHtml, 'utf8');
    console.log(`[prerender] Wrote ${path.relative(DIST_DIR, folderOutPath)}`);

    if (target.emitHtmlAlias && cleanRelative) {
      const htmlAliasPath = path.join(DIST_DIR, `${cleanRelative}.html`);
      fs.mkdirSync(path.dirname(htmlAliasPath), { recursive: true });
      fs.writeFileSync(htmlAliasPath, pageHtml, 'utf8');
    }
  }

  // Generate dist/404.html from the unmodified SPA shell so GitHub Pages
  // cleanly handles direct reloads on dynamic/subpath routes without indexing 404s.
  const spaFallbackHtml = replaceMetaContent(templateHtml, 'name', 'robots', 'noindex, follow');
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), spaFallbackHtml, 'utf8');
  console.log('[prerender] Wrote 404.html SPA fallback');

  console.log(`[prerender] Successfully pre-rendered ${targets.length} routes.`);
}

main();
