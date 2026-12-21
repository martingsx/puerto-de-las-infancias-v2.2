import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import posterPatrulla from '../assets/peliculas/Rectangle 1169.png';
import posterAvengers from '../assets/peliculas/Rectangle 1171.png';
import posterProjectX from '../assets/peliculas/Rectangle 1172.png';
import posterSpiderman from '../assets/peliculas/Rectangle 1173.png';
import posterBreakingBad from '../assets/peliculas/Rectangle 1174.png';
import mascotCinema from '../assets/personajes-iconos/image 489.png';
import clapperIcon from '../assets/personajes-iconos/Vector.png';
import { MovieDetailModal } from '../components/MovieDetailModal';
import { CINEMA_MOVIES } from '../data/cinemaData';
import type { CinemaMovie, MovieGenre } from '../types';

const POSTER_MAP: Record<CinemaMovie['posterKey'], string> = {
  patrulla: posterPatrulla,
  avengers: posterAvengers,
  projectx: posterProjectX,
  spiderman: posterSpiderman,
  breakingbad: posterBreakingBad,
};

const GENRE_FILTERS: MovieGenre[] = ['Aventura', 'Fantasía', 'Otros'];

function YellowStarIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path
        d="M14.3 3.4C15 1.8 17 1.8 17.7 3.4L20.3 9C20.6 9.6 21.2 10 21.8 10.1L27.9 10.9C29.7 11.1 30.4 13.3 29.1 14.5L24.6 18.7C24.1 19.2 23.9 19.8 24 20.5L25.2 26.5C25.5 28.3 23.7 29.6 22.1 28.7L16.8 25.8C16.3 25.5 15.7 25.5 15.2 25.8L9.9 28.7C8.3 29.6 6.5 28.3 6.8 26.5L8 20.5C8.1 19.8 7.9 19.2 7.4 18.7L2.9 14.5C1.6 13.3 2.3 11.1 4.1 10.9L10.2 10.1C10.8 10 11.4 9.6 11.7 9L14.3 3.4Z"
        fill="#FABC05"
      />
    </svg>
  );
}

