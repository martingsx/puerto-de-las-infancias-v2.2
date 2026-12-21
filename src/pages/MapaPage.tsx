import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  ExternalLink,
  Film,
  Info,
  MapPin,
  Minus,
  Move,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import mapIllustrated from '../assets/map-illustrated.jpg';
import mascotWave from '../assets/personajes-iconos/image 490.png';
import yellowPinIcon from '../assets/personajes-iconos/Vector2.png';
import { MAP_PINS, MAP_REFERENCES } from '../data/mapData';
import type {
  ActiveModalType,
  MapPinCategory,
  MapPinData,
  NavigateOptions,
  PageId,
} from '../types';

type FilterValue = 'todos' | MapPinCategory;

interface MapaPageProps {
  initialPinId?: string | null;
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

const FILTER_TABS: { id: FilterValue; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'juegos', label: 'Juegos y Atracciones' },
  { id: 'servicios', label: 'Servicios y Cine 4D' },
  { id: 'gastronomia', label: 'Gastronomía' },
];

function YellowStarIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path
        d="M14.3 3.4C15 1.8 17 1.8 17.7 3.4L20.3 9C20.6 9.6 21.2 10 21.8 10.1L27.9 10.9C29.7 11.1 30.4 13.3 29.1 14.5L24.6 18.7C24.1 19.2 23.9 19.8 24 20.5L25.2 26.5C25.5 28.3 23.7 29.6 22.1 28.7L16.8 25.8C16.3 25.5 15.7 25.5 15.2 25.8L9.9 28.7C8.3 29.6 6.5 28.3 6.8 26.5L8 20.5C8.1 19.8 7.9 19.2 7.4 18.7L2.9 14.5C1.6 13.3 2.3 11.1 4.1 10.9L10.2 10.1C10.8 10 11.4 9.6 11.7 9L14.3 3.4Z"
        fill="#FABB0B"
      />
    </svg>
  );
}

function getCategoryColorClasses(category: MapPinCategory) {
  if (category === 'juegos') {
    return {
      pin: 'bg-puerto-magenta text-white',
      dot: 'bg-puerto-magenta',
      badge: 'bg-puerto-magenta/12 text-puerto-magenta dark:bg-puerto-magenta/30 dark:text-white',
    };
  }
  if (category === 'gastronomia') {
    return {
      pin: 'bg-puerto-coral text-white',
      dot: 'bg-puerto-coral',
      badge: 'bg-puerto-coral/15 text-puerto-coral dark:bg-puerto-coral/30 dark:text-white',
    };
  }
  return {
    pin: 'bg-puerto-purple text-white',
    dot: 'bg-puerto-sky',
    badge: 'bg-puerto-sky/15 text-puerto-sky dark:bg-puerto-sky/25 dark:text-white',
  };
}

function getModalForPin(pinId: string): ActiveModalType {
  if (pinId === 'carrusel') return 'carrusel';
  if (pinId === 'tierra-dinosaurios') return 'dinosaurios';
  if (pinId === 'patio-comidas') return 'comidas';
  if (pinId.startsWith('juegos-infantiles')) return 'juegos';
  return null;
}

