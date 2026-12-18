import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT, Language, TranslationContent } from '../data/translations';
import { IhsanLogoMark } from './TyreMascot';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationContent;
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  t,
  currentPath,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isBlogPage = currentPath.startsWith('/blog');

  const handleLinkClick = (e: React.MouseEvent, path: string, hash?: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1B2756]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Brand Mark (Tyre + Green Rim) + Bold Oxanium Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/', 'top')}
          className="inline-flex items-center gap-2.5 font-brand text-base sm:text-lg font-extrabold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#88D613] rounded"
        >
          <IhsanLogoMark className="h-9 w-9 shrink-0" />
          <span>IHSAN TAYAR</span>
        </a>

        {/* Zone 2: Centered Nav Bar */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 rounded-xl border border-white/10 bg-[#2A3973]/75 px-2.5 py-1 text-sm font-medium text-slate-200"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/', 'top')}
            className={`rounded-lg px-3.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
              !isBlogPage ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            {lang === 'ms' ? 'Utama' : 'Home'}
          </a>
          <a
            href="/#perkhidmatan"
            onClick={(e) => handleLinkClick(e, '/', 'perkhidmatan')}
            className="rounded-lg px-3.5 py-1.5 text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#88D613]"
          >
            {t.nav.services}
          </a>
          <a
            href="/#ulasan"
            onClick={(e) => handleLinkClick(e, '/', 'ulasan')}
            className="rounded-lg px-3.5 py-1.5 text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#88D613]"
          >
            {t.nav.reviews}
          </a>
          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, '/blog')}
            className={`rounded-lg px-3.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isBlogPage
                ? 'bg-[#88D613] text-[#0D142B] font-semibold'
                : 'text-slate-200 hover:text-[#88D613]'
            }`}
          >
            {t.nav.blog}
          </a>
        </nav>

        {/* Zone 3: Radio Toggle Language Switch + Primary Lime CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="radiogroup"
            aria-label={lang === 'ms' ? 'Pilih Bahasa' : 'Select Language'}
            className="inline-flex items-center rounded-lg border border-white/15 bg-[#131C40] p-1 shrink-0"
          >
            <button
              type="button"
              role="radio"
              aria-checked={lang === 'ms'}
              onClick={() => onChangeLang('ms')}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2.5 text-xs font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#88D613] ${
                lang === 'ms'
                  ? 'bg-[#88D613] text-[#0D142B]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-3 w-3 items-center justify-center rounded-full border ${
                  lang === 'ms' ? 'border-[#0D142B]' : 'border-slate-400'
                }`}
              >
                {lang === 'ms' && <span className="h-1.5 w-1.5 rounded-full bg-[#0D142B]" />}
              </span>
              <span>BM</span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={lang === 'en'}
              onClick={() => onChangeLang('en')}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2.5 text-xs font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#88D613] ${
                lang === 'en'
                  ? 'bg-[#88D613] text-[#0D142B]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-3 w-3 items-center justify-center rounded-full border ${
                  lang === 'en' ? 'border-[#0D142B]' : 'border-slate-400'
                }`}
              >
                {lang === 'en' && <span className="h-1.5 w-1.5 rounded-full bg-[#0D142B]" />}
              </span>
              <span>EN</span>
            </button>
          </div>

          <a
            href={`tel:${CONTACT.primaryPhoneTel}`}
            className="hidden sm:inline-flex min-h-[38px] items-center justify-center rounded-lg bg-[#88D613] px-4 py-2 text-xs font-bold text-[#0D142B] whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#9BE726] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#88D613]"
          >
            {lang === 'ms' ? 'Hubungi Kami' : 'Contact Us'}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white md:hidden hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#88D613]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#151F42] px-4 py-4 text-center md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/', 'top')}
              className="flex min-h-[44px] items-center justify-center rounded-lg px-3 text-sm font-medium text-white hover:bg-white/5 hover:text-[#88D613]"
            >
              {lang === 'ms' ? 'Utama' : 'Home'}
            </a>
            <a
              href="/#perkhidmatan"
              onClick={(e) => handleLinkClick(e, '/', 'perkhidmatan')}
              className="flex min-h-[44px] items-center justify-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-[#88D613]"
            >
              {t.nav.services}
            </a>
            <a
              href="/#liputan"
              onClick={(e) => handleLinkClick(e, '/', 'liputan')}
              className="flex min-h-[44px] items-center justify-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-[#88D613]"
            >
              {t.nav.coverage}
            </a>
            <a
              href="/#ulasan"
              onClick={(e) => handleLinkClick(e, '/', 'ulasan')}
              className="flex min-h-[44px] items-center justify-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-[#88D613]"
            >
              {t.nav.reviews}
            </a>
            <a
              href="/blog"
              onClick={(e) => handleLinkClick(e, '/blog')}
              className="flex min-h-[44px] items-center justify-center rounded-lg px-3 text-sm font-semibold text-[#88D613] hover:bg-white/5"
            >
              {t.nav.blog}
            </a>
            <a
              href="/#faq"
              onClick={(e) => handleLinkClick(e, '/', 'faq')}
              className="flex min-h-[44px] items-center justify-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-[#88D613]"
            >
              {t.nav.faq}
            </a>
          </nav>

          <div className="mt-4 border-t border-white/10 pt-4">
            <a
              href={`tel:${CONTACT.primaryPhoneTel}`}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#88D613] px-4 py-2 text-sm font-bold text-[#0D142B]"
            >
              {lang === 'ms' ? 'Hubungi 010-258 1615' : 'Call 010-258 1615'}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
