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
import mapIllustrated from '../assets/Mapa.webp';
import mascotWave from '../assets/personajes-iconos/image 490.png';
import yellowPinIcon from '../assets/personajes-iconos/Vector2.png';
import { MapPinIcon } from '../components/MapPinIcon';
import { PARK_ADDRESS, PARK_MAPS_URL } from '../components/Navbar';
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
  { id: 'juegos', label: 'Atracciones y Juegos' },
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
      badge: 'bg-puerto-magenta/15 text-puerto-magenta dark:bg-puerto-magenta/30 dark:text-white',
      refIcon: 'bg-puerto-magenta text-white',
    };
  }
  if (category === 'gastronomia') {
    return {
      pin: 'bg-puerto-coral text-white',
      badge: 'bg-puerto-coral/15 text-puerto-coral dark:bg-puerto-coral/30 dark:text-white',
      refIcon: 'bg-puerto-coral text-white',
    };
  }
  return {
    pin: 'bg-puerto-purple text-white',
    badge: 'bg-puerto-sky/15 text-puerto-sky dark:bg-puerto-sky/25 dark:text-white',
    refIcon: 'bg-puerto-purple text-white',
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
      return MAP_PINS.find((p) => p.id === initialPinId) ?? null;
    }
    return null;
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
    setSelectedPin((prev) => (prev?.id === pin.id ? null : pin));
    if (window.innerWidth < 1024) {
      mapStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const focusReference = (category: MapPinCategory, iconType: MapPinData['iconType']) => {
    setActiveFilter(category);
    const matchingPin =
      MAP_PINS.find((p) => p.iconType === iconType && p.category === category) ||
      MAP_PINS.find((p) => p.category === category) ||
      null;
    setSelectedPin(matchingPin);
    mapStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <div className="bg-white dark:bg-puerto-purple bg-carnival-dots transition-colors duration-300 pb-14">
      {/* TOP MAGENTA BRAND HEADER */}
      <section
        data-dark-bg="true"
        className="relative bg-[#D6128A] text-white overflow-hidden"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20 relative flex items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3 sm:gap-5 z-10 max-w-[68%] sm:max-w-xl">
            <img
              src={yellowPinIcon}
              alt=""
              aria-hidden="true"
              className="w-10 sm:w-14 lg:w-[66px] h-auto shrink-0 mt-1 sm:mt-0 drop-shadow-[-2px_3px_0px_#FFF3A6]"
            />
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-[11px] sm:text-xs font-semibold mb-1.5">
                <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-puerto-yellow" />
                {MAP_PINS.length} zonas interactivas
              </span>
              <h1 className="font-display text-white text-[30px] sm:text-[48px] lg:text-[58px] leading-[0.96] drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
                Mapa del Parque
              </h1>
              <p className="mt-2 font-sans font-medium text-white/95 text-xs sm:text-[15.5px] lg:text-[16.5px] leading-[1.4]">
                Ubicá al instante El Gran Carrusel, Tierra de Dinosaurios, Cine 4D, juegos, baños,
                parking y camping.
              </p>
            </div>
          </div>

          <div className="absolute right-1 sm:right-6 lg:right-10 bottom-0 h-[92%] sm:h-[96%] flex items-end justify-end pointer-events-none select-none">
            <div className="relative h-full flex items-end">
              {/* Crisp unclipped rounded golden spark rays replacing the PNG's flat-cut top edge */}
              <svg
                viewBox="0 0 120 38"
                fill="none"
                aria-hidden="true"
                className="absolute top-1.5 sm:top-2 left-1/2 -translate-x-1/2 w-[42%] h-auto z-10"
              >
                <path d="M18 32 L10 14 C8 10 13 7 16 11 L26 29 C28 33 20 36 18 32 Z" fill="#FABB0B" />
                <path d="M44 27 L41 7 C40 3 47 2 48 6 L52 26 C53 30 45 31 44 27 Z" fill="#FABB0B" />
                <path d="M70 27 L74 7 C75 3 82 4 81 8 L77 28 C76 32 69 31 70 27 Z" fill="#FABB0B" />
                <path d="M94 31 L104 13 C106 9 112 12 110 16 L101 33 C99 37 92 35 94 31 Z" fill="#FABB0B" />
              </svg>
              <img
                src={mascotWave}
                alt="Carpincho saludando en el Mapa del Parque"
                style={{ clipPath: 'inset(15% 0 0 0)' }}
                className="h-full w-auto object-contain object-bottom"
              />
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute -bottom-[1px] left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-20"
        >
          <svg
            viewBox="0 0 1440 58"
            className="w-full h-[24px] sm:h-[36px] lg:h-[46px]"
            preserveAspectRatio="none"
          >
            <path
              d="M0,18 C220,54 480,56 760,26 C1030,-2 1260,16 1440,42 L1440,58 L0,58 Z"
              className="fill-white dark:fill-puerto-purple transition-colors duration-300"
            />
          </svg>
        </div>
      </section>

      {/* MAIN INTERACTIVE MAP EXPLORER */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        {/* Top Filter & Search Control Bar */}
        <div className="rounded-[22px] bg-white dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 shadow-[0_8px_28px_rgba(94,30,116,0.07)] p-3 sm:p-4 mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md flex items-center bg-puerto-blush dark:bg-puerto-purple rounded-full border border-puerto-purple/10 dark:border-white/20 px-4 py-2">
            <Search className="w-4 h-4 text-puerto-purple dark:text-puerto-yellow shrink-0 mr-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar atracción, baños, parking..."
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
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all ${
                    active
                      ? 'bg-puerto-magenta text-white shadow-sm'
                      : 'bg-gray-50 dark:bg-puerto-purple text-[#2A2A2A] dark:text-white/85 border border-gray-200/80 dark:border-white/15 hover:border-puerto-magenta'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 rounded-full text-[10.5px] font-bold ${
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div ref={mapStageRef} className="lg:col-span-8">
            <div className="rounded-[26px] overflow-hidden bg-white dark:bg-puerto-purple-card border-2 border-puerto-purple/10 dark:border-white/15 shadow-[0_14px_38px_rgba(43,10,56,0.12)]">
              {/* Exact 4:3 aspect-ratio map stage so pin coordinates never shift across devices */}
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#91C854]">
                {/* Top-Left Hint Pill */}
                <div className="absolute top-3 left-3 z-30 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-puerto-purple-deep text-[11px] font-semibold text-puerto-purple dark:text-white shadow-md border border-puerto-purple/10 dark:border-white/20">
                    {zoom > 1 ? (
                      <>
                        <Move className="w-3 h-3 text-puerto-magenta dark:text-puerto-yellow" />
                        <span>Arrastrá ({Math.round(zoom * 100)}%)</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3 text-puerto-yellow" />
                        <span>Tocá cualquier ícono para ver info</span>
                      </>
                    )}
                  </span>
                </div>

                {/* Top-Right Zoom Controls */}
                <div className="absolute top-3 right-3 z-30 flex flex-col bg-white dark:bg-puerto-purple-deep rounded-xl shadow-lg border border-gray-200 dark:border-white/20 overflow-hidden">
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    aria-label="Acercar mapa"
                    className="w-9 h-9 flex items-center justify-center text-[#1E1E1E] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <div className="h-[1px] bg-gray-200 dark:bg-white/15" />
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoom <= 1}
                    aria-label="Alejar mapa"
                    className="w-9 h-9 flex items-center justify-center text-[#1E1E1E] dark:text-white hover:bg-puerto-lavender dark:hover:bg-white/10 disabled:opacity-35 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  {zoom > 1 && (
                    <>
                      <div className="h-[1px] bg-gray-200 dark:bg-white/15" />
                      <button
                        type="button"
                        onClick={handleReset}
                        aria-label="Restablecer zoom"
                        className="w-9 h-9 flex items-center justify-center text-puerto-magenta dark:text-puerto-yellow hover:bg-puerto-lavender dark:hover:bg-white/10 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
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
                      className="w-full h-full object-fill block"
                    />

                    {/* Custom Semantic Icon Pins — Scale inversely with zoom so pins shrink cleanly when zooming in */}
                    {filteredPins.map((pin) => {
                      const isSelected = selectedPin?.id === pin.id;
                      const colors = getCategoryColorClasses(pin.category);
                      const pinScale = zoom > 1 ? 1 / (zoom * 1.15) : 1;

                      return (
                        <button
                          key={pin.id}
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={() =>
                            setSelectedPin((prev) => (prev?.id === pin.id ? null : pin))
                          }
                          aria-label={`Ver ${pin.name}`}
                          style={{
                            left: `${pin.xPercent}%`,
                            top: `${pin.yPercent}%`,
                            transform: `translate(-50%, -50%) scale(${pinScale.toFixed(3)})`,
                          }}
                          className={`absolute origin-center transition-transform duration-200 group focus-visible:outline-none ${
                            isSelected ? 'z-30' : 'z-20'
                          }`}
                        >
                          <span className="relative flex items-center justify-center">
                            {isSelected && (
                              <span className="animate-ping absolute inline-flex h-10 w-10 rounded-full bg-puerto-yellow opacity-75" />
                            )}
                            <span
                              className={`relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-white shadow-lg transition-transform ${
                                isSelected
                                  ? 'bg-puerto-yellow text-puerto-purple scale-125 ring-4 ring-puerto-purple/35'
                                  : `${colors.pin} group-hover:scale-115`
                              }`}
                            >
                              <MapPinIcon type={pin.iconType} className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                            </span>
                          </span>

                          <span
                            className={`mt-1 hidden md:inline-block whitespace-nowrap px-2 py-0.5 rounded-full text-[10.5px] font-bold shadow-md transition-colors ${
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
              </div>

              {/* DOCKED SOLID SELECTED PIN PANEL — Never covers the map, 100% opaque */}
              <AnimatePresence initial={false}>
                {selectedPin && (
                  <motion.div
                    key={selectedPin.id}
                    initial={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden bg-white dark:bg-puerto-purple-deep border-t-2 border-puerto-purple/15 dark:border-white/20 text-[#1E1E1E] dark:text-white"
                  >
                    <div className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-full bg-puerto-yellow text-puerto-purple flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                          <MapPinIcon type={selectedPin.iconType} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-lg text-puerto-purple dark:text-white leading-tight">
                              {selectedPin.name}
                            </h3>
                            <span className="px-2 py-0.5 rounded-full bg-puerto-lavender dark:bg-puerto-purple text-[10.5px] font-bold text-puerto-magenta dark:text-puerto-yellow">
                              {selectedPin.highlight || selectedPin.categoryLabel}
                            </span>
                          </div>
                          <p className="mt-1 text-xs sm:text-[13px] text-[#2A2A2A] dark:text-white/90 leading-snug">
                            {selectedPin.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 shrink-0">
                        {selectedPin.id === 'cine-4d' && (
                          <button
                            type="button"
                            onClick={() => onNavigate('cine4d')}
                            className="inline-flex items-center gap-1.5 bg-puerto-magenta hover:bg-[#ef1794] text-white text-xs font-bold px-3.5 py-2 rounded-full transition-colors"
                          >
                            <Film className="w-3.5 h-3.5" />
                            <span>Cartelera 4D</span>
                          </button>
                        )}

                        {getModalForPin(selectedPin.id) && (
                          <button
                            type="button"
                            onClick={() => onOpenModal(getModalForPin(selectedPin.id))}
                            className="inline-flex items-center gap-1 bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] text-xs font-bold px-3.5 py-2 rounded-full transition-colors"
                          >
                            <Info className="w-3.5 h-3.5" />
                            <span>Detalles</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedPin(null)}
                          aria-label="Cerrar ubicación seleccionada"
                          className="w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 flex items-center justify-center text-gray-600 dark:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Synced Park Directory Panel */}
          <aside className="lg:col-span-4 rounded-[26px] bg-white dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 shadow-[0_10px_30px_rgba(94,30,116,0.07)] p-4">
            <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-gray-100 dark:border-white/10">
              <div>
                <h2 className="font-display text-puerto-purple dark:text-white text-lg sm:text-xl">
                  Puntos del Parque
                </h2>
                <p className="text-[11.5px] text-gray-500 dark:text-white/70">
                  Tocá un sector para ubicarlo en el mapa
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-puerto-lavender dark:bg-puerto-purple text-puerto-purple dark:text-puerto-yellow text-xs font-bold">
                {filteredPins.length}
              </span>
            </div>

            {filteredPins.length === 0 ? (
              <div className="py-8 text-center space-y-2">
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
              <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
                {filteredPins.map((pin) => {
                  const isSelected = selectedPin?.id === pin.id;
                  const colors = getCategoryColorClasses(pin.category);

                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => handleSelectFromDirectory(pin)}
                      className={`w-full text-left rounded-2xl p-3 border transition-all flex items-start gap-2.5 ${
                        isSelected
                          ? 'bg-puerto-lavender dark:bg-puerto-purple-deep border-puerto-magenta dark:border-puerto-yellow shadow-sm'
                          : 'bg-gray-50 dark:bg-puerto-purple/50 border-transparent hover:bg-puerto-blush dark:hover:bg-puerto-purple'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected ? 'bg-puerto-yellow text-puerto-purple' : colors.pin
                        }`}
                      >
                        <MapPinIcon type={pin.iconType} className="w-3.5 h-3.5" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-[15px] text-puerto-purple dark:text-white leading-tight truncate">
                            {pin.name}
                          </span>
                          {pin.highlight && (
                            <span className="shrink-0 px-2 py-0.5 rounded-full bg-puerto-yellow/25 text-puerto-purple dark:text-puerto-yellow text-[10px] font-bold">
                              {pin.highlight}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-gray-600 dark:text-white/75 line-clamp-1">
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

        {/* BOTTOM ROW: QUICK REFERENCES WITH ICON LEGEND + GOOGLE MAPS CARD */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-white dark:bg-puerto-purple-card rounded-[24px] shadow-[0_6px_24px_rgba(30,27,36,0.06)] border border-puerto-purple/10 dark:border-white/15 p-5">
            <h2 className="font-display text-puerto-magenta dark:text-puerto-yellow text-[20px] mb-3.5">
              Referencias del Mapa
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {MAP_REFERENCES.map((refItem) => {
                const colors = getCategoryColorClasses(refItem.category);
                return (
                  <button
                    key={refItem.id}
                    type="button"
                    onClick={() => focusReference(refItem.category, refItem.iconType)}
                    className="flex items-center gap-2.5 text-left p-2.5 rounded-xl bg-puerto-blush dark:bg-puerto-purple/60 hover:bg-puerto-lavender dark:hover:bg-white/10 border border-transparent hover:border-puerto-purple/15 transition-all"
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${colors.refIcon}`}
                    >
                      <MapPinIcon type={refItem.iconType} className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-sans font-medium text-[#1E1E1E] dark:text-white text-xs sm:text-[13px] leading-tight">
                      {refItem.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-puerto-lavender dark:bg-puerto-purple-deep border border-puerto-purple/10 dark:border-white/15 rounded-[24px] p-5 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-start gap-3.5 z-10">
              <div className="w-10 h-10 rounded-2xl bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-puerto-purple flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-puerto-purple dark:text-white text-xl leading-tight">
                  ¿Cómo llegar al Parque?
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#1E1E1E] dark:text-white">
                  {PARK_ADDRESS}
                </p>
                <p className="mt-0.5 text-xs text-gray-600 dark:text-white/80">
                  Puesto de Informes disponible en el Acceso Principal.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 z-10">
              <a
                href={PARK_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white text-xs font-bold px-4 py-2 rounded-full transition-colors shadow-sm"
              >
                <span>Abrir en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <YellowStarIcon className="w-16 h-16 rotate-12 opacity-25 absolute -bottom-2 -right-2 pointer-events-none" />
          </div>
        </div>
      </section>
    </div>
  );
}
