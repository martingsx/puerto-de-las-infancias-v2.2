import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Wind,
  X,
} from 'lucide-react';
import posterPatrulla from '../assets/peliculas/Rectangle 1169.png';
import posterAvengers from '../assets/peliculas/Rectangle 1171.png';
import posterProjectX from '../assets/peliculas/Rectangle 1172.png';
import posterSpiderman from '../assets/peliculas/Rectangle 1173.png';
import posterBreakingBad from '../assets/peliculas/Rectangle 1174.png';
import mascotCinema from '../assets/personajes-iconos/image 489.png';
import clapperIcon from '../assets/personajes-iconos/Vector.png';
import { MovieDetailModal } from '../components/MovieDetailModal';
import { useParkData } from '../context/useParkData';
import type { CinemaMovie, MovieGenre, NavigateOptions, PageId } from '../types';

interface Cine4DPageProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

const POSTER_MAP: Record<CinemaMovie['posterKey'], string> = {
  patrulla: posterPatrulla,
  avengers: posterAvengers,
  projectx: posterProjectX,
  spiderman: posterSpiderman,
  breakingbad: posterBreakingBad,
};

const GENRE_FILTERS: (MovieGenre | 'Todos')[] = ['Todos', 'Aventura', 'Fantasía', 'Otros'];
const EFFECT_FILTERS = ['Todos', 'Agua + Viento', 'Movimiento 4D', 'Burbujas + Aromas'];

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

