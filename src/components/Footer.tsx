import type { ActiveModalType, PageId } from '../types';
import { PuertoLogo } from './PuertoLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

export function Footer({ onNavigate, onOpenModal }: FooterProps) {
  const scrollToTop = () => {
    onNavigate('home');
  };

  return (
    <footer className="relative bg-white dark:bg-puerto-purple pt-6 sm:pt-12 transition-colors duration-300">
      {/* Smooth Organic Wave on Mobile + Double-Crest Wave on Desktop */}
      <div aria-hidden="true" className="w-full overflow-hidden leading-none -mb-[1px]">
        <svg
          viewBox="0 0 600 44"
          className="w-full h-[26px] sm:hidden"
          preserveAspectRatio="none"
        >
          <path
            d="M0,14 C160,40 420,-4 600,18 L600,44 L0,44 Z"
            className="fill-puerto-purple dark:fill-puerto-purple-deep transition-colors duration-300"
          />
        </svg>
        <svg
          viewBox="0 0 1440 66"
          className="hidden sm:block w-full h-[52px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,6 C130,12 240,22 360,18 C480,14 620,52 810,50 C1000,48 1130,4 1265,6 C1345,7 1400,18 1440,24 L1440,66 L0,66 Z"
            className="fill-puerto-purple dark:fill-puerto-purple-deep transition-colors duration-300"
          />
        </svg>
      </div>

      {/* Main Purple Footer Body */}
      <div className="bg-puerto-purple dark:bg-puerto-purple-deep text-white pb-5 sm:pb-7 pt-2 transition-colors duration-300">
        <div className="mx-auto max-w-[1280px] xl:max-w-[1340px] px-4 sm:px-8">
          {/* Single Horizontal Row on Both Mobile & Desktop (Logo Left, Icons Right) */}
          <div className="flex flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Puerto de las Infancias - Volver arriba"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-yellow rounded-xl transition-transform hover:scale-105 shrink-0"
            >
              <PuertoLogo color="#FFFFFF" className="w-[82px] sm:w-[116px] h-auto" />
            </button>

            {/* Social & Location Icons: Instagram + Google Maps */}
            <div className="flex items-center gap-3 sm:gap-4">
              <a
                href="https://www.instagram.com/puertodelasinfancias/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Puerto de las Infancias"
                className="hover:opacity-80 hover:scale-105 transition-all"
              >
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  aria-hidden="true"
                  className="w-8 h-8 sm:w-10 sm:h-10"
                >
                  <rect
                    x="4"
                    y="4"
                    width="32"
                    height="32"
                    rx="9"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                  />
                  <circle cx="20" cy="20" r="7" stroke="#FFFFFF" strokeWidth="2.4" />
                  <circle cx="29" cy="11" r="1.8" fill="#FFFFFF" />
                </svg>
              </a>

              <a
                href="https://share.google/uU6c2liykMUqEMmpB"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ubicación en Google Maps"
                className="hover:opacity-80 hover:scale-105 transition-all"
              >
                <svg
                  viewBox="0 0 36 40"
                  fill="none"
                  aria-hidden="true"
                  className="w-7 h-8 sm:w-9 sm:h-10"
                >
                  <path
                    d="M18 3.5C10.8 3.5 5 9.2 5 16.3C5 25.4 18 36.8 18 36.8C18 36.8 31 25.4 31 16.3C31 9.2 25.2 3.5 18 3.5Z"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="18" cy="16" r="5" stroke="#FFFFFF" strokeWidth="2.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Bottom Legal / Quick Links — Fits cleanly in 1 line on mobile without dangling separators */}
          <div className="mt-4 sm:mt-5 pt-2.5 border-t border-white/10 sm:border-t-0 flex items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-[13.5px] text-white/85 font-light">
            <button
              type="button"
              onClick={() => onOpenModal('consejos')}
              className="hover:text-white hover:underline whitespace-nowrap"
            >
              Preguntas frecuentes
            </button>
            <span aria-hidden="true" className="text-white/45">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenModal('contacto')}
              className="hover:text-white hover:underline whitespace-nowrap"
            >
              Contacto
            </button>
            <span aria-hidden="true" className="text-white/45">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenModal('terminos')}
              className="hover:text-white hover:underline whitespace-nowrap"
            >
              Términos y condiciones
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
