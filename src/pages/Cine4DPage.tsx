import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Ticket,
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
import { CINEMA_MOVIES } from '../data/cinemaData';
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

function YellowStarIcon({ className = 'w-7 h-7' }: { className?: string }) {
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
  const shouldReduceMotion = useReducedMotion();
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [activeMovie, setActiveMovie] = useState<CinemaMovie | null>(null);
  const [preselectedTime, setPreselectedTime] = useState<string | null>(null);

  // Filter & Sort states
  const [searchText, setSearchText] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<MovieGenre | 'Todos'>('Todos');
  const [timeFilter, setTimeFilter] = useState('Todos');
  const [effectFilter, setEffectFilter] = useState('Todos');
  const [accessFilter, setAccessFilter] = useState('Todas');
  const [sortBy, setSortBy] = useState<'cercano' | 'titulo' | 'duracion'>('cercano');

  const featuredMovie = CINEMA_MOVIES[featuredIdx];

  const openMovieReservation = (movie: CinemaMovie, time?: string) => {
    setPreselectedTime(time ?? movie.showtimes[0] ?? null);
    setActiveMovie(movie);
  };

  const handlePrevFeatured = () => {
    setSlideDir(-1);
    setFeaturedIdx((prev) => (prev - 1 + CINEMA_MOVIES.length) % CINEMA_MOVIES.length);
  };

  const handleNextFeatured = () => {
    setSlideDir(1);
    setFeaturedIdx((prev) => (prev + 1) % CINEMA_MOVIES.length);
  };

  const selectFeaturedIndex = (idx: number) => {
    if (idx === featuredIdx) return;
    setSlideDir(idx > featuredIdx ? 1 : -1);
    setFeaturedIdx(idx);
  };

  const hasActiveFilters =
    searchText.trim() !== '' ||
    selectedGenre !== 'Todos' ||
    timeFilter !== 'Todos' ||
    effectFilter !== 'Todos' ||
    accessFilter !== 'Todas';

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
    const list = CINEMA_MOVIES.filter((m) => {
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
  }, [searchText, selectedGenre, timeFilter, effectFilter, accessFilter, sortBy]);

  return (
    <div className="bg-white dark:bg-puerto-purple bg-carnival-dots transition-colors duration-300 pb-16">
      {/* SVG ClipPath for Signature S-Wave Banner */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="cine-banner-wave" clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 1,0 L 1,0.975 C 0.92,0.91 0.83,0.833 0.74,0.833 C 0.61,0.833 0.50,1 0.33,1 C 0.18,1 0.08,0.935 0,0.862 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* TOP DEEP PURPLE BRAND BANNER WITH CLAPPERBOARD & 3D CAPYBARA */}
      <section
        style={{ clipPath: 'url(#cine-banner-wave)' }}
        className="relative bg-[#50195D] dark:bg-puerto-purple-deep text-white h-[215px] sm:h-[275px] lg:h-[310px] overflow-hidden"
      >
        <div className="mx-auto max-w-[1320px] h-full px-4 sm:px-6 lg:px-8 relative flex items-center justify-between">
          <div className="flex items-center gap-3.5 sm:gap-6 z-10 pb-5 sm:pb-7">
            <img
              src={clapperIcon}
              alt=""
              aria-hidden="true"
              className="w-12 sm:w-16 lg:w-[74px] h-auto shrink-0 drop-shadow-[-3px_3px_0px_#FFFFFF]"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-puerto-magenta text-white text-xs font-bold">
                  <Wind className="w-3.5 h-3.5" />
                  Sala E-Motion 4D
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('mapa', { pinId: 'cine-4d' })}
                  className="hidden sm:inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-medium transition-colors"
                >
                  <MapPin className="w-3 h-3 text-puerto-yellow" />
                  <span>Ver sala en el mapa</span>
                </button>
              </div>

              <h1 className="font-display text-white text-[36px] sm:text-[54px] lg:text-[66px] leading-[0.94] drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
                Cines del Puerto 4D
              </h1>
              <p className="mt-1.5 sm:mt-2.5 font-sans font-medium text-white/95 text-[13px] sm:text-[16.5px] max-w-[260px] sm:max-w-[440px] leading-[1.35]">
                Butacas móviles, agua, viento, aromas y sonido 360°. Elegí tu función y obtené tu
                pase QR al instante.
              </p>
            </div>
          </div>

          <div className="h-full flex items-start justify-end shrink-0 pointer-events-none select-none">
            <img
              src={mascotCinema}
              alt="Carpincho con anteojos 3D y pochoclos en Cine 4D"
              className="h-[104%] w-auto max-w-none object-contain object-top"
            />
          </div>
        </div>
      </section>

      {/* FEATURED CARTELERA SHOWCASE */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2.5">
            <YellowStarIcon className="w-8 h-8" />
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow">
                Funciones de Hoy · 14:00 a 20:00 hs
              </span>
              <h2 className="font-display text-[#1E1E1E] dark:text-white text-[26px] sm:text-[34px] leading-none">
                Cartelera Destacada
              </h2>
            </div>
          </div>

          {/* Prev / Next Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevFeatured}
              aria-label="Película anterior"
              className="w-10 h-10 rounded-full bg-white dark:bg-puerto-purple-card border border-puerto-purple/15 dark:border-white/20 text-puerto-purple dark:text-white flex items-center justify-center hover:bg-puerto-magenta hover:text-white transition-colors shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-gray-500 dark:text-white/75 min-w-[44px] text-center">
              {featuredIdx + 1} / {CINEMA_MOVIES.length}
            </span>
            <button
              type="button"
              onClick={handleNextFeatured}
              aria-label="Siguiente película"
              className="w-10 h-10 rounded-full bg-white dark:bg-puerto-purple-card border border-puerto-purple/15 dark:border-white/20 text-puerto-purple dark:text-white flex items-center justify-center hover:bg-puerto-magenta hover:text-white transition-colors shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Featured Movie Hero Card */}
        <div className="overflow-hidden rounded-[28px] shadow-[0_14px_40px_rgba(94,30,116,0.1)] border border-puerto-purple/10 dark:border-white/15 bg-puerto-lavender dark:bg-puerto-purple-card">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={featuredMovie.id}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: slideDir * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: slideDir * -24 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 items-stretch"
            >
              {/* Left Poster */}
              <div className="md:col-span-4 lg:col-span-4 relative overflow-hidden bg-puerto-purple-deep max-h-[340px] md:max-h-none">
                <img
                  src={POSTER_MAP[featuredMovie.posterKey]}
                  alt={featuredMovie.title}
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2B0A38]/85 backdrop-blur-md text-puerto-yellow text-xs font-bold border border-white/15">
                  ✨ {featuredMovie.effects}
                </span>
              </div>

              {/* Right Movie Details & Interactive Showtimes */}
              <div className="md:col-span-8 lg:col-span-8 p-6 sm:p-8 lg:p-11 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-puerto-purple text-white dark:bg-puerto-yellow dark:text-[#1E1E1E] text-xs font-bold">
                      {featuredMovie.rating}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white dark:bg-white/10 text-puerto-magenta dark:text-white text-xs font-semibold border border-puerto-purple/10 dark:border-white/15">
                      {featuredMovie.genreLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 dark:text-white/80 ml-1">
                      <Clock className="w-3.5 h-3.5 text-puerto-magenta dark:text-puerto-yellow" />
                      {featuredMovie.duration}
                    </span>
                  </div>

                  <h3 className="font-display text-puerto-purple dark:text-white text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.02]">
                    {featuredMovie.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15.5px] text-gray-700 dark:text-white/90 leading-relaxed max-w-2xl">
                    {featuredMovie.synopsis}
                  </p>

                  {/* Direct Interactive Showtime Selector */}
                  <div className="mt-6">
                    <span className="block text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-2.5">
                      Tocá un horario para reservar tu pase QR:
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {featuredMovie.showtimes.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => openMovieReservation(featuredMovie, time)}
                          className="px-4 py-2 rounded-full bg-white dark:bg-puerto-purple hover:bg-puerto-magenta dark:hover:bg-puerto-yellow text-puerto-purple dark:text-white hover:text-white dark:hover:text-[#1E1E1E] border border-puerto-purple/15 dark:border-white/20 text-sm font-bold transition-all shadow-sm hover:scale-105"
                        >
                          {time} hs
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-puerto-purple/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => openMovieReservation(featuredMovie)}
                    className="inline-flex items-center gap-2.5 bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-sm sm:text-[15px] px-7 py-3.5 rounded-full shadow-[0_8px_22px_rgba(250,187,11,0.35)] transition-all hover:scale-[1.02]"
                  >
                    <Ticket className="w-4 h-4 text-puerto-purple" />
                    <span>Reservar pase digital</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-white/75">
                    <Sparkles className="w-4 h-4 text-puerto-magenta dark:text-puerto-yellow" />
                    Accesibilidad: {featuredMovie.accessibility}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* All 5 Movies Thumbnail Strip Selector */}
        <div
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          className="mt-5 flex sm:grid sm:grid-cols-5 gap-3 sm:gap-4 overflow-x-auto py-1.5 [&::-webkit-scrollbar]:hidden"
        >
          {CINEMA_MOVIES.map((movie, idx) => {
            const isSelected = idx === featuredIdx;
            return (
              <button
                key={movie.id}
                type="button"
                onClick={() => selectFeaturedIndex(idx)}
                aria-label={`Destacar ${movie.title}`}
                className={`shrink-0 w-[120px] sm:w-full group rounded-2xl overflow-hidden text-left transition-all relative ${
                  isSelected
                    ? 'ring-4 ring-puerto-magenta dark:ring-puerto-yellow scale-[1.02] shadow-lg'
                    : 'opacity-80 hover:opacity-100 hover:-translate-y-1 shadow-sm'
                }`}
              >
                <img
                  src={POSTER_MAP[movie.posterKey]}
                  alt={movie.title}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover block"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5">
                  <span className="block font-display text-white text-xs sm:text-sm leading-tight truncate">
                    {movie.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* EXPLORADOR Y FILTROS DE FUNCIONES */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="w-6 h-6 text-puerto-magenta dark:text-puerto-yellow" />
            <h2 className="font-display text-[#1E1E1E] dark:text-white text-[24px] sm:text-[32px] leading-none">
              Explorador de Funciones
            </h2>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-puerto-magenta dark:text-puerto-yellow hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </div>

        {/* Modern Filter Card */}
        <div className="bg-white dark:bg-puerto-purple-card rounded-[24px] shadow-[0_8px_28px_rgba(94,30,116,0.06)] border border-puerto-purple/10 dark:border-white/15 p-4 sm:p-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 flex items-center bg-puerto-blush/70 dark:bg-puerto-purple rounded-full border border-puerto-purple/10 dark:border-white/20 px-4 py-2.5">
              <Search className="w-4 h-4 text-puerto-purple dark:text-puerto-yellow mr-2.5 shrink-0" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Buscar película por título, género o trama..."
                aria-label="Buscar película por título"
                className="w-full bg-transparent text-sm text-[#1E1E1E] dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/55 focus:outline-none"
              />
              {searchText && (
                <button
                  type="button"
                  onClick={() => setSearchText('')}
                  aria-label="Borrar texto"
                  className="p-1 text-gray-400 hover:text-puerto-magenta"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Genre Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {GENRE_FILTERS.map((genre) => {
                const active = selectedGenre === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => setSelectedGenre(genre)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all ${
                      active
                        ? 'bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] shadow-sm'
                        : 'bg-gray-50 dark:bg-puerto-purple text-[#2A2A2A] dark:text-white border border-gray-200 dark:border-white/20 hover:border-puerto-magenta'
                    }`}
                  >
                    {genre === 'Todos' ? 'Todos los géneros' : genre}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sensory Effects Pills + Dropdown Refinements */}
          <div className="pt-3 border-t border-gray-100 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-white/70 mb-1.5">
                Franja horaria
              </label>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-xs sm:text-sm font-medium text-[#1E1E1E] dark:text-white px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                <option value="Todos">Todo el día (14 a 20 hs)</option>
                <option value="14:00 a 16:00 hs">14:00 a 16:00 hs</option>
                <option value="16:00 a 18:00 hs">16:00 a 18:00 hs</option>
                <option value="18:00 a 20:00 hs">18:00 a 20:00 hs</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-white/70 mb-1.5">
                Efectos de Sala 4D
              </label>
              <select
                value={effectFilter}
                onChange={(e) => setEffectFilter(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-xs sm:text-sm font-medium text-[#1E1E1E] dark:text-white px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                {EFFECT_FILTERS.map((eff) => (
                  <option key={eff} value={eff}>
                    {eff === 'Todos' ? 'Todos los efectos' : eff}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-white/70 mb-1.5">
                Público y Accesibilidad
              </label>
              <select
                value={accessFilter}
                onChange={(e) => setAccessFilter(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-xs sm:text-sm font-medium text-[#1E1E1E] dark:text-white px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                <option value="Todas">Todas las funciones</option>
                <option value="Apto todo público">Apto todo público</option>
                <option value="Subtitulada">Subtitulada</option>
                <option value="Audio descriptivo">Audio descriptivo</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-white/70 mb-1.5">
                Ordenar resultados
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'cercano' | 'titulo' | 'duracion')}
                className="w-full rounded-xl border border-gray-200 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-xs sm:text-sm font-medium text-[#1E1E1E] dark:text-white px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                <option value="cercano">Próxima función</option>
                <option value="titulo">Alfabético (A - Z)</option>
                <option value="duracion">Menor duración</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filtered Results Grid */}
        {filteredMovies.length === 0 ? (
          <div className="mt-6 text-center py-12 px-4 rounded-[24px] bg-puerto-blush dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 space-y-3">
            <Film className="w-10 h-10 text-puerto-magenta dark:text-puerto-yellow mx-auto" />
            <p className="font-display text-xl text-puerto-purple dark:text-white">
              No encontramos funciones con esos filtros
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 bg-puerto-magenta text-white text-xs font-bold px-5 py-2.5 rounded-full"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restablecer cartelera completa</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredMovies.map((movie) => (
              <article
                key={movie.id}
                className="group bg-white dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 rounded-[24px] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-5 shadow-[0_6px_22px_rgba(94,30,116,0.06)] hover:shadow-[0_12px_30px_rgba(94,30,116,0.14)] transition-all"
              >
                <button
                  type="button"
                  onClick={() => openMovieReservation(movie)}
                  className="w-full sm:w-32 aspect-[3/4] rounded-2xl overflow-hidden shrink-0 shadow-sm relative"
                >
                  <img
                    src={POSTER_MAP[movie.posterKey]}
                    alt={movie.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#2B0A38]/85 text-puerto-yellow text-[10px] font-bold">
                    {movie.effects}
                  </span>
                </button>

                <div className="flex-1 min-w-0 space-y-2.5 w-full">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-puerto-lavender dark:bg-white/10 text-puerto-purple dark:text-puerto-yellow text-[10.5px] font-bold">
                        {movie.rating}
                      </span>
                      <span className="text-[11px] font-medium text-gray-500 dark:text-white/70">
                        · {movie.duration}
                      </span>
                    </div>

                    <h3 className="font-display text-puerto-purple dark:text-white text-xl sm:text-2xl leading-tight">
                      {movie.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-600 dark:text-white/80 line-clamp-2 leading-relaxed">
                      {movie.synopsis}
                    </p>
                  </div>

                  <div className="pt-1">
                    <span className="block text-[10.5px] font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow mb-1.5">
                      Elegí horario para reservar:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {movie.showtimes.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => openMovieReservation(movie, t)}
                          className="px-3 py-1 rounded-full bg-puerto-blush dark:bg-puerto-purple hover:bg-puerto-magenta dark:hover:bg-puerto-yellow text-puerto-purple dark:text-white hover:text-white dark:hover:text-[#1E1E1E] border border-puerto-purple/10 dark:border-white/15 text-xs font-bold transition-colors"
                        >
                          {t} hs
                        </button>
                      ))}
                    </div>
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
        posterSrc={activeMovie ? POSTER_MAP[activeMovie.posterKey] : null}
        onClose={() => setActiveMovie(null)}
      />
    </div>
  );
}
