import React from 'react';
import { ShieldCheck, Globe, Star, Scale, Lock, FileText } from 'lucide-react';
import type { AppPageRoute } from '../utils/seoSchema';

interface SolutionsDropdownProps {
  activePage: AppPageRoute;
  onSelectPage: (page: AppPageRoute) => void;
}

export function SolutionsDropdown({ activePage, onSelectPage }: SolutionsDropdownProps) {
  return (
    <div className="absolute left-0 top-full pt-2 w-80 z-50">
      <div className="bg-[#0F172A] rounded-xl border border-slate-800 shadow-2xl p-2 space-y-1">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onSelectPage('reddit');
          }}
          className={`w-full text-left p-3 rounded-lg transition-all flex items-start gap-3 cursor-pointer min-h-[44px] ${
            activePage === 'reddit'
              ? 'bg-blue-950/50 border border-blue-500/40 text-white'
              : 'hover:bg-slate-800/60 border border-transparent text-slate-300'
          }`}
        >
          <div className="w-8 h-8 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-extrabold text-white">
              Reddit Post &amp; Comment Removal
            </div>
            <p className="text-[11px] text-slate-400 leading-snug mt-0.5 font-normal">
              Policy &amp; legal reporting via Escrow.com
            </p>
          </div>
        </a>

        <a
          href="/news-removal"
          onClick={(e) => {
            e.preventDefault();
            onSelectPage('news');
          }}
          className={`w-full text-left p-3 rounded-lg transition-all flex items-start gap-3 cursor-pointer min-h-[44px] ${
            activePage === 'news'
              ? 'bg-blue-950/50 border border-blue-500/40 text-white'
              : 'hover:bg-slate-800/60 border border-transparent text-slate-300'
          }`}
        >
          <div className="w-8 h-8 rounded-lg bg-slate-800 text-blue-300 flex items-center justify-center shrink-0 mt-0.5 border border-slate-700">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-extrabold text-white">
              News &amp; Media Article Removal
            </div>
            <p className="text-[11px] text-slate-400 leading-snug mt-0.5 font-normal">
              Publisher outreach &amp; Outdated Content requests
            </p>
          </div>
        </a>

        <a
          href="/reviews"
          onClick={(e) => {
            e.preventDefault();
            onSelectPage('reviews');
          }}
          className={`w-full text-left p-3 rounded-lg transition-all flex items-start gap-3 cursor-pointer min-h-[44px] ${
            activePage === 'reviews'
              ? 'bg-blue-950/50 border border-blue-500/40 text-white'
              : 'hover:bg-slate-800/60 border border-transparent text-slate-300'
          }`}
        >
          <div className="w-8 h-8 rounded-lg bg-amber-950/80 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 border border-amber-500/30">
            <Star className="w-4 h-4 fill-amber-400/20" />
          </div>
          <div>
            <div className="text-xs font-extrabold text-white">
              Review Reporting &amp; Support
            </div>
            <p className="text-[11px] text-slate-400 leading-snug mt-0.5 font-normal">
              Policy-violating Google Maps, Trustpilot &amp; Glassdoor
            </p>
          </div>
        </a>
      </div>
    </div>
  );
}

interface ProtocolDropdownProps {
  onClose: () => void;
  onSwitchPage: (page: AppPageRoute, targetHash?: string) => void;
}

export function ProtocolDropdown({
  onClose,
  onSwitchPage,
}: ProtocolDropdownProps) {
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
      subtitle: 'Success criteria & failed-case returns',
      icon: Lock,
    },
    {
      page: 'reddit',
      hash: '#pricing-explainer',
      href: '/#pricing-explainer',
      title: 'Pricing & Scope Overview',
      subtitle: 'From $300 — what is & is not included',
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
    <div className="absolute left-0 top-full pt-2 w-76 z-50">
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
