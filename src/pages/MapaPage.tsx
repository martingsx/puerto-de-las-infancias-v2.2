import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Minus, Plus, RotateCcw, Search, X } from 'lucide-react';
import mapIllustrated from '../assets/map-illustrated.jpg';
import mascotWave from '../assets/personajes-iconos/image 490.png';
import yellowPinIcon from '../assets/personajes-iconos/Vector2.png';
import { MAP_PINS, MAP_REFERENCES } from '../data/mapData';
import type { MapPinCategory, MapPinData } from '../types';

type FilterValue = 'todos' | MapPinCategory;

const FILTER_TABS: { id: FilterValue; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'juegos', label: 'Juegos' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'gastronomia', label: 'Gastronomía' },
];

function YellowStarIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path
        d="M14.3 3.4C15 1.8 17 1.8 17.7 3.4L20.3 9C20.6 9.6 21.2 10 21.8 10.1L27.9 10.9C29.7 11.1 30.4 13.3 29.1 14.5L24.6 18.7C24.1 19.2 23.9 19.8 24 20.5L25.2 26.5C25.5 28.3 23.7 29.6 22.1 28.7L16.8 25.8C16.3 25.5 15.7 25.5 15.2 25.8L9.9 28.7C8.3 29.6 6.5 28.3 6.8 26.5L8 20.5C8.1 19.8 7.9 19.2 7.4 18.7L2.9 14.5C1.6 13.3 2.3 11.1 4.1 10.9L10.2 10.1C10.8 10 11.4 9.6 11.7 9L14.3 3.4Z"
        fill="#FABC05"
      />
    </svg>
  );
}

