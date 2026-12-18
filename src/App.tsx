/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';
import { BlogHomePreview, BlogPage } from './components/BlogSection';
import { CoverageAndFaq } from './components/CoverageAndFaq';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesAndDispatch } from './components/ServicesAndDispatch';
import { SpinningWheelIcon, TyreMascot, TyreTreadDivider } from './components/TyreMascot';
import { CONTACT, Language, TRANSLATIONS } from './data/translations';
import { useParallax } from './hooks/useParallax';

const HERO_IMAGE = '/src/assets/images/hero_roadside_rescue_1797573217554.jpg';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;
}

export default function App() {
  // Malay (ms) is strictly the default language
  const [lang, setLang] = useState<Language>('ms');
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const heroParallax = useParallax({ speed: 0.14, maxOffset: 34 });
  const mascotParallax = useParallax({ speed: -0.08, maxOffset: 18 });

  const t = TRANSLATIONS[lang];
  const isBlogRoute = currentPath === '/blog' || currentPath.startsWith('/blog/');
  const blogSlug = currentPath.startsWith('/blog/')
    ? currentPath.replace('/blog/', '')
    : undefined;

  const navigate = useCallback((path: string, hash?: string) => {
    const cleanTarget = normalizePath(path);
    const fullUrl = hash && hash !== 'top' ? `${cleanTarget}#${hash}` : cleanTarget;

    if (normalizePath(window.location.pathname) !== cleanTarget) {
      window.history.pushState({}, '', fullUrl);
      setCurrentPath(cleanTarget);
    } else if (hash) {
      window.history.replaceState({}, '', fullUrl);
    }

    if (hash && hash !== 'top') {
      window.setTimeout(() => {
        const targetEl = document.getElementById(hash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
    }
  }, []);

  // Guarantee top scroll position whenever switching to /blog or /blog/:slug
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [currentPath]);

  // Listen to browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamic SEO synchronization when language or route changes
  useEffect(() => {
    document.documentElement.lang = lang;
    if (!isBlogRoute) {
      document.title = t.seo.title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.seo.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', t.seo.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', t.seo.description);
    }
  }, [isBlogRoute, lang, t.seo.description, t.seo.title]);

  return (
    <div id="top" className="min-h-screen bg-[#151F42] text-white">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        t={t}
        currentPath={currentPath}
        onNavigate={navigate}
      />

      {isBlogRoute ? (
        <BlogPage
          lang={lang}
          t={t}
          slug={blogSlug}
          onNavigate={(path) => navigate(path)}
        />
      ) : (
        <main>
          {/* Hero Section with Parallax Layers */}
          <section className="relative overflow-hidden bg-[#151F42] pt-8 pb-14 sm:pt-12 sm:pb-20">
            {/* Subtle Parallax Background Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#88D613]/10 blur-3xl"
            />

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
              <p className="mb-5 text-center text-xs font-bold tracking-wide text-[#88D613] md:text-left">
                {t.hero.eyebrow}
              </p>

              {/* 2-Column Balanced Split */}
              <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
                <div className="flex flex-col justify-between text-center md:text-left lg:col-span-6">
                  <div>
                    <h1 className="mx-auto font-display text-[clamp(2.25rem,4vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-white md:mx-0">
                      {t.hero.title}
                    </h1>
                    <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg md:mx-0">
                      {t.hero.subtitle}
                    </p>

                    {/* Primary + Secondary Action */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 md:justify-start">
                      <a
                        href={CONTACT.whatsappBase}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#88D613] px-6 py-3 text-sm font-bold text-[#0D142B] whitespace-nowrap transition-transform duration-150 hover:bg-[#9BE726] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#88D613]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>{t.hero.primaryCta}</span>
                      </a>

                      <a
                        href={`tel:${CONTACT.primaryPhoneTel}`}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#1B2756] px-5 py-3 font-mono-tabular text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#88D613] hover:text-[#88D613]"
                      >
                        <PhoneCall className="h-4 w-4 text-[#88D613]" />
                        <span>{t.hero.secondaryCta}</span>
                      </a>
                    </div>
                  </div>

                  {/* Animated Tyre Mascot Card with Parallax */}
                  <div
                    ref={mascotParallax.ref}
                    style={mascotParallax.style}
                    className="mt-8 flex flex-col items-center gap-3 rounded-xl border border-white/15 bg-[#1B2756] p-4 text-center animate-tyre-roll-in sm:flex-row sm:gap-4 sm:text-left"
                  >
                    <TyreMascot
                      pose="hero"
                      size="md"
                      label={t.hero.mascotCaption}
                    />
                    <div>
                      <p className="font-display text-sm font-bold text-white">
                        {t.hero.mascotCaption}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {lang === 'ms'
                          ? 'Penghantaran pantas KL & Selangor'
                          : 'Rapid dispatch across KL & Selangor'}
                      </p>
                    </div>
                    <SpinningWheelIcon className="ml-auto hidden h-7 w-7 text-[#88D613] sm:block" />
                  </div>
                </div>

                {/* Hero Visual Container with Parallax Image */}
                <div className="lg:col-span-6">
                  <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-white/15 bg-[#1B2756] sm:min-h-[380px]">
                    {!heroImgFailed ? (
                      <div
                        ref={heroParallax.ref}
                        style={heroParallax.style}
                        className="h-[116%] -mt-[8%] w-full"
                      >
                        <img
                          src={HERO_IMAGE}
                          alt={
                            lang === 'ms'
                              ? 'Van servis tayar bergerak Ihsan Tayar membantu pemandu di lebuh raya Kuala Lumpur'
                              : 'Ihsan Tayar mobile rescue van assisting a stranded car on a Kuala Lumpur highway'
                          }
                          referrerPolicy="no-referrer"
                          onError={() => setHeroImgFailed(true)}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#1B2756] p-8">
                        <TyreMascot pose="hero" size="xl" />
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101836]/95 via-[#151F42]/25 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-left">
                      <div>
                        <p className="font-mono-tabular text-xs font-bold text-[#88D613]">
                          010-258 1615 · 24 JAM
                        </p>
                        <p className="mt-1 font-display text-lg font-bold text-white">
                          {lang === 'ms'
                            ? 'Kepong · Air Panas · Seluruh Lembah Klang'
                            : 'Kepong · Air Panas · All Klang Valley'}
                        </p>
                      </div>
                      <SpinningWheelIcon fast className="h-7 w-7 text-[#88D613] shrink-0" />
                    </div>
                  </div>
                </div>
              </div>

              {/* 4-Column Full-Width KPI Strip */}
              <div className="mt-10 grid grid-cols-2 gap-4 rounded-xl border border-white/15 bg-[#1B2756] p-5 text-center sm:grid-cols-4 sm:gap-6 md:text-left">
                {t.hero.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-mono-tabular text-xl font-bold text-[#88D613] sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-200">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Animated Tyre Tread Motion Track */}
          <TyreTreadDivider />

          {/* Services & Interactive Dispatch Planner */}
          <ServicesAndDispatch lang={lang} t={t} />

          {/* Animated Tyre Tread Motion Track */}
          <TyreTreadDivider />

          {/* 3-Step Workflow, Coverage Areas & FAQ */}
          <CoverageAndFaq lang={lang} t={t} />

          {/* Verified 4★ & 5★ Google Reviews */}
          <ReviewsSection lang={lang} t={t} />

          {/* Blog Home Preview linking directly to /blog */}
          <BlogHomePreview lang={lang} t={t} onNavigate={(path) => navigate(path)} />
        </main>
      )}

      <Footer lang={lang} t={t} onNavigate={navigate} />
    </div>
  );
}
