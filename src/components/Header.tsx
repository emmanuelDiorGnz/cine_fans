import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { CATALOG_TITLES, CINEMA_CATEGORIES, CinemaCategory, MediaType } from '../data/catalog';

interface HeaderProps {
  currentPage: 'home' | 'detail';
  activeType?: 'all' | MediaType;
  activeCategory?: 'Todas' | CinemaCategory;
  onSelectType?: (type: 'all' | MediaType) => void;
  onSelectCategory?: (category: 'Todas' | CinemaCategory) => void;
  onToggleSearch?: () => void;
  searchOpen?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  activeType = 'all',
  activeCategory = 'Todas',
  onSelectType,
  onSelectCategory,
  onToggleSearch,
  searchOpen = false,
}) => {
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCategoriesOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setCategoriesOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const countByCategory = (cat: CinemaCategory) =>
    CATALOG_TITLES.filter((item) => item.category === cat || item.tags.includes(cat)).length;

  const handleNavClick = (type: 'all' | MediaType) => {
    setCategoriesOpen(false);
    setMobileMenuOpen(false);
    if (currentPage === 'home' && onSelectType && onSelectCategory) {
      onSelectType(type);
      onSelectCategory('Todas');
      const el = document.getElementById(type === 'all' ? 'lo-mas-visto' : 'catalogo');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const url = type === 'all' ? './index.html' : `./index.html?tipo=${type}#catalogo`;
      window.location.href = url;
    }
  };

  const handleCategoryPick = (category: 'Todas' | CinemaCategory) => {
    setCategoriesOpen(false);
    setMobileMenuOpen(false);
    if (currentPage === 'home' && onSelectCategory && onSelectType) {
      onSelectType('all');
      onSelectCategory(category);
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const url =
        category === 'Todas'
          ? './index.html#catalogo'
          : `./index.html?categoria=${encodeURIComponent(category)}#catalogo`;
      window.location.href = url;
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="./index.html"
          onClick={(e) => {
            if (currentPage === 'home' && onSelectType && onSelectCategory) {
              e.preventDefault();
              onSelectType('all');
              onSelectCategory('Todas');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705]"
        >
          CINE FANS
        </a>

        {/* Zone 2: Concise single-line nav links + Categorías dropdown */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-7 text-sm font-medium">
          <button
            type="button"
            onClick={() => handleNavClick('all')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705] ${
              currentPage === 'home' && activeType === 'all' && activeCategory === 'Todas'
                ? 'text-[#F2B705]'
                : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
            }`}
          >
            Inicio
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('pelicula')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705] ${
              currentPage === 'home' && activeType === 'pelicula'
                ? 'text-[#F2B705]'
                : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
            }`}
          >
            Películas
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('serie')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705] ${
              currentPage === 'home' && activeType === 'serie'
                ? 'text-[#F2B705]'
                : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
            }`}
          >
            Series
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={categoriesOpen}
              aria-haspopup="menu"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705] ${
                categoriesOpen || (currentPage === 'home' && activeCategory !== 'Todas')
                  ? 'text-[#F2B705]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              <span>Categorías</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${categoriesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {categoriesOpen && (
              <div
                role="menu"
                aria-label="Categorías de cine"
                className="absolute left-0 top-full mt-3 w-72 rounded-xl border border-[#27272A] bg-[#121215] p-2 shadow-2xl"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleCategoryPick('Todas')}
                  className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                    activeCategory === 'Todas'
                      ? 'bg-[#F2B705]/15 text-[#F2B705] font-medium'
                      : 'text-[#F4F4F5] hover:bg-white/5'
                  }`}
                >
                  <span>Todas las categorías</span>
                  <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                    {CATALOG_TITLES.length}
                  </span>
                </button>

                <div className="my-1.5 border-t border-[#27272A]" />

                <div className="grid grid-cols-1 gap-0.5">
                  {CINEMA_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      role="menuitem"
                      onClick={() => handleCategoryPick(category)}
                      className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                        activeCategory === category
                          ? 'bg-[#F2B705]/15 text-[#F2B705] font-medium'
                          : 'text-[#D4D4D8] hover:bg-white/5 hover:text-[#F4F4F5]'
                      }`}
                    >
                      <span>{category}</span>
                      <span className="font-mono text-xs tabular-nums text-[#71717A]">
                        {countByCategory(category)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {currentPage === 'home' && onToggleSearch ? (
            <button
              type="button"
              onClick={onToggleSearch}
              className="hidden md:inline-flex items-center gap-2 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#FACC15] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{searchOpen ? 'Cerrar búsqueda' : 'Buscar título'}</span>
            </button>
          ) : (
            <a
              href="./index.html"
              className="hidden md:inline-flex items-center rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#FACC15] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
            >
              Explorar catálogo
            </a>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#27272A] text-[#F4F4F5] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#27272A] bg-[#121215] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleNavClick('all')}
                className="min-h-[44px] rounded-lg border border-[#27272A] px-4 py-2 text-sm font-medium text-[#F4F4F5]"
              >
                Inicio
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('pelicula')}
                className="min-h-[44px] rounded-lg border border-[#27272A] px-4 py-2 text-sm font-medium text-[#F4F4F5]"
              >
                Películas
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('serie')}
                className="min-h-[44px] rounded-lg border border-[#27272A] px-4 py-2 text-sm font-medium text-[#F4F4F5]"
              >
                Series
              </button>
              {currentPage === 'home' && onToggleSearch && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onToggleSearch();
                  }}
                  className="min-h-[44px] rounded-lg bg-[#F2B705] px-4 py-2 text-sm font-semibold text-[#09090B]"
                >
                  Buscar título
                </button>
              )}
            </div>

            <div className="border-t border-[#27272A] pt-3">
              <p className="mb-2 text-xs font-medium text-[#A1A1AA]">Categorías de cine</p>
              <div className="grid grid-cols-2 gap-2">
                {CINEMA_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryPick(category)}
                    className={`min-h-[40px] rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                      activeCategory === category
                        ? 'bg-[#F2B705]/20 text-[#F2B705] font-medium'
                        : 'bg-[#09090B] text-[#D4D4D8]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
