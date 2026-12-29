import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  EyeOff,
  Film,
  ImagePlus,
  Lock,
  LogOut,
  Mail,
  Newspaper,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Ticket,
  Trash2,
  Upload,
} from 'lucide-react';
import posterPatrulla from '../assets/peliculas/Rectangle 1169.png';
import posterAvengers from '../assets/peliculas/Rectangle 1171.png';
import posterProjectX from '../assets/peliculas/Rectangle 1172.png';
import posterSpiderman from '../assets/peliculas/Rectangle 1173.png';
import posterBreakingBad from '../assets/peliculas/Rectangle 1174.png';
import photoAerial from '../assets/Banner Nocturno.webp';
import photoAtracciones from '../assets/El Gran Carrusel.webp';
import photoCine4d from '../assets/Cine 4D.webp';
import photoComidas from '../assets/Patio de Comidas.webp';
import photoDinos from '../assets/tierra-dinos.webp';
import photoJuegos from '../assets/Juegos Infantiles.webp';
import { useParkData } from '../context/useParkData';
import { MAP_PINS } from '../data/mapData';
import {
  authenticateAdmin,
  getLockoutRemainingSeconds,
  isAdminAuthenticated,
  logoutAdmin,
  touchAdminActivity,
} from '../services/adminSecurityService';
import { DEFAULT_PARK_DATA, DEFAULT_PARK_PRICING } from '../services/parkDataService';
import type {
  CinemaMovie,
  MovieGenre,
  NavigateOptions,
  PageId,
  ParkNewsItem,
  ParkPricingConfig,
  ParkScheduleConfig,
} from '../types';

interface AdminPageProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

type AdminTab = 'horarios' | 'tarifas' | 'cine4d' | 'novedades';

const POSTER_PRESETS: Record<CinemaMovie['posterKey'], { label: string; src: string }> = {
  patrulla: { label: 'Patrulla Canina', src: posterPatrulla },
  avengers: { label: 'Avengers', src: posterAvengers },
  projectx: { label: 'Project X', src: posterProjectX },
  spiderman: { label: 'Spider-Man', src: posterSpiderman },
  breakingbad: { label: 'Breaking Bad', src: posterBreakingBad },
};

const NEWS_IMAGE_PRESETS: Record<ParkNewsItem['imageKey'], { label: string; src: string }> = {
  dinos: { label: 'Tierra de Dinosaurios', src: photoDinos },
  atracciones: { label: 'El Gran Carrusel', src: photoAtracciones },
  aerial: { label: 'Vista Aérea Nocturna', src: photoAerial },
  cine4d: { label: 'Cines del Puerto 4D', src: photoCine4d },
  juegos: { label: 'Juegos Infantiles', src: photoJuegos },
  comidas: { label: 'Patio de Comidas', src: photoComidas },
};

const EMPTY_MOVIE: Omit<CinemaMovie, 'id'> = {
  title: '',
  titleLines: [],
  subtitle: 'Función en sala 4D E-Motion',
  genre: 'Aventura',
  genreLabel: 'Aventura · Familiar',
  rating: 'Apta para todo público',
  duration: '1 hora y 30 min',
  durationMinutes: 90,
  synopsis: '',
  effects: 'Agua + Viento',
  accessibility: 'Apto todo público',
  timeRange: '14:00 a 16:00 hs',
  showtimes: ['14:00', '16:00', '18:00'],
  posterKey: 'patrulla',
  customPosterUrl: '',
};

const EMPTY_NEWS: Omit<ParkNewsItem, 'id'> = {
  badge: '¡Novedad!',
  title: '',
  description: '',
  chips: ['Para toda la familia'],
  imageKey: 'dinos',
  customImageUrl: '',
  photoCaption: '',
  isActive: true,
  mapPinId: 'tierra-dinosaurios',
};

