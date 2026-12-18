import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Search } from 'lucide-react';
import { BLOG_POSTS, BlogCategory, BlogPost } from '../data/blogs';
import { CONTACT, Language, TranslationContent } from '../data/translations';
import { useParallax } from '../hooks/useParallax';
import { BlogThumbnail } from './BlogThumbnail';
import { TyreMascot, TyreTreadDivider } from './TyreMascot';

const BLOG_SPOTLIGHT_IMG = '/src/assets/images/blog_wet_tyre_grip_1797573217868.jpg';

interface BlogHomePreviewProps {
  lang: Language;
  t: TranslationContent;
  onNavigate: (path: string) => void;
}

/**
 * Clean 3-article preview on Home (/) linking to the dedicated /blog page.
 */
export const BlogHomePreview: React.FC<BlogHomePreviewProps> = ({
  lang,
  t,
  onNavigate,
}) => {
  const [imgError, setImgError] = useState(false);
  const spotlightParallax = useParallax({ speed: 0.1, maxOffset: 24 });
  const featured = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="blog"
      aria-labelledby="blog-preview-heading"
      className="border-t border-white/10 bg-[#151F42] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 md:text-left">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-wide text-[#88D613]">
              {t.blog.eyebrow}
            </p>
            <h2
              id="blog-preview-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              {t.blog.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-200 md:mx-0">
              {t.blog.subtitle}
            </p>

            <div className="mt-6 flex justify-center md:justify-start">
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/blog');
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#88D613] px-5 py-2.5 text-sm font-bold text-[#0D142B] transition-transform duration-150 hover:bg-[#9BE726] active:scale-[0.98]"
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  {lang === 'ms' ? 'Buka Halaman Blog' : 'Open Blog Page'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-16/9 overflow-hidden rounded-xl border border-white/15 bg-[#1B2756]">
              {!imgError ? (
                <div
                  ref={spotlightParallax.ref}
                  style={spotlightParallax.style}
                  className="h-[115%] -mt-[7%] w-full"
                >
                  <img
                    src={BLOG_SPOTLIGHT_IMG}
                    alt={
                      lang === 'ms'
                        ? 'Tayar kereta memecut di atas jalan basah waktu hujan'
                        : 'Car tyre channeling rainwater on highway tarmac'
                    }
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#1B2756]">
                  <TyreMascot pose="reading" size="lg" />
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101836]/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-white">
                  /blog · 30 {lang === 'ms' ? 'Panduan Dwi-Bahasa' : 'Bilingual Guides'}
                </span>
                <TyreMascot pose="reading" size="xs" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#1B2756] p-4 text-center transition-colors hover:border-[#88D613]/60 md:text-left"
            >
              <div>
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="block focus-visible:outline-2 focus-visible:outline-[#88D613] rounded-lg"
                >
                  <BlogThumbnail post={post} lang={lang} />
                </a>

                <div className="mt-3.5 flex items-center justify-center gap-3 text-xs text-slate-300 md:justify-between">
                  <span className="font-semibold text-[#88D613]">
                    {t.blog.categories[post.category]}
                  </span>
                  <span className="font-mono-tabular">
                    {post.readMinutes} {t.blog.minRead}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="block transition-colors group-hover:text-[#88D613] hover:underline focus-visible:outline-2 focus-visible:outline-[#88D613] rounded"
                  >
                    {post.title[lang]}
                  </a>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-200 line-clamp-2">
                  {post.excerpt[lang]}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-center gap-4 border-t border-white/10 pt-3 md:justify-between">
                <span className="font-mono-tabular text-xs text-slate-300">
                  {post.publishedAt}
                </span>
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-[#88D613] hover:text-[#9BE726]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{t.blog.readMore}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

interface BlogPageProps {
  lang: Language;
  t: TranslationContent;
  slug?: string;
  onNavigate: (path: string) => void;
}

/**
 * Sole dedicated /blog and /blog/:slug page view.
 */
export const BlogPage: React.FC<BlogPageProps> = ({ lang, t, slug, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | BlogCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const bannerParallax = useParallax({ speed: 0.16, maxOffset: 36 });

  const activePost: BlogPost | undefined = useMemo(
    () => (slug ? BLOG_POSTS.find((p) => p.slug === slug) : undefined),
    [slug]
  );

  // Sync dynamic page title when viewing /blog or /blog/:slug
  useEffect(() => {
    if (activePost) {
      document.title = `${activePost.title[lang]} | Ihsan Tayar`;
    } else {
      document.title =
        lang === 'ms'
          ? 'Blog & 30 Panduan Penjagaan Tayar | Ihsan Tayar'
          : 'Blog & 30 Tyre Care Guides | Ihsan Tayar';
    }
  }, [activePost, lang]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const categoryOk = selectedCategory === 'all' || post.category === selectedCategory;
      if (!categoryOk) return false;
      if (!query) return true;
      return (
        post.title[lang].toLowerCase().includes(query) ||
        post.excerpt[lang].toLowerCase().includes(query) ||
        post.title[lang === 'ms' ? 'en' : 'ms'].toLowerCase().includes(query)
      );
    });
  }, [lang, searchQuery, selectedCategory]);

  const relatedPosts = useMemo(() => {
    if (!activePost) return [];
    return BLOG_POSTS.filter(
      (item) => item.id !== activePost.id && item.category === activePost.category
    ).slice(0, 3);
  }, [activePost]);

  if (activePost) {
    return (
      <main className="min-h-[80vh] bg-[#151F42] py-12 sm:py-16">
        <article className="mx-auto max-w-4xl px-4 text-center sm:px-6 md:text-left">
          {/* Article Navigation Bar */}
          <div className="flex flex-col items-center justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/blog');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#1B2756] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#88D613] hover:text-[#88D613]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t.blog.backToList}</span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              <TyreMascot
                pose="reading"
                size="sm"
                label={lang === 'ms' ? 'Maskot Membaca Panduan' : 'Reading Guide Mascot'}
              />
              <div className="text-left sm:text-right text-xs text-slate-300">
                <span className="font-bold text-[#88D613]">
                  {t.blog.categories[activePost.category]}
                </span>
                <div className="mt-0.5 font-mono-tabular">
                  {activePost.publishedAt} · {activePost.readMinutes} {t.blog.minRead}
                </div>
              </div>
            </div>
          </div>

          {/* Article Featured Thumbnail */}
          <div className="mt-8">
            <BlogThumbnail post={activePost} lang={lang} className="max-h-[380px]" />
          </div>

          <header className="mt-8">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {activePost.title[lang]}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-200">
              {activePost.excerpt[lang]}
            </p>
          </header>

          {/* Key Takeaways */}
          <div className="mt-8 rounded-xl border border-white/15 bg-[#1B2756] p-6">
            <h2 className="font-display text-base font-bold text-[#88D613]">
              {t.blog.takeawaysTitle}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-100">
              {activePost.takeaways[lang].map((point, idx) => (
                <li key={idx} className="flex flex-col items-center gap-1 md:flex-row md:items-start md:gap-2.5">
                  <span className="font-mono-tabular text-xs font-bold text-[#88D613] md:mt-1">
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body Sections */}
          <div className="mt-10 space-y-8">
            {activePost.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="font-display text-xl font-bold text-white">
                  {section.heading[lang]}
                </h2>
                {section.paragraphs[lang].map((para, pIdx) => (
                  <p key={pIdx} className="text-base leading-relaxed text-slate-200">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Emergency Assistance CTA */}
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-xl border border-[#88D613]/40 bg-[#1B2756] p-6 text-center sm:flex-row sm:text-left">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <TyreMascot pose="mechanic" size="md" />
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {t.blog.needHelpTitle}
                </h3>
                <p className="mt-1 max-w-lg text-sm text-slate-200">
                  {t.blog.needHelpBody}
                </p>
              </div>
            </div>
            <a
              href={CONTACT.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#88D613] px-5 py-2.5 text-sm font-bold text-[#0D142B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#9BE726]"
            >
              {t.blog.needHelpBtn}
            </a>
          </div>

          {/* Related Guides */}
          {relatedPosts.length > 0 && (
            <div className="mt-14 border-t border-white/10 pt-10">
              <h2 className="font-display text-xl font-bold text-white">
                {t.blog.relatedTitle}
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {relatedPosts.map((rel) => (
                  <a
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${rel.slug}`);
                    }}
                    className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#1B2756] p-4 text-center transition-colors hover:border-[#88D613] md:text-left"
                  >
                    <div>
                      <BlogThumbnail post={rel} lang={lang} />
                      <p className="mt-3 text-xs text-slate-300">
                        {t.blog.categories[rel.category]} · {rel.readMinutes} {t.blog.minRead}
                      </p>
                      <h3 className="mt-1.5 font-display text-sm font-bold text-white group-hover:text-[#88D613]">
                        {rel.title[lang]}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#88D613]">
                      {t.blog.readMore} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#151F42]">
      {/* Standalone Blog Hero Banner with Parallax */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#111938] py-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0 opacity-25 overflow-hidden">
          {!heroImgFailed && (
            <div ref={bannerParallax.ref} style={bannerParallax.style} className="h-[125%] -mt-[10%] w-full">
              <img
                src={BLOG_SPOTLIGHT_IMG}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#111938]/70 via-[#111938]/75 to-[#151F42]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 md:text-left">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#88D613]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{lang === 'ms' ? 'Kembali Ke Laman Utama' : 'Back To Home'}</span>
              </a>

              <p className="mt-4 text-xs font-bold tracking-wide text-[#88D613]">
                {t.blog.eyebrow}
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {t.blog.title}
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-200 md:mx-0">
                {t.blog.subtitle}
              </p>
            </div>

            <div className="flex items-center justify-center gap-4 self-center">
              <TyreMascot
                pose="reading"
                size="lg"
                label={lang === 'ms' ? 'Maskot Blog Ihsan Tayar' : 'Ihsan Tayar Blog Mascot'}
              />
            </div>
          </div>
        </div>
      </section>

      <TyreTreadDivider />

      {/* Full 30-Blog Directory */}
      <section className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 sm:py-16 md:text-left">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#1B2756] p-1 md:justify-start">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[38px] rounded-md px-3 text-xs font-bold whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#88D613] text-[#0D142B]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              {t.blog.allCategories}
            </button>
            {(['emergency', 'tyre-care', 'battery-auto', 'driving-safety'] as BlogCategory[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] rounded-md px-3 text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#88D613] text-[#0D142B]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {t.blog.categories[cat]}
                </button>
              )
            )}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.blog.searchPlaceholder}
              aria-label={t.blog.searchPlaceholder}
              className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#1B2756] pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-[#88D613] focus:outline-none"
            />
          </div>
        </div>

        <p className="mt-4 font-mono-tabular text-xs text-slate-300">
          {t.blog.showingCount} {filteredPosts.length} / {BLOG_POSTS.length}{' '}
          {lang === 'ms' ? 'artikel' : 'articles'}
        </p>

        {filteredPosts.length === 0 ? (
          <div className="mt-8 rounded-xl border border-white/10 bg-[#1B2756] p-10 text-center">
            <p className="text-sm text-slate-200">{t.blog.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-[#88D613] px-4 py-2 text-xs font-bold text-[#0D142B]"
            >
              {t.blog.resetSearch}
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#1B2756] p-4 text-center transition-colors hover:border-[#88D613]/60 md:text-left"
              >
                <div>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="block focus-visible:outline-2 focus-visible:outline-[#88D613] rounded-lg"
                  >
                    <BlogThumbnail post={post} lang={lang} />
                  </a>

                  <div className="mt-3.5 flex items-center justify-center gap-3 text-xs text-slate-300 md:justify-between">
                    <span className="font-semibold text-[#88D613]">
                      {t.blog.categories[post.category]}
                    </span>
                    <span className="font-mono-tabular">
                      {post.readMinutes} {t.blog.minRead}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-lg font-bold leading-snug text-white">
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${post.slug}`);
                      }}
                      className="block transition-colors group-hover:text-[#88D613] hover:underline focus-visible:outline-2 focus-visible:outline-[#88D613] rounded"
                    >
                      {post.title[lang]}
                    </a>
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-200 line-clamp-2">
                    {post.excerpt[lang]}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-center gap-4 border-t border-white/10 pt-3 md:justify-between">
                  <span className="font-mono-tabular text-xs text-slate-300">
                    {post.publishedAt}
                  </span>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-[#88D613] hover:text-[#9BE726] rounded px-1"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{t.blog.readMore}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
