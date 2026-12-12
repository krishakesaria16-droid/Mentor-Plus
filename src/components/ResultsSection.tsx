import React, { useEffect, useRef, useState } from 'react';
import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { BRAND, RESULT_STATS } from '../data/siteContent';
import { ACHIEVEMENT_CATEGORIES } from '../lib/validation';

export interface PublicAchievement {
  id: number;
  title: string;
  category: string;
  academicYear: string;
  description: string;
  imageDataUrl: string | null;
  createdAt: string;
}

function AnimatedStatNumber({
  target,
  suffix = '',
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

interface ResultsSectionProps {
  achievements: PublicAchievement[];
  achievementsLoading: boolean;
  onBookDemo: () => void;
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({
  achievements,
  achievementsLoading,
  onBookDemo,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredAchievements =
    selectedCategory === 'All'
      ? achievements
      : achievements.filter((item) => item.category === selectedCategory);

  return (
    <section id="results" className="bg-[#183153] py-20 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#E5B94F]">
              Results &amp; Institutional Track Record
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.85rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-white">
              Years Of Experience. A Commitment To Results.
            </h2>
          </div>

          <a
            href={BRAND.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5B94F] transition-opacity hover:opacity-85 whitespace-nowrap"
          >
            <span>Verify on Google Business Profile</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 5 Animated Statistics */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-5">
          {RESULT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col justify-between bg-[#10233D] p-6 sm:p-7"
            >
              <p className="font-display text-3xl sm:text-[2.25rem] font-extrabold tracking-tight text-[#E5B94F] tabular-nums">
                {'value' in stat ? (
                  <AnimatedStatNumber target={stat.value} suffix={stat.suffix} />
                ) : (
                  stat.display
                )}
              </p>
              <div className="mt-4">
                <p className="font-display text-[15px] font-semibold text-white">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/65">
                  {stat.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Verified Achievement Gallery */}
        <div className="mt-16 border-t border-white/12 pt-12">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#2A8C82]">
                Verified Institutional Archive
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-[1.75rem] font-bold text-white">
                Student Achievements &amp; Academic Showcase
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
                A dedicated showcase for genuine Mentor+ board results, student
                achievements, certificates, success stories, and classroom
                photographs published directly by our faculty.
              </p>
            </div>

            {achievements.length > 0 && (
              <div
                role="tablist"
                aria-label="Filter achievement gallery by category"
                className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#10233D] p-1"
              >
                {['All', ...ACHIEVEMENT_CATEGORIES].map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#2A8C82] text-white'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {achievementsLoading ? (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-56 animate-pulse rounded-lg border border-white/10 bg-[#10233D]/70"
                />
              ))}
            </div>
          ) : filteredAchievements.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAchievements.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-white/12 bg-[#10233D]"
                >
                  {item.imageDataUrl && (
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#183153]">
                      <img
                        src={item.imageDataUrl}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#E5B94F]">
                        <span>{item.category}</span>
                        <span aria-hidden="true" className="text-white/30">·</span>
                        <span className="inline-flex items-center gap-1 text-white/70 tabular-nums">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.academicYear}
                        </span>
                      </div>
                      <h4 className="mt-3 font-display text-lg font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-white/80">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-lg border border-white/15 bg-[#10233D]/70 p-8 sm:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#E5B94F]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Zero Fabricated Claims Policy</span>
                  </div>
                  <h4 className="mt-3 font-display text-xl font-bold text-white">
                    Official Board Results &amp; Student Showcase Archive
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                    To protect student privacy and ensure complete authenticity,
                    Mentor+ never displays placeholder names, stock certificates,
                    or unverified mark sheets. Verified board examination results,
                    certificates, student success stories, and academic photographs
                    are published here directly by our institute administration—and
                    parents are always welcome to review academic records in person
                    during a free demo visit at our Yogi Nagar centre.
                  </p>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                  <div className="flex items-center gap-3 rounded-md border border-white/12 bg-[#183153] px-4 py-3 text-xs text-white/85">
                    <Award className="h-5 w-5 shrink-0 text-[#E5B94F]" aria-hidden="true" />
                    <span>
                      Categories Ready: Board Results · Certificates · Success Stories · Academic Photos
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onBookDemo}
                    className="w-full lg:w-auto rounded-md bg-[#E5B94F] px-5 py-2.5 text-sm font-bold text-[#183153] transition-colors hover:bg-[#f0c764] whitespace-nowrap cursor-pointer"
                  >
                    Visit Us for a Free Demo
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Mandatory Disclaimer */}
          <p className="mt-8 text-xs leading-relaxed text-white/65">
            *Disclaimer: Past academic performance does not guarantee future
            results. Individual student outcomes may vary. Teaching experience
            and board result figures reflect institute-provided claims, and
            Google rating/review counts are subject to current profile
            verification.
          </p>
        </div>
      </div>
    </section>
  );
};
