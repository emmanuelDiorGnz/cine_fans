import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CatalogTitle } from '../data/catalog';
import { PosterVisual } from './PosterVisual';

interface PosterCardProps {
  item: CatalogTitle;
  priority?: boolean;
  rankLabel?: string;
}

export const PosterCard: React.FC<PosterCardProps> = ({ item, priority = false, rankLabel }) => {
  return (
    <a
      href={`./detalle.html?id=${encodeURIComponent(item.id)}`}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705]"
    >
      <PosterVisual item={item} priority={priority} />

      <div className="mt-4 space-y-1.5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl leading-snug font-semibold tracking-tight text-[#F4F4F5] transition-colors duration-150 group-hover:text-[#F2B705]">
            {item.title}
          </h3>
          <ArrowUpRight
            className="mt-1.5 h-4 w-4 shrink-0 text-[#71717A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2B705]"
            aria-hidden="true"
          />
        </div>

        <p className="text-sm font-medium text-[#D4D4D8]">
          {item.directorRole}: <span className="text-[#F4F4F5]">{item.director}</span>
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-[#A1A1AA]">
          {rankLabel && (
            <>
              <span className="font-mono font-medium text-[#F2B705]">{rankLabel}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span>{item.type === 'pelicula' ? 'Película' : 'Serie'}</span>
          <span aria-hidden="true">·</span>
          <span>{item.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{item.year}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {item.platforms.length} {item.platforms.length === 1 ? 'plataforma' : 'plataformas'}
          </span>
        </div>
      </div>
    </a>
  );
};
