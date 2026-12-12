import React from 'react';
import {
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  User,
} from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/siteContent';

export const LocationSection: React.FC = () => {
  return (
    <section id="contact" className="bg-[#E6EDF5] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#2A8C82]">
            Visit Our Centre · Yogi Nagar, Rajkot
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#183153]">
            We&rsquo;d Love To Welcome You.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-[#25313D]/85">
            Meet our educators in person, explore our learning environment, and
            discuss your child’s academic goals at Mentor+ Tuition Class.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Location Information Panel */}
          <div className="flex flex-col justify-between rounded-lg border border-[#183153]/10 bg-white p-7 sm:p-9 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="font-display text-xl font-extrabold text-[#183153]">
                  Mentor+ Tuition Class
                </p>
                <p className="mt-1 text-sm text-[#526171]">
                  English Medium Tuition &amp; Home Tutoring · Classes 1–10
                </p>
              </div>

              <div className="space-y-4 border-t border-[#183153]/10 pt-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2A8C82]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#183153]">Address</p>
                    <address className="mt-1 not-italic leading-relaxed text-[#25313D]/85">
                      {BRAND.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <User
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2A8C82]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#183153]">Contact Person</p>
                    <p className="mt-0.5 text-[#25313D]/85">
                      {BRAND.founder} ({BRAND.founderRole})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2A8C82]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#183153]">Phone &amp; WhatsApp</p>
                    <a
                      href={BRAND.phoneHref}
                      className="mt-0.5 inline-block font-semibold text-[#183153] hover:text-[#2A8C82] tabular-nums"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2A8C82]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#183153]">Instagram</p>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-[#2A8C82] hover:underline"
                    >
                      <span>{BRAND.instagramHandle}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#183153]/10 pt-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <a
                href={BRAND.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#183153] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#10233D] whitespace-nowrap"
              >
                <Navigation className="h-3.5 w-3.5 text-[#E5B94F]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#183153]/20 bg-[#F5F3ED] px-4 py-3 text-xs font-semibold text-[#183153] transition-colors hover:bg-[#E6EDF5] whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5 text-[#2A8C82]" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#2A8C82] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#217169] whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="overflow-hidden rounded-lg border border-[#183153]/12 bg-white lg:col-span-7">
            <iframe
              title="Mentor+ Tuition Class Rajkot Location on Google Maps"
              src={BRAND.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 sm:h-[420px] lg:h-full lg:min-h-[460px]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};
