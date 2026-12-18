import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-24 border-t border-[#27272A] bg-[#09090B]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="./index.html" className="font-display text-xl font-bold tracking-tight text-[#F4F4F5]">
            CINE FANS
          </a>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            Guía editorial para cinéfilos · Portadas, direcciones y plataformas de streaming en España.
          </p>
        </div>

        <nav aria-label="Enlaces del pie de página" className="flex flex-wrap items-center gap-6 text-sm text-[#A1A1AA]">
          <a href="./index.html" className="hover:text-[#F4F4F5] transition-colors">
            Lo más visto
          </a>
          <a href="./index.html?tipo=pelicula#catalogo" className="hover:text-[#F4F4F5] transition-colors">
            Películas
          </a>
          <a href="./index.html?tipo=serie#catalogo" className="hover:text-[#F4F4F5] transition-colors">
            Series
          </a>
          <a href="./index.html#catalogo" className="hover:text-[#F4F4F5] transition-colors">
            Categorías
          </a>
        </nav>
      </div>
    </footer>
  );
};
