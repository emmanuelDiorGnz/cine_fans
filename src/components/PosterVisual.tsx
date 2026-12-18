import React, { useState } from 'react';
import { CatalogTitle } from '../data/catalog';

interface PosterVisualProps {
  item: CatalogTitle;
  priority?: boolean;
  className?: string;
}

function GeometricMotif({ motif, accent }: { motif: CatalogTitle['posterTheme']['motif']; accent: string }) {
  switch (motif) {
    case 'eclipse':
      return (
        <svg viewBox="0 0 300 400" className="w-full h-full" aria-hidden="true">
          <circle cx="150" cy="145" r="72" fill="none" stroke={accent} strokeWidth="1.5" strokeOpacity="0.85" />
          <circle cx="150" cy="145" r="56" fill={accent} fillOpacity="0.12" />
          <circle cx="162" cy="140" r="50" fill="#09090B" />
          <line x1="40" y1="260" x2="260" y2="260" stroke={accent} strokeWidth="1" strokeOpacity="0.35" />
          <line x1="70" y1="274" x2="230" y2="274" stroke={accent} strokeWidth="0.75" strokeOpacity="0.2" />
        </svg>
      );
    case 'spiral':
      return (
        <svg viewBox="0 0 300 400" className="w-full h-full" aria-hidden="true">
          <circle cx="150" cy="155" r="95" fill="none" stroke={accent} strokeWidth="1" strokeOpacity="0.25" />
          <circle cx="150" cy="155" r="72" fill="none" stroke={accent} strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="150" cy="155" r="49" fill="none" stroke={accent} strokeWidth="1.25" strokeOpacity="0.7" />
          <circle cx="150" cy="155" r="24" fill="none" stroke={accent} strokeWidth="1.5" strokeOpacity="0.95" />
          <line x1="150" y1="35" x2="150" y2="275" stroke={accent} strokeWidth="0.75" strokeOpacity="0.3" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 300 400" className="w-full h-full" aria-hidden="true">
          <polygon
            points="150,55 245,235 55,235"
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
            strokeOpacity="0.85"
          />
          <polygon
            points="150,95 215,215 85,215"
            fill={accent}
            fillOpacity="0.1"
            stroke={accent}
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <line x1="35" y1="185" x2="265" y2="125" stroke={accent} strokeWidth="1" strokeOpacity="0.5" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 300 400" className="w-full h-full" aria-hidden="true">
          <path
            d="M 75 265 L 75 150 A 75 75 0 0 1 225 150 L 225 265"
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
            strokeOpacity="0.8"
          />
          <path
            d="M 102 265 L 102 155 A 48 48 0 0 1 198 155 L 198 265"
            fill={accent}
            fillOpacity="0.1"
            stroke={accent}
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <line x1="55" y1="265" x2="245" y2="265" stroke={accent} strokeWidth="1" strokeOpacity="0.45" />
        </svg>
      );
    case 'frame':
      return (
        <svg viewBox="0 0 300 400" className="w-full h-full" aria-hidden="true">
          <rect x="52" y="60" width="196" height="220" fill="none" stroke={accent} strokeWidth="1.25" strokeOpacity="0.7" />
          <rect x="74" y="82" width="152" height="176" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="0.9" strokeOpacity="0.4" />
          <line x1="150" y1="60" x2="150" y2="280" stroke={accent} strokeWidth="0.75" strokeOpacity="0.25" />
          <line x1="52" y1="170" x2="248" y2="170" stroke={accent} strokeWidth="0.75" strokeOpacity="0.25" />
        </svg>
      );
    case 'grid':
    default:
      return (
        <svg viewBox="0 0 300 400" className="w-full h-full" aria-hidden="true">
          <rect x="60" y="65" width="180" height="205" fill="none" stroke={accent} strokeWidth="1.25" strokeOpacity="0.65" />
          <line x1="120" y1="65" x2="120" y2="270" stroke={accent} strokeWidth="0.9" strokeOpacity="0.35" />
          <line x1="180" y1="65" x2="180" y2="270" stroke={accent} strokeWidth="0.9" strokeOpacity="0.35" />
          <line x1="60" y1="133" x2="240" y2="133" stroke={accent} strokeWidth="0.9" strokeOpacity="0.35" />
          <line x1="60" y1="201" x2="240" y2="201" stroke={accent} strokeWidth="0.9" strokeOpacity="0.35" />
        </svg>
      );
  }
}

export const PosterVisual: React.FC<PosterVisualProps> = ({ item, priority = false, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(item.posterImage) && !imgFailed;

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#27272A] bg-[#121215] ${className}`}
      style={{
        backgroundImage: `linear-gradient(165deg, ${item.posterTheme.bgFrom} 0%, ${item.posterTheme.bgTo} 100%)`,
      }}
    >
      {showImage && item.posterImage ? (
        <img
          src={item.posterImage}
          alt={`Portada de ${item.title}, dirigida por ${item.director}`}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between p-6 select-none">
          <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#A1A1AA]">
            <span>{item.posterTheme.editionLabel}</span>
            <span className="font-mono tabular-nums">{item.year}</span>
          </div>

          <div className="relative my-auto flex items-center justify-center py-4">
            <div className="w-full max-w-[210px] transition-transform duration-300 ease-out group-hover:scale-[1.04]">
              <GeometricMotif motif={item.posterTheme.motif} accent={item.posterTheme.accent} />
            </div>
          </div>

          <div className="border-t border-white/15 pt-4">
            <p className="font-display text-2xl leading-tight font-semibold tracking-tight text-[#F4F4F5]">
              {item.title}
            </p>
            <p className="mt-1 text-xs tracking-wide text-[#A1A1AA]">
              {item.directorRole}: {item.director}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
