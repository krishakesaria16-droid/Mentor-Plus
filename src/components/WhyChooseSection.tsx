import React from 'react';
import {
  Award,
  BookOpen,
  ClipboardCheck,
  HeartHandshake,
  Lightbulb,
  MessageCircleQuestion,
  TrendingUp,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/siteContent';

const ICON_MAP: Record<WhyChooseItem['iconName'], React.ComponentType<{ className?: string }>> = {
  users: Users,
  heart: HeartHandshake,
  award: Award,
  lightbulb: Lightbulb,
  clipboard: ClipboardCheck,
  message: MessageCircleQuestion,
  book: BookOpen,
  trending: TrendingUp,
};

export const WhyChooseSection: React.FC = () => {
  return (
    <section
      id="why-mentor"
      className="bg-[#E6EDF5] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#2A8C82]">
              Why Choose MENTOR+
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#183153]">
              Learning That Makes A Difference.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#25313D]/80">
            Every element of our classroom and mentoring structure is intentionally
            designed for clarity, accountability, and steady academic confidence.
          </p>
        </div>

        {/* Editorial Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            const isWide = item.emphasis === 'wide';

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.3),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col justify-between rounded-lg border border-[#183153]/10 bg-white p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-1 ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-bold tracking-wider text-[#2A8C82] tabular-nums">
                      {item.number}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#F5F3ED] text-[#2A8C82] transition-colors duration-200 group-hover:bg-[#183153] group-hover:text-[#E5B94F]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3
                    className={`mt-6 font-display font-bold leading-snug text-[#183153] ${
                      isWide ? 'text-xl sm:text-[22px]' : 'text-lg'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#25313D]/80">
                    {item.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-6 h-[2px] w-10 rounded-full bg-[#E6EDF5] transition-all duration-200 group-hover:w-16 group-hover:bg-[#2A8C82]"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
