import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ExperiencesSection } from './components/ExperiencesSection';
import { FamilyMagicBanner } from './components/FamilyMagicBanner';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InfoModal } from './components/InfoModal';
import { Navbar } from './components/Navbar';
import { NewsAndInfoSection } from './components/NewsAndInfoSection';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { Cine4DPage } from './pages/Cine4DPage';
import { MapaPage } from './pages/MapaPage';
import type { ActiveModalType, PageId } from './types';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'mapa') return 'mapa';
  if (hash === 'cine4d') return 'cine4d';
  return 'home';
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('puerto-night-mode') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onHashChange = () => setCurrentPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('puerto-night-mode', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    if (page === 'home') {
      history.replaceState(null, '', window.location.pathname);
    } else {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white dark:bg-puerto-purple text-[#1E1E1E] dark:text-white transition-colors duration-300">
        <Navbar
          currentPage={currentPage}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onNavigate={navigate}
          onOpenModal={setActiveModal}
        />

        <main className="flex-1">
          {currentPage === 'home' && (
            <>
              <HeroSection />
              <ExperiencesSection onNavigate={navigate} onOpenModal={setActiveModal} />
              <FamilyMagicBanner onNavigate={navigate} />
              <NewsAndInfoSection onNavigate={navigate} onOpenModal={setActiveModal} />
            </>
          )}
          {currentPage === 'mapa' && <MapaPage />}
          {currentPage === 'cine4d' && <Cine4DPage />}
        </main>

        <Footer onNavigate={navigate} onOpenModal={setActiveModal} />

        <ScrollToTopButton />

        <InfoModal
          key={activeModal ?? 'closed'}
          activeModal={activeModal}
          onClose={() => setActiveModal(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
