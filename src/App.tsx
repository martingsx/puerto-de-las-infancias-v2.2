import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ClosedParkModal } from './components/ClosedParkModal';
import { ExperiencesSection } from './components/ExperiencesSection';
import { FamilyMagicBanner } from './components/FamilyMagicBanner';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InfoModal } from './components/InfoModal';
import { Navbar } from './components/Navbar';
import { NewsAndInfoSection } from './components/NewsAndInfoSection';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { ParkDataProvider } from './context/ParkDataContext';
import type { ActiveModalType, NavigateOptions, PageId } from './types';

const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const Cine4DPage = lazy(() =>
  import('./pages/Cine4DPage').then((m) => ({ default: m.Cine4DPage }))
);
const MapaPage = lazy(() =>
  import('./pages/MapaPage').then((m) => ({ default: m.MapaPage }))
);

function getPageFromLocation(): PageId {
  const path = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash.replace('#', '').split('?')[0];
  if (path === '/admin' || hash === 'admin') return 'admin';
  if (hash === 'mapa') return 'mapa';
  if (hash === 'cine4d') return 'cine4d';
  return 'home';
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromLocation);
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [initialMapPinId, setInitialMapPinId] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('puerto-night-mode') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const syncFromUrl = () => setCurrentPage(getPageFromLocation());
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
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

  const navigate = useCallback((page: PageId, options?: NavigateOptions) => {
    if (options?.pinId !== undefined) {
      setInitialMapPinId(options.pinId || null);
    } else if (page === 'mapa') {
      setInitialMapPinId(null);
    }

    setCurrentPage(page);

    if (page === 'home') {
      history.replaceState(null, '', '/');
    } else if (page === 'admin') {
      history.replaceState(null, '', '/admin');
    } else {
      if (window.location.pathname === '/admin') {
        history.replaceState(null, '', `/#${page}`);
      } else {
        window.location.hash = page;
      }
    }

    if (options?.sectionId) {
      setTimeout(() => {
        const el = document.getElementById(options.sectionId!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ParkDataProvider>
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
                <HeroSection onNavigate={navigate} onOpenModal={setActiveModal} />
                <ExperiencesSection onNavigate={navigate} onOpenModal={setActiveModal} />
                <FamilyMagicBanner onNavigate={navigate} onOpenModal={setActiveModal} />
                <NewsAndInfoSection onNavigate={navigate} onOpenModal={setActiveModal} />
              </>
            )}

            <Suspense
              fallback={
                <div className="py-24 text-center font-display text-xl text-puerto-purple dark:text-puerto-yellow">
                  Cargando...
                </div>
              }
            >
              {currentPage === 'mapa' && (
                <MapaPage
                  key={initialMapPinId ?? 'mapa-all'}
                  initialPinId={initialMapPinId}
                  onNavigate={navigate}
                  onOpenModal={setActiveModal}
                />
              )}
              {currentPage === 'cine4d' && <Cine4DPage onNavigate={navigate} />}
              {currentPage === 'admin' && <AdminPage onNavigate={navigate} />}
            </Suspense>
          </main>

          <Footer onNavigate={navigate} onOpenModal={setActiveModal} />

          <ScrollToTopButton />

          <ClosedParkModal currentPage={currentPage} />

          <InfoModal
            key={activeModal ?? 'closed'}
            activeModal={activeModal}
            onClose={() => setActiveModal(null)}
            onNavigate={(page, options) => {
              setActiveModal(null);
              navigate(page, options);
            }}
          />
        </div>
      </MotionConfig>
    </ParkDataProvider>
  );
}

export default App;
