import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { TopicsSection } from '../components/TopicsSection';
import { ReaderControls } from '../components/ReaderControls';
import { DownloadSection } from '../components/DownloadSection';
import { Footer } from '../components/Footer';
import { BackToTop } from '../components/BackToTop';

import { KantopSection } from './sections/KantopSection';
import { PaiteSection } from './sections/PaiteSection';
import { TwentyFourSection } from './sections/TwentyFourSection';
import { PahtanSection } from './sections/PahtanSection';
import { DahamasetSection } from './sections/DahamasetSection';
import { DaranaSection } from './sections/DaranaSection';
import { GonetawSection } from './sections/GonetawSection';
import { GonetawgarSection } from './sections/GonetawgarSection';
import { AswanSection } from './sections/AswanSection';
import { MyittarSection } from './sections/MyittarSection';

export function HomePage() {
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(2); // 1: 1x, 2: 2x, 3: 3x, 4: 4x
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 75;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const getFontSizeClass = () => {
    switch (fontSizeLevel) {
      case 1:
        return 'text-lg sm:text-xl leading-relaxed';
      case 2:
        return 'text-xl sm:text-2xl leading-loose';
      case 3:
        return 'text-2xl sm:text-3xl leading-loose';
      case 4:
        return 'text-3xl sm:text-4xl leading-loose';
      default:
        return 'text-xl sm:text-2xl leading-loose';
    }
  };

  return (
    <div id="page-top" className="min-h-screen text-slate-800 bg-[#FAF9F6] selection:bg-amber-200 selection:text-amber-950 relative overflow-hidden">
      {/* Subtle serene warm-white ambient lighting */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-gradient-to-b from-white via-[#FAF9F6] to-[#F8FAFC]" />
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,rgba(245,158,11,0.08),transparent_70%)]" />
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_700px_at_85%_60%,rgba(16,185,129,0.04),transparent_65%)]" />

      {/* Navigation */}
      <Navbar onNavigate={scrollToSection} onScrollToTop={scrollToTop} />

      {/* Serene White-Theme Hero Banner & 3 Feature Cards */}
      <HeroSection
        onNavigateToServices={() => scrollToSection('services')}
        onNavigateToDownload={() => scrollToSection('down')}
      />

      {/* About Section */}
      <AboutSection />

      {/* Table of Contents & Sutta Search */}
      <TopicsSection
        onNavigateToSection={scrollToSection}
        onCopyText={copyToClipboard}
        copiedId={copiedId}
      />

      {/* Reader Controls Bar */}
      <ReaderControls
        fontSizeLevel={fontSizeLevel}
        setFontSizeLevel={setFontSizeLevel}
      />

      {/* 10 Detailed Devotional Sections */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-20 relative">

        <KantopSection
          fontSizeClass={getFontSizeClass()}
          onCopyText={copyToClipboard}
          copiedId={copiedId}
        />
        <PaiteSection />
        <TwentyFourSection />
        <PahtanSection />
        <DahamasetSection fontSizeClass={getFontSizeClass()} />
        <DaranaSection fontSizeClass={getFontSizeClass()} />
        <GonetawSection />
        <GonetawgarSection />
        <AswanSection />
        <MyittarSection
          fontSizeClass={getFontSizeClass()}
          onCopyText={copyToClipboard}
          copiedId={copiedId}
        />
      </main>

      {/* Mobile App Download Section */}
      <DownloadSection />

      {/* Footer & Contact */}
      <Footer onNavigateToSection={scrollToSection} />

      {/* Floating Back to Top Button */}
      <BackToTop />
    </div>
  );
}
