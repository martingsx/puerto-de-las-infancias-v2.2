import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Crown, Film, ShieldCheck, Utensils } from 'lucide-react';
import photoAtracciones from '../assets/El Gran Carrusel.webp';
import photoCine4d from '../assets/Cine 4D.webp';
import photoComidas from '../assets/Patio de Comidas.webp';
import photoJuegos from '../assets/Juegos Infantiles.webp';
import type { ActiveModalType, NavigateOptions, PageId } from '../types';

interface ExperiencesSectionProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

export function ExperiencesSection({ onNavigate, onOpenModal }: ExperiencesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const items = [
    {
      id: 'carrusel',
      tag: 'Récord Mundial · 3 Pisos',
      tagIcon: Crown,
      tagStyle: 'bg-puerto-yellow text-[#1E1E1E]',
      title: 'El Gran Carrusel',
      subtitle: 'Tres niveles iluminados, carrozas clásicas y música en la Plaza Central.',
      image: photoAtracciones,
      alt: 'Gran carrusel de tres niveles en Puerto de las Infancias',
      // Mobile: full-width hero tile (col-span-2). Desktop: tall left portrait (col-span-5 row-span-2)
      gridClass:
        'col-span-2 lg:col-span-5 lg:row-span-2 h-[225px] sm:h-[280px] lg:h-full',
      titleSize: 'text-[24px] sm:text-[30px] lg:text-[34px]',
      showSubtitleMobile: true,
      onClick: () => onOpenModal('carrusel'),
    },
    {
      id: 'cine4d',
      tag: 'Sala E-Motion',
      tagIcon: Film,
      tagStyle: 'bg-puerto-magenta text-white',
      title: 'Cine 4D',
      subtitle: 'Butacas sincronizadas, agua, viento, aromas y sonido envolvente 360°.',
      image: photoCine4d,
      alt: 'Marquesina de Cines del Puerto 4D',
      // Mobile: half-width square tile (col-span-1). Desktop: wide top-right tile (col-span-7)
      gridClass: 'col-span-1 lg:col-span-7 h-[190px] sm:h-[230px] lg:h-full',
      titleSize: 'text-[20px] sm:text-[26px] lg:text-[30px]',
      showSubtitleMobile: false,
      onClick: () => onNavigate('cine4d'),
    },
    {
      id: 'juegos',
      tag: 'Piso Blando',
      tagIcon: ShieldCheck,
      tagStyle: 'bg-puerto-green text-white',
      title: 'Juegos Infantiles',
      subtitle: 'Mangrullos multinivel, toboganes tubo y circuitos seguros.',
      image: photoJuegos,
      alt: 'Juegos infantiles coloridos y toboganes en el parque',
      // Mobile: half-width square tile (col-span-1). Desktop: bottom-middle tile (col-span-3)
      gridClass: 'col-span-1 lg:col-span-3 h-[190px] sm:h-[230px] lg:h-full',
      titleSize: 'text-[20px] sm:text-[24px] lg:text-[24px]',
      showSubtitleMobile: false,
      onClick: () => onOpenModal('juegos'),
    },
    {
      id: 'comidas',
      tag: 'Cubierto + Arcade',
      tagIcon: Utensils,
      tagStyle: 'bg-puerto-coral text-white',
      title: 'Patio de Comidas',
      subtitle: 'Meriendas, cafetería, comidas rápidas, mesas familiares y zona Arcade.',
      image: photoComidas,
      alt: 'Mesa del patio de comidas con merienda y lápices de colores',
      // Mobile: full-width landscape tile (col-span-2). Desktop: bottom-right tile (col-span-4)
      gridClass: 'col-span-2 lg:col-span-4 h-[175px] sm:h-[215px] lg:h-full',
      titleSize: 'text-[22px] sm:text-[26px] lg:text-[25px]',
      showSubtitleMobile: true,
      onClick: () => onOpenModal('comidas'),
    },
  ];

  return (
    <section
      id="experiencias"
      className="pt-10 sm:pt-16 pb-8 sm:pb-12 bg-white dark:bg-puerto-purple transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-xl mx-auto mb-7 sm:mb-11"
        >
          <h2 className="font-display text-[28px] sm:text-[42px] lg:text-[48px] leading-[1.02]">
            <span className="text-puerto-purple-title dark:text-white">Descubrí nuestras </span>
            <span className="text-puerto-magenta-title dark:text-puerto-yellow">experiencias</span>
          </h2>
          <p className="mt-2.5 text-xs sm:text-[15.5px] text-gray-600 dark:text-white/80 leading-relaxed">
            Cuatro propuestas pensadas para compartir en familia durante toda la tarde.
          </p>
        </motion.div>

        {/* FULL-BLEED PHOTOGRAPHIC BENTO MOSAIC (Mobile 2-col mosaic / Desktop 12-col editorial Bento) */}
        <div className="grid grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 gap-3 sm:gap-4 lg:gap-5 lg:h-[540px]">
          {items.map((item, idx) => {
            const TagIcon = item.tagIcon;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={item.onClick}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`group relative rounded-[22px] sm:rounded-[28px] overflow-hidden text-left shadow-[0_10px_28px_rgba(30,15,45,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-puerto-magenta ${item.gridClass}`}
              >
                {/* Full-Bleed Photograph */}
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Smooth Cinematic Bottom Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#180521]/90 via-[#180521]/30 to-black/5 transition-opacity duration-300 group-hover:from-[#180521]/95"
                />

                {/* Top-Left Minimal Badge */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10.5px] sm:text-xs font-bold shadow-md ${item.tagStyle}`}
                  >
                    <TagIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    <span>{item.tag}</span>
                  </span>
                </div>

                {/* Bottom Content & Corner Action Circle */}
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 lg:p-6 z-10 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3
                      className={`font-display text-white leading-[1.03] drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] ${item.titleSize}`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1 text-xs sm:text-[13.5px] text-white/85 leading-snug max-w-md line-clamp-2 ${
                        item.showSubtitleMobile ? 'block' : 'hidden sm:block'
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>

                  <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/95 group-hover:bg-puerto-yellow text-puerto-purple group-hover:text-[#1E1E1E] flex items-center justify-center shrink-0 shadow-md transition-all duration-300 group-hover:scale-110">
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.4} />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