export function Cine4DPage() {
  const shouldReduceMotion = useReducedMotion();
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [activeMovie, setActiveMovie] = useState<CinemaMovie | null>(null);

  // Advanced Search states
  const [searchText, setSearchText] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<MovieGenre | 'Todos'>('Todos');
  const [timeFilter, setTimeFilter] = useState('Todos');
  const [effectFilter, setEffectFilter] = useState('Todos');
  const [accessFilter, setAccessFilter] = useState('Todas');
  const [sortBy, setSortBy] = useState<'cercano' | 'titulo' | 'duracion'>('cercano');

  const featuredMovie = CINEMA_MOVIES[featuredIdx];

  // Ordered circular queue of the remaining 4 movies
  const orderedStripMovies = useMemo(() => {
    return Array.from({ length: CINEMA_MOVIES.length - 1 }, (_, offset) => {
      return CINEMA_MOVIES[(featuredIdx + 1 + offset) % CINEMA_MOVIES.length];
    });
  }, [featuredIdx]);

  const handlePrevFeatured = () => {
    setSlideDir(-1);
    setFeaturedIdx((prev) => (prev - 1 + CINEMA_MOVIES.length) % CINEMA_MOVIES.length);
  };

  const handleNextFeatured = () => {
    setSlideDir(1);
    setFeaturedIdx((prev) => (prev + 1) % CINEMA_MOVIES.length);
  };

  const selectFeaturedIndex = (idx: number) => {
    setSlideDir(idx >= featuredIdx ? 1 : -1);
    setFeaturedIdx(idx);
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
    <div className="bg-white dark:bg-puerto-purple transition-colors duration-300">
      {/* SVG ClipPath matching the exact measured S-curve of Image 2 */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="cine-banner-wave" clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 1,0 L 1,0.975 C 0.92,0.91 0.83,0.833 0.74,0.833 C 0.61,0.833 0.50,1 0.33,1 C 0.18,1 0.08,0.935 0,0.862 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* TOP DEEP PURPLE BANNER — Clipped along exact S-wave, Capybara spans 100% height from top=0 */}
      <section
        style={{ clipPath: 'url(#cine-banner-wave)' }}
        className="relative bg-[#50195D] dark:bg-puerto-purple-deep text-white h-[195px] sm:h-[265px] lg:h-[310px] overflow-hidden"
      >
        <div className="mx-auto max-w-[1160px] h-full px-4 sm:px-8 relative flex items-center justify-between">
          {/* Left Clapperboard (with white offset sticker shadow!) + Title + Subtitle */}
          <div className="flex items-center gap-3.5 sm:gap-6 z-10 pb-4 sm:pb-6">
            <img
              src={clapperIcon}
              alt=""
              aria-hidden="true"
              className="w-12 sm:w-16 lg:w-[76px] h-auto shrink-0 drop-shadow-[-3px_3px_0px_#FFFFFF]"
            />
            <div>
              <h1 className="font-display text-white -rotate-[2deg] origin-left text-[36px] sm:text-[56px] lg:text-[68px] leading-[0.95] drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]">
                Cine 4D
              </h1>
              <p className="mt-2 sm:mt-3 font-playful font-semibold text-white text-[13px] sm:text-[17px] lg:text-[18.5px] max-w-[240px] sm:max-w-[360px] leading-[1.22] drop-shadow-[0_2px_5px_rgba(0,0,0,0.45)]">
                Viví la magia del cine en una experiencia única.
              </p>
            </div>
          </div>

          {/* Right Full-Height Cinema Capybara (Top yellow rays at top=0, bottom curved cleanly by banner clipPath!) */}
          <div className="h-full flex items-start justify-end shrink-0 pointer-events-none select-none">
            <img
              src={mascotCinema}
              alt="Carpincho con anteojos 3D y pochoclos en Cine 4D"
              className="h-[104%] w-auto max-w-none object-contain object-top"
            />
          </div>
        </div>
      </section>

      {/* CARTELERA SECTION */}
      <section className="mx-auto max-w-[1160px] px-5 sm:px-10 pt-7 pb-8">
        <div className="flex items-center gap-2.5 mb-5">
          <YellowStarIcon className="w-8 h-8" />
          <h2 className="font-display text-[#1E1E1E] dark:text-white text-[26px] sm:text-[34px] leading-none">
            Cartelera
          </h2>
        </div>

        {/* Featured Movie Horizontal Card — Compact on Mobile, Full Scale on Desktop */}
        <div className="relative flex items-center">
          {/* Left White Circular Arrow */}
          <button
            type="button"
            onClick={handlePrevFeatured}
            aria-label="Película anterior"
            className="absolute -left-3 sm:-left-6 z-20 w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-white dark:bg-puerto-purple-deep text-[#888888] dark:text-white shadow-[0_3px_12px_rgba(0,0,0,0.14)] flex items-center justify-center hover:text-[#221266] dark:hover:text-puerto-yellow hover:scale-105 transition-all"
          >
            <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" strokeWidth={1.75} />
          </button>

          <div className="w-full overflow-hidden rounded-[16px] sm:rounded-[22px] shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={featuredMovie.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: slideDir * 22 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: slideDir * -22 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActiveMovie(featuredMovie)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveMovie(featuredMovie);
                  }
                }}
                className="w-full rounded-[16px] sm:rounded-[22px] bg-[#E6F7FF] dark:bg-puerto-purple-card dark:border dark:border-white/15 flex flex-row items-stretch cursor-pointer group"
              >
                {/* Left Poster: Proportional width on mobile (130px) up to desktop (355px) */}
                <div className="w-[128px] sm:w-[220px] md:w-[300px] lg:w-[355px] shrink-0 overflow-hidden rounded-[14px] sm:rounded-[20px]">
                  <img
                    src={POSTER_MAP[featuredMovie.posterKey]}
                    alt={featuredMovie.title}
                    className="w-full h-full aspect-[420/540] object-cover object-top block rounded-[14px] sm:rounded-[20px] group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>

                {/* Right Details: Scaled cleanly for mobile and desktop */}
                <div className="flex-1 min-w-0 px-3.5 py-3.5 sm:px-8 sm:py-7 lg:px-14 flex flex-col justify-center items-start">
                  <h3 className="font-display text-[#221266] dark:text-white text-[18px] sm:text-[32px] md:text-[38px] lg:text-[46px] leading-[1.05]">
                    {featuredMovie.titleLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </h3>

                  <span className="mt-1.5 sm:mt-3.5 px-2.5 sm:px-5 py-0.5 sm:py-1.5 rounded-full bg-[#D0C5FF] dark:bg-white/15 text-[#2E1C6B] dark:text-puerto-yellow font-sans font-normal text-[10.5px] sm:text-[14px] md:text-[15.5px]">
                    {featuredMovie.rating}
                  </span>

                  <div className="mt-3 sm:mt-7 md:mt-9 flex flex-wrap items-center gap-2 sm:gap-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMovie(featuredMovie);
                      }}
                      className="inline-flex items-center justify-between gap-2 sm:gap-6 bg-[#FDB800] hover:bg-[#ffc629] text-[#1E1E1E] font-sans font-normal text-[11.5px] sm:text-[15px] md:text-[16px] px-3.5 py-2 sm:px-7 sm:py-3.5 md:py-4 rounded-full sm:min-w-[225px] md:min-w-[265px] transition-transform hover:scale-[1.02]"
                    >
                      <span>Reservar ahora</span>
                      <svg
                        viewBox="0 0 22 14"
                        fill="none"
                        aria-hidden="true"
                        className="w-3.5 h-2.5 sm:w-[22px] sm:h-[14px] shrink-0"
                      >
                        <path
                          d="M1 7H20.5M20.5 7L15 1.5M20.5 7L15 12.5"
                          stroke="#1E1E1E"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMovie(featuredMovie);
                      }}
                      className="px-3.5 py-2 sm:px-7 md:px-8 sm:py-3.5 md:py-4 rounded-full bg-transparent border border-[#6E609F] dark:border-white/40 text-[#2E1C6B] dark:text-white font-sans font-normal text-[11.5px] sm:text-[15px] md:text-[16px] hover:bg-white/60 dark:hover:bg-white/10 transition-colors"
                    >
                      Ver horarios
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right White Circular Arrow */}
          <button
            type="button"
            onClick={handleNextFeatured}
            aria-label="Siguiente película"
            className="absolute -right-3 sm:-right-6 z-20 w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-white dark:bg-puerto-purple-deep text-[#888888] dark:text-white shadow-[0_3px_12px_rgba(0,0,0,0.14)] flex items-center justify-center hover:text-[#221266] dark:hover:text-puerto-yellow hover:scale-105 transition-all"
          >
            <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" strokeWidth={1.75} />
          </button>
        </div>

        {/* Ordered Smooth 4-Poster Strip — Horizontal Carousel on Mobile, 4-Col Row on Desktop */}
        <div className="mt-4 sm:mt-6 overflow-hidden">
          <motion.div
            key={featuredIdx}
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0.45, x: slideDir * 22 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            className="flex flex-nowrap sm:grid sm:grid-cols-4 gap-3 sm:gap-5 py-1 overflow-x-auto sm:overflow-visible snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
          >
            {orderedStripMovies.map((movie) => {
              const movieIndex = CINEMA_MOVIES.findIndex((m) => m.id === movie.id);
              return (
                <button
                  key={movie.id}
                  type="button"
                  onClick={() => {
                    if (movieIndex >= 0) selectFeaturedIndex(movieIndex);
                    setActiveMovie(movie);
                  }}
                  aria-label={`Ver detalles de ${movie.title}`}
                  className="snap-start shrink-0 w-[104px] sm:w-full group rounded-[12px] sm:rounded-[18px] overflow-hidden transition-transform duration-300 hover:-translate-y-1.5 shadow-md"
                >
                  <img
                    src={POSTER_MAP[movie.posterKey]}
                    alt={movie.title}
                    loading="lazy"
                    className="w-full aspect-[3/4] object-cover block group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Carousel Dots */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {CINEMA_MOVIES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => selectFeaturedIndex(idx)}
              aria-label={`Destacar ${m.title}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === featuredIdx
                  ? 'w-6 bg-puerto-magenta dark:bg-puerto-yellow'
                  : 'w-2.5 bg-puerto-purple/25 dark:bg-white/30'
              }`}
            />
          ))}
        </div>
      </section>

      {/* BÚSQUEDA AVANZADA SECTION */}
      <section className="mx-auto max-w-[1160px] px-5 sm:px-10 pt-4 pb-14">
        <div className="flex items-center gap-2.5 mb-5">
          <Search className="w-7 h-7 text-puerto-purple dark:text-puerto-yellow" strokeWidth={2.5} />
          <h2 className="font-display text-[#1E1E1E] dark:text-white text-[26px] sm:text-[34px] leading-none">
            Búsqueda Avanzada
          </h2>
        </div>

        {/* Filter Bar Card */}
        <div className="bg-white dark:bg-puerto-purple-card rounded-[20px] shadow-[0_6px_24px_rgba(30,27,36,0.08)] border border-gray-200/80 dark:border-white/15 p-4 sm:p-6 space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
            <div className="relative flex-1 flex items-center bg-gray-50 dark:bg-puerto-purple rounded-full border border-gray-200 dark:border-white/20 px-4 py-2.5">
              <Search className="w-4 h-4 text-gray-400 dark:text-white/60 mr-2.5 shrink-0" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Buscar por título..."
                aria-label="Buscar película por título"
                className="w-full bg-transparent text-sm text-[#1E1E1E] dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/60 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {GENRE_FILTERS.map((genre) => {
                const active = selectedGenre === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => setSelectedGenre(active ? 'Todos' : genre)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                      active
                        ? 'bg-[#50195D] dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] border-[#50195D] dark:border-puerto-yellow'
                        : 'bg-white dark:bg-puerto-purple text-[#1E1E1E] dark:text-white border-gray-200 dark:border-white/25 hover:border-puerto-magenta'
                    }`}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Dropdown Selects */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <div>
              <label className="block text-[11px] font-bold text-gray-500 dark:text-white/70 mb-1">
                Horario:
              </label>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-white/25 bg-gray-50 dark:bg-puerto-purple text-xs sm:text-sm font-medium text-[#1E1E1E] dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                <option value="Todos">Todos</option>
                <option value="14:00 a 16:00 hs">14:00 a 16:00 hs</option>
                <option value="16:00 a 18:00 hs">16:00 a 18:00 hs</option>
                <option value="18:00 a 20:00 hs">18:00 a 20:00 hs</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 dark:text-white/70 mb-1">
                Efectos:
              </label>
              <select
                value={effectFilter}
                onChange={(e) => setEffectFilter(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-white/25 bg-gray-50 dark:bg-puerto-purple text-xs sm:text-sm font-medium text-[#1E1E1E] dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                <option value="Todos">Todos</option>
                <option value="Agua + Viento">Agua + Viento</option>
                <option value="Movimiento 4D">Movimiento 4D</option>
                <option value="Burbujas + Aromas">Burbujas + Aromas</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 dark:text-white/70 mb-1">
                Accesibilidad:
              </label>
              <select
                value={accessFilter}
                onChange={(e) => setAccessFilter(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-white/25 bg-gray-50 dark:bg-puerto-purple text-xs sm:text-sm font-medium text-[#1E1E1E] dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                <option value="Todas">Todas</option>
                <option value="Apto todo público">Apto todo público</option>
                <option value="Subtitulada">Subtitulada</option>
                <option value="Audio descriptivo">Audio descriptivo</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-500 dark:text-white/70 mb-1">
                Ordenar por:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'cercano' | 'titulo' | 'duracion')}
                className="w-full rounded-xl border border-gray-200 dark:border-white/25 bg-gray-50 dark:bg-puerto-purple text-xs sm:text-sm font-medium text-[#1E1E1E] dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
              >
                <option value="cercano">Más cercano primero</option>
                <option value="titulo">Alfabético (A - Z)</option>
                <option value="duracion">Menor duración</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filtered Results Grid */}
        {filteredMovies.length === 0 ? (
          <div className="mt-6 text-center py-10 rounded-2xl bg-[#E6F7FF] dark:bg-puerto-purple-card text-[#221266] dark:text-white font-semibold">
            No encontramos funciones con esos filtros. Probá limpiar la búsqueda.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredMovies.map((movie) => (
              <button
                key={movie.id}
                type="button"
                onClick={() => setActiveMovie(movie)}
                className="group bg-[#E6F7FF] dark:bg-puerto-purple-card dark:border dark:border-white/15 rounded-[20px] p-4 flex items-center gap-4 text-left hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className="w-24 sm:w-28 aspect-[3/4] rounded-2xl overflow-hidden shrink-0 shadow-sm">
                  <img
                    src={POSTER_MAP[movie.posterKey]}
                    alt={movie.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-2">
                  <h3 className="font-display text-[#221266] dark:text-white text-xl sm:text-2xl leading-tight">
                    {movie.title}
                  </h3>
                  <p className="text-xs font-semibold text-gray-600 dark:text-white/75">
                    {movie.genreLabel} · {movie.duration}
                  </p>

                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-white dark:bg-puerto-purple text-[#221266] dark:text-puerto-yellow text-[11px] font-bold mb-1.5">
                      Funciones
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {movie.showtimes.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-md bg-white dark:bg-puerto-purple-deep border border-gray-200 dark:border-white/20 text-[11px] font-bold text-[#1E1E1E] dark:text-white"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Movie Detail & Reservation Modal */}
      <MovieDetailModal
        key={activeMovie?.id ?? 'closed'}
        movie={activeMovie}
        posterSrc={activeMovie ? POSTER_MAP[activeMovie.posterKey] : null}
        onClose={() => setActiveMovie(null)}
      />
    </div>
  );
}
