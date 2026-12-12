import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { HOME_TUTORING_HIGHLIGHTS, IMAGES } from '../data/siteContent';
import { EditorialImage } from './EditorialImage';

interface HomeTutoringSectionProps {
  onEnquireHomeTutoring: () => void;
}

export const HomeTutoringSection: React.FC<HomeTutoringSectionProps> = ({
  onEnquireHomeTutoring,
}) => {
  return (
    <section
      id="home-tutoring"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-lg border border-[#183153]/12 bg-[#E6EDF5]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Editorial Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-14"
            >
              <div>
                <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#2A8C82]">
                  Home Tutoring Services · Rajkot
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#183153]">
                  Personalised Learning. Right At Your Doorstep.
                </h2>

                <p className="mt-5 text-[15.5px] leading-[1.7] text-[#25313D]">
                  Bring quality education closer to home with Mentor+ Home Tutoring
                  Services.
                </p>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#25313D]/85">
                  We understand that some students benefit from a more personalised
                  learning environment. Our home tutoring service aims to provide
                  focused academic guidance, individual attention and comfortable
                  learning at home.
                </p>

                <ul className="mt-7 space-y-3">
                  {HOME_TUTORING_HIGHLIGHTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[14.5px] font-medium text-[#183153]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2A8C82]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 border-t border-[#183153]/12 pt-6">
                <button
                  type="button"
                  onClick={onEnquireHomeTutoring}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-[#2A8C82] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#217169] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  <span>Enquire for Home Tutoring</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <p className="mt-3 text-xs text-[#526171]">
                  Home tutoring availability and schedules are confirmed directly
                  following inquiry review.
                </p>
              </div>
            </motion.div>

            {/* Full-Height Photography Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative lg:col-span-6"
            >
              <EditorialImage
                src={IMAGES.homeTutoring}
                alt="Indian female home tutor teaching a school student one-to-one at a sunlit home study table in Rajkot"
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                caption="One-to-One Home Tutoring by MENTOR+"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
