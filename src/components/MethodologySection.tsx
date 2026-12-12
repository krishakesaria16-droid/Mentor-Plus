import React, { useState } from 'react';
import { motion } from 'motion/react';
import { METHODOLOGY_STAGES } from '../data/siteContent';

export const MethodologySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="approach" className="bg-[#F5F3ED] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#2A8C82]">
              Our Teaching Methodology · 8-Stage Journey
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#183153]">
              From Understanding To Excellence.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#25313D]/80">
            Academic improvement is rarely accidental. Every student at Mentor+
            progresses through an eight-stage learning structure built around
            clarity, practice, and continuous feedback.
          </p>
        </div>

        {/* Desktop Interactive Connected Timeline (2 structured 4-stage tiers) */}
        <div className="mt-14 hidden lg:block">
          {[METHODOLOGY_STAGES.slice(0, 4), METHODOLOGY_STAGES.slice(4, 8)].map(
            (row, rowIdx) => (
              <div
                key={rowIdx}
                className={`relative ${rowIdx === 1 ? 'mt-10' : ''}`}
              >
                {/* Connecting horizontal timeline rail */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-6 left-12 right-12 h-[1.5px] bg-[#183153]/15"
                />

                <div className="grid grid-cols-4 gap-6">
                  {row.map((stage, colIdx) => {
                    const globalIdx = rowIdx * 4 + colIdx;
                    const isActive = activeIndex === globalIdx;
                    return (
                      <motion.button
                        key={stage.step}
                        type="button"
                        onClick={() => setActiveIndex(globalIdx)}
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.45,
                          delay: colIdx * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="group relative text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A8C82] cursor-pointer"
                      >
                        {/* Numbered Milestone Node */}
                        <div className="relative z-10 flex items-center gap-3">
                          <span
                            className={`flex h-12 w-12 items-center justify-center rounded-full border font-display text-sm font-extrabold tabular-nums transition-all duration-200 ${
                              isActive
                                ? 'border-[#183153] bg-[#183153] text-[#E5B94F] shadow-[0_8px_20px_rgba(24,49,83,0.18)]'
                                : 'border-[#183153]/20 bg-white text-[#183153] group-hover:border-[#2A8C82] group-hover:text-[#2A8C82]'
                            }`}
                          >
                            {stage.step}
                          </span>
                          <span className="text-xs font-medium text-[#526171]">
                            Stage {globalIdx + 1} of 8
                          </span>
                        </div>

                        {/* Stage Card */}
                        <div
                          className={`mt-5 h-[calc(100%-4.25rem)] rounded-lg border p-6 transition-all duration-200 ${
                            isActive
                              ? 'border-[#2A8C82]/50 bg-white shadow-[0_14px_34px_rgba(24,49,83,0.08)]'
                              : 'border-[#183153]/10 bg-white/85 hover:bg-white'
                          }`}
                        >
                          <h3 className="font-display text-[17px] font-bold leading-snug text-[#183153]">
                            {stage.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-[1.65] text-[#25313D]/80">
                            {stage.description}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ),
          )}
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="relative mt-10 lg:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-5 w-[1.5px] bg-[#183153]/18"
          />
          <ol className="space-y-5">
            {METHODOLOGY_STAGES.map((stage, idx) => (
              <motion.li
                key={stage.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
                className="relative pl-14"
              >
                <span className="absolute top-1 left-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#183153]/20 bg-[#183153] font-display text-xs font-extrabold text-[#E5B94F] tabular-nums">
                  {stage.step}
                </span>
                <div className="rounded-lg border border-[#183153]/10 bg-white p-5">
                  <h3 className="font-display text-base font-bold text-[#183153]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#25313D]/80">
                    {stage.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
