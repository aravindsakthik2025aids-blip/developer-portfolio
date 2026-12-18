import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [introReady, setIntroReady] = useState(false);

  useSmoothScroll(true);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-void text-ink">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Subtle background film grain texture behind main content */}
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none fixed inset-0 z-0 opacity-20"
        />

        <Preloader onComplete={() => setIntroReady(true)} />
        <CustomCursor />
        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero ready={introReady} />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
