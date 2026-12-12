import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { ACADEMIC_PROGRAMS, type ProgramItem } from '../data/siteContent';
import { EditorialImage } from './EditorialImage';

interface ProgramsSectionProps {
  onEnquireProgram: (program: ProgramItem) => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  onEnquireProgram,
}) => {
  return (
    <section id="programs" className="bg-[#F5F3ED] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#183153]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#2A8C82]">
              Academic Programs · Classes 1 to 10
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#183153]">
              The Right Guidance At Every Stage.
            </h2>
          </div>

          <div className="max-w-md space-y-2 text-sm text-[#25313D]/85">
            <p className="font-semibold text-[#183153]">
              Supported Boards: State Board / GSEB · ICSE · CBSE
            </p>
            <p className="text-[#526171]">
              English Medium Only. Parents seeking IB academic inquiry guidance
              may also select IB directly in the registration form.
            </p>
          </div>
        </div>

        {/* Three Editorial Program Blocks */}
        <div className="mt-12 space-y-12 lg:space-y-16">
          {ACADEMIC_PROGRAMS.map((program, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <motion.article
                key={program.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-[#183153]/10 bg-white lg:grid-cols-12"
              >
                {/* Program Photography */}
                <div
                  className={`lg:col-span-6 ${
                    reverse ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <EditorialImage
                    src={program.image}
                    alt={program.imageAlt}
                    aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                    caption={`${program.title} (${program.classRange})`}
                  />
                </div>

                {/* Program Details */}
                <div
                  className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12 ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs font-semibold text-[#2A8C82]">
                      <span className="tabular-nums">Program {program.number}</span>
                      <span aria-hidden="true" className="text-[#183153]/30">·</span>
                      <span className="text-[#183153]">{program.classRange}</span>
                      <span aria-hidden="true" className="text-[#183153]/30">·</span>
                      <span className="text-[#526171]">English Medium</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#183153]">
                      {program.title}
                    </h3>

                    <p className="mt-4 text-[15.5px] leading-[1.7] text-[#25313D]/85">
                      {program.description}
                    </p>

                    <div className="mt-6 border-t border-[#183153]/10 pt-6">
                      <p className="text-xs font-semibold tracking-wide text-[#526171]">
                        Key Learning Outcomes
                      </p>
                      <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {program.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex items-start gap-2.5 text-sm font-medium text-[#25313D]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#2A8C82]"
                              aria-hidden="true"
                            />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#183153]/10 pt-6">
                    <span className="text-xs font-medium text-[#526171]">
                      GSEB · ICSE · CBSE
                    </span>
                    <button
                      type="button"
                      onClick={() => onEnquireProgram(program)}
                      className="group inline-flex items-center gap-2 rounded-md bg-[#183153] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#2A8C82] whitespace-nowrap cursor-pointer"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
