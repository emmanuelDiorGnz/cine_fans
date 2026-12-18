import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 rounded-lg border border-[#F2B705]/40 bg-[#121215] px-5 py-3 text-sm font-medium text-[#F2B705] transition-colors duration-150 hover:border-[#F2B705] hover:bg-[#F2B705]/10 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>Instalar app</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#F2B705]/40 bg-[#121215] px-5 py-3 text-sm font-medium text-[#F2B705] transition-colors duration-150 hover:border-[#F2B705] hover:bg-[#F2B705]/10 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
        >
          <Share className="h-4 w-4" aria-hidden="true" />
          <span>Instalar en iOS</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <div className="w-full max-w-sm rounded-2xl border border-[#27272A] bg-[#121215] p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-4">
                <h3 id="ios-install-title" className="font-display text-xl font-semibold text-[#F4F4F5]">
                  Instalar CINE FANS en iPhone o iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Cerrar instrucciones"
                  className="rounded-lg p-1 text-[#A1A1AA] hover:text-[#F4F4F5] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#D4D4D8]">
                <li>1. Pulsa el botón Compartir en la barra inferior o superior de Safari.</li>
                <li>2. Desliza hacia abajo y selecciona Añadir a pantalla de inicio.</li>
                <li>3. Confirma con Añadir para abrir CINE FANS como aplicación independiente.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full rounded-lg bg-[#F2B705] py-2.5 text-sm font-semibold text-[#09090B] hover:bg-[#FACC15] cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
