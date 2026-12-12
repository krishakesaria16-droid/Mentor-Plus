import React from 'react';
import { motion } from 'motion/react';
import { BRAND, IMAGES } from '../data/siteContent';
import { EditorialImage } from './EditorialImage';

const FOUNDER_PILLARS = [
  {
    title: '20+ Years of Teaching Experience',
    detail: 'Two decades guiding school learners across primary, middle, and board years.',
  },
  {
    title: 'Personalised Teaching Approach',
    detail: 'Instruction paced around how each individual student absorbs new concepts.',
  },
  {
    title: 'Student-Focused Mentorship',
    detail: 'Encouraging curiosity, steady habits, and lasting self-belief in every child.',
  },
  {
    title: 'Conceptual Understanding',
    detail: 'Clear foundations that replace short-term memorisation with genuine mastery.',
  },
  {
    title: 'Academic Discipline',
    detail: 'Structured revision schedules, consistent practice, and accountable progress.',
  },
  {
    title: 'Supportive Learning Environment',
    detail: 'A welcoming classroom where students feel safe asking questions openly.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#2A8C82]">
            About MENTOR+ · Rajkot
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.85rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#183153]">
            More Than Tuition. A Commitment To Every Student.
          </h2>
          <p className="mt-5 text-[16px] leading-[1.7] text-[#25313D]/85">
            Mentor+ is built on the belief that every student can achieve more with
            the right guidance, encouragement and learning environment. Our teaching
            philosophy focuses on conceptual clarity, personal attention and
            consistent academic development.
          </p>
        </div>

        {/* Founder Editorial Split */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex h-[613.638px] flex-col overflow-hidden rounded-lg border border-[#183153]/10 bg-[#F5F3ED]">
              <EditorialImage
                src={IMAGES.founderPortrait}
                alt="Amee Kesariya, Founder and Head Educator of Mentor+ Tuition Classes in Rajkot"
                aspectClass="flex-1 min-h-0"
                className="w-full"
                imgClassName="object-[50%_42%]"
                caption="Amee Kesariya · Founder & Head Educator"
              />
              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#183153]/10 bg-[#F5F3ED] px-6 py-5">
                <div>
                  <p className="font-display text-lg font-bold text-[#183153]">
                    {BRAND.founder}
                  </p>
                  <p className="text-sm text-[#526171]">{BRAND.founderRole}</p>
                </div>
                <span className="font-display text-xs font-semibold text-[#2A8C82] tabular-nums whitespace-nowrap">
                  20+ Yrs Exp.
                </span>
              </div>
            </div>
          </motion.div>

          {/* Message & Pillars Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            {/* Personal Message Panel (clean hairline border, zero left-stripe cliché) */}
            <div className="rounded-lg border border-[#183153]/10 bg-[#F5F3ED] p-7 sm:p-9">
              <p className="text-xs font-semibold tracking-wide text-[#2A8C82]">
                A Note From Our Founder
              </p>
              <blockquote className="mt-4 font-display text-xl sm:text-2xl font-bold leading-[1.4] tracking-[-0.015em] text-[#183153]">
                &ldquo;Every child learns differently. Our responsibility is to
                understand their potential, guide them with patience and help them
                become confident learners.&rdquo;
              </blockquote>
              <p className="mt-5 text-sm font-medium text-[#526171]">
                &mdash; {BRAND.founder}, {BRAND.founderRole}
              </p>
            </div>

            {/* 6 Core Institutional Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {FOUNDER_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="border-t border-[#183153]/12 pt-4"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-xs font-bold text-[#2A8C82] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-[15.5px] font-bold text-[#183153]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#25313D]/80">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
