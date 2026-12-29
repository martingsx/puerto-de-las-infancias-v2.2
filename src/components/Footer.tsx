import { Camera, Clock, ExternalLink, Mail, MapPin } from 'lucide-react';
import { useParkData } from '../context/useParkData';
import type { ActiveModalType, NavigateOptions, PageId } from '../types';
import { PARK_ADDRESS, PARK_MAPS_URL } from './Navbar';
import { PuertoLogo } from './PuertoLogo';

interface FooterProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onNavigate, onOpenModal }: FooterProps) {
  const { parkData } = useParkData();
  const { schedule } = parkData;
  return (
    <footer className="relative bg-white dark:bg-puerto-purple pt-4 sm:pt-8 transition-colors duration-300">
      {/* Signature Organic Carnival Wave Transition */}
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
          className="hidden sm:block w-full h-[50px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,6 C130,12 240,22 360,18 C480,14 620,52 810,50 C1000,48 1130,4 1265,6 C1345,7 1400,18 1440,24 L1440,66 L0,66 Z"
            className="fill-puerto-purple dark:fill-puerto-purple-deep transition-colors duration-300"
          />
        </svg>
      </div>

      {/* Main Purple Footer Body */}
      <div
        data-dark-bg="true"
        className="bg-puerto-purple dark:bg-puerto-purple-deep text-white pt-6 pb-8 transition-colors duration-300"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-white/15">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-3.5">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label="Puerto de las Infancias - Volver al inicio"
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-yellow rounded-xl transition-transform hover:scale-105 inline-block"
              >
                <PuertoLogo color="#FFFFFF" className="w-[104px] sm:w-[120px] h-auto" />
              </button>
              <p className="text-sm text-white/80 leading-relaxed max-w-xs">
                El parque recreativo para toda la familia: El Gran Carrusel de tres pisos, Cine 4D
                E-Motion, Tierra de Dinosaurios, juegos y gastronomía.
              </p>
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold ${
                  schedule.isOpen
                    ? 'bg-white/10 border-white/15 text-puerto-yellow'
                    : 'bg-[#DC2626] border-red-400 text-white'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {schedule.isOpen
                    ? `Abierto hoy: ${schedule.openHoursText}`
                    : schedule.closedBannerText}
                </span>
              </div>
            </div>

            {/* Explorar Column */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="font-display text-lg text-puerto-yellow">Explorar el Parque</h3>
              <ul className="space-y-2 text-sm text-white/85">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="hover:text-puerto-yellow transition-colors"
                  >
                    Inicio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('carrusel')}
                    className="hover:text-puerto-yellow transition-colors"
                  >
                    El Gran Carrusel
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('mapa')}
                    className="hover:text-puerto-yellow transition-colors"
                  >
                    Mapa Interactivo
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('cine4d')}
                    className="hover:text-puerto-yellow transition-colors"
                  >
                    Cartelera Cine 4D
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('dinosaurios')}
                    className="hover:text-puerto-yellow transition-colors"
                  >
                    Tierra de Dinosaurios
                  </button>
                </li>
              </ul>
            </div>

            {/* Tu Visita Column */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="font-display text-lg text-puerto-yellow">Información Útil</h3>
              <ul className="space-y-2 text-sm text-white/85">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('horarios')}
                    className="hover:text-puerto-yellow transition-colors"
                  >
                    Horarios de apertura
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('consejos')}
                    className="hover:text-puerto-yellow transition-colors"
                  >
                    Preguntas frecuentes y consejos
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('reservas')}
                    className="inline-flex items-center gap-1.5 text-puerto-yellow font-semibold hover:underline transition-colors"
                  >
                    <Camera className="w-3.5 h-3.5 shrink-0" />
                    <span>Reservas: Fotos de 15 y Escuelas</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('comidas')}
                    className="hover:text-puerto-yellow transition-colors"
                  >
                    Patio de Comidas y Arcade
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contacto')}
                    className="hover:text-puerto-yellow transition-colors"
                  >
                    Contacto
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('terminos')}
                    className="hover:text-puerto-yellow transition-colors"
                  >
                    Términos y condiciones
                  </button>
                </li>
              </ul>
            </div>

            {/* Social & Location Column */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-display text-lg text-puerto-yellow">Encontranos</h3>
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenModal('reservas')}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] text-xs font-bold shadow-sm transition-transform hover:scale-[1.02] text-left"
                >
                  <Mail className="w-4 h-4 shrink-0 text-puerto-purple" />
                  <span className="leading-tight">Reservas 15 Años / Escuelas</span>
                </button>

                <a
                  href="https://www.instagram.com/puertodelasinfancias/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="w-4 h-4 shrink-0"
                  >
                    <rect
                      x="2.5"
                      y="2.5"
                      width="19"
                      height="19"
                      rx="5.5"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <circle cx="12" cy="12" r="4.2" stroke="#FFFFFF" strokeWidth="2" />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="#FFFFFF" />
                  </svg>
                  <span>Instagram Oficial</span>
                </a>

                <a
                  href={PARK_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0 text-puerto-yellow" />
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-75" />
                </a>
                <p className="text-[11px] text-white/70 leading-snug pt-0.5">{PARK_ADDRESS}</p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
            <p>© {CURRENT_YEAR} Puerto de las Infancias — Parque Recreativo.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onOpenModal('consejos')}
                className="hover:text-white hover:underline"
              >
                Preguntas frecuentes
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('contacto')}
                className="hover:text-white hover:underline"
              >
                Contacto
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('terminos')}
                className="hover:text-white hover:underline"
              >
                Términos y condiciones
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
