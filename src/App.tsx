import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PosterCard } from './components/PosterCard';
import { PWAInstallButton } from './components/PWAInstallButton';
import {
  CATALOG_TITLES,
  CINEMA_CATEGORIES,
  CinemaCategory,
  MediaType,
  PLATFORMS,
} from './data/catalog';

export default function App() {
  const [activeType, setActiveType] = useState<'all' | MediaType>('all');
  const [activeCategory, setActiveCategory] = useState<'Todas' | CinemaCategory>('Todas');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tipoParam = params.get('tipo');
    const categoriaParam = params.get('categoria');

    if (tipoParam === 'pelicula' || tipoParam === 'serie') {
      setActiveType(tipoParam);
    }
    if (categoriaParam && CINEMA_CATEGORIES.includes(categoriaParam as CinemaCategory)) {
      setActiveCategory(categoriaParam as CinemaCategory);
    }
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const topMovies = useMemo(
    () =>
      CATALOG_TITLES.filter((item) => item.type === 'pelicula' && item.mostWatchedRank !== null).sort(
        (a, b) => (a.mostWatchedRank ?? 99) - (b.mostWatchedRank ?? 99),
      ),
    [],
  );

  const topSeries = useMemo(
    () =>
      CATALOG_TITLES.filter((item) => item.type === 'serie' && item.mostWatchedRank !== null).sort(
        (a, b) => (a.mostWatchedRank ?? 99) - (b.mostWatchedRank ?? 99),
      ),
    [],
  );

  const featuredSpotlight = topMovies[0];

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_TITLES.filter((item) => {
      const matchesType = activeType === 'all' || item.type === activeType;
      const matchesCategory =
        activeCategory === 'Todas' ||
        item.category === activeCategory ||
        item.tags.includes(activeCategory);

      if (!matchesType || !matchesCategory) {
        return false;
      }

      if (!q) {
        return true;
      }

      const platformNames = item.platforms
        .map((offer) => PLATFORMS[offer.platformId]?.name.toLowerCase() ?? '')
        .join(' ');

      return (
        item.title.toLowerCase().includes(q) ||
        item.originalTitle.toLowerCase().includes(q) ||
        item.director.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        platformNames.includes(q)
      );
    });
  }, [activeType, activeCategory, searchQuery]);

  const handleToggleSearch = () => {
    setSearchOpen((prev) => {
      const next = !prev;
      if (!next) {
        setSearchQuery('');
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <Header
        currentPage="home"
        activeType={activeType}
        activeCategory={activeCategory}
        onSelectType={setActiveType}
        onSelectCategory={setActiveCategory}
        onToggleSearch={handleToggleSearch}
        searchOpen={searchOpen}
      />

      {/* Expandable Search Strip */}
      {searchOpen && (
        <div className="border-b border-[#27272A] bg-[#121215]">
          <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-6 py-3.5">
            <Search className="h-4 w-4 shrink-0 text-[#A1A1AA]" aria-hidden="true" />
            <label htmlFor="catalog-search" className="sr-only">
              Buscar por título, dirección, género o plataforma
            </label>
            <input
              id="catalog-search"
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim().length > 0) {
                  document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              placeholder="Busca por película, serie, director o plataforma (ej. Villeneuve, Filmin, Max)..."
              className="w-full bg-transparent text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="rounded p-1.5 text-[#A1A1AA] hover:text-[#F4F4F5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      <main className="mx-auto max-w-[1200px] px-6">
        {/* Hero Editorial Masthead */}
        <section className="py-12 md:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#F2B705]">
                  Guía editorial para cinéfilos
                </p>
                <h1 className="mt-4 font-display text-5xl leading-[1.04] font-bold tracking-tight text-balance text-[#F4F4F5] sm:text-6xl lg:text-7xl">
                  CINE FANS
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
                  Las películas y series más vistas del momento presentadas en gran formato. Pulsa sobre
                  cualquier portada para consultar todas las plataformas donde está disponible, sus precios
                  mensuales y anuales y el enlace directo para suscribirte.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#lo-mas-visto"
                  className="inline-flex items-center rounded-lg bg-[#F2B705] px-6 py-3 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#FACC15] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                >
                  Ver lo más visto
                </a>
                <a
                  href="#catalogo"
                  className="inline-flex items-center rounded-lg border border-[#27272A] bg-[#121215] px-6 py-3 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#3F3F46] hover:bg-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                >
                  Explorar por categorías
                </a>
                <PWAInstallButton />
              </div>
            </div>

            {/* Featured #1 Poster Spotlight */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#27272A] bg-[#121215] p-5">
                <div className="mb-3 flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span className="font-medium text-[#F2B705]">Destacado n.º 1 esta semana</span>
                  <span className="font-mono tabular-nums">Clic en la portada</span>
                </div>
                <PosterCard item={featuredSpotlight} priority />
              </div>
            </div>
          </div>

          {/* 4-column overview strip below hero split */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-[#27272A] py-6 md:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#F4F4F5]">
                {CATALOG_TITLES.length}
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">Películas y series seleccionadas</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#F4F4F5]">
                {CINEMA_CATEGORIES.length}
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">Categorías de cine en cabecera</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#F4F4F5]">
                {Object.keys(PLATFORMS).length}
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">Plataformas comparadas al detalle</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#F2B705]">Mes / Año</p>
              <p className="mt-1 text-xs text-[#A1A1AA]">Tarifas oficiales y enlaces directos</p>
            </div>
          </div>
        </section>

        {/* Section 1: Lo más visto — Películas */}
        <section id="lo-mas-visto" className="scroll-mt-24 py-10">
          <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#27272A] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#F2B705]">
                Selección semanal
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                Lo más visto en películas
              </h2>
            </div>
            <p className="text-sm text-[#A1A1AA]">
              Pulsa en cualquier portada para ver dónde verla y suscribirte.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3">
            {topMovies.map((movie, idx) => (
              <PosterCard
                key={movie.id}
                item={movie}
                priority={idx < 3}
                rankLabel={`Top 0${idx + 1}`}
              />
            ))}
          </div>
        </section>

        {/* Section 2: Lo más visto — Series */}
        <section className="py-12">
          <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#27272A] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#F2B705]">
                Ficción imprescindible
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                Lo más visto en series
              </h2>
            </div>
            <p className="text-sm text-[#A1A1AA]">
              Temporadas completas, calidad 4K y comparativa de tarifas.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3">
            {topSeries.map((series, idx) => (
              <PosterCard
                key={series.id}
                item={series}
                priority={idx < 3}
                rankLabel={`Top 0${idx + 1}`}
              />
            ))}
          </div>
        </section>

        {/* Section 3: Full Filterable Catalog by Category */}
        <section id="catalogo" className="scroll-mt-24 py-12">
          <div className="mb-8 border-b border-[#27272A] pb-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#F2B705]">
                  Archivo completo
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                  Catálogo por categorías
                </h2>
              </div>

              {/* Format segmented control */}
              <div
                role="group"
                aria-label="Filtrar por formato"
                className="inline-flex self-start rounded-lg border border-[#27272A] bg-[#121215] p-1"
              >
                {(
                  [
                    { id: 'all', label: 'Todo' },
                    { id: 'pelicula', label: 'Películas' },
                    { id: 'serie', label: 'Series' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveType(tab.id)}
                    className={`rounded-md px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                      activeType === tab.id
                        ? 'bg-[#F2B705] text-[#09090B] font-semibold'
                        : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category filter bar synced with header dropdown */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory('Todas')}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  activeCategory === 'Todas'
                    ? 'border-[#F2B705] bg-[#F2B705]/15 text-[#F2B705]'
                    : 'border-[#27272A] bg-[#121215] text-[#D4D4D8] hover:border-[#3F3F46] hover:text-[#F4F4F5]'
                }`}
              >
                Todas las categorías
              </button>

              {CINEMA_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    activeCategory === category
                      ? 'border-[#F2B705] bg-[#F2B705]/15 text-[#F2B705]'
                      : 'border-[#27272A] bg-[#121215] text-[#D4D4D8] hover:border-[#3F3F46] hover:text-[#F4F4F5]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredCatalog.length > 0 ? (
            <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCatalog.map((item) => (
                <PosterCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#27272A] bg-[#121215] px-6 py-16 text-center">
              <p className="font-display text-2xl font-semibold text-[#F4F4F5]">
                No hay títulos que coincidan con tu filtro
              </p>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Prueba otra categoría de cine o limpia el término de búsqueda para ver todo el catálogo.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveType('all');
                  setActiveCategory('Todas');
                  setSearchQuery('');
                }}
                className="mt-6 inline-flex items-center rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-[#FACC15] cursor-pointer"
              >
                Restablecer filtros
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
      <OfflineIndicator />
    </div>
  );
}
