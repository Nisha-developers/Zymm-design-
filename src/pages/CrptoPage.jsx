import React from 'react';
import Navbar from '../components/Crypto/Navbar';
import PlanetGlow from '../components/Crypto/PlanetGlow';
import Hero from '../components/Crypto/Hero';
import StatsBar from '../components/Crypto/StatsBar';
import HolyGrailSection from '../components/Crypto/HolyGrailSection';
import IssuerSection from '../components/Crypto/IssuerSection';
import EarningSection from '../components/Crypto/EarningSection';
import TransparencySection from '../components/Crypto/TransparencySection';
import HighlightsSection from '../components/Crypto/HighlightsSection';
import SavingsHero from '../components/Crypto/SavingsHero';
import SiteFooter from '../components/Crypto/SiteFooter';
import StickyNavbar from '../components/Crypto/StickyNavbar';
import { useRef, useEffect, useState } from 'react';
export default function Home() {
  const heroRef = useRef(null);
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      {
        threshold: 0,
        rootMargin: '-80px 0px 0px 0px',
      }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  return (
    <main
      id="top"
      className="relative min-h-screen overflow-x-hidden bg-[#06070b] text-white antialiased"
    >
      {/* Animated Sticky Navbar when Hero exits viewport */}
      <StickyNavbar visible={!heroInView} />

      {/* Above-the-fold Hero */}
      <div
        ref={heroRef}
        className="relative flex min-h-screen flex-col justify-between bg-[#06070b]"
      >
        <Navbar visible={heroInView} />
        <PlanetGlow />
        <div className="flex flex-1 flex-col justify-end">
          <Hero/>
          <StatsBar />
        </div>
      </div>

      {/* Yield Comparison Section */}
      <HolyGrailSection />

      {/* Issuer Cards Section */}
      <IssuerSection />

      {/* Where You Can Start Earning Today */}
      <EarningSection />

      {/* Unparalleled Transparency */}
      <TransparencySection />

      {/* Ethena Highlights */}
      <HighlightsSection />

      {/* Final CTA */}
     <SavingsHero/>

      {/* Footer */}
     <SiteFooter/>
    </main>
  );
}