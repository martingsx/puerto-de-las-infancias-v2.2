import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import photoAtracciones from '../assets/photo-atracciones.jpg';
import photoCine4d from '../assets/photo-cine4d.jpg';
import photoComidas from '../assets/photo-comidas.jpg';
import photoJuegos from '../assets/photo-juegos.jpg';
import type { ActiveModalType, PageId } from '../types';
import { HoloCard } from './HoloCard';

interface ExperiencesSectionProps {
  onNavigate: (page: PageId) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

function CarouselCardIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M5 10.5 L14 5 L23 10.5 Z" fill="#F26532" />
      <rect x="13.2" y="10.5" width="1.6" height="10.5" fill="#F26532" />
      <path d="M8.5 16.5 C8.5 14.8, 10.5 14, 12 15 L12 18.5 L9 18.5 Z" fill="#F26532" />
      <path d="M16 15 C17.5 14, 19.5 14.8, 19.5 16.5 L19 18.5 L16 18.5 Z" fill="#F26532" />
      <line x1="10" y1="10.5" x2="10" y2="21" stroke="#F26532" strokeWidth="1.4" />
      <line x1="18" y1="10.5" x2="18" y2="21" stroke="#F26532" strokeWidth="1.4" />
      <rect x="5.5" y="21" width="17" height="2.4" rx="1.2" fill="#F26532" />
    </svg>
  );
}

function SlideCardIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M8 22 V8.5 C8 7.4 8.9 6.5 10 6.5 C11.1 6.5 12 7.4 12 8.5 V22"
        stroke="#F26532"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line x1="8" y1="12" x2="12" y2="12" stroke="#F26532" strokeWidth="1.8" />
      <line x1="8" y1="16" x2="12" y2="16" stroke="#F26532" strokeWidth="1.8" />
      <line x1="8" y1="20" x2="12" y2="20" stroke="#F26532" strokeWidth="1.8" />
      <path
        d="M12 10.5 C15.5 10.5, 17 19.5, 22 21.5"
        stroke="#F26532"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CinemaCardIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="10.5" cy="9.5" r="3" fill="#F26532" />
      <circle cx="16.5" cy="9.5" r="3" fill="#F26532" />
      <rect x="7" y="12.5" width="12" height="8.5" rx="2" fill="#F26532" />
      <path d="M19 15 L23 13 V20.5 L19 18.5 Z" fill="#F26532" />
    </svg>
  );
}

function BurgerCardIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M6.5 12.5 C6.5 8.5, 21.5 8.5, 21.5 12.5 Z" fill="#F26532" />
      <rect x="6" y="14.2" width="16" height="2.8" rx="1.4" fill="#F26532" />
      <path
        d="M6.5 18.8 H21.5 C21.5 21, 19.8 22, 17.5 22 H10.5 C8.2 22, 6.5 21, 6.5 18.8 Z"
        fill="#F26532"
      />
    </svg>
  );
}

const EXPERIENCE_ITEMS = [
  {
    id: 'atracciones',
    lines: ['Atracciones'],
    image: photoAtracciones,
    alt: 'Gran carrusel de tres niveles en Puerto de las Infancias',
    icon: CarouselCardIcon,
    targetPage: 'mapa' as PageId,
  },
  {
    id: 'juegos',
    lines: ['Juegos', 'Infantiles'],
    image: photoJuegos,
    alt: 'Juegos infantiles coloridos y toboganes en el parque',
    icon: SlideCardIcon,
    targetPage: 'mapa' as PageId,
  },
  {
    id: 'cine4d',
    lines: ['Cine 4D'],
    image: photoCine4d,
    alt: 'Marquesina roja de Cines del Puerto 4D',
    icon: CinemaCardIcon,
    targetPage: 'cine4d' as PageId,
  },
  {
    id: 'comidas',
    lines: ['Patio de', 'Comidas'],
    image: photoComidas,
    alt: 'Mesa del patio de comidas con merienda y lápices de colores',
    icon: BurgerCardIcon,
    modal: 'consejos' as ActiveModalType,
  },
];

export function ExperiencesSection({ onNavigate, onOpenModal }: ExperiencesSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const getCardStep = () => {
    const track = trackRef.current;
    if (!track) return 280;
    const firstCard = track.querySelector<HTMLElement>('[data-exp-card]');
    if (!firstCard) return 280;
    const gap = parseFloat(window.getComputedStyle(track).gap || '16') || 16;
    return firstCard.offsetWidth + gap;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const handleScroll = () => {
      const step = getCardStep();
      if (step > 0) {
        const idx = Math.round(track.scrollLeft / step);
        setActiveIndex(Math.min(EXPERIENCE_ITEMS.length - 1, Math.max(0, idx)));
      }
    };
    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollByDirection = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = getCardStep();
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (dir === 1 && track.scrollLeft >= maxScroll - 12) {
      track.scrollTo({ left: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    } else if (dir === -1 && track.scrollLeft <= 12) {
      track.scrollTo({ left: maxScroll, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    } else {
      track.scrollBy({ left: dir * step, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const step = getCardStep();
    track.scrollTo({
      left: index * step,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section id="experiencias" className="pt-10 sm:pt-14 pb-8 bg-white dark:bg-puerto-purple transition-colors duration-300">
      <div className="mx-auto max-w-[1280px] xl:max-w-[1340px] px-4 sm:px-8">
        {/* Two-Tone Centered Heading */}
        <motion.h2
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center font-display text-[28px] sm:text-[38px] leading-[1.04] mb-8 sm:mb-11"
        >
          <span className="block text-puerto-purple-title dark:text-white">Descubrí nuestras</span>
          <span className="block text-puerto-magenta-title dark:text-puerto-yellow">experiencias</span>
        </motion.h2>

        {/* DESKTOP: Static 4-Column Grid with Holo Card Effect */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-6">
          {EXPERIENCE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <HoloCard
                key={item.id}
                onClick={() =>
                  item.targetPage ? onNavigate(item.targetPage) : onOpenModal(item.modal ?? null)
                }
                className="group bg-puerto-lavender dark:bg-puerto-purple-card dark:border dark:border-white/15 rounded-[22px] flex flex-col text-center hover:shadow-[0_14px_30px_rgba(94,30,116,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
              >
                <div className="w-full h-[225px] overflow-hidden rounded-[22px]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="-mt-8 mx-auto w-[64px] h-[64px] rounded-full bg-white flex items-center justify-center shadow-[0_4px_12px_rgba(94,30,116,0.12)] relative z-10 group-hover:scale-110 transition-transform">
                  <Icon />
                </div>

                <div className="pt-4 pb-7 px-4 flex-1 w-full flex flex-col items-center justify-center">
                  <span className="font-display text-puerto-purple dark:text-white text-[23px] leading-[1.05]">
                    {item.lines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </div>
              </HoloCard>
            );
          })}
        </div>

        {/* MOBILE & TABLET ONLY: Swipeable Carousel with Left & Right Arrows */}
        <div className="lg:hidden">
          <div className="relative flex items-center">
            <button
              type="button"
              onClick={() => scrollByDirection(-1)}
              aria-label="Experiencia anterior"
              className="absolute -left-1 z-20 w-10 h-10 rounded-full bg-white dark:bg-puerto-purple-deep text-puerto-purple dark:text-puerto-yellow border border-puerto-purple/15 dark:border-white/25 shadow-lg flex items-center justify-center hover:bg-puerto-magenta hover:text-white transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
            </button>

            <div
              ref={trackRef}
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              className="w-full flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth px-8 py-2 [&::-webkit-scrollbar]:hidden"
            >
              {EXPERIENCE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <HoloCard
                    key={item.id}
                    dataAttr
                    onClick={() =>
                  item.targetPage ? onNavigate(item.targetPage) : onOpenModal(item.modal ?? null)
                }
                    className="snap-center shrink-0 w-[84%] sm:w-[48%] group bg-puerto-lavender dark:bg-puerto-purple-card dark:border dark:border-white/15 rounded-[22px] flex flex-col text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
                  >
                    <div className="w-full h-[210px] overflow-hidden rounded-[22px]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="-mt-8 mx-auto w-[62px] h-[62px] rounded-full bg-white flex items-center justify-center shadow-[0_4px_12px_rgba(94,30,116,0.12)] relative z-10">
                      <Icon />
                    </div>

                    <div className="pt-4 pb-6 px-4 flex-1 w-full flex flex-col items-center justify-center">
                      <span className="font-display text-puerto-purple dark:text-white text-[22px] leading-[1.05]">
                        {item.lines.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </span>
                    </div>
                  </HoloCard>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollByDirection(1)}
              aria-label="Siguiente experiencia"
              className="absolute -right-1 z-20 w-10 h-10 rounded-full bg-white dark:bg-puerto-purple-deep text-puerto-purple dark:text-puerto-yellow border border-puerto-purple/15 dark:border-white/25 shadow-lg flex items-center justify-center hover:bg-puerto-magenta hover:text-white transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>

          <div
            className="mt-4 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Paginación de experiencias"
          >
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Ir a ${item.lines.join(' ')}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-puerto-magenta dark:bg-puerto-yellow'
                      : 'w-2.5 bg-puerto-purple/25 dark:bg-white/30 hover:bg-puerto-purple/50'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
