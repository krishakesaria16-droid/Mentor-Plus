import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../data/siteContent';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#2A8C82]">
                Frequently Asked Questions
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#183153]">
                Clear Answers For Parents.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#25313D]/80">
                Everything you need to know about our classes, supported boards,
                home tutoring, assessments, and demo lectures at Mentor+ Rajkot.
              </p>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#183153]/12 border-y border-[#183153]/12">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const buttonId = `faq-trigger-${idx}`;
                const panelId = `faq-panel-${idx}`;

                return (
                  <div key={item.question}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-5 py-5 text-left transition-colors hover:text-[#2A8C82] cursor-pointer"
                      >
                        <span className="flex items-baseline gap-3.5">
                          <span className="font-display text-xs font-bold text-[#2A8C82] tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-display text-base sm:text-[17px] font-bold text-[#183153]">
                            {item.question}
                          </span>
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#2A8C82] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-8 pr-4 text-[15px] leading-[1.7] text-[#25313D]/85">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
