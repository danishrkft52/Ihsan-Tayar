import React from 'react';
import { PhoneCall, Clock, MessageCircle } from 'lucide-react';
import { CONTACT, Language, TranslationContent } from '../data/translations';
import { IhsanLogoMark, TyreMascot } from './TyreMascot';

interface FooterProps {
  lang: Language;
  t: TranslationContent;
  onNavigate: (path: string, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, t, onNavigate }) => {
  const go = (e: React.MouseEvent, path: string, hash?: string) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className="border-t border-white/10 bg-[#0E1530] py-14">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 md:text-left">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex flex-col items-center gap-3 md:flex-row md:gap-3.5">
              <div className="flex items-center gap-3">
                <IhsanLogoMark className="h-9 w-9 shrink-0" />
                <TyreMascot pose="hero" size="sm" />
              </div>
              <div>
                <p className="font-brand text-base font-bold text-white">IHSAN TAYAR</p>
                <p className="text-xs text-slate-300">{t.footer.company}</p>
              </div>
            </div>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-slate-200 md:mx-0">
              {t.footer.tagline}
            </p>
          </div>

          {/* Contact & Dispatch Column */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <p className="text-xs font-semibold text-slate-300">{t.footer.hotlineLabel}</p>
              <div className="mt-1.5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <a
                  href={`tel:${CONTACT.primaryPhoneTel}`}
                  className="inline-flex items-center gap-1.5 font-mono-tabular text-lg font-bold text-[#88D613] hover:text-[#9BE726]"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>{CONTACT.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={CONTACT.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white underline decoration-white/30 underline-offset-4 hover:text-[#88D613]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-300">{t.footer.secondaryLabel}</p>
              <p className="mt-1 font-mono-tabular text-sm text-slate-200">
                {CONTACT.secondaryPhones.join(' · ')}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-300">{t.footer.hoursLabel}</p>
              <p className="mt-1 inline-flex items-center justify-center gap-1.5 text-sm text-white md:justify-start">
                <Clock className="h-4 w-4 text-[#88D613]" />
                <span>{t.footer.hoursValue}</span>
              </p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-slate-300">{t.footer.quickLinksTitle}</p>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
              <li>
                <a href="/#perkhidmatan" onClick={(e) => go(e, '/', 'perkhidmatan')} className="hover:text-[#88D613]">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="/#liputan" onClick={(e) => go(e, '/', 'liputan')} className="hover:text-[#88D613]">
                  {t.nav.coverage}
                </a>
              </li>
              <li>
                <a href="/#ulasan" onClick={(e) => go(e, '/', 'ulasan')} className="hover:text-[#88D613]">
                  {t.nav.reviews}
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => go(e, '/blog')} className="font-semibold text-[#88D613] hover:text-[#9BE726]">
                  {t.nav.blog}
                </a>
              </li>
              <li>
                <a href="/#faq" onClick={(e) => go(e, '/', 'faq')} className="hover:text-[#88D613]">
                  {t.nav.faq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.legal}</p>
          <p>ihsantayar.com · Kuala Lumpur &amp; Selangor</p>
        </div>
      </div>
    </footer>
  );
};
