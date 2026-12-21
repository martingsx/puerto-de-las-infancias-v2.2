import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { ActiveModalType, PageId } from '../types';
import { PuertoLogo } from './PuertoLogo';

interface NavbarProps {
  currentPage: PageId;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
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
  const shouldReduceMotion = useReducedMotion();

  const goHomeTop = () => {
    setMobileOpen(false);
    onNavigate('home');
  };

  const handleMobileLink = (action?: () => void) => {
    setMobileOpen(false);
    action?.();
  };

  const goSobreNosotros = () => {
    setMobileOpen(false);
    if (currentPage !== 'home') {
      onNavigate('home');
      setTimeout(() => {
        document.getElementById('familia')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('familia')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-puerto-purple-deep/95 backdrop-blur-md border-b border-gray-100 dark:border-white/15 transition-colors duration-300">
      <nav
        aria-label="Navegación principal"
        className="mx-auto max-w-[1280px] xl:max-w-[1340px] px-4 sm:px-8 h-[74px] sm:h-[84px] flex items-center justify-between gap-4"
      >
        {/* Official Carnival Logo — Guaranteed scroll to pixel 0 */}
        <button
          type="button"
          onClick={goHomeTop}
          className="shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta rounded-xl transition-transform hover:scale-[1.03] active:scale-[0.98]"
          aria-label="Puerto de las Infancias - Ir al inicio"
        >
          <PuertoLogo
            color={isDark ? '#FFFFFF' : '#5E1E74'}
            className="w-[78px] sm:w-[90px] h-auto"
          />
        </button>

        {/* Desktop Links + Divider + Status Pills + Night Mode Toggle */}
        <div className="hidden lg:flex items-center gap-7">
          <div className="flex items-center gap-8 text-[15.5px] font-normal text-[#2A2A2A] dark:text-white">
            <button
              type="button"
              onClick={goHomeTop}
              className={`transition-colors ${
                currentPage === 'home'
                  ? 'text-puerto-magenta dark:text-puerto-yellow font-semibold'
                  : 'hover:text-puerto-magenta dark:hover:text-puerto-yellow'
              }`}
            >
              Inicio
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mapa')}
              className={`transition-colors ${
                currentPage === 'mapa'
                  ? 'text-puerto-magenta dark:text-puerto-yellow font-semibold'
                  : 'hover:text-puerto-magenta dark:hover:text-puerto-yellow'
              }`}
            >
              Mapa
            </button>
            <button
              type="button"
              onClick={() => onNavigate('cine4d')}
              className={`transition-colors ${
                currentPage === 'cine4d'
                  ? 'text-puerto-magenta dark:text-puerto-yellow font-semibold'
                  : 'hover:text-puerto-magenta dark:hover:text-puerto-yellow'
              }`}
            >
              Cine 4D
            </button>
            <button
              type="button"
              onClick={goSobreNosotros}
              className="hover:text-puerto-magenta dark:hover:text-puerto-yellow transition-colors"
            >
              Sobre Nosotros
            </button>
          </div>

          <span className="h-7 w-[1.2px] bg-[#666666] dark:bg-white/30" aria-hidden="true" />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenModal('horarios')}
              className="inline-flex items-center gap-2 bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-[14px] px-5 py-2 rounded-full transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-puerto-purple opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-puerto-purple" />
              </span>
              <span>¡Hoy abrimos!</span>
            </button>

            <span className="bg-white dark:bg-white/10 border border-[#555555] dark:border-white/40 text-[#1E1E1E] dark:text-white font-bold text-[14px] px-4 py-2 rounded-full transition-colors">
              14:00 a 20:00 hs
            </span>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Activar modo día' : 'Activar modo noche'}
              title={isDark ? 'Modo Día' : 'Modo Noche'}
              className="ml-1 w-10 h-10 rounded-full border border-gray-300 dark:border-white/30 bg-puerto-blush dark:bg-puerto-purple text-puerto-purple dark:text-puerto-yellow flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Compact Badge + Night Mode Toggle + Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenModal('horarios')}
            className="inline-flex items-center gap-1.5 bg-puerto-yellow text-[#1E1E1E] font-bold text-xs px-3.5 py-1.5 rounded-full"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-puerto-purple animate-pulse" />
            <span>¡Hoy abrimos!</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Activar modo día' : 'Activar modo noche'}
            className="w-9 h-9 rounded-full border border-gray-200 dark:border-white/30 bg-puerto-blush dark:bg-puerto-purple text-puerto-purple dark:text-puerto-yellow flex items-center justify-center"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="p-2 rounded-full text-puerto-purple dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-white dark:bg-puerto-purple-deep border-t border-gray-100 dark:border-white/15 shadow-md"
          >
            <div className="px-5 py-4 flex flex-col gap-2 text-[15px] font-medium text-[#2A2A2A] dark:text-white">
              <button
                type="button"
                onClick={goHomeTop}
                className="py-2 px-3 rounded-xl text-left hover:bg-puerto-lavender dark:hover:bg-white/10 hover:text-puerto-purple dark:hover:text-puerto-yellow"
              >
                Inicio
              </button>
              <button
                type="button"
                onClick={() => handleMobileLink(() => onNavigate('mapa'))}
                className="py-2 px-3 rounded-xl text-left hover:bg-puerto-lavender dark:hover:bg-white/10 hover:text-puerto-purple dark:hover:text-puerto-yellow"
              >
                Mapa
              </button>
              <button
                type="button"
                onClick={() => handleMobileLink(() => onNavigate('cine4d'))}
                className="py-2 px-3 rounded-xl text-left hover:bg-puerto-lavender dark:hover:bg-white/10 hover:text-puerto-purple dark:hover:text-puerto-yellow"
              >
                Cine 4D
              </button>
              <button
                type="button"
                onClick={goSobreNosotros}
                className="py-2 px-3 rounded-xl text-left hover:bg-puerto-lavender dark:hover:bg-white/10 hover:text-puerto-purple dark:hover:text-puerto-yellow"
              >
                Sobre Nosotros
              </button>

              <div className="pt-3 mt-1 border-t border-gray-100 dark:border-white/15 flex flex-wrap items-center gap-2">
                <span className="bg-puerto-yellow text-[#1E1E1E] font-bold text-xs px-4 py-1.5 rounded-full">
                  ¡Hoy abrimos!
                </span>
                <span className="bg-white dark:bg-white/10 border border-[#555555] dark:border-white/35 text-[#1E1E1E] dark:text-white font-bold text-xs px-4 py-1.5 rounded-full">
                  14:00 a 20:00 hs
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
