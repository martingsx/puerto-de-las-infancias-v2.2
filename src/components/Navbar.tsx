import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Clock,
  Compass,
  Film,
  Home,
  Info,
  MapPin,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import type { ActiveModalType, NavigateOptions, PageId } from '../types';
import { PuertoLogo } from './PuertoLogo';

interface NavbarProps {
  currentPage: PageId;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

export function Navbar({
  currentPage,
  isDark,
  onToggleTheme,
  onNavigate,
  onOpenModal,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goHomeTop = () => {
    setMobileOpen(false);
    onNavigate('home');
  };

  const goSection = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate('home', { sectionId });
  };

  const goPage = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 dark:bg-puerto-purple-deep/92 backdrop-blur-xl shadow-[0_8px_30px_rgba(94,30,116,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)] border-b border-puerto-purple/10 dark:border-white/10'
          : 'bg-white/95 dark:bg-puerto-purple-deep/95 backdrop-blur-md border-b border-gray-100 dark:border-white/10'
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-[74px] sm:h-[84px] flex items-center justify-between gap-3"
      >
        {/* Official Carnival Logo */}
        <button
          type="button"
          onClick={goHomeTop}
          className="shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta rounded-2xl transition-transform hover:scale-[1.03] active:scale-[0.98] flex items-center gap-2.5"
          aria-label="Puerto de las Infancias - Ir al inicio"
        >
          <PuertoLogo
            color={isDark ? '#FFFFFF' : '#5E1E74'}
            className="w-[78px] sm:w-[90px] h-auto"
          />
        </button>

        {/* Desktop Pill Navigation */}
        <div className="hidden lg:flex items-center bg-puerto-blush/85 dark:bg-white/[0.07] border border-puerto-purple/10 dark:border-white/15 rounded-full p-1.5 gap-1">
          <button
            type="button"
            onClick={goHomeTop}
            className={`relative px-4 py-2 rounded-full text-[14px] font-medium transition-colors ${
              currentPage === 'home'
                ? 'text-white dark:text-[#1E1E1E] font-semibold'
                : 'text-[#2A2A2A] dark:text-white/85 hover:text-puerto-magenta dark:hover:text-puerto-yellow'
            }`}
          >
            {currentPage === 'home' && (
              <motion.span
                layoutId="nav-active-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-puerto-purple dark:bg-puerto-yellow -z-10 shadow-sm"
              />
            )}
            Inicio
          </button>

          <button
            type="button"
            onClick={() => goSection('experiencias')}
            className="px-4 py-2 rounded-full text-[14px] font-medium text-[#2A2A2A] dark:text-white/85 hover:text-puerto-magenta dark:hover:text-puerto-yellow hover:bg-white/70 dark:hover:bg-white/10 transition-all"
          >
            Atracciones
          </button>

          <button
            type="button"
            onClick={() => goPage('mapa')}
            className={`relative px-4 py-2 rounded-full text-[14px] font-medium transition-colors inline-flex items-center gap-1.5 ${
              currentPage === 'mapa'
                ? 'text-white dark:text-[#1E1E1E] font-semibold'
                : 'text-[#2A2A2A] dark:text-white/85 hover:text-puerto-magenta dark:hover:text-puerto-yellow'
            }`}
          >
            {currentPage === 'mapa' && (
              <motion.span
                layoutId="nav-active-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-puerto-magenta dark:bg-puerto-yellow -z-10 shadow-sm"
              />
            )}
            <MapPin className="w-3.5 h-3.5" />
            <span>Mapa</span>
          </button>

          <button
            type="button"
            onClick={() => goPage('cine4d')}
            className={`relative px-4 py-2 rounded-full text-[14px] font-medium transition-colors inline-flex items-center gap-1.5 ${
              currentPage === 'cine4d'
                ? 'text-white dark:text-[#1E1E1E] font-semibold'
                : 'text-[#2A2A2A] dark:text-white/85 hover:text-puerto-magenta dark:hover:text-puerto-yellow'
            }`}
          >
            {currentPage === 'cine4d' && (
              <motion.span
                layoutId="nav-active-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-puerto-purple dark:bg-puerto-yellow -z-10 shadow-sm"
              />
            )}
            <Film className="w-3.5 h-3.5" />
            <span>Cine 4D</span>
          </button>

          <button
            type="button"
            onClick={() => goSection('visita')}
            className="px-4 py-2 rounded-full text-[14px] font-medium text-[#2A2A2A] dark:text-white/85 hover:text-puerto-magenta dark:hover:text-puerto-yellow hover:bg-white/70 dark:hover:bg-white/10 transition-all"
          >
            Planificá tu Visita
          </button>
        </div>

        {/* Desktop Right Actions: Live Status Pill + Quick CTA + Theme Switch */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenModal('horarios')}
            className="group inline-flex items-center gap-2.5 bg-puerto-lavender dark:bg-white/10 hover:bg-puerto-blush dark:hover:bg-white/15 border border-puerto-purple/15 dark:border-white/20 text-[#1E1E1E] dark:text-white px-4 py-2 rounded-full text-[13px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
            title="Ver horarios y recomendaciones"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-puerto-green opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-puerto-green" />
            </span>
            <span className="font-semibold text-puerto-purple dark:text-puerto-yellow">
              Abierto hoy
            </span>
            <span className="text-gray-400 dark:text-white/30">·</span>
            <span className="font-medium text-[#2A2A2A] dark:text-white/90">14 a 20 hs</span>
          </button>

          <button
            type="button"
            onClick={() => goPage(currentPage === 'cine4d' ? 'mapa' : 'cine4d')}
            className="inline-flex items-center gap-2 bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-[13.5px] px-5 py-2.5 rounded-full shadow-[0_4px_14px_rgba(250,187,11,0.35)] transition-all hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
          >
            {currentPage === 'cine4d' ? (
              <>
                <Compass className="w-4 h-4 text-puerto-purple" />
                <span>Explorar Mapa</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-puerto-purple" />
                <span>Cartelera 4D</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Activar modo día' : 'Activar modo noche'}
            title={isDark ? 'Modo Día' : 'Modo Noche'}
            className="w-10 h-10 rounded-full border border-puerto-purple/15 dark:border-white/25 bg-puerto-blush dark:bg-puerto-purple text-puerto-purple dark:text-puerto-yellow flex items-center justify-center hover:scale-105 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Compact Status + Theme + Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenModal('horarios')}
            className="inline-flex items-center gap-1.5 bg-puerto-lavender dark:bg-white/10 border border-puerto-purple/15 dark:border-white/20 text-puerto-purple dark:text-puerto-yellow font-bold text-xs px-3 py-1.5 rounded-full"
          >
            <span className="h-2 w-2 rounded-full bg-puerto-green animate-pulse" />
            <span>14 a 20 hs</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Activar modo día' : 'Activar modo noche'}
            className="w-9 h-9 rounded-full border border-puerto-purple/15 dark:border-white/25 bg-puerto-blush dark:bg-puerto-purple text-puerto-purple dark:text-puerto-yellow flex items-center justify-center"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="w-10 h-10 rounded-full bg-puerto-purple dark:bg-white/15 text-white flex items-center justify-center transition-transform active:scale-95"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-white dark:bg-puerto-purple-deep border-t border-puerto-purple/10 dark:border-white/15 shadow-xl"
          >
            <div className="px-4 py-4 space-y-3">
              {/* Live Park Status Banner inside Drawer */}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal('horarios');
                }}
                className="w-full rounded-2xl bg-puerto-lavender dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 p-3.5 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-puerto-yellow/25 flex items-center justify-center text-puerto-purple dark:text-puerto-yellow">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-bold text-puerto-magenta dark:text-puerto-yellow">
                      <span className="h-2 w-2 rounded-full bg-puerto-green" />
                      ¡Hoy abrimos!
                    </span>
                    <span className="block font-display text-base text-puerto-purple dark:text-white">
                      14:00 a 20:00 hs
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-puerto-purple dark:text-white/80 underline">
                  Ver info
                </span>
              </button>

              {/* Navigation Links */}
              <div className="grid grid-cols-1 gap-1 text-[15px] font-medium">
                <button
                  type="button"
                  onClick={goHomeTop}
                  className={`py-2.5 px-3.5 rounded-xl flex items-center gap-3 text-left transition-colors ${
                    currentPage === 'home'
                      ? 'bg-puerto-purple text-white dark:bg-puerto-yellow dark:text-[#1E1E1E] font-semibold'
                      : 'text-[#2A2A2A] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10'
                  }`}
                >
                  <Home className="w-4 h-4 shrink-0" />
                  <span>Inicio</span>
                </button>

                <button
                  type="button"
                  onClick={() => goSection('experiencias')}
                  className="py-2.5 px-3.5 rounded-xl flex items-center gap-3 text-left text-[#2A2A2A] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10 transition-colors"
                >
                  <Sparkles className="w-4 h-4 shrink-0 text-puerto-magenta dark:text-puerto-yellow" />
                  <span>Atracciones y Experiencias</span>
                </button>

                <button
                  type="button"
                  onClick={() => goPage('mapa')}
                  className={`py-2.5 px-3.5 rounded-xl flex items-center gap-3 text-left transition-colors ${
                    currentPage === 'mapa'
                      ? 'bg-puerto-magenta text-white dark:bg-puerto-yellow dark:text-[#1E1E1E] font-semibold'
                      : 'text-[#2A2A2A] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10'
                  }`}
                >
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Mapa Interactivo del Parque</span>
                </button>

                <button
                  type="button"
                  onClick={() => goPage('cine4d')}
                  className={`py-2.5 px-3.5 rounded-xl flex items-center gap-3 text-left transition-colors ${
                    currentPage === 'cine4d'
                      ? 'bg-puerto-purple text-white dark:bg-puerto-yellow dark:text-[#1E1E1E] font-semibold'
                      : 'text-[#2A2A2A] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10'
                  }`}
                >
                  <Film className="w-4 h-4 shrink-0" />
                  <span>Cartelera Cine 4D</span>
                </button>

                <button
                  type="button"
                  onClick={() => goSection('visita')}
                  className="py-2.5 px-3.5 rounded-xl flex items-center gap-3 text-left text-[#2A2A2A] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10 transition-colors"
                >
                  <Info className="w-4 h-4 shrink-0 text-puerto-green" />
                  <span>Planificá tu Visita y Preguntas</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
