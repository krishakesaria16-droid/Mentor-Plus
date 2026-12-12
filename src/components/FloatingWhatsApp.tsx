import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteContent';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mentor+ on WhatsApp to book a demo lecture"
      className="group fixed right-4 bottom-4 z-30 inline-flex items-center gap-2.5 rounded-full bg-[#2A8C82] px-4 py-3 text-white shadow-[0_10px_28px_rgba(24,49,83,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#217169] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B94F] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden text-xs font-semibold tracking-wide sm:inline whitespace-nowrap">
        Chat on WhatsApp
      </span>
    </a>
  );
};
