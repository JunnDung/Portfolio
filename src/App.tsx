import { MotionConfig } from 'framer-motion';
import {
  Hero,
  About,
  TechStack,
  Projects,
  Experience,
  Contact,
} from './components/sections';
import { Header } from './components/layout/Header';
import { ScrollProgressBar, KineticMarquee } from './components/animations';
import { SmoothScrollProvider } from './components/scroll/SmoothScrollProvider';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { UI_COPY } from './data/translations';

function PortfolioContent() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang];

  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-brand focus:text-white focus:font-mono focus:text-xs focus:uppercase"
      >
        {copy.skipToContent}
      </a>

      <ScrollProgressBar />
      <Header />

      <main id="main-content" className="relative">
        <Hero />
        <div className="relative z-20 bg-paper pb-8 shadow-[0_-24px_48px_-20px_rgba(13,13,13,0.12)]">
          <KineticMarquee items={[...copy.marquee]} tone="light" />
        </div>
        <Projects />
        <About />
        <TechStack />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <SmoothScrollProvider>
        <MotionConfig reducedMotion="user">
          <PortfolioContent />
        </MotionConfig>
      </SmoothScrollProvider>
    </LanguageProvider>
  );
}

export default App;
