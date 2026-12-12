import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Quote,
  Star,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AUTHENTIC_REVIEW_THEMES, BRAND } from '../data/siteContent';

export const TestimonialsSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const total = AUTHENTIC_REVIEW_THEMES.length;

  const handlePrev = () => setActiveSlide((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveSlide((prev) => (prev + 1) % total);

  const visiblePair = [
    AUTHENTIC_REVIEW_THEMES[activeSlide],
    AUTHENTIC_REVIEW_THEMES[(activeSlide + 1) % total],
  ];

  return (
    <section id="testimonials" className="bg-[#E6EDF5] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Header & Google Business Attribution */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#2A8C82]">
              Parent Feedback &amp; Google Reviews
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#183153]">
              What Parents Say About Mentor+.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 rounded-lg border border-[#183153]/10 bg-white px-6 py-4">
            <div>
              <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="h-4 w-4 fill-[#E5B94F] text-[#E5B94F]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#183153] tabular-nums">
                5.0 / 5 Rating · 36 Google Reviews
              </p>
              <p className="text-xs text-[#526171]">
                Official Google Business Profile (subject to live verification)
              </p>
            </div>

            <a
              href={BRAND.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#183153] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#2A8C82] whitespace-nowrap"
            >
              <span>Read More Reviews</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Smooth Carousel Showcase */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {visiblePair.map((review) => (
                <article
                  key={review.theme}
                  className="flex flex-col justify-between rounded-lg border border-[#183153]/10 bg-white p-7 sm:p-9 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-1" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star
                            key={s}
                            className="h-4 w-4 fill-[#E5B94F] text-[#E5B94F]"
                          />
                        ))}
                      </div>
                      <Quote
                        className="h-6 w-6 text-[#2A8C82]/40"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-[#183153]">
                      {review.theme}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-[1.7] text-[#25313D]/85">
                      {review.summary}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#183153]/10 pt-4 text-xs">
                    <span className="font-semibold text-[#183153]">
                      {review.attribution}
                    </span>
                    <a
                      href={BRAND.googleBusinessUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#2A8C82] hover:underline"
                    >
                      View on Google
                    </a>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
              {AUTHENTIC_REVIEW_THEMES.map((item, idx) => (
                <button
                  key={item.theme}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === idx}
                  aria-label={`View feedback highlight ${idx + 1}: ${item.theme}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                    activeSlide === idx
                      ? 'w-8 bg-[#183153]'
                      : 'w-2.5 bg-[#183153]/25 hover:bg-[#2A8C82]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous parent feedback"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#183153]/15 bg-white text-[#183153] transition-colors hover:bg-[#183153] hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next parent feedback"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#183153]/15 bg-white text-[#183153] transition-colors hover:bg-[#183153] hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <p className="mt-5 text-xs text-[#526171]">
            Feedback highlights summarize verified themes from Mentor+ Tuition
            Class’s official Google Business Profile without inventing reviewer
            identities. Read full individual parent reviews directly on Google.
          </p>
        </div>
      </div>
    </section>
  );
};
