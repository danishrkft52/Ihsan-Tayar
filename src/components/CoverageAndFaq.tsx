import React, { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { Language, TranslationContent } from '../data/translations';
import { useParallax } from '../hooks/useParallax';
import { TyreMascot } from './TyreMascot';

interface CoverageAndFaqProps {
  lang: Language;
  t: TranslationContent;
}

export const CoverageAndFaq: React.FC<CoverageAndFaqProps> = ({ lang, t }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const mascotParallax = useParallax({ speed: 0.1, maxOffset: 20 });

  return (
    <>
      {/* 3-Step Workflow */}
      <section className="border-t border-white/10 bg-[#111938] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 md:text-left">
          <div className="mx-auto max-w-2xl md:mx-0">
            <p className="text-xs font-bold tracking-wide text-[#88D613]">
              {t.howItWorks.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.howItWorks.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              {t.howItWorks.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.howItWorks.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-white/10 bg-[#1B2756] p-6"
              >
                <span className="font-mono-tabular text-2xl font-bold text-[#88D613]">
                  {step.num}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Zones: KL & Selangor */}
      <section
        id="liputan"
        aria-labelledby="coverage-heading"
        className="border-t border-white/10 bg-[#151F42] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 md:text-left">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wide text-[#88D613]">
                {t.coverage.eyebrow}
              </p>
              <h2
                id="coverage-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                {t.coverage.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                {t.coverage.subtitle}
              </p>

              <div
                ref={mascotParallax.ref}
                style={mascotParallax.style}
                className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-white/15 bg-[#1B2756] p-4 sm:flex-row sm:gap-4"
              >
                <TyreMascot pose="hero" size="sm" />
                <div>
                  <p className="text-xs font-bold text-[#88D613]">
                    {t.coverage.basesLabel}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {t.coverage.basesValue}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-xl border border-white/10 bg-[#1B2756] p-6">
                <div className="flex items-center justify-center gap-2 text-[#88D613] md:justify-start">
                  <MapPin className="h-4 w-4" />
                  <h3 className="font-display text-lg font-bold text-white">
                    {t.coverage.highwaysTitle}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                  {t.coverage.highways.map((highway) => (
                    <li
                      key={highway}
                      className="border-b border-white/10 pb-2 last:border-none last:pb-0"
                    >
                      {highway}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#1B2756] p-6">
                <div className="flex items-center justify-center gap-2 text-[#88D613] md:justify-start">
                  <MapPin className="h-4 w-4" />
                  <h3 className="font-display text-lg font-bold text-white">
                    {t.coverage.zonesTitle}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                  {t.coverage.zones.map((zone) => (
                    <li
                      key={zone}
                      className="border-b border-white/10 pb-2 last:border-none last:pb-0"
                    >
                      {zone}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-t border-white/10 bg-[#111938] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#88D613]">
                {t.faq.eyebrow}
              </p>
              <h2
                id="faq-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                {t.faq.title}
              </h2>
              <p className="mt-2.5 text-base text-slate-200">{t.faq.subtitle}</p>
            </div>
            <TyreMascot
              pose="hero"
              size="sm"
              label={lang === 'ms' ? 'Maskot Soalan Lazim' : 'FAQ Tyre Mascot'}
            />
          </div>

          <div className="mt-8 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#1B2756]">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-center transition-colors hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-[#88D613] md:text-left"
                  >
                    <span className="w-full font-display text-base font-bold text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#88D613] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-center text-sm leading-relaxed text-slate-200 md:text-left">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
