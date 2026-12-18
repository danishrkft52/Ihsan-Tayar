import React, { useMemo, useState } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { GOOGLE_REVIEWS } from '../data/reviews';
import { CONTACT, Language, TranslationContent } from '../data/translations';
import { TyreMascot } from './TyreMascot';

interface ReviewsSectionProps {
  lang: Language;
  t: TranslationContent;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ lang, t }) => {
  const [starFilter, setStarFilter] = useState<'all' | 5 | 4>('all');

  // Strict guard: only 4-star and 5-star reviews are ever rendered
  const eligibleReviews = useMemo(
    () =>
      GOOGLE_REVIEWS.filter((rev) => rev.rating === 4 || rev.rating === 5).filter((rev) =>
        starFilter === 'all' ? true : rev.rating === starFilter
      ),
    [starFilter]
  );

  return (
    <section
      id="ulasan"
      aria-labelledby="reviews-heading"
      className="border-t border-white/10 bg-[#151F42] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 md:text-left">
        {/* Header + Google Rating Summary */}
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[#88D613]">
              {t.reviews.eyebrow}
            </p>
            <h2
              id="reviews-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              {t.reviews.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              {t.reviews.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 rounded-xl border border-white/15 bg-[#1B2756] p-4 sm:p-5">
            <TyreMascot
              pose="cheer"
              size="sm"
              label={lang === 'ms' ? 'Maskot Tayar 5 Bintang' : '5-Star Tyre Mascot'}
            />
            <div>
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <span className="font-mono-tabular text-2xl font-bold text-white">
                  {t.reviews.ratingSummary}
                </span>
                <div className="flex items-center gap-0.5 text-[#88D613]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-0.5 text-xs text-slate-300">{t.reviews.ratingCount}</p>
            </div>
            <a
              href={CONTACT.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#131C40] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-[#88D613] hover:text-[#88D613] focus-visible:outline-2 focus-visible:outline-[#88D613]"
            >
              <span>{t.reviews.verifyGoogle}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Interactive Star Filter (4★ & 5★ only) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-b border-white/10 pb-4 md:justify-between">
          <div className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#1B2756] p-1">
            <button
              type="button"
              onClick={() => setStarFilter('all')}
              className={`min-h-[36px] rounded-md px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                starFilter === 'all'
                  ? 'bg-[#88D613] text-[#0D142B]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              {t.reviews.filterAll}
            </button>
            <button
              type="button"
              onClick={() => setStarFilter(5)}
              className={`min-h-[36px] rounded-md px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                starFilter === 5
                  ? 'bg-[#88D613] text-[#0D142B]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              {t.reviews.filter5}
            </button>
            <button
              type="button"
              onClick={() => setStarFilter(4)}
              className={`min-h-[36px] rounded-md px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                starFilter === 4
                  ? 'bg-[#88D613] text-[#0D142B]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              {t.reviews.filter4}
            </button>
          </div>

          <p className="text-xs text-slate-300">
            {t.reviews.verifiedTag} · Google Maps
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {eligibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#1B2756] p-5 text-center transition-colors hover:border-[#88D613]/45 md:text-left"
            >
              <div>
                <div className="flex items-center justify-center gap-3 md:justify-between">
                  <div
                    className="flex items-center gap-0.5 text-[#88D613]"
                    aria-label={`${review.rating} stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-mono-tabular text-xs font-bold text-slate-200">
                    {review.rating}.0 ★
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-100">
                  “{review.text[lang]}”
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-3">
                <p className="text-sm font-bold text-white">{review.author}</p>
                <div className="mt-1 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-xs text-slate-300 md:justify-start">
                  <span>{review.serviceTag[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{review.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{review.date[lang]}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
