import React, { useRef } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES } from '../data/siteContent';
import { EditorialImage } from './EditorialImage';
import { MentorPlusLogo } from './MentorPlusLogo';

interface HeroSectionProps {
  onBookDemo: () => void;
  onExplorePrograms: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookDemo,
  onExplorePrograms,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden bg-[#F5F3ED] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle architectural hairline backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-rule opacity-60"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
            <div>
              {/* Quiet unboxed metadata line */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-medium text-[#2A8C82]"
              >
                <span>Rajkot, Gujarat</span>
                <span aria-hidden="true" className="text-[#183153]/30">·</span>
                <span>English Medium Only</span>
                <span aria-hidden="true" className="text-[#183153]/30">·</span>
                <span>GSEB · ICSE · CBSE</span>
              </motion.div>

              {/* Staggered Display Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 font-display text-[clamp(2.35rem,4.1vw,3.85rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#183153]"
              >
                Every Child Deserves{' '}
                <span className="relative inline-block">
                  A Plus
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[4px] w-full rounded-full bg-[#E5B94F]"
                  />
                </span>{' '}
                In Their Learning Journey.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 text-base sm:text-[17px] font-semibold text-[#183153]"
              >
                Personalised learning. Stronger concepts. Better results.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 max-w-[56ch] text-[15.5px] leading-[1.7] text-[#25313D]/85"
              >
                At Mentor+, we believe every student has unique potential. Through
                experienced mentorship, individual attention and structured academic
                guidance, we help students build confidence and achieve excellence.
              </motion.p>

              {/* Primary & Secondary Actions */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-[#183153] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#10233D] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight className="h-4 w-4 text-[#E5B94F] transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={onExplorePrograms}
                  className="inline-flex items-center justify-center rounded-md border border-[#2A8C82] bg-white px-6 py-3.5 text-sm font-semibold text-[#183153] transition-all duration-200 hover:bg-[#E6EDF5] hover:border-[#183153] whitespace-nowrap cursor-pointer"
                >
                  Explore Our Programs
                </button>
              </motion.div>
            </div>

            {/* Subtle Brand Stamp + Scroll Cue */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-10 flex items-center justify-between border-t border-[#183153]/12 pt-5"
            >
              <div className="flex items-center gap-3">
                <MentorPlusLogo variant="light" compact />
                <span className="hidden sm:inline text-xs text-[#526171]">
                  Adds &lsquo;+&rsquo; to your ambitions.
                </span>
              </div>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526171] transition-colors hover:text-[#183153]"
              >
                <span>Scroll to discover</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#2A8C82]" />
              </a>
            </motion.div>
          </div>

          {/* Right Editorial Photography Column */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 12% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative h-[521.013px] w-[534.2px] max-w-full overflow-hidden rounded-lg border border-[#183153]/12 bg-white p-2 sm:p-3 shadow-[0_20px_50px_rgba(24,49,83,0.08)]">
              <motion.div style={{ y: imageY }} className="h-full w-full">
                <EditorialImage
                  src={IMAGES.heroMentoring}
                  alt="Smiling Mentor+ students standing in front of the MENTOR+ wall at the institute in Rajkot"
                  aspectClass="aspect-[3/2] lg:h-full lg:aspect-auto"
                  className="rounded-[4px]"
                  imgClassName="object-top h-[495.412px]! w-[533.6px]! max-w-full"
                  priority
                  caption="Students at MENTOR+ Tuition Classes"
                />
              </motion.div>
            </div>

            {/* Subtle architectural gold corner rule */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-28 w-28 rounded-lg border border-[#E5B94F]/50 bg-[#E6EDF5]/70"
            />
          </motion.div>
        </div>

        {/* Full-Width Trust Panel Below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 rounded-lg bg-[#183153] px-6 py-7 text-white shadow-[0_14px_40px_rgba(24,49,83,0.14)] sm:px-8 lg:mt-16"
        >
          <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="pb-5 sm:pb-0 sm:pr-8">
              <p className="font-display text-3xl sm:text-[2.15rem] font-extrabold tracking-tight text-[#E5B94F] tabular-nums">
                20+ Years
              </p>
              <p className="mt-1 text-sm font-medium text-white/90">
                Of Teaching Experience
              </p>
            </div>

            <div className="py-5 sm:px-8 sm:py-0">
              <p className="font-display text-3xl sm:text-[2.15rem] font-extrabold tracking-tight text-[#E5B94F] tabular-nums">
                100%*
              </p>
              <p className="mt-1 text-sm font-medium text-white/90">
                Board Results Track Record
              </p>
            </div>

            <div className="pt-5 sm:pl-8 sm:pt-0">
              <p className="font-display text-3xl sm:text-[2.15rem] font-extrabold tracking-tight text-[#E5B94F] tabular-nums">
                Classes 1–10
              </p>
              <p className="mt-1 text-sm font-medium text-white/90">
                Tuition Classes &amp; Home Tutoring
              </p>
            </div>
          </div>

          <p className="mt-5 border-t border-white/12 pt-3.5 text-xs leading-relaxed text-white/70">
            *Institute-stated historical board-results track record. Past academic
            performance does not guarantee future results; individual student
            outcomes vary.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