export function MapaPage() {
  const shouldReduceMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterValue>('todos');
  const [selectedPin, setSelectedPin] = useState<MapPinData | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const filterTrackRef = useRef<HTMLDivElement>(null);
  const pointerState = useRef({
    dragging: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const filteredPins = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MAP_PINS.filter((pin) => {
      const matchesCategory = activeFilter === 'todos' || pin.category === activeFilter;
      const matchesSearch =
        !q ||
        pin.name.toLowerCase().includes(q) ||
        pin.categoryLabel.toLowerCase().includes(q) ||
        pin.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const clampPan = (x: number, y: number, nextZoom: number) => {
    const el = containerRef.current;
    if (!el || nextZoom <= 1) return { x: 0, y: 0 };
    const maxX = ((nextZoom - 1) * el.clientWidth) / 2;
    const maxY = ((nextZoom - 1) * el.clientHeight) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  };

  const handleZoomIn = () => {
    setZoom((prev) => {
      const next = Math.min(2.4, Number((prev + 0.35).toFixed(2)));
      setPan((p) => clampPan(p.x, p.y, next));
      return next;
    });
  };

  const handleZoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(1, Number((prev - 0.35).toFixed(2)));
      setPan((p) => clampPan(p.x, p.y, next));
      return next;
    });
  };

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerState.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerState.current.dragging) return;
    const dx = e.clientX - pointerState.current.startX;
    const dy = e.clientY - pointerState.current.startY;
    setPan(clampPan(pointerState.current.originX + dx, pointerState.current.originY + dy, zoom));
  };

  const handlePointerUp = () => {
    pointerState.current.dragging = false;
  };

  const scrollFilters = (dir: -1 | 1) => {
    filterTrackRef.current?.scrollBy({ left: dir * 140, behavior: 'smooth' });
  };

  const focusReference = (category: MapPinCategory, label: string) => {
    setActiveFilter(category);
    const matchingPin =
      MAP_PINS.find((p) => p.name.toLowerCase().includes(label.toLowerCase().split(' ')[0])) ||
      MAP_PINS.find((p) => p.category === category) ||
      null;
    setSelectedPin(matchingPin);
  };

  return (
    <div className="bg-white dark:bg-puerto-purple transition-colors duration-300">
      {/* SVG ClipPath matching the exact measured S-curve of Image 1 */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="mapa-banner-wave" clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 1,0 L 1,0.975 C 0.92,0.91 0.83,0.833 0.74,0.833 C 0.61,0.833 0.50,1 0.33,1 C 0.18,1 0.08,0.935 0,0.862 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* FULL-BLEED TOP MAGENTA BANNER + INTERACTIVE MAP */}
      <section className="relative">
        {/* Magenta Banner clipped cleanly along S-Wave — Capybara spans 100% height from top=0 into the curve */}
        <div
          style={{ clipPath: 'url(#mapa-banner-wave)' }}
          className="relative z-20 bg-[#D6128A] text-white h-[195px] sm:h-[265px] lg:h-[310px] overflow-hidden"
        >
          <div className="mx-auto max-w-[1160px] h-full px-4 sm:px-8 relative flex items-center justify-between">
            {/* Left Title + Yellow Pin */}
            <div className="flex items-center gap-3.5 sm:gap-6 z-10 pb-4 sm:pb-6">
              <img
                src={yellowPinIcon}
                alt=""
                aria-hidden="true"
                className="w-11 sm:w-16 lg:w-[72px] h-auto shrink-0 drop-shadow-[-2px_2px_0px_#FFF3A6]"
              />
              <div>
                <h1 className="font-display text-white -rotate-[2deg] origin-left text-[34px] sm:text-[54px] lg:text-[64px] leading-[0.93] drop-shadow-[0_4px_12px_rgba(0,0,0,0.38)]">
                  <span className="block">Mapa del</span>
                  <span className="block">Parque</span>
                </h1>
                <p className="mt-2 sm:mt-3 font-playful font-semibold text-white text-[13px] sm:text-[17px] lg:text-[18.5px] max-w-[240px] sm:max-w-[360px] leading-[1.22] drop-shadow-[0_2px_5px_rgba(0,0,0,0.38)]">
                  Encontrá fácilmente todas las atracciones y servicios.
                </p>
              </div>
            </div>

            {/* Right Full-Height Capybara (Top rays at top=0, bottom seamlessly curved by banner clipPath!) */}
            <div className="h-full flex items-start justify-end shrink-0 pointer-events-none select-none">
              <img
                src={mascotWave}
                alt="Carpincho saludando en el Mapa del Parque"
                className="h-[103%] w-auto max-w-none object-contain object-top"
              />
            </div>
          </div>
        </div>

        {/* FULL-BLEED INTERACTIVE MAP TUCKED DIRECTLY BEHIND THE S-WAVE CURVE */}
        <div className="relative z-10 -mt-[34px] sm:-mt-[48px] lg:-mt-[56px] w-full h-[390px] sm:h-[540px] lg:h-[640px] overflow-hidden bg-[#C7E6B5]">
          {/* Floating + / - / Reset Zoom Controls (Sibling to pan container so clicks ALWAYS fire!) */}
          <div className="absolute top-14 sm:top-20 right-4 sm:right-6 z-30 flex flex-col bg-white dark:bg-puerto-purple-deep rounded-2xl shadow-lg border border-gray-200 dark:border-white/25 overflow-hidden">
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Acercar mapa"
              className="w-10 h-10 flex items-center justify-center text-[#1E1E1E] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
            <div className="h-[1px] bg-gray-200 dark:bg-white/15" />
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              aria-label="Alejar mapa"
              className="w-10 h-10 flex items-center justify-center text-[#1E1E1E] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10 disabled:opacity-40 transition-colors"
            >
              <Minus className="w-5 h-5" />
            </button>
            {zoom > 1 && (
              <>
                <div className="h-[1px] bg-gray-200 dark:bg-white/15" />
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Restablecer zoom"
                  className="w-10 h-10 flex items-center justify-center text-puerto-magenta dark:text-puerto-yellow hover:bg-puerto-lavender dark:hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Interactive Pan/Drag Viewport */}
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ touchAction: zoom > 1 ? 'none' : 'pan-y' }}
            className={`w-full h-full select-none ${
              zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''
            }`}
          >
            <div
              className="w-full h-full relative transition-transform duration-200 ease-out origin-center"
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              }}
            >
              <img
                src={mapIllustrated}
                alt="Mapa ilustrado interactivo de Puerto de las Infancias"
                draggable={false}
                className="w-full h-full object-cover block"
              />

              {/* Pin-Ready Interactive Attraction Markers */}
              {filteredPins.map((pin) => {
                const isSelected = selectedPin?.id === pin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => setSelectedPin(isSelected ? null : pin)}
                    aria-label={`Ver ${pin.name}`}
                    style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-full group focus-visible:outline-none ${
                      isSelected ? 'z-30' : 'z-20'
                    }`}
                  >
                    <span
                      className={`flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-white shadow-lg transition-transform ${
                        isSelected
                          ? 'bg-puerto-yellow text-puerto-purple scale-125 ring-4 ring-puerto-magenta/40'
                          : pin.category === 'juegos'
                          ? 'bg-puerto-magenta text-white hover:scale-115'
                          : pin.category === 'gastronomia'
                          ? 'bg-puerto-coral text-white hover:scale-115'
                          : 'bg-puerto-purple text-white hover:scale-115'
                      }`}
                    >
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.4} />
                    </span>
                    <span
                      className={`mt-1 hidden sm:inline-block whitespace-nowrap px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-md ${
                        isSelected
                          ? 'bg-puerto-purple text-white'
                          : 'bg-white/95 text-[#1E1E1E]'
                      }`}
                    >
                      {pin.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Pin Popover */}
          <AnimatePresence>
            {selectedPin && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                className="absolute bottom-12 left-4 right-4 sm:right-auto sm:max-w-sm z-30 bg-white dark:bg-puerto-purple-card text-[#1E1E1E] dark:text-white rounded-2xl p-4 shadow-xl border border-gray-100 dark:border-white/20"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wide text-puerto-magenta dark:text-puerto-yellow">
                      {selectedPin.highlight || selectedPin.categoryLabel}
                    </span>
                    <h3 className="font-display text-xl text-puerto-purple dark:text-white leading-tight">
                      {selectedPin.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPin(null)}
                    aria-label="Cerrar detalle del pin"
                    className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-white/10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-700 dark:text-white/85 leading-relaxed">
                  {selectedPin.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* SEARCH BAR, HORIZONTAL CAROUSEL FILTERS, REFERENCIAS & HELP BANNER */}
      <section className="mx-auto max-w-[1160px] px-4 sm:px-8 pb-12">
        {/* Floating White Search Pill Overlapping Bottom Edge of Map */}
        <div className="relative z-30 -mt-6 mx-auto max-w-2xl">
          <div className="relative flex items-center bg-white dark:bg-puerto-purple-deep rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.12)] border border-gray-200 dark:border-white/25 px-5 py-3">
            <Search className="w-5 h-5 text-gray-400 dark:text-white/60 shrink-0 mr-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar atracción..."
              aria-label="Buscar atracción en el mapa"
              className="w-full bg-transparent text-sm sm:text-base text-[#1E1E1E] dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/60 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="p-1 rounded-full text-gray-400 hover:text-puerto-magenta"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Single-Row Scrollable Filter Carousel with Mobile Arrows */}
        <div className="mt-6 relative flex items-center justify-center">
          <button
            type="button"
            onClick={() => scrollFilters(-1)}
            aria-label="Deslizar filtros a la izquierda"
            className="sm:hidden shrink-0 w-8 h-8 rounded-full bg-white dark:bg-puerto-purple-deep border border-gray-200 dark:border-white/25 shadow-sm flex items-center justify-center text-puerto-purple dark:text-puerto-yellow mr-1.5"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={filterTrackRef}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            className="flex flex-nowrap items-center sm:justify-center gap-3 sm:gap-8 overflow-x-auto py-1 [&::-webkit-scrollbar]:hidden"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`shrink-0 whitespace-nowrap px-5 py-1.5 rounded-full text-sm sm:text-[15px] font-semibold transition-all ${
                    active
                      ? 'bg-puerto-magenta text-white shadow-sm'
                      : 'text-[#2A2A2A] dark:text-white/90 hover:text-puerto-magenta dark:hover:text-puerto-yellow'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollFilters(1)}
            aria-label="Deslizar filtros a la derecha"
            className="sm:hidden shrink-0 w-8 h-8 rounded-full bg-white dark:bg-puerto-purple-deep border border-gray-200 dark:border-white/25 shadow-sm flex items-center justify-center text-puerto-purple dark:text-puerto-yellow ml-1.5"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Referencias Card */}
        <div className="mt-6 bg-white dark:bg-puerto-purple-card rounded-[20px] shadow-[0_6px_24px_rgba(30,27,36,0.08)] border border-gray-200/80 dark:border-white/15 p-6 sm:p-8">
          <h2 className="font-display text-puerto-magenta dark:text-puerto-yellow text-[22px] sm:text-[26px] mb-5">
            Referencias
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {MAP_REFERENCES.map((refItem) => (
              <button
                key={refItem.id}
                type="button"
                onClick={() => focusReference(refItem.category, refItem.label)}
                className="flex items-center gap-3 text-left p-2 -m-2 rounded-xl hover:bg-puerto-lavender dark:hover:bg-white/10 transition-colors"
              >
                <YellowStarIcon className="w-7 h-7" />
                <span className="font-sans font-medium text-[#1E1E1E] dark:text-white text-[15px] sm:text-[16px]">
                  {refItem.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ¿Necesitás ayuda? Banner */}
        <div className="mt-8 bg-[#EAF8F7] dark:bg-puerto-purple-card dark:border dark:border-white/15 rounded-[22px] px-6 sm:px-8 py-6 flex items-center justify-between gap-4 relative overflow-hidden">
          <div className="flex items-center gap-4">
            <MapPin
              className="w-9 h-9 text-puerto-purple dark:text-puerto-yellow shrink-0"
              strokeWidth={2.5}
            />
            <div>
              <h3 className="font-display text-puerto-purple dark:text-white text-[22px] sm:text-[26px] leading-tight">
                ¿Necesitás ayuda?
              </h3>
              <p className="font-playful font-semibold text-[#1E1E1E] dark:text-white/90 text-sm sm:text-base mt-0.5">
                Acercate a nuestro equipo, ¡estamos para ayudarte!
              </p>
            </div>
          </div>

          <YellowStarIcon className="w-16 h-16 sm:w-20 sm:h-20 rotate-12 shrink-0 -mr-2" />
        </div>
      </section>
    </div>
  );
}
