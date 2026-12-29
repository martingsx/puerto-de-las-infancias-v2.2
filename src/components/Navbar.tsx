import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  Clock,
  Compass,
  ExternalLink,
  Film,
  Home,
  Info,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useParkData } from '../context/useParkData';
import type { ActiveModalType, NavigateOptions, PageId } from '../types';
import { PuertoLogo } from './PuertoLogo';

export const PARK_ADDRESS = 'Córdoba 6000, S2202 Puerto Gral. San Martin, Santa Fe';
export const PARK_MAPS_URL = 'https://maps.app.goo.gl/E4Pq1HCxQqVmKcVK9';

interface NavbarProps {
  currentPage: PageId;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

function parseRgbLuminance(bgColor: string): number | null {
  const match = bgColor.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/);
  if (!match) return null;
  const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
  if (alpha < 0.18) return null;
  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function Navbar({
  currentPage,
  isDark,
  onToggleTheme,
  onNavigate,
  onOpenModal,
}: NavbarProps) {
  const { parkData } = useParkData();
  const { schedule } = parkData;
  const showTopbarClosedAlert =
    currentPage !== 'admin' &&
    !schedule.isOpen &&
    (schedule.closedAlertMode === 'both' || schedule.closedAlertMode === 'topbar');

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overDarkBg, setOverDarkBg] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const logoBtnRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const detectBackgroundUnderLogo = useCallback(() => {
    const isScrolled = window.scrollY > 12;
    setScrolled(isScrolled);

    if (isDark) {
      setOverDarkBg(true);
      return;
    }

    if (!isScrolled) {
      setOverDarkBg(false);
      return;
    }

    const logoEl = logoBtnRef.current;
    const headerEl = headerRef.current;
    if (!logoEl || !headerEl) return;

    const rect = logoEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const darkSections = document.querySelectorAll<HTMLElement>('[data-dark-bg="true"]');
    for (const sec of darkSections) {
      const sRect = sec.getBoundingClientRect();
      if (cy >= sRect.top && cy <= sRect.bottom && cx >= sRect.left && cx <= sRect.right) {
        setOverDarkBg(true);
        return;
      }
    }

    const elementsAtLogo = document.elementsFromPoint(cx, cy);
    for (const el of elementsAtLogo) {
      if (headerEl.contains(el)) continue;
      if (el === document.documentElement || el === document.body) continue;

      if ((el as HTMLElement).dataset?.darkBg === 'true' || el.closest('[data-dark-bg="true"]')) {
        setOverDarkBg(true);
        return;
      }

      const style = window.getComputedStyle(el);
      const lum = parseRgbLuminance(style.backgroundColor);
      if (lum !== null) {
        setOverDarkBg(lum < 135);
        return;
      }
    }

    setOverDarkBg(false);
  }, [isDark]);

  useEffect(() => {
    let rafId = 0;
    const scheduleCheck = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(detectBackgroundUnderLogo);
    };

    scheduleCheck();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, [detectBackgroundUnderLogo, currentPage]);