function parseHoursRange(text: string): { open: string; close: string } {
  const matches = text.match(/\b(\d{1,2}:\d{2})\b/g);
  if (matches && matches.length >= 2) {
    return {
      open: matches[0].padStart(5, '0'),
      close: matches[1].padStart(5, '0'),
    };
  }
  return { open: '14:00', close: '20:00' };
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const {
    parkData,
    isSaving,
    updateSchedule,
    updatePricing,
    updateMovies,
    updateNews,
    resetAll,
    uploadImage,
  } = useParkData();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => isAdminAuthenticated());
  const [usernameInput, setUsernameInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('horarios');
  const [toast, setToast] = useState<string | null>(null);

  // Draft states
  const [scheduleDraft, setScheduleDraft] = useState<ParkScheduleConfig>(parkData.schedule);
  const initialTimes = parseHoursRange(parkData.schedule.openHoursText);
  const [openTime, setOpenTime] = useState<string>(initialTimes.open);
  const [closeTime, setCloseTime] = useState<string>(initialTimes.close);
  const [pricingDraft, setPricingDraft] = useState<ParkPricingConfig>(
    parkData.pricing ?? DEFAULT_PARK_PRICING
  );

  // Movie editor state
  const [editingMovieId, setEditingMovieId] = useState<string | null>(null);
  const [movieFormOpen, setMovieFormOpen] = useState(false);
  const [movieDraft, setMovieDraft] = useState<Omit<CinemaMovie, 'id'>>(EMPTY_MOVIE);
  const [showtimesInput, setShowtimesInput] = useState('14:00, 16:00, 18:00');

  // News editor state
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [newsFormOpen, setNewsFormOpen] = useState(false);
  const [newsDraft, setNewsDraft] = useState<Omit<ParkNewsItem, 'id'>>(EMPTY_NEWS);
  const [chipsInput, setChipsInput] = useState('Para toda la familia');

  // Prevent search engine indexing on /admin
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  // Auto-lock session monitor (in-memory only, zero cookies)
  useEffect(() => {
    if (!isAuthenticated) return;

    const onUserActivity = () => touchAdminActivity();
    window.addEventListener('keydown', onUserActivity);
    window.addEventListener('pointerdown', onUserActivity);

    const timer = window.setInterval(() => {
      if (!isAdminAuthenticated()) {
        setIsAuthenticated(false);
        setAuthError('Sesión cerrada automáticamente por inactividad.');
      }
    }, 15_000);

    return () => {
      window.removeEventListener('keydown', onUserActivity);
      window.removeEventListener('pointerdown', onUserActivity);
      window.clearInterval(timer);
    };
  }, [isAuthenticated]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isVerifying) return;

    setIsVerifying(true);
    setAuthError('');
    try {
      const result = await authenticateAdmin(usernameInput, pinInput);
      // Wipe password from React input memory immediately
      setPinInput('');

      if (result.ok) {
        setIsAuthenticated(true);
        setScheduleDraft(parkData.schedule);
        const parsed = parseHoursRange(parkData.schedule.openHoursText);
        setOpenTime(parsed.open);
        setCloseTime(parsed.close);
        setPricingDraft(parkData.pricing ?? DEFAULT_PARK_PRICING);
      } else {
        setAuthError(result.error ?? 'Acceso denegado.');
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setIsAuthenticated(false);
    setUsernameInput('');
    setPinInput('');
    setAuthError('');
  };

  const runProtectedAction = async (fn: () => Promise<void>) => {
    try {
      await fn();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error de seguridad';
      notify(msg);
      if (!isAdminAuthenticated()) {
        setIsAuthenticated(false);
      }
    }
  };

  // --- HORARIOS HANDLERS ---
  const buildScheduleWithTimes = (
    draft: ParkScheduleConfig,
    open: string,
    close: string
  ): ParkScheduleConfig => ({
    ...draft,
    openHoursText: `${open || '14:00'} a ${close || '20:00'} hs`,
  });

  const handleSaveSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    await runProtectedAction(async () => {
      const next = buildScheduleWithTimes(scheduleDraft, openTime, closeTime);
      setScheduleDraft(next);
      await updateSchedule(next);
      notify('Horario y estado de apertura guardados de forma segura');
    });
  };

  const handleQuickToggleOpen = async () => {
    await runProtectedAction(async () => {
      const next = buildScheduleWithTimes(
        { ...scheduleDraft, isOpen: !scheduleDraft.isOpen },
        openTime,
        closeTime
      );
      setScheduleDraft(next);
      await updateSchedule(next);
      notify(next.isOpen ? 'Parque marcado como ABIERTO' : 'Alerta roja "HOY NO ABRIMOS" activada');
    });
  };

  // --- TARIFAS & RESERVAS HANDLERS ---
  const handleSavePricing = async (e: React.FormEvent) => {
    e.preventDefault();
    await runProtectedAction(async () => {
      await updatePricing(pricingDraft);
      notify('Precios de entradas y correo de reservas actualizados');
    });
  };

  // --- CINE 4D HANDLERS ---
  const openNewMovie = () => {
    setEditingMovieId(null);
    setMovieDraft(EMPTY_MOVIE);
    setShowtimesInput('14:00, 16:00, 18:00');
    setMovieFormOpen(true);
  };

  const openEditMovie = (movie: CinemaMovie) => {
    setEditingMovieId(movie.id);
    setMovieDraft({
      title: movie.title,
      titleLines: movie.titleLines,
      subtitle: movie.subtitle,
      genre: movie.genre,
      genreLabel: movie.genreLabel,
      rating: movie.rating,
      duration: movie.duration,
      durationMinutes: movie.durationMinutes,
      synopsis: movie.synopsis,
      effects: movie.effects,
      accessibility: movie.accessibility,
      timeRange: movie.timeRange,
      showtimes: movie.showtimes,
      posterKey: movie.posterKey,
      customPosterUrl: movie.customPosterUrl ?? '',
    });
    setShowtimesInput(movie.showtimes.join(', '));
    setMovieFormOpen(true);
  };

  const handleMoviePosterUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await runProtectedAction(async () => {
      const url = await uploadImage(file);
      setMovieDraft((prev) => ({ ...prev, customPosterUrl: url }));
      notify('Imagen validada y cargada correctamente');
    });
  };

  const handleSaveMovie = async (e: React.FormEvent) => {
    e.preventDefault();
    await runProtectedAction(async () => {
      const parsedShowtimes = showtimesInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const titleTrim = movieDraft.title.trim();
      const finalMovie: CinemaMovie = {
        ...movieDraft,
        id: editingMovieId ?? `movie-${Date.now()}`,
        title: titleTrim,
        titleLines: titleTrim.includes(':')
          ? titleTrim.split(':').map((p, i) => (i === 0 ? `${p}:` : p.trim()))
          : [titleTrim],
        showtimes: parsedShowtimes.length > 0 ? parsedShowtimes : ['14:00'],
        customPosterUrl: movieDraft.customPosterUrl?.trim() || undefined,
      };

      const nextMovies = editingMovieId
        ? parkData.movies.map((m) => (m.id === editingMovieId ? finalMovie : m))
        : [finalMovie, ...parkData.movies];

      await updateMovies(nextMovies);
      setMovieFormOpen(false);
      notify(
        editingMovieId ? 'Película actualizada en cartelera' : 'Nueva película agregada a Cine 4D'
      );
    });
  };

  const handleDeleteMovie = async (id: string) => {
    if (parkData.movies.length <= 1) {
      notify('Debe quedar al menos 1 película en cartelera');
      return;
    }
    await runProtectedAction(async () => {
      await updateMovies(parkData.movies.filter((m) => m.id !== id));
      notify('Película eliminada de la cartelera');
    });
  };

  // --- NOVEDADES HANDLERS ---
  const openNewNews = () => {
    setEditingNewsId(null);
    setNewsDraft(EMPTY_NEWS);
    setChipsInput('Para toda la familia, Aire libre');
    setNewsFormOpen(true);
  };

  const openEditNews = (item: ParkNewsItem) => {
    setEditingNewsId(item.id);
    setNewsDraft({
      badge: item.badge,
      title: item.title,
      description: item.description,
      chips: item.chips,
      imageKey: item.imageKey,
      customImageUrl: item.customImageUrl ?? '',
      photoCaption: item.photoCaption ?? '',
      isActive: item.isActive,
      mapPinId: item.mapPinId ?? '',
    });
    setChipsInput(item.chips.join(', '));
    setNewsFormOpen(true);
  };

  const handleNewsImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await runProtectedAction(async () => {
      const url = await uploadImage(file);
      setNewsDraft((prev) => ({ ...prev, customImageUrl: url }));
      notify('Imagen validada y cargada correctamente');
    });
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    await runProtectedAction(async () => {
      const parsedChips = chipsInput
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean);
      const finalNews: ParkNewsItem = {
        ...newsDraft,
        id: editingNewsId ?? `news-${Date.now()}`,
        chips: parsedChips,
        customImageUrl: newsDraft.customImageUrl?.trim() || undefined,
        photoCaption: newsDraft.photoCaption?.trim() || undefined,
        mapPinId: newsDraft.mapPinId || undefined,
      };

      const nextNews = editingNewsId
        ? parkData.news.map((n) => (n.id === editingNewsId ? finalNews : n))
        : [finalNews, ...parkData.news];

      await updateNews(nextNews);
      setNewsFormOpen(false);
      notify(editingNewsId ? 'Novedad actualizada' : 'Nueva noticia publicada en el Parque');
    });
  };

  const handleToggleNewsActive = async (id: string) => {
    await runProtectedAction(async () => {
      const next = parkData.news.map((n) => (n.id === id ? { ...n, isActive: !n.isActive } : n));
      await updateNews(next);
      notify('Visibilidad de la novedad actualizada');
    });
  };

  const handleDeleteNews = async (id: string) => {
    await runProtectedAction(async () => {
      await updateNews(parkData.news.filter((n) => n.id !== id));
      notify('Novedad eliminada');
    });
  };

  const handleResetAll = async () => {
    await runProtectedAction(async () => {
      await resetAll();
      setScheduleDraft(DEFAULT_PARK_DATA.schedule);
      const parsed = parseHoursRange(DEFAULT_PARK_DATA.schedule.openHoursText);
      setOpenTime(parsed.open);
      setCloseTime(parsed.close);
      setPricingDraft(DEFAULT_PARK_PRICING);
      notify('Datos restaurados a valores iniciales');
    });
  };

  // --- HARDENED LOGIN GATE (PBKDF2-SHA256 + ZERO COOKIES + NO DEMO BYPASS) ---
  if (!isAuthenticated) {
    const lockRemaining = getLockoutRemainingSeconds();
    return (
      <section className="min-h-[75vh] flex items-center justify-center px-4 py-12 bg-puerto-blush dark:bg-puerto-purple transition-colors">
        <div className="w-full max-w-md rounded-[28px] bg-white dark:bg-puerto-purple-card border border-puerto-purple/15 dark:border-white/15 shadow-[0_20px_50px_rgba(94,30,116,0.12)] overflow-hidden">
          <div className="bg-puerto-purple dark:bg-puerto-purple-deep text-white px-6 py-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-puerto-yellow text-puerto-purple flex items-center justify-center mx-auto mb-3 shadow">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl">Acceso Restringido</h1>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Panel de Administración · Puerto de las Infancias
            </p>
          </div>

          <form onSubmit={handleLogin} autoComplete="off" className="p-6 space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-1.5"
              >
                Usuario
              </label>
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                disabled={isVerifying || lockRemaining > 0}
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="Ingresá tu usuario"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-white/25 bg-gray-50 dark:bg-puerto-purple text-sm text-[#1E1E1E] dark:text-white focus:outline-none focus:ring-2 focus:ring-puerto-magenta disabled:opacity-50"
              />
            </div>

            <div>
              <label
                htmlFor="admin-passphrase"
                className="block text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-1.5"
              >
                Clave de Administrador
              </label>
              <input
                id="admin-passphrase"
                type="password"
                required
                autoComplete="current-password"
                disabled={isVerifying || lockRemaining > 0}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Ingresá tu clave de seguridad"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-white/25 bg-gray-50 dark:bg-puerto-purple text-sm text-[#1E1E1E] dark:text-white focus:outline-none focus:ring-2 focus:ring-puerto-magenta disabled:opacity-50"
              />
              {authError && (
                <p role="alert" className="mt-2 text-xs font-semibold text-[#DC2626] dark:text-red-300">
                  {authError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isVerifying || lockRemaining > 0}
              className="w-full bg-puerto-purple hover:bg-puerto-magenta disabled:opacity-60 text-white font-bold text-sm py-3 rounded-full shadow-md transition-colors"
            >
              {isVerifying ? 'Verificando clave criptográfica...' : 'Iniciar sesión segura'}
            </button>

            <div className="rounded-2xl bg-puerto-lavender/70 dark:bg-puerto-purple p-3 flex items-start gap-2.5 text-[11.5px] text-gray-600 dark:text-white/80">
              <ShieldCheck className="w-4 h-4 text-puerto-green shrink-0 mt-0.5" />
              <span>
                Sesión protegida en memoria RAM (cero cookies, cifrado Web Crypto PBKDF2 /
                AES-256-GCM y cierre automático por inactividad).
              </span>
            </div>

            <div className="pt-2 border-t border-gray-100 dark:border-white/10 text-center">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-white/75 hover:text-puerto-purple dark:hover:text-puerto-yellow"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Volver al sitio público</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-puerto-blush/70 dark:bg-puerto-purple pb-16 transition-colors">
      {/* Toast Feedback */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-puerto-purple-deep text-white text-xs sm:text-sm font-bold shadow-2xl border border-puerto-yellow/40 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-puerto-yellow shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* ADMIN TOP HERO BAR */}
      <section
        data-dark-bg="true"
        className="bg-puerto-purple dark:bg-puerto-purple-deep text-white py-6 sm:py-8 border-b border-white/15"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/15 text-puerto-yellow text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-puerto-green" />
                Sesión en RAM activa · Sin cookies · Sin localStorage
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl leading-tight">
              Panel de Administración
            </h1>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Gestioná horarios, tarifas, correo de reservas, cartelera Cine 4D y novedades.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow transition-transform hover:scale-[1.02]"
            >
              <Eye className="w-4 h-4" />
              <span>Ver sitio público</span>
            </button>

            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 border border-white/20 text-white font-semibold text-xs px-4 py-2.5 rounded-full transition-colors"
              title="Restaurar datos originales"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restaurar base</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-[#DC2626] hover:bg-red-700 text-white font-bold text-xs px-4 py-2.5 rounded-full transition-colors"
              title="Cerrar sesión segura"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </div>
      </section>

      {/* MAIN WORKSPACE */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* TABS NAVIGATION */}
        <div className="flex flex-wrap items-center gap-2 bg-white dark:bg-puerto-purple-card p-2 rounded-2xl border border-puerto-purple/10 dark:border-white/15 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab('horarios')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'horarios'
                ? 'bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] shadow-sm'
                : 'text-[#1E1E1E] dark:text-white/85 hover:bg-puerto-lavender dark:hover:bg-white/10'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Horarios</span>
            {!parkData.schedule.isOpen && (
              <span className="px-2 py-0.5 rounded-full bg-[#DC2626] text-white text-[10px]">
                CERRADO
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tarifas')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'tarifas'
                ? 'bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] shadow-sm'
                : 'text-[#1E1E1E] dark:text-white/85 hover:bg-puerto-lavender dark:hover:bg-white/10'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>Tarifas y Reservas</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('cine4d')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'cine4d'
                ? 'bg-puerto-magenta dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] shadow-sm'
                : 'text-[#1E1E1E] dark:text-white/85 hover:bg-puerto-lavender dark:hover:bg-white/10'
            }`}
          >
            <Film className="w-4 h-4" />
            <span>Cine 4D ({parkData.movies.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('novedades')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'novedades'
                ? 'bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] shadow-sm'
                : 'text-[#1E1E1E] dark:text-white/85 hover:bg-puerto-lavender dark:hover:bg-white/10'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>Novedades ({parkData.news.filter((n) => n.isActive).length})</span>
          </button>
        </div>

        {/* ============================================================
            TAB 1: HORARIOS Y ALERTA "HOY NO ABRIMOS"
            ============================================================ */}
        {activeTab === 'horarios' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleSaveSchedule}
              className="lg:col-span-7 bg-white dark:bg-puerto-purple-card rounded-[24px] border border-puerto-purple/10 dark:border-white/15 p-5 sm:p-7 shadow-sm space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-white/10">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl text-puerto-purple dark:text-white">
                    Estado del Parque Hoy
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-white/70">
                    Activá o desactivá el switch para abrir el parque o mostrar la alerta roja
                  </p>
                </div>

                {/* Clear Visual ON / OFF Toggle Switch */}
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs sm:text-sm font-bold ${
                      scheduleDraft.isOpen
                        ? 'text-puerto-green'
                        : 'text-[#DC2626] dark:text-red-300'
                    }`}
                  >
                    {scheduleDraft.isOpen ? 'ON · Abierto' : 'OFF · Cerrado'}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={scheduleDraft.isOpen}
                    aria-label="Cambiar estado de apertura del parque"
                    onClick={handleQuickToggleOpen}
                    className={`relative inline-flex h-8 w-16 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-puerto-magenta ${
                      scheduleDraft.isOpen ? 'bg-puerto-green' : 'bg-[#DC2626]'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                        scheduleDraft.isOpen ? 'translate-x-8' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* 2 Dedicated Time Inputs (Apertura y Cierre) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="admin-open-time"
                    className="block text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-1.5"
                  >
                    Horario de apertura
                  </label>
                  <input
                    id="admin-open-time"
                    type="time"
                    required
                    value={openTime}
                    onChange={(e) => {
                      const val = e.target.value;
                      setOpenTime(val);
                      setScheduleDraft((prev) => buildScheduleWithTimes(prev, val, closeTime));
                    }}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm font-semibold text-[#1E1E1E] dark:text-white focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-close-time"
                    className="block text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-1.5"
                  >
                    Horario de cierre
                  </label>
                  <input
                    id="admin-close-time"
                    type="time"
                    required
                    value={closeTime}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCloseTime(val);
                      setScheduleDraft((prev) => buildScheduleWithTimes(prev, openTime, val));
                    }}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm font-semibold text-[#1E1E1E] dark:text-white focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-500 dark:text-white/75 -mt-2">
                Se mostrará en la web como: <strong>{scheduleDraft.openHoursText}</strong>
              </p>

              <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/35 border border-red-200 dark:border-red-500/30 space-y-4">
                <div className="flex items-center gap-2 text-[#DC2626] dark:text-red-300 font-bold text-xs uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Configuración cuando el parque NO abre</span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E1E1E] dark:text-white/90 mb-1">
                    Texto de alerta roja
                  </label>
                  <input
                    type="text"
                    required
                    value={scheduleDraft.closedBannerText}
                    onChange={(e) =>
                      setScheduleDraft((prev) => ({ ...prev, closedBannerText: e.target.value }))
                    }
                    className="w-full px-4 py-2 rounded-xl border border-red-200 dark:border-red-400/30 bg-white dark:bg-puerto-purple text-sm font-bold text-[#DC2626] dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E1E1E] dark:text-white/90 mb-1">
                    Mensaje explicativo (para el Pop-Up)
                  </label>
                  <textarea
                    rows={3}
                    value={scheduleDraft.closedReasonText}
                    onChange={(e) =>
                      setScheduleDraft((prev) => ({ ...prev, closedReasonText: e.target.value }))
                    }
                    className="w-full px-4 py-2 rounded-xl border border-red-200 dark:border-red-400/30 bg-white dark:bg-puerto-purple text-sm text-[#1E1E1E] dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E1E1E] dark:text-white/90 mb-1.5">
                    ¿Dónde mostrar la alerta roja?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'both', label: 'Arriba de Topbar + Pop-Up' },
                      { id: 'topbar', label: 'Solo arriba de Topbar' },
                      { id: 'popup', label: 'Solo Pop-Up' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setScheduleDraft((prev) => ({
                            ...prev,
                            closedAlertMode: opt.id as ParkScheduleConfig['closedAlertMode'],
                          }))
                        }
                        className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                          scheduleDraft.closedAlertMode === opt.id
                            ? 'bg-[#DC2626] text-white border-[#DC2626]'
                            : 'bg-white dark:bg-puerto-purple text-[#1E1E1E] dark:text-white border-red-200 dark:border-white/20'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 bg-puerto-purple hover:bg-puerto-magenta text-white font-bold text-sm px-6 py-3 rounded-full shadow-md transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Guardando...' : 'Guardar Horarios'}</span>
              </button>
            </form>

            {/* Live Preview Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white dark:bg-puerto-purple-card rounded-[24px] border border-puerto-purple/10 dark:border-white/15 p-5 sm:p-6 shadow-sm space-y-4">
                <h3 className="font-display text-lg text-puerto-purple dark:text-white">
                  Vista previa en vivo
                </h3>

                {scheduleDraft.isOpen ? (
                  <div className="rounded-2xl bg-puerto-lavender dark:bg-puerto-purple p-4 border border-puerto-purple/15 flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-puerto-green animate-pulse shrink-0" />
                    <div>
                      <span className="block text-xs font-bold text-puerto-green uppercase">
                        Parque Abierto
                      </span>
                      <span className="font-display text-xl text-puerto-purple dark:text-white">
                        Hoy: {scheduleDraft.openHoursText}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="rounded-xl bg-[#DC2626] text-white px-4 py-2.5 text-center font-display text-base tracking-wide shadow">
                      ⚠ {scheduleDraft.closedBannerText} — Parque cerrado hoy
                    </div>
                    <div className="rounded-2xl border-2 border-[#DC2626] bg-white dark:bg-puerto-purple p-4 text-center space-y-1.5">
                      <span className="inline-block px-3 py-0.5 rounded-full bg-[#DC2626] text-white text-xs font-bold">
                        {scheduleDraft.closedBannerText}
                      </span>
                      <p className="text-xs text-gray-700 dark:text-white/90">
                        {scheduleDraft.closedReasonText}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 2: TARIFAS DE ENTRADAS Y E-MAIL DE RESERVAS (15 / ESCUELAS)
            ============================================================ */}
        {activeTab === 'tarifas' && (
          <form
            onSubmit={handleSavePricing}
            className="bg-white dark:bg-puerto-purple-card rounded-[24px] border border-puerto-purple/10 dark:border-white/15 p-5 sm:p-7 shadow-sm space-y-5 max-w-3xl"
          >
            <div className="pb-3 border-b border-gray-100 dark:border-white/10">
              <h2 className="font-display text-xl sm:text-2xl text-puerto-purple dark:text-white">
                Precios de Entradas y Correo de Reservas
              </h2>
              <p className="text-xs text-gray-500 dark:text-white/70 mt-0.5">
                Estos valores se muestran automáticamente en Preguntas Frecuentes y en el modal de
                reservas para Fotos de 15 Años y Escuelas.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-1">
                  1. Valor de Ingreso al Parque
                </label>
                <input
                  type="text"
                  required
                  value={pricingDraft.parkEntryPrice}
                  onChange={(e) =>
                    setPricingDraft((p) => ({ ...p, parkEntryPrice: e.target.value }))
                  }
                  placeholder="Ej: Entrada general $3.000 · Menores de 4 años sin cargo"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-1">
                  2. Valor de Atracciones y Juegos
                </label>
                <input
                  type="text"
                  required
                  value={pricingDraft.attractionsPrice}
                  onChange={(e) =>
                    setPricingDraft((p) => ({ ...p, attractionsPrice: e.target.value }))
                  }
                  placeholder="Ej: Gran Carrusel $2.500 · Plazas y Tierra de Dinosaurios incluidas"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-1">
                  3. Valor de Entrada a Cines del Puerto 4D
                </label>
                <input
                  type="text"
                  required
                  value={pricingDraft.cinema4dPrice}
                  onChange={(e) =>
                    setPricingDraft((p) => ({ ...p, cinema4dPrice: e.target.value }))
                  }
                  placeholder="Ej: Función 4D E-Motion: $4.500 por persona"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-1">
                  Aclaración adicional de tarifas (opcional)
                </label>
                <input
                  type="text"
                  value={pricingDraft.pricingNote}
                  onChange={(e) => setPricingDraft((p) => ({ ...p, pricingNote: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                />
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-white/10">
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow mb-1">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Correo oficial para Reservas (Fotos de 15 Años / Escuelas)</span>
                </label>
                <input
                  type="email"
                  required
                  value={pricingDraft.reservationsEmail}
                  onChange={(e) =>
                    setPricingDraft((p) => ({ ...p, reservationsEmail: e.target.value }))
                  }
                  placeholder="reservas@puertodelasinfancias.com.ar"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 bg-puerto-purple hover:bg-puerto-magenta text-white font-bold text-sm px-6 py-3 rounded-full shadow-md transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Guardando...' : 'Guardar Tarifas y Correo'}</span>
            </button>
          </form>
        )}

        {/* ============================================================
            TAB 3: CARTELERA CINE 4D
            ============================================================ */}
        {activeTab === 'cine4d' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl text-puerto-purple dark:text-white">
                  Películas en Cartelera 4D
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-white/75">
                  Agregá, editá o quitá funciones que se muestran en Inicio y en Cine 4D.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewMovie}
                className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-md transition-transform hover:scale-[1.02]"
              >
                <Plus className="w-4 h-4" />
                <span>Agregar Película</span>
              </button>
            </div>

            {movieFormOpen && (
              <form
                onSubmit={handleSaveMovie}
                className="bg-white dark:bg-puerto-purple-card rounded-[24px] border-2 border-puerto-magenta/30 dark:border-puerto-yellow/40 p-5 sm:p-6 shadow-lg space-y-4"
              >
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/10 pb-3">
                  <h3 className="font-display text-xl text-puerto-purple dark:text-white">
                    {editingMovieId ? 'Editar Película' : 'Nueva Película en Cartelera'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setMovieFormOpen(false)}
                    className="text-xs font-bold text-gray-500 hover:text-puerto-magenta"
                  >
                    Cancelar
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Título *</label>
                    <input
                      type="text"
                      required
                      value={movieDraft.title}
                      onChange={(e) => setMovieDraft((p) => ({ ...p, title: e.target.value }))}
                      placeholder="Ej: Toy Story 5"
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Género</label>
                    <select
                      value={movieDraft.genre}
                      onChange={(e) =>
                        setMovieDraft((p) => ({ ...p, genre: e.target.value as MovieGenre }))
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                    >
                      <option value="Aventura">Aventura</option>
                      <option value="Fantasía">Fantasía</option>
                      <option value="Otros">Otros</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Clasificación</label>
                    <input
                      type="text"
                      value={movieDraft.rating}
                      onChange={(e) => setMovieDraft((p) => ({ ...p, rating: e.target.value }))}
                      placeholder="Apta para todo público"
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Efectos 4D</label>
                    <select
                      value={movieDraft.effects}
                      onChange={(e) => setMovieDraft((p) => ({ ...p, effects: e.target.value }))}
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                    >
                      <option value="Agua + Viento">Agua + Viento</option>
                      <option value="Movimiento 4D">Movimiento 4D</option>
                      <option value="Burbujas + Aromas">Burbujas + Aromas</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Duración</label>
                    <input
                      type="text"
                      value={movieDraft.duration}
                      onChange={(e) => setMovieDraft((p) => ({ ...p, duration: e.target.value }))}
                      placeholder="1 hora y 30 min"
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Horarios (separados por coma) *
                    </label>
                    <input
                      type="text"
                      required
                      value={showtimesInput}
                      onChange={(e) => setShowtimesInput(e.target.value)}
                      placeholder="14:00, 16:00, 18:00"
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">Sinopsis *</label>
                  <textarea
                    rows={2}
                    required
                    value={movieDraft.synopsis}
                    onChange={(e) => setMovieDraft((p) => ({ ...p, synopsis: e.target.value }))}
                    placeholder="Breve descripción de la película y sus efectos..."
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center p-3.5 rounded-2xl bg-puerto-lavender/70 dark:bg-puerto-purple">
                  <div>
                    <label className="block text-xs font-bold mb-1">Póster base (preset)</label>
                    <select
                      value={movieDraft.posterKey}
                      onChange={(e) =>
                        setMovieDraft((p) => ({
                          ...p,
                          posterKey: e.target.value as CinemaMovie['posterKey'],
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-puerto-purple-card text-sm"
                    >
                      {Object.entries(POSTER_PRESETS).map(([key, info]) => (
                        <option key={key} value={key}>
                          {info.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      O subir imagen propia (PNG/JPG/WEBP máx. 2 MB) / URL HTTPS
                    </label>
                    <div className="flex items-center gap-2">
                      <label className="shrink-0 cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-puerto-purple text-white text-xs font-bold hover:bg-puerto-magenta transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Subir foto</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          onChange={handleMoviePosterUpload}
                          className="hidden"
                        />
                      </label>
                      <input
                        type="text"
                        value={movieDraft.customPosterUrl ?? ''}
                        onChange={(e) =>
                          setMovieDraft((p) => ({ ...p, customPosterUrl: e.target.value }))
                        }
                        placeholder="https://... (solo HTTPS)"
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-puerto-purple-card text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setMovieFormOpen(false)}
                    className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-white/25 text-xs font-bold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow"
                  >
                    <Save className="w-4 h-4" />
                    <span>Guardar Película</span>
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {parkData.movies.map((movie) => {
                const poster = movie.customPosterUrl || POSTER_PRESETS[movie.posterKey]?.src;
                return (
                  <div
                    key={movie.id}
                    className="bg-white dark:bg-puerto-purple-card rounded-[20px] border border-puerto-purple/10 dark:border-white/15 p-3.5 flex items-center gap-3.5 shadow-sm"
                  >
                    <img
                      src={poster}
                      alt={movie.title}
                      className="w-16 h-24 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-puerto-lavender dark:bg-puerto-purple text-puerto-magenta dark:text-puerto-yellow text-[10px] font-bold">
                        {movie.effects}
                      </span>
                      <h3 className="font-display text-lg text-puerto-purple dark:text-white truncate mt-0.5">
                        {movie.title}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-white/70 truncate">
                        {movie.showtimes.join(' · ')} hs
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditMovie(movie)}
                        aria-label={`Editar ${movie.title}`}
                        className="w-9 h-9 rounded-xl bg-puerto-lavender dark:bg-puerto-purple text-puerto-purple dark:text-puerto-yellow flex items-center justify-center hover:bg-puerto-purple hover:text-white transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMovie(movie.id)}
                        aria-label={`Eliminar ${movie.title}`}
                        className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-950/40 text-[#DC2626] dark:text-red-300 flex items-center justify-center hover:bg-[#DC2626] hover:text-white transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 4: NOVEDADES DEL PARQUE
            ============================================================ */}
        {activeTab === 'novedades' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl text-puerto-purple dark:text-white">
                  Novedades del Parque
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-white/75">
                  Publicá noticias, nuevas atracciones o eventos especiales en la portada.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewNews}
                className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-md transition-transform hover:scale-[1.02]"
              >
                <Plus className="w-4 h-4" />
                <span>Nueva Noticia</span>
              </button>
            </div>

            {newsFormOpen && (
              <form
                onSubmit={handleSaveNews}
                className="bg-white dark:bg-puerto-purple-card rounded-[24px] border-2 border-puerto-magenta/30 dark:border-puerto-yellow/40 p-5 sm:p-6 shadow-lg space-y-4"
              >
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/10 pb-3">
                  <h3 className="font-display text-xl text-puerto-purple dark:text-white">
                    {editingNewsId ? 'Editar Novedad' : 'Crear Nueva Novedad'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setNewsFormOpen(false)}
                    className="text-xs font-bold text-gray-500 hover:text-puerto-magenta"
                  >
                    Cancelar
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Etiqueta superior *</label>
                    <input
                      type="text"
                      required
                      value={newsDraft.badge}
                      onChange={(e) => setNewsDraft((p) => ({ ...p, badge: e.target.value }))}
                      placeholder="Ej: ¡Nueva Atracción! o ¡Evento Especial!"
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Título de la noticia *</label>
                    <input
                      type="text"
                      required
                      value={newsDraft.title}
                      onChange={(e) => setNewsDraft((p) => ({ ...p, title: e.target.value }))}
                      placeholder="Ej: ¡Show de magia este fin de semana!"
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">Descripción *</label>
                  <textarea
                    rows={3}
                    required
                    value={newsDraft.description}
                    onChange={(e) => setNewsDraft((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Contale a las familias de qué se trata..."
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Etiquetas destacadas (separadas por coma)
                    </label>
                    <input
                      type="text"
                      value={chipsInput}
                      onChange={(e) => setChipsInput(e.target.value)}
                      placeholder="Escala real, Toda la familia"
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Vincular a un punto del Mapa (opcional)
                    </label>
                    <select
                      value={newsDraft.mapPinId ?? ''}
                      onChange={(e) => setNewsDraft((p) => ({ ...p, mapPinId: e.target.value }))}
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-puerto-purple text-sm"
                    >
                      <option value="">Sin enlace directo al mapa</option>
                      {MAP_PINS.map((pin) => (
                        <option key={pin.id} value={pin.id}>
                          {pin.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center p-3.5 rounded-2xl bg-puerto-lavender/70 dark:bg-puerto-purple">
                  <div>
                    <label className="block text-xs font-bold mb-1">Foto del parque (preset)</label>
                    <select
                      value={newsDraft.imageKey}
                      onChange={(e) =>
                        setNewsDraft((p) => ({
                          ...p,
                          imageKey: e.target.value as ParkNewsItem['imageKey'],
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-puerto-purple-card text-sm"
                    >
                      {Object.entries(NEWS_IMAGE_PRESETS).map(([key, info]) => (
                        <option key={key} value={key}>
                          {info.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      O subir foto propia (PNG/JPG/WEBP máx. 2 MB) / URL HTTPS
                    </label>
                    <div className="flex items-center gap-2">
                      <label className="shrink-0 cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-puerto-purple text-white text-xs font-bold hover:bg-puerto-magenta transition-colors">
                        <ImagePlus className="w-3.5 h-3.5" />
                        <span>Subir foto</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          onChange={handleNewsImageUpload}
                          className="hidden"
                        />
                      </label>
                      <input
                        type="text"
                        value={newsDraft.customImageUrl ?? ''}
                        onChange={(e) =>
                          setNewsDraft((p) => ({ ...p, customImageUrl: e.target.value }))
                        }
                        placeholder="https://... (solo HTTPS)"
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-puerto-purple-card text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setNewsFormOpen(false)}
                    className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-white/25 text-xs font-bold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow"
                  >
                    <Save className="w-4 h-4" />
                    <span>Publicar Novedad</span>
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {parkData.news.map((item) => {
                const imgSrc = item.customImageUrl || NEWS_IMAGE_PRESETS[item.imageKey]?.src;
                return (
                  <div
                    key={item.id}
                    className={`bg-white dark:bg-puerto-purple-card rounded-[20px] border p-4 flex flex-col sm:flex-row sm:items-center gap-4 shadow-sm transition-opacity ${
                      item.isActive
                        ? 'border-puerto-purple/10 dark:border-white/15'
                        : 'border-dashed border-gray-300 opacity-60'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={item.title}
                      className="w-full sm:w-32 h-24 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-puerto-green/15 text-puerto-green text-[11px] font-bold">
                          <Sparkles className="w-3 h-3" />
                          {item.badge}
                        </span>
                        {!item.isActive && (
                          <span className="px-2 py-0.5 rounded-full bg-gray-200 dark:bg-white/15 text-xs font-bold">
                            Oculta
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-xl text-puerto-purple dark:text-white mt-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-white/80 line-clamp-2 mt-0.5">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => handleToggleNewsActive(item.id)}
                        title={item.isActive ? 'Ocultar novedad' : 'Mostrar novedad'}
                        className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-puerto-purple text-gray-700 dark:text-white flex items-center justify-center hover:bg-puerto-yellow hover:text-[#1E1E1E] transition-colors"
                      >
                        {item.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditNews(item)}
                        aria-label={`Editar ${item.title}`}
                        className="w-9 h-9 rounded-xl bg-puerto-lavender dark:bg-puerto-purple text-puerto-purple dark:text-puerto-yellow flex items-center justify-center hover:bg-puerto-purple hover:text-white transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteNews(item.id)}
                        aria-label={`Eliminar ${item.title}`}
                        className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-950/40 text-[#DC2626] dark:text-red-300 flex items-center justify-center hover:bg-[#DC2626] hover:text-white transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