export function Cine4DPage({ onNavigate }: Cine4DPageProps) {
  const { parkData } = useParkData();
  const movies = parkData.movies;
  const shouldReduceMotion = useReducedMotion();
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [activeMovie, setActiveMovie] = useState<CinemaMovie | null>(null);
  const [preselectedTime, setPreselectedTime] = useState<string | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter & Sort states
  const [searchText, setSearchText] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<MovieGenre | 'Todos'>('Todos');
  const [timeFilter, setTimeFilter] = useState('Todos');
  const [effectFilter, setEffectFilter] = useState('Todos');
  const [accessFilter, setAccessFilter] = useState('Todas');
  const [sortBy, setSortBy] = useState<'cercano' | 'titulo' | 'duracion'>('cercano');

  const safeFeaturedIdx = featuredIdx < movies.length ? featuredIdx : 0;
  const featuredMovie = movies[safeFeaturedIdx];

  const getPoster = (movie: CinemaMovie) => movie.customPosterUrl || POSTER_MAP[movie.posterKey];

  const openMovieReservation = (movie: CinemaMovie, time?: string) => {
    setPreselectedTime(time ?? movie.showtimes[0] ?? null);
    setActiveMovie(movie);
  };

  const handlePrevFeatured = () => {
    setSlideDir(-1);
    setFeaturedIdx((prev) => (prev - 1 + movies.length) % movies.length);
  };

  const handleNextFeatured = () => {
    setSlideDir(1);
    setFeaturedIdx((prev) => (prev + 1) % movies.length);
  };

  const selectFeaturedIndex = (idx: number) => {
    if (idx === safeFeaturedIdx) return;
    setSlideDir(idx > safeFeaturedIdx ? 1 : -1);
    setFeaturedIdx(idx);
  };

  const extraFiltersCount =
    (timeFilter !== 'Todos' ? 1 : 0) +
    (effectFilter !== 'Todos' ? 1 : 0) +
    (accessFilter !== 'Todas' ? 1 : 0);

  const hasActiveFilters =
    searchText.trim() !== '' || selectedGenre !== 'Todos' || extraFiltersCount > 0;

  const resetAllFilters = () => {
    setSearchText('');
    setSelectedGenre('Todos');
    setTimeFilter('Todos');
    setEffectFilter('Todos');
    setAccessFilter('Todas');
    setSortBy('cercano');
  };

  const filteredMovies = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    const list = movies.filter((m) => {
      const matchSearch =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.genreLabel.toLowerCase().includes(q) ||
        m.synopsis.toLowerCase().includes(q);
      const matchGenre = selectedGenre === 'Todos' || m.genre === selectedGenre;
      const matchTime = timeFilter === 'Todos' || m.timeRange === timeFilter;
      const matchEffect = effectFilter === 'Todos' || m.effects === effectFilter;
      const matchAccess = accessFilter === 'Todas' || m.accessibility === accessFilter;
      return matchSearch && matchGenre && matchTime && matchEffect && matchAccess;
    });

    if (sortBy === 'titulo') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'duracion') {
      return [...list].sort((a, b) => a.durationMinutes - b.durationMinutes);
    }
    return list;
  }, [movies, searchText, selectedGenre, timeFilter, effectFilter, accessFilter, sortBy]);

  return (
    <div className="bg-white dark:bg-puerto-purple bg-carnival-dots transition-colors duration-300 pb-14">
      {/* TOP DEEP PURPLE BRAND BANNER — Fluid padding + bottom SVG wave so text never clips */}
      <section
        data-dark-bg="true"
        className="relative bg-[#50195D] dark:bg-puerto-purple-deep text-white overflow-hidden"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20 relative flex items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3 sm:gap-5 z-10 max-w-[66%] sm:max-w-xl">
            <img
              src={clapperIcon}
              alt=""
              aria-hidden="true"
              className="w-10 sm:w-14 lg:w-[68px] h-auto shrink-0 mt-1 sm:mt-0 drop-shadow-[-3px_3px_0px_#FFFFFF]"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-puerto-magenta text-white text-[11px] sm:text-xs font-bold">
                  <Wind className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  Sala E-Motion 4D
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('mapa', { pinId: 'cine-4d' })}
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-medium transition-colors"
                >
                  <MapPin className="w-3 h-3 text-puerto-yellow" />
                  <span>Ver sala en el mapa</span>
                </button>
              </div>

              <h1 className="font-display text-white text-[30px] sm:text-[48px] lg:text-[60px] leading-[0.96] drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
                Cines del Puerto 4D
              </h1>
              <p className="mt-2 font-sans font-medium text-white/95 text-xs sm:text-[15.5px] lg:text-[16.5px] leading-[1.4]">
                Butacas móviles, agua, viento y sonido 360°. Consultá las películas y horarios de
                hoy.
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
                src={mascotCinema}
                alt="Carpincho con anteojos 3D y pochoclos en Cine 4D"
                style={{ clipPath: 'inset(15% 0 0 0)' }}
                className="h-full w-auto object-contain object-bottom"
              />
            </div>
          </div>
        </div>

        {/* Clean Bottom Organic Wave Separator */}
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

      {/* COMPACT FEATURED CARTELERA SHOWCASE */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <YellowStarIcon className="w-6 h-6 sm:w-7 sm:h-7" />
            <div>
              <span className="block text-[10.5px] font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow">
                Funciones de Hoy · 14 a 20 hs
              </span>
              <h2 className="font-display text-[#1E1E1E] dark:text-white text-[22px] sm:text-[30px] leading-none">
                Cartelera Destacada
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrevFeatured}
              aria-label="Película anterior"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-puerto-purple-card border border-puerto-purple/15 dark:border-white/20 text-puerto-purple dark:text-white flex items-center justify-center hover:bg-puerto-magenta hover:text-white transition-colors shadow-sm"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <span className="text-xs font-bold text-gray-500 dark:text-white/75 min-w-[38px] text-center">
              {safeFeaturedIdx + 1}/{movies.length}
            </span>
            <button
              type="button"
              onClick={handleNextFeatured}
              aria-label="Siguiente película"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-puerto-purple-card border border-puerto-purple/15 dark:border-white/20 text-puerto-purple dark:text-white flex items-center justify-center hover:bg-puerto-magenta hover:text-white transition-colors shadow-sm"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Featured Card — Compact Horizontal Side-by-Side even on Mobile! */}
        <div className="overflow-hidden rounded-[22px] sm:rounded-[26px] shadow-[0_10px_30px_rgba(94,30,116,0.09)] border border-puerto-purple/10 dark:border-white/15 bg-puerto-lavender dark:bg-puerto-purple-card">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={featuredMovie.id}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: slideDir * 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: slideDir * -20 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-row items-stretch"
            >
              {/* Proportional Left Poster (116px on mobile, 210px tablet, 270px desktop) */}
              <div className="w-[116px] sm:w-[205px] lg:w-[270px] shrink-0 relative overflow-hidden bg-puerto-purple-deep">
                <img
                  src={getPoster(featuredMovie)}
                  alt={featuredMovie.title}
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 sm:px-2.5 py-0.5 rounded-full bg-[#2B0A38]/90 text-puerto-yellow text-[10px] sm:text-xs font-bold border border-white/15">
                  {featuredMovie.effects}
                </span>
              </div>

              {/* Compact Right Details */}
              <div className="flex-1 min-w-0 p-3.5 sm:p-6 lg:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-puerto-purple text-white dark:bg-puerto-yellow dark:text-[#1E1E1E] text-[10px] sm:text-xs font-bold">
                      {featuredMovie.rating}
                    </span>
                    <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-white dark:bg-white/10 text-puerto-magenta dark:text-white text-xs font-semibold border border-puerto-purple/10 dark:border-white/15">
                      {featuredMovie.genreLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10.5px] sm:text-xs font-semibold text-gray-600 dark:text-white/80">
                      <Clock className="w-3 h-3 text-puerto-magenta dark:text-puerto-yellow" />
                      {featuredMovie.duration}
                    </span>
                  </div>

                  <h3 className="font-display text-puerto-purple dark:text-white text-[18px] sm:text-[30px] lg:text-[38px] leading-[1.04]">
                    {featuredMovie.title}
                  </h3>

                  <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-[14.5px] text-gray-700 dark:text-white/90 leading-relaxed line-clamp-2 sm:line-clamp-3 max-w-2xl">
                    {featuredMovie.synopsis}
                  </p>

                  {/* Showtime Chips */}
                  <div className="mt-3 sm:mt-5">
                    <span className="hidden sm:block text-[11px] font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-2">
                      Horarios de funciones de hoy:
                    </span>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {featuredMovie.showtimes.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => openMovieReservation(featuredMovie, time)}
                          className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-white dark:bg-puerto-purple hover:bg-puerto-magenta dark:hover:bg-puerto-yellow text-puerto-purple dark:text-white hover:text-white dark:hover:text-[#1E1E1E] border border-puerto-purple/15 dark:border-white/20 text-[11px] sm:text-xs font-bold transition-all shadow-sm"
                        >
                          {time} hs
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 sm:mt-6 pt-3 sm:pt-4 border-t border-puerto-purple/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => openMovieReservation(featuredMovie)}
                    className="inline-flex items-center gap-1.5 sm:gap-2 bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5 rounded-full shadow-sm transition-transform hover:scale-[1.02]"
                  >
                    <Film className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-puerto-purple" />
                    <span>Ver ficha y horarios</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <span className="hidden md:inline-block text-xs font-semibold text-gray-600 dark:text-white/75">
                    {featuredMovie.accessibility}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Compact Horizontal 5-Poster Thumbnail Selector */}
        <div
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          className="mt-3.5 flex sm:grid sm:grid-cols-5 gap-2.5 sm:gap-3.5 overflow-x-auto py-1 [&::-webkit-scrollbar]:hidden"
        >
          {movies.map((movie, idx) => {
            const isSelected = idx === safeFeaturedIdx;
            return (
              <button
                key={movie.id}
                type="button"
                onClick={() => selectFeaturedIndex(idx)}
                aria-label={`Destacar ${movie.title}`}
                className={`shrink-0 w-[82px] sm:w-full group rounded-xl sm:rounded-2xl overflow-hidden text-left transition-all relative ${
                  isSelected
                    ? 'ring-2 sm:ring-4 ring-puerto-magenta dark:ring-puerto-yellow scale-[1.02] shadow-md'
                    : 'opacity-75 hover:opacity-100 shadow-sm'
                }`}
              >
                <img
                  src={getPoster(movie)}
                  alt={movie.title}
                  loading="lazy"
                  className="w-full h-[106px] sm:h-[150px] lg:h-[175px] object-cover object-top block"
                />
                <div className="hidden sm:block absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2">
                  <span className="block font-display text-white text-xs leading-tight truncate">
                    {movie.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* EXPLORADOR COMPACTO DE FUNCIONES */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-2">
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-puerto-magenta dark:text-puerto-yellow" />
            <h2 className="font-display text-[#1E1E1E] dark:text-white text-[21px] sm:text-[28px] leading-none">
              Todas las Funciones
            </h2>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1 text-xs font-bold text-puerto-magenta dark:text-puerto-yellow hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </div>

        {/* Compact Filter Bar (Advanced dropdowns collapsible on mobile so cards appear immediately!) */}
        <div className="bg-white dark:bg-puerto-purple-card rounded-[20px] shadow-[0_6px_22px_rgba(94,30,116,0.06)] border border-puerto-purple/10 dark:border-white/15 p-3.5 sm:p-5 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2 flex-1">
              <div className="relative flex-1 flex items-center bg-puerto-blush dark:bg-puerto-purple rounded-full border border-puerto-purple/10 dark:border-white/20 px-3.5 py-2">
                <Search className="w-4 h-4 text-puerto-purple dark:text-puerto-yellow mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Buscar película..."
                  aria-label="Buscar película por título"
                  className="w-full bg-transparent text-xs sm:text-sm text-[#1E1E1E] dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/55 focus:outline-none"
                />
                {searchText && (
                  <button
                    type="button"
                    onClick={() => setSearchText('')}
                    aria-label="Borrar texto"
                    className="p-0.5 text-gray-400 hover:text-puerto-magenta"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Mobile Collapsible Advanced Filters Trigger */}
              <button
                type="button"
                onClick={() => setShowMobileFilters((prev) => !prev)}
                aria-expanded={showMobileFilters}
                className="md:hidden shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-puerto-purple/15 dark:border-white/20 bg-puerto-lavender dark:bg-puerto-purple text-puerto-purple dark:text-puerto-yellow text-xs font-bold"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filtros{extraFiltersCount > 0 ? ` (${extraFiltersCount})` : ''}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    showMobileFilters ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {/* Horizontal Scrollable Genre Pills */}
            <div
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              className="flex flex-nowrap items-center gap-1.5 overflow-x-auto [&::-webkit-scrollbar]:hidden"
            >
              {GENRE_FILTERS.map((genre) => {
                const active = selectedGenre === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => setSelectedGenre(genre)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] shadow-sm'
                        : 'bg-gray-50 dark:bg-puerto-purple text-[#2A2A2A] dark:text-white border border-gray-200 dark:border-white/20 hover:border-puerto-magenta'
                    }`}
                  >
                    {genre === 'Todos' ? 'Todos' : genre}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dropdown Refinements — Always visible on md+, collapsible on mobile */}
          <div
            className={`${
              showMobileFilters ? 'grid' : 'hidden md:grid'
            } pt-2.5 border-t border-gray-100 dark:border-white/10 grid-cols-2 lg:grid-cols-4 gap-2.5`}
          >
            <div>
              <label className="block text-[10.5px] font-bold uppercase tracking-wider text-gray-500 dark:text-white/70 mb-1">
                Franja horaria
              </label>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-xs font-medium text-[#1E1E1E] dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                <option value="Todos">Todo el día</option>
                <option value="14:00 a 16:00 hs">14:00 a 16:00 hs</option>
                <option value="16:00 a 18:00 hs">16:00 a 18:00 hs</option>
                <option value="18:00 a 20:00 hs">18:00 a 20:00 hs</option>
              </select>
            </div>

            <div>
              <label className="block text-[10.5px] font-bold uppercase tracking-wider text-gray-500 dark:text-white/70 mb-1">
                Efectos 4D
              </label>
              <select
                value={effectFilter}
                onChange={(e) => setEffectFilter(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-xs font-medium text-[#1E1E1E] dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                {EFFECT_FILTERS.map((eff) => (
                  <option key={eff} value={eff}>
                    {eff === 'Todos' ? 'Todos' : eff}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10.5px] font-bold uppercase tracking-wider text-gray-500 dark:text-white/70 mb-1">
                Accesibilidad
              </label>
              <select
                value={accessFilter}
                onChange={(e) => setAccessFilter(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-xs font-medium text-[#1E1E1E] dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                <option value="Todas">Todas</option>
                <option value="Apto todo público">Apto todo público</option>
                <option value="Subtitulada">Subtitulada</option>
                <option value="Audio descriptivo">Audio descriptivo</option>
              </select>
            </div>

            <div>
              <label className="block text-[10.5px] font-bold uppercase tracking-wider text-gray-500 dark:text-white/70 mb-1">
                Ordenar por
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'cercano' | 'titulo' | 'duracion')}
                className="w-full rounded-xl border border-gray-200 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-xs font-medium text-[#1E1E1E] dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                <option value="cercano">Próxima función</option>
                <option value="titulo">Alfabético (A - Z)</option>
                <option value="duracion">Menor duración</option>
              </select>
            </div>
          </div>
        </div>

        {/* COMPACT HORIZONTAL MOVIE CARDS — Minimal vertical height on Mobile & Desktop */}
        {filteredMovies.length === 0 ? (
          <div className="mt-5 text-center py-10 px-4 rounded-[22px] bg-puerto-blush dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 space-y-2.5">
            <Film className="w-8 h-8 text-puerto-magenta dark:text-puerto-yellow mx-auto" />
            <p className="font-display text-lg text-puerto-purple dark:text-white">
              No encontramos funciones con esos filtros
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 bg-puerto-magenta text-white text-xs font-bold px-4 py-2 rounded-full"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restablecer cartelera</span>
            </button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {filteredMovies.map((movie) => (
              <article
                key={movie.id}
                className="group bg-white dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 rounded-[20px] p-3 sm:p-4 flex flex-row items-center gap-3.5 sm:gap-4 shadow-[0_4px_18px_rgba(94,30,116,0.06)] hover:shadow-[0_10px_26px_rgba(94,30,116,0.13)] transition-all"
              >
                {/* Compact Thumbnail Poster (76px on mobile, 96px on desktop — never full-width stacked!) */}
                <button
                  type="button"
                  onClick={() => openMovieReservation(movie)}
                  className="w-[76px] sm:w-[96px] aspect-[2/3] rounded-xl overflow-hidden shrink-0 shadow-sm relative"
                >
                  <img
                    src={getPoster(movie)}
                    alt={movie.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </button>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-puerto-lavender dark:bg-white/10 text-puerto-purple dark:text-puerto-yellow text-[10px] font-bold">
                      {movie.effects}
                    </span>
                    <span className="text-[11px] font-medium text-gray-500 dark:text-white/70 truncate">
                      {movie.duration}
                    </span>
                  </div>

                  <h3 className="font-display text-puerto-purple dark:text-white text-[17px] sm:text-xl leading-tight truncate">
                    {movie.title}
                  </h3>

                  <p className="text-[11px] sm:text-xs text-gray-500 dark:text-white/75 truncate">
                    {movie.rating} · {movie.genreLabel}
                  </p>

                  {/* Compact Clickable Showtimes */}
                  <div className="pt-1 flex flex-wrap items-center gap-1.5">
                    {movie.showtimes.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => openMovieReservation(movie, t)}
                        className="px-2.5 py-1 rounded-full bg-puerto-blush dark:bg-puerto-purple hover:bg-puerto-magenta dark:hover:bg-puerto-yellow text-puerto-purple dark:text-white hover:text-white dark:hover:text-[#1E1E1E] border border-puerto-purple/10 dark:border-white/15 text-[11px] font-bold transition-colors"
                      >
                        {t} hs
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Movie Detail & Perforated QR Boarding Pass Modal */}
      <MovieDetailModal
        key={activeMovie ? `${activeMovie.id}-${preselectedTime ?? ''}` : 'closed'}
        movie={activeMovie}
        initialTime={preselectedTime}
        posterSrc={activeMovie ? getPoster(activeMovie) : null}
        onClose={() => setActiveMovie(null)}
      />
    </div>
  );
}
