import React from 'react';
import {
  ShieldCheck,
  Globe,
  Star,
  Scale,
  Lock,
  FileText,
  BookOpen,
  Search,
  MessageSquareOff,
} from 'lucide-react';
import type { AppPageRoute } from '../utils/seoSchema';

interface SolutionsDropdownProps {
  activePage: AppPageRoute;
  onSelectPage: (page: AppPageRoute) => void;
}

export function SolutionsDropdown({ activePage, onSelectPage }: SolutionsDropdownProps) {
  const serviceLinks: {
    page: AppPageRoute;
    href: string;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      page: 'reddit',
      href: '/',
      title: 'Reddit Post & Thread Removal',
      subtitle: 'Policy & legal reporting via Escrow.com',
      icon: ShieldCheck,
    },
    {
      page: 'remove-reddit-post-from-google',
      href: '/remove-reddit-post-from-google',
      title: 'Remove Reddit Post From Google',
      subtitle: 'Source takedown + snippet refresh requests',
      icon: Search,
    },
    {
      page: 'remove-reddit-comment-defamation',
      href: '/remove-reddit-comment-defamation',
      title: 'Remove Defamatory Reddit Comments',
      subtitle: 'Targeted permalink filings starting $300',
      icon: MessageSquareOff,
    },
    {
      page: 'google-search-deindexing-service',
      href: '/google-search-deindexing-service',
      title: 'Google Search Deindexing',
      subtitle: 'Outdated Content & privacy removal requests',
      icon: Search,
    },
    {
      page: 'suppress-negative-news-articles',
      href: '/suppress-negative-news-articles',
      title: 'Suppress Negative News Articles',
      subtitle: 'Publisher corrections & search suppression',
      icon: Globe,
    },
    {
      page: 'news',
      href: '/news-removal',
      title: 'News & Media Article Removal',
      subtitle: 'Editorial outreach & media compliance',
      icon: Globe,
    },
    {
      page: 'reviews',
      href: '/reviews',
      title: 'Review Reporting & Support',
      subtitle: 'Google Maps, Trustpilot & Glassdoor',
      icon: Star,
    },
    {
      page: 'online-reputation-management-escrow',
      href: '/online-reputation-management-escrow',
      title: 'Escrow.com ORM Service',
      subtitle: 'Pay on success reputation protection',
      icon: Lock,
    },
  ];

  return (
    <div className="absolute left-0 top-full pt-2 w-[540px] z-50">
      <div className="bg-[#0F172A] rounded-xl border border-slate-800 shadow-2xl p-2.5 grid grid-cols-2 gap-1.5">
        {serviceLinks.map((item) => {
          const IconComp = item.icon;
          const isActive = activePage === item.page;
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onSelectPage(item.page);
              }}
              className={`w-full text-left p-2.5 rounded-lg transition-all flex items-start gap-2.5 cursor-pointer min-h-[44px] ${
                isActive
                  ? 'bg-blue-950/50 border border-blue-500/40 text-white'
                  : 'hover:bg-slate-800/60 border border-transparent text-slate-300'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                  isActive
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-slate-800 text-blue-300 border border-slate-700'
                }`}
              >
                <IconComp className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-white leading-snug">{item.title}</div>
                <p className="text-[11px] text-slate-400 leading-snug mt-0.5 font-normal">
                  {item.subtitle}
                </p>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

interface ProtocolDropdownProps {
  onClose: () => void;
  onSwitchPage: (page: AppPageRoute, targetHash?: string) => void;
}

export function ProtocolDropdown({ onClose, onSwitchPage }: ProtocolDropdownProps) {
  const items: {
    page: AppPageRoute;
    hash?: string;
    href: string;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      page: 'eligibility',
      href: '/eligibility',
      title: 'Eligibility & Ethics Policy',
      subtitle: 'What qualifies vs. what we decline',
      icon: Scale,
    },
    {
      page: 'escrow',
      href: '/escrow-policy',
      title: 'Refund & Escrow.com Policy',
      subtitle: 'Success criteria & failed case returns',
      icon: Lock,
    },
    {
      page: 'insights',
      href: '/insights',
      title: 'Q&A Reference Guides',
      subtitle: 'Reddit policy, Google & Escrow answers',
      icon: BookOpen,
    },
    {
      page: 'reddit',
      hash: '#pricing-explainer',
      href: '/#pricing-explainer',
      title: 'Pricing & Scope Overview',
      subtitle: 'From $300, what is & is not included',
      icon: FileText,
    },
    {
      page: 'reddit',
      hash: '#faq',
      href: '/#faq',
      title: 'Frequently Asked Questions',
      subtitle: 'Process, moderator rules & Google updates',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="absolute left-0 top-full pt-2 w-80 z-50">
      <div className="bg-[#0F172A] rounded-xl border border-slate-800 shadow-2xl p-2 space-y-1">
        {items.map((item) => {
          const IconComp = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onClose();
                onSwitchPage(item.page, item.hash);
              }}
              className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-800/60 transition-colors cursor-pointer flex items-start gap-2.5 min-h-[44px]"
            >
              <IconComp className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-white">{item.title}</div>
                <div className="text-[11px] text-slate-400 font-normal">{item.subtitle}</div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
