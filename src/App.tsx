import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { NAV_ITEMS, type ProgramItem } from './data/siteContent';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ProgramsSection } from './components/ProgramsSection';
import { HomeTutoringSection } from './components/HomeTutoringSection';
import { MethodologySection } from './components/MethodologySection';
import { ResultsSection, type PublicAchievement } from './components/ResultsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { InquirySection, type InquiryPreset } from './components/InquirySection';
import { FaqSection } from './components/FaqSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { InstitutePortalModal } from './components/InstitutePortalModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [inquiryPreset, setInquiryPreset] = useState<InquiryPreset | null>(null);
  const [achievements, setAchievements] = useState<PublicAchievement[]>([]);
  const [achievementsLoading, setAchievementsLoading] = useState(true);
  const [portalOpen, setPortalOpen] = useState(false);

  const fetchAchievements = useCallback(async () => {
    setAchievementsLoading(true);
    try {
      const res = await fetch('/api/achievements');
      if (res.ok) {
        const data = (await res.json()) as { achievements?: PublicAchievement[] };
        setAchievements(data.achievements ?? []);
      }
    } catch {
      // Gracefully keep empty gallery if network is temporarily unavailable
    } finally {
      setAchievementsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchAchievements();
  }, [fetchAchievements]);

  // Active navigation indicator via IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToInquiry = useCallback(
    (preset?: Omit<InquiryPreset, 'nonce'>) => {
      if (preset) {
        setInquiryPreset({ ...preset, nonce: Date.now() });
      }
      const el = document.getElementById('inquiry');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [],
  );

  const handleEnquireProgram = useCallback(
    (program: ProgramItem) => {
      scrollToInquiry({
        standard: program.defaultStandard,
        serviceInterest: 'Regular Tuition Classes',
      });
    },
    [scrollToInquiry],
  );

  const handleEnquireHomeTutoring = useCallback(() => {
    scrollToInquiry({
      serviceInterest: 'Home Tutoring',
    });
  }, [scrollToInquiry]);

  const handleExplorePrograms = useCallback(() => {
    document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F3ED] text-[#25313D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#183153] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onBookDemo={() => scrollToInquiry()}
        />

        <main id="main-content">
          <HeroSection
            onBookDemo={() => scrollToInquiry()}
            onExplorePrograms={handleExplorePrograms}
          />
          <AboutSection />
          <WhyChooseSection />
          <ProgramsSection onEnquireProgram={handleEnquireProgram} />
          <HomeTutoringSection
            onEnquireHomeTutoring={handleEnquireHomeTutoring}
          />
          <MethodologySection />
          <ResultsSection
            achievements={achievements}
            achievementsLoading={achievementsLoading}
            onBookDemo={() => scrollToInquiry()}
          />
          <TestimonialsSection />
          <InquirySection preset={inquiryPreset} />
          <FaqSection />
          <LocationSection />
        </main>

        <Footer onOpenPortal={() => setPortalOpen(true)} />
        <FloatingWhatsApp />

        <InstitutePortalModal
          open={portalOpen}
          onClose={() => setPortalOpen(false)}
          onAchievementsChanged={() => void fetchAchievements()}
        />
      </div>
    </MotionConfig>
  );
}
