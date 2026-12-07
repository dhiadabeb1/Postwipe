import React from 'react';
import {
  ShieldCheck,
  Globe,
  Star,
  BookOpen,
  Building2,
  Scale,
  Lock,
  ArrowRight,
  Search,
  MessageSquareOff,
  FileText,
  X,
} from 'lucide-react';
import type { AppPageRoute } from '../utils/seoSchema';

interface MobileMenuDrawerProps {
  activePage: AppPageRoute;
  onClose: () => void;
  onSelectPage: (page: AppPageRoute, targetHash?: string) => void;
}

export function MobileMenuDrawer({
  activePage,
  onClose,
  onSelectPage,
}: MobileMenuDrawerProps) {
  const navItems: {
    page: AppPageRoute;
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      page: 'reddit',
      label: 'Reddit Post Removal',
      subtitle: 'Policy & legal submissions via Escrow.com',
      icon: ShieldCheck,
    },
    {
      page: 'audit-checker',
      label: 'Free Link Audit Checker',
      subtitle: 'Check Reddit / news URL & Google index',
      icon: Search,
    },
    {
      page: 'remove-reddit-post-from-google',
      label: 'Remove Reddit Post From Google',
      subtitle: 'Source deletion + Google snippet refresh',
      icon: Search,
    },
    {
      page: 'remove-reddit-comment-defamation',
      label: 'Remove Defamatory Comments',
      subtitle: 'Targeted single comment filings from $300',
      icon: MessageSquareOff,
    },
    {
      page: 'suppress-negative-news-articles',
      label: 'Suppress Negative News',
      subtitle: 'Editorial outreach & search suppression',
      icon: Globe,
    },
    {
      page: 'google-search-deindexing-service',
      label: 'Google Search Deindexing',
      subtitle: 'Outdated Content & privacy deindexing',
      icon: Search,
    },
    {
      page: 'online-reputation-management-escrow',
      label: 'Escrow.com ORM Service',
      subtitle: 'Pay on success reputation protection',
      icon: Lock,
    },
    {
      page: 'news',
      label: 'News & Media Removal',
      subtitle: 'Publisher outreach & search refresh support',
      icon: Globe,
    },
    {
      page: 'reviews',
      label: 'Review Support',
      subtitle: 'Google Maps, Trustpilot, Glassdoor & Sitejabber',
      icon: Star,
    },
    {
      page: 'blog',
      label: 'Blog Articles',
      subtitle: 'Pricing, Google timelines & Escrow guides',
      icon: FileText,
    },
    {
      page: 'insights',
      label: 'Q&A Guides',
      subtitle: 'Short answers on Reddit, Google & Escrow',
      icon: BookOpen,
    },
    {
      page: 'eligibility',
      label: 'Eligibility & Ethics',
      subtitle: 'What qualifies and what we decline',
      icon: Scale,
    },
    {
      page: 'escrow',
      label: 'Refund & Escrow Policy',
      subtitle: 'How Escrow.com pay on success works',
      icon: Lock,
    },
    {
      page: 'about',
      label: 'About & Contact',
      subtitle: 'Business details & direct contact desk',
      icon: Building2,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-black/75 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div className="w-full max-w-xs bg-[#090D16] border-l border-slate-800 h-full p-5 flex flex-col justify-between overflow-y-auto shadow-2xl">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
              Navigation
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-11 h-11 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-2" aria-label="Mobile sections">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activePage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => {
                    onSelectPage(item.page);
                    onClose();
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 cursor-pointer min-h-[44px] ${
                    isActive
                      ? 'bg-blue-950/60 border-blue-500/40 text-white'
                      : 'bg-[#0F172A] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      isActive ? 'bg-[#2563EB] text-white' : 'bg-slate-800 text-[#60A5FA]'
                    }`}
                  >
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{item.label}</div>
                    <p className="text-[11px] text-slate-400 leading-snug mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-slate-800 space-y-2.5">
          <button
            type="button"
            onClick={() => {
              onSelectPage(
                activePage === 'news' ? 'news' : activePage === 'reviews' ? 'reviews' : 'reddit',
                activePage === 'news'
                  ? '#news-audit-form'
                  : activePage === 'reviews'
                  ? '#review-audit-form'
                  : '#audit-form'
              );
              onClose();
            }}
            className="pw-btn-primary w-full inline-flex items-center justify-center gap-2 text-white font-bold text-sm py-3 px-4 rounded-xl border border-blue-500/40 cursor-pointer min-h-[44px]"
          >
            <span>Submit Reddit link for free audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default MobileMenuDrawer;