  // ONLY used by <PuertoLogo /> — the topbar itself never changes theme on scroll
  const useWhiteLogo = isDark || (scrolled && overDarkBg);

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
      ref={headerRef}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/30 dark:bg-puerto-purple-deep/65 backdrop-blur-md border-b border-white/20 dark:border-white/10 shadow-[0_8px_24px_rgba(30,20,40,0.08)]'
          : 'bg-white dark:bg-puerto-purple-deep border-b border-gray-100 dark:border-white/10'
      }`}
    >
      {/* HIGH-VISIBILITY RED ALERT BAR ABOVE TOPBAR WHEN PARK IS CLOSED */}
      {showTopbarClosedAlert && (
        <div
          role="alert"
          className="bg-[#DC2626] text-white px-4 py-2 text-center shadow-md border-b border-red-800"
        >
          <div className="mx-auto max-w-[1320px] flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-bold tracking-wide">
            <AlertTriangle className="w-4 h-4 text-puerto-yellow shrink-0 animate-bounce" />
            <span className="font-display text-sm sm:text-base tracking-wider uppercase">
              {schedule.closedBannerText || 'HOY NO ABRIMOS'}
            </span>
            <span className="hidden sm:inline opacity-80">—</span>
            <span className="font-medium text-white/95 line-clamp-1">
              {schedule.closedReasonText}
            </span>
          </div>
        </div>
      )}

      {/* DESKTOP ONLY Slim Institutional Utility Bar */}
      <div
        className={`hidden lg:block border-b transition-colors duration-300 ${
          scrolled
            ? 'bg-white/60 dark:bg-puerto-purple-deep/80 border-black/5 dark:border-white/10'
            : 'bg-puerto-blush/70 dark:bg-black/20 border-puerto-purple/10 dark:border-white/10'
        }`}
      >
        <div className="mx-auto max-w-[1320px] px-6 lg:px-8 h-8 flex items-center justify-between text-xs">
          <a
            href={PARK_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-medium text-puerto-purple dark:text-white/90 hover:text-puerto-magenta dark:hover:text-puerto-yellow transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-puerto-magenta dark:text-puerto-yellow shrink-0" />
            <span>{PARK_ADDRESS}</span>
            <span className="inline-flex items-center gap-0.5 font-bold underline underline-offset-2 ml-1">
              Ver en Maps
              <ExternalLink className="w-3 h-3" />
            </span>
          </a>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenModal('reservas')}
              className="inline-flex items-center gap-1.5 font-semibold text-puerto-magenta dark:text-puerto-yellow hover:underline transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>Reservas: Fotos de 15 y Escuelas</span>
            </button>

            <span className="h-3.5 w-[1px] bg-puerto-purple/15 dark:bg-white/20" aria-hidden="true" />

            <button
              type="button"
              onClick={() => onOpenModal('horarios')}
              className="inline-flex items-center gap-1.5 font-medium text-[#2A2A2A] dark:text-white/90 hover:text-puerto-magenta dark:hover:text-puerto-yellow transition-colors"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  schedule.isOpen ? 'bg-puerto-green animate-pulse' : 'bg-[#DC2626]'
                }`}
              />
              <span
                className={`font-bold ${
                  schedule.isOpen
                    ? 'text-puerto-purple dark:text-puerto-yellow'
                    : 'text-[#DC2626] dark:text-red-300'
                }`}
              >
                {schedule.isOpen ? 'Abierto hoy' : 'Cerrado hoy'}
              </span>
              <span className="opacity-40">·</span>
              <span>{schedule.isOpen ? schedule.openHoursText : schedule.closedBannerText}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Single Navigation Row */}
      <nav
        aria-label="Navegación principal"
        className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-[66px] sm:h-[74px] flex items-center justify-between gap-3"
      >
        {/* Official Carnival Logo — ONLY element that turns white over dark scroll backgrounds */}
        <button
          ref={logoBtnRef}
          type="button"
          onClick={goHomeTop}
          className="shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta rounded-2xl transition-transform hover:scale-[1.03] active:scale-[0.98] flex items-center"
          aria-label="Puerto de las Infancias - Ir al inicio"
        >
          <PuertoLogo
            color={useWhiteLogo ? '#FFFFFF' : '#5E1E74'}
            className={`w-[74px] sm:w-[86px] h-auto transition-all duration-300 ${
              useWhiteLogo && !isDark ? 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]' : ''
            }`}
          />
        </button>

        {/* Desktop Pill Navigation — Smooth, glitch-free active pill transitions */}
        <div className="hidden lg:flex items-center rounded-full p-1.5 gap-1 bg-puerto-blush dark:bg-puerto-purple-card border border-puerto-purple/15 dark:border-white/20 shadow-sm">
          <button
            type="button"
            onClick={goHomeTop}
            className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all duration-200 ${
              currentPage === 'home'
                ? 'bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] shadow-sm'
                : 'text-[#1E1E1E] dark:text-white/90 hover:text-puerto-magenta dark:hover:text-puerto-yellow hover:bg-white/70 dark:hover:bg-white/10'
            }`}
          >
            Inicio
          </button>

          <button
            type="button"
            onClick={() => goSection('experiencias')}
            className="px-4 py-2 rounded-full text-[13.5px] font-medium text-[#1E1E1E] dark:text-white/90 hover:text-puerto-magenta dark:hover:text-puerto-yellow hover:bg-white dark:hover:bg-white/10 transition-all duration-200"
          >
            Atracciones
          </button>

          <button
            type="button"
            onClick={() => goPage('mapa')}
            className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all duration-200 inline-flex items-center gap-1.5 ${
              currentPage === 'mapa'
                ? 'bg-puerto-magenta dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] shadow-sm'
                : 'text-[#1E1E1E] dark:text-white/90 hover:text-puerto-magenta dark:hover:text-puerto-yellow hover:bg-white/70 dark:hover:bg-white/10'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Mapa</span>
          </button>

          <button
            type="button"
            onClick={() => goPage('cine4d')}
            className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all duration-200 inline-flex items-center gap-1.5 ${
              currentPage === 'cine4d'
                ? 'bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] shadow-sm'
                : 'text-[#1E1E1E] dark:text-white/90 hover:text-puerto-magenta dark:hover:text-puerto-yellow hover:bg-white/70 dark:hover:bg-white/10'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Cine 4D</span>
          </button>

          <button
            type="button"
            onClick={() => goSection('visita')}
            className="px-4 py-2 rounded-full text-[13.5px] font-medium text-[#1E1E1E] dark:text-white/90 hover:text-puerto-magenta dark:hover:text-puerto-yellow hover:bg-white dark:hover:bg-white/10 transition-all duration-200"
          >
            Planificá tu Visita
          </button>
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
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
            className="w-10 h-10 rounded-full border border-puerto-purple/15 dark:border-white/25 bg-puerto-blush dark:bg-puerto-purple-card text-puerto-purple dark:text-puerto-yellow shadow-sm flex items-center justify-center hover:scale-105 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* MOBILE TOPBAR ACTIONS */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
          <a
            href={PARK_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Cómo llegar: ${PARK_ADDRESS}`}
            title={PARK_ADDRESS}
            className="inline-flex items-center gap-1.5 bg-puerto-blush dark:bg-puerto-purple-card hover:bg-puerto-lavender border border-puerto-purple/15 dark:border-white/25 text-puerto-purple dark:text-white font-semibold text-xs px-3 py-2 rounded-full shadow-sm active:scale-95 transition-all"
          >
            <MapPin className="w-3.5 h-3.5 text-puerto-magenta dark:text-puerto-yellow shrink-0" />
            <span>Cómo llegar</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Activar modo día' : 'Activar modo noche'}
            className="w-9 h-9 rounded-full border border-puerto-purple/15 dark:border-white/25 bg-puerto-blush dark:bg-puerto-purple-card text-puerto-purple dark:text-puerto-yellow shadow-sm flex items-center justify-center"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="w-9 h-9 rounded-full bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] shadow-sm flex items-center justify-center transition-transform active:scale-95"
          >
            {mobileOpen ? <X className="w-[18px] h-[18px]" /> : <Menu className="w-[18px] h-[18px]" />}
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
              {/* Address, Hours & Special Reservations Cards inside Drawer */}
              <div className="grid grid-cols-1 gap-2">
                <a
                  href={PARK_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-2xl bg-puerto-blush dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 p-3 flex items-center justify-between gap-2.5 text-left"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-puerto-magenta/15 flex items-center justify-center text-puerto-magenta dark:text-puerto-yellow shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-bold text-puerto-magenta dark:text-puerto-yellow">
                        Ubicación en Google Maps
                      </span>
                      <span className="block text-xs font-semibold text-[#1E1E1E] dark:text-white leading-snug">
                        {PARK_ADDRESS}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-puerto-purple dark:text-white/70 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal('horarios');
                  }}
                  className="w-full rounded-2xl bg-puerto-lavender dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 p-3 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-puerto-yellow/25 flex items-center justify-center text-puerto-purple dark:text-puerto-yellow">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span
                        className={`flex items-center gap-1.5 text-[11px] font-bold ${
                          schedule.isOpen ? 'text-puerto-green' : 'text-[#DC2626] dark:text-red-300'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            schedule.isOpen ? 'bg-puerto-green' : 'bg-[#DC2626]'
                          }`}
                        />
                        {schedule.isOpen ? '¡Hoy abrimos!' : schedule.closedBannerText}
                      </span>
                      <span className="block font-display text-sm text-puerto-purple dark:text-white">
                        {schedule.openHoursText}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-puerto-purple dark:text-white/80 underline">
                    Ver info
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal('reservas');
                  }}
                  className="w-full rounded-2xl bg-puerto-lavender dark:bg-puerto-purple-card border border-puerto-magenta/20 dark:border-puerto-yellow/25 p-3 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-puerto-magenta/15 flex items-center justify-center text-puerto-magenta dark:text-puerto-yellow shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold text-puerto-magenta dark:text-puerto-yellow">
                        Reservas Especiales por E-mail
                      </span>
                      <span className="block font-display text-sm text-puerto-purple dark:text-white">
                        Fotos de 15 Años y Escuelas
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-puerto-magenta dark:text-puerto-yellow underline shrink-0">
                    Reservar
                  </span>
                </button>
              </div>

              {/* Navigation Links */}
              <div className="grid grid-cols-1 gap-1 text-[14.5px] font-medium">
                <button
                  type="button"
                  onClick={goHomeTop}
                  className={`py-2.5 px-3.5 rounded-xl flex items-center gap-3 text-left transition-colors ${
                    currentPage === 'home'
                      ? 'bg-puerto-purple text-white dark:bg-puerto-yellow dark:text-[#1E1E1E] font-semibold'
                      : 'text-[#1E1E1E] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10'
                  }`}
                >
                  <Home className="w-4 h-4 shrink-0" />
                  <span>Inicio</span>
                </button>

                <button
                  type="button"
                  onClick={() => goSection('experiencias')}
                  className="py-2.5 px-3.5 rounded-xl flex items-center gap-3 text-left text-[#1E1E1E] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10 transition-colors"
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
                      : 'text-[#1E1E1E] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10'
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
                      : 'text-[#1E1E1E] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10'
                  }`}
                >
                  <Film className="w-4 h-4 shrink-0" />
                  <span>Cartelera Cine 4D</span>
                </button>

                <button
                  type="button"
                  onClick={() => goSection('visita')}
                  className="py-2.5 px-3.5 rounded-xl flex items-center gap-3 text-left text-[#1E1E1E] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10 transition-colors"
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