export function MapaPage({ initialPinId, onNavigate, onOpenModal }: MapaPageProps) {
  const shouldReduceMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterValue>('todos');
  const [selectedPin, setSelectedPin] = useState<MapPinData | null>(() => {
    if (initialPinId) {
      return MAP_PINS.find((p) => p.id === initialPinId) ?? MAP_PINS[0];
    }
    return MAP_PINS[0];
  });
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const mapStageRef = useRef<HTMLDivElement>(null);
  const pointerState = useRef({
    dragging: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const pinNumberMap = useMemo(() => {
    const record: Record<string, number> = {};
    MAP_PINS.forEach((p, idx) => {
      record[p.id] = idx + 1;
    });
    return record;
  }, []);

  const categoryCounts = useMemo(() => {
    return {
      todos: MAP_PINS.length,
      juegos: MAP_PINS.filter((p) => p.category === 'juegos').length,
      servicios: MAP_PINS.filter((p) => p.category === 'servicios').length,
      gastronomia: MAP_PINS.filter((p) => p.category === 'gastronomia').length,
    };
  }, []);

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

  const handleSelectFromDirectory = (pin: MapPinData) => {
    setSelectedPin(pin);
    if (window.innerWidth < 1024) {
      mapStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const focusReference = (category: MapPinCategory, label: string) => {
    setActiveFilter(category);
    const matchingPin =
      MAP_PINS.find((p) => p.name.toLowerCase().includes(label.toLowerCase().split(' ')[0])) ||
      MAP_PINS.find((p) => p.category === category) ||
      null;
    setSelectedPin(matchingPin);
    mapStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <div className="bg-white dark:bg-puerto-purple bg-carnival-dots transition-colors duration-300 pb-16">
      {/* SVG ClipPath for Signature Organic S-Wave Banner */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="mapa-banner-wave" clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 1,0 L 1,0.975 C 0.92,0.91 0.83,0.833 0.74,0.833 C 0.61,0.833 0.50,1 0.33,1 C 0.18,1 0.08,0.935 0,0.862 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* TOP MAGENTA BRAND HEADER WITH YELLOW PIN & WAVING CAPYBARA */}
      <section
        style={{ clipPath: 'url(#mapa-banner-wave)' }}
        className="relative z-20 bg-[#D6128A] text-white h-[205px] sm:h-[265px] lg:h-[300px] overflow-hidden"
      >
        <div className="mx-auto max-w-[1320px] h-full px-4 sm:px-6 lg:px-8 relative flex items-center justify-between">
          <div className="flex items-center gap-3.5 sm:gap-6 z-10 pb-5 sm:pb-7">
            <img
              src={yellowPinIcon}
              alt=""
              aria-hidden="true"
              className="w-11 sm:w-16 lg:w-[70px] h-auto shrink-0 drop-shadow-[-2px_3px_0px_#FFF3A6]"
            />
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-xs font-semibold mb-2">
                <Compass className="w-3.5 h-3.5 text-puerto-yellow" />
                8 zonas interactivas
              </span>
              <h1 className="font-display text-white text-[34px] sm:text-[52px] lg:text-[62px] leading-[0.94] drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
                Mapa del Parque
              </h1>
              <p className="mt-1.5 sm:mt-2.5 font-sans font-medium text-white/95 text-[13px] sm:text-[16.5px] max-w-[260px] sm:max-w-[420px] leading-[1.35]">
                Ubicá al instante El Gran Carrusel, Tierra de Dinosaurios, Cine 4D, juegos y servicios.
              </p>
            </div>
          </div>

          <div className="h-full flex items-start justify-end shrink-0 pointer-events-none select-none">
            <img
              src={mascotWave}
              alt="Carpincho saludando en el Mapa del Parque"
              className="h-[103%] w-auto max-w-none object-contain object-top"
            />
          </div>
        </div>
      </section>

      {/* MAIN INTERACTIVE MAP EXPLORER */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Top Filter & Search Control Bar */}
        <div className="rounded-[24px] bg-white dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 shadow-[0_8px_28px_rgba(94,30,116,0.07)] p-3.5 sm:p-4 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md flex items-center bg-puerto-blush/75 dark:bg-puerto-purple rounded-full border border-puerto-purple/10 dark:border-white/20 px-4 py-2.5">
            <Search className="w-4 h-4 text-puerto-purple dark:text-puerto-yellow shrink-0 mr-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar atracción, juego o servicio..."
              aria-label="Buscar atracción en el mapa"
              className="w-full bg-transparent text-sm text-[#1E1E1E] dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/55 focus:outline-none"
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

          {/* Category Filter Chips with Live Counts */}
          <div
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            className="flex items-center gap-2 overflow-x-auto pb-0.5 sm:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.id;
              const count = categoryCounts[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13.5px] font-semibold transition-all ${
                    active
                      ? 'bg-puerto-magenta text-white shadow-sm'
                      : 'bg-gray-50 dark:bg-puerto-purple text-[#2A2A2A] dark:text-white/85 border border-gray-200/80 dark:border-white/15 hover:border-puerto-magenta'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[11px] font-bold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-puerto-lavender dark:bg-white/10 text-puerto-purple dark:text-puerto-yellow'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SPLIT VIEW: INTERACTIVE MAP CANVAS (8 cols) + SYNCED DIRECTORY (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT / MAIN: Interactive Illustrated Map Stage */}
          <div ref={mapStageRef} className="lg:col-span-8 space-y-4">
            <div className="relative w-full h-[390px] sm:h-[520px] lg:h-[590px] rounded-[28px] overflow-hidden bg-[#C7E6B5] border-2 border-puerto-purple/10 dark:border-white/15 shadow-[0_14px_38px_rgba(43,10,56,0.12)]">
              {/* Top-Left Legend / Pan Status Pill */}
              <div className="absolute top-4 left-4 z-30 flex items-center gap-2 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/92 dark:bg-puerto-purple-deep/90 backdrop-blur-md text-xs font-semibold text-puerto-purple dark:text-white shadow-md border border-puerto-purple/10 dark:border-white/15">
                  {zoom > 1 ? (
                    <>
                      <Move className="w-3.5 h-3.5 text-puerto-magenta dark:text-puerto-yellow" />
                      <span>Arrastrá para explorar ({Math.round(zoom * 100)}%)</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-puerto-yellow" />
                      <span>Tocá cualquier punto numerado</span>
                    </>
                  )}
                </span>
              </div>

              {/* Top-Right Floating Zoom Controls */}
              <div className="absolute top-4 right-4 z-30 flex flex-col bg-white/95 dark:bg-puerto-purple-deep/95 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200 dark:border-white/20 overflow-hidden">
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
                  className="w-10 h-10 flex items-center justify-center text-[#1E1E1E] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10 disabled:opacity-35 transition-colors"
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

                  {/* Interactive Numbered & Color-Coded Pins */}
                  {filteredPins.map((pin) => {
                    const isSelected = selectedPin?.id === pin.id;
                    const colors = getCategoryColorClasses(pin.category);
                    const num = pinNumberMap[pin.id];

                    return (
                      <button
                        key={pin.id}
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={() => setSelectedPin(pin)}
                        aria-label={`Ver ${pin.name}`}
                        style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-full group focus-visible:outline-none ${
                          isSelected ? 'z-30' : 'z-20'
                        }`}
                      >
                        <span className="relative flex items-center justify-center">
                          {isSelected && (
                            <span className="animate-ping absolute inline-flex h-11 w-11 rounded-full bg-puerto-yellow opacity-75" />
                          )}
                          <span
                            className={`relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-white shadow-lg font-display text-sm sm:text-base transition-transform ${
                              isSelected
                                ? 'bg-puerto-yellow text-puerto-purple scale-125 ring-4 ring-puerto-purple/35'
                                : `${colors.pin} group-hover:scale-110`
                            }`}
                          >
                            {num}
                          </span>
                        </span>

                        <span
                          className={`mt-1 hidden sm:inline-block whitespace-nowrap px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-md transition-colors ${
                            isSelected
                              ? 'bg-puerto-purple text-puerto-yellow'
                              : 'bg-white/95 text-[#1E1E1E] group-hover:bg-puerto-purple group-hover:text-white'
                          }`}
                        >
                          {pin.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Floating Selected Pin Detail Card */}
              <AnimatePresence>
                {selectedPin && (
                  <motion.div
                    key={selectedPin.id}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-30 bg-white/96 dark:bg-puerto-purple-deep/95 backdrop-blur-md text-[#1E1E1E] dark:text-white rounded-2xl p-4 sm:p-5 shadow-2xl border border-puerto-purple/15 dark:border-white/20"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-full bg-puerto-yellow text-puerto-purple font-display text-sm flex items-center justify-center shrink-0">
                          {pinNumberMap[selectedPin.id]}
                        </span>
                        <div>
                          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow">
                            {selectedPin.highlight || selectedPin.categoryLabel}
                          </span>
                          <h3 className="font-display text-xl text-puerto-purple dark:text-white leading-tight">
                            {selectedPin.name}
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedPin(null)}
                        aria-label="Cerrar detalle del punto"
                        className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 dark:text-white/75"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="mt-2 text-xs sm:text-sm text-gray-700 dark:text-white/85 leading-relaxed">
                      {selectedPin.description}
                    </p>

                    {/* Contextual Action Buttons inside Map Popover */}
                    {selectedPin.id === 'cine-4d' && (
                      <div className="mt-3 pt-3 border-t border-gray-100 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => onNavigate('cine4d')}
                          className="inline-flex items-center gap-1.5 bg-puerto-magenta hover:bg-[#ef1794] text-white text-xs font-bold px-4 py-2 rounded-full transition-colors"
                        >
                          <Film className="w-3.5 h-3.5" />
                          <span>Ver Cartelera Cine 4D</span>
                        </button>
                      </div>
                    )}

                    {getModalForPin(selectedPin.id) && (
                      <div className="mt-3 pt-3 border-t border-gray-100 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => onOpenModal(getModalForPin(selectedPin.id))}
                          className="inline-flex items-center gap-1.5 bg-puerto-lavender dark:bg-white/15 hover:bg-puerto-yellow text-puerto-purple dark:text-white hover:text-[#1E1E1E] text-xs font-bold px-4 py-2 rounded-full transition-colors"
                        >
                          <Info className="w-3.5 h-3.5" />
                          <span>Ver fotos y detalles</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Synced Park Directory Panel */}
          <aside className="lg:col-span-4 rounded-[28px] bg-white dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 shadow-[0_10px_30px_rgba(94,30,116,0.07)] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-100 dark:border-white/10">
              <div>
                <h2 className="font-display text-puerto-purple dark:text-white text-xl">
                  Puntos del Parque
                </h2>
                <p className="text-xs text-gray-500 dark:text-white/70">
                  Seleccioná un sector para destacarlo
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-puerto-lavender dark:bg-puerto-purple text-puerto-purple dark:text-puerto-yellow text-xs font-bold">
                {filteredPins.length} {filteredPins.length === 1 ? 'lugar' : 'lugares'}
              </span>
            </div>

            {filteredPins.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <p className="text-sm font-semibold text-gray-600 dark:text-white/80">
                  No encontramos sectores con ese filtro.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('todos');
                  }}
                  className="text-xs font-bold text-puerto-magenta dark:text-puerto-yellow underline"
                >
                  Mostrar todos los puntos
                </button>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[490px] overflow-y-auto pr-1">
                {filteredPins.map((pin) => {
                  const isSelected = selectedPin?.id === pin.id;
                  const colors = getCategoryColorClasses(pin.category);
                  const num = pinNumberMap[pin.id];

                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => handleSelectFromDirectory(pin)}
                      className={`w-full text-left rounded-2xl p-3.5 border transition-all flex items-start gap-3 ${
                        isSelected
                          ? 'bg-puerto-lavender dark:bg-puerto-purple-deep border-puerto-magenta dark:border-puerto-yellow shadow-sm'
                          : 'bg-gray-50/70 dark:bg-puerto-purple/50 border-transparent hover:bg-puerto-blush dark:hover:bg-puerto-purple'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full font-display text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected ? 'bg-puerto-yellow text-puerto-purple' : colors.pin
                        }`}
                      >
                        {num}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-base text-puerto-purple dark:text-white leading-tight truncate">
                            {pin.name}
                          </span>
                          {pin.highlight && (
                            <span className="shrink-0 px-2 py-0.5 rounded-full bg-puerto-yellow/25 text-puerto-purple dark:text-puerto-yellow text-[10px] font-bold">
                              {pin.highlight}
                            </span>
                          )}
                        </div>
                        <span className={`inline-block mt-1 px-2 py-0.5 rounded-md text-[10.5px] font-semibold ${colors.badge}`}>
                          {pin.categoryLabel}
                        </span>
                        <p className="mt-1.5 text-xs text-gray-600 dark:text-white/75 line-clamp-2 leading-relaxed">
                          {pin.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </aside>
        </div>

        {/* BOTTOM ROW: QUICK REFERENCES + ASSISTANCE & GOOGLE MAPS CARD */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Quick References Card */}
          <div className="lg:col-span-7 bg-white dark:bg-puerto-purple-card rounded-[24px] shadow-[0_6px_24px_rgba(30,27,36,0.06)] border border-puerto-purple/10 dark:border-white/15 p-6">
            <h2 className="font-display text-puerto-magenta dark:text-puerto-yellow text-[22px] mb-4">
              Referencias Rápidas
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MAP_REFERENCES.map((refItem) => (
                <button
                  key={refItem.id}
                  type="button"
                  onClick={() => focusReference(refItem.category, refItem.label)}
                  className="flex items-center gap-3 text-left p-2.5 rounded-xl bg-puerto-blush/60 dark:bg-puerto-purple/60 hover:bg-puerto-lavender dark:hover:bg-white/10 border border-transparent hover:border-puerto-purple/15 transition-all"
                >
                  <YellowStarIcon className="w-6 h-6" />
                  <span className="font-sans font-medium text-[#1E1E1E] dark:text-white text-sm sm:text-[15px]">
                    {refItem.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Assistance & Directions Banner */}
          <div className="lg:col-span-5 bg-puerto-lavender dark:bg-puerto-purple-deep border border-puerto-purple/10 dark:border-white/15 rounded-[24px] p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-start gap-4 z-10">
              <div className="w-12 h-12 rounded-2xl bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-puerto-purple flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-puerto-purple dark:text-white text-[22px] sm:text-[24px] leading-tight">
                  ¿Necesitás ayuda o indicaciones?
                </h3>
                <p className="mt-1.5 text-sm text-gray-700 dark:text-white/85 leading-relaxed">
                  Acercate a nuestro puesto de Informes en el Acceso Principal o abrí la ubicación
                  del parque en GPS.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 z-10">
              <a
                href="https://share.google/uU6c2liykMUqEMmpB"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition-colors shadow-sm"
              >
                <span>Cómo llegar en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <YellowStarIcon className="w-20 h-20 rotate-12 opacity-25 absolute -bottom-3 -right-3 pointer-events-none" />
          </div>
        </div>
      </section>
    </div>
  );
}
