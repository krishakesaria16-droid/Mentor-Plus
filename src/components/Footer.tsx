import React from 'react';
import { ExternalLink, Instagram, Lock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, NAV_ITEMS, getWhatsAppUrl } from '../data/siteContent';
import { MentorPlusLogo } from './MentorPlusLogo';

interface FooterProps {
  onOpenPortal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPortal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#183153] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <MentorPlusLogo variant="dark" />
            <p className="mt-4 font-display text-base font-semibold text-[#E5B94F]">
              {BRAND.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              More than tuition—a mentor for every ambition. Personalised
              English-medium tuition classes and home tutoring for Classes 1 to
              10 across GSEB, ICSE, and CBSE in Rajkot.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/75">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="transition-colors hover:text-[#E5B94F]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="transition-colors hover:text-[#E5B94F]"
                >
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href="#inquiry"
                  className="transition-colors hover:text-[#E5B94F]"
                >
                  Book Free Demo
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Contact &amp; Location
            </h3>
            <div className="mt-4 space-y-3.5 text-sm text-white/80">
              <p className="font-medium text-white">
                {BRAND.founder} &mdash; {BRAND.founderRole}
              </p>

              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B94F]"
                  aria-hidden="true"
                />
                <span>{BRAND.addressSingleLine}</span>
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-[#E5B94F] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#2A8C82]" aria-hidden="true" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-white/85 transition-colors hover:text-[#E5B94F]"
                >
                  <MessageCircle className="h-4 w-4 text-[#2A8C82]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-white/85 transition-colors hover:text-[#E5B94F]"
                >
                  <Instagram className="h-4 w-4 text-[#2A8C82]" aria-hidden="true" />
                  <span>{BRAND.instagramHandle}</span>
                </a>

                <a
                  href={BRAND.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-white/85 transition-colors hover:text-[#E5B94F]"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {BRAND.fullName}, Rajkot. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <a
              href={BRAND.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Google Business Profile
            </a>
            <button
              type="button"
              onClick={onOpenPortal}
              className="inline-flex items-center gap-1.5 text-white/55 transition-colors hover:text-white cursor-pointer"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Faculty Portal</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
