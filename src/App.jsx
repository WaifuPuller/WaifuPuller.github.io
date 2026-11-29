import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedGenieSection } from './components/FeaturedGenieSection';
import { ProjectsCylinderSection } from './components/ProjectsCylinderSection';
import { FooterSection } from './components/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (target) => {
    const offset = target === '#featured-genie' ? 0 : -64;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset });
      return;
    }

    const element = document.querySelector(target);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#060608] text-[#F4F2EE]">
      <div
        aria-hidden="true"
        className="balemoon-grain pointer-events-none fixed inset-0 z-[60] opacity-[0.03]"
      />
      <CustomCursor />
      <Navbar onNavigate={handleNavigate} />

      <main>
        <HeroSection onNavigate={handleNavigate} />
        <FeaturedGenieSection />
        <ProjectsCylinderSection />
      </main>

      <FooterSection />
    </div>
  );
}

export default App;
