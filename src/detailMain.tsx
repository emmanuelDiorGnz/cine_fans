import React from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import DetailApp from './DetailApp.tsx';
import './index.css';

if ('serviceWorker' in navigator) {
  registerSW({ immediate: true });
}

class DetailErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] flex flex-col items-center justify-center p-6 text-center">
          <h1 className="font-display text-3xl font-bold">CINE FANS</h1>
          <p className="mt-3 text-sm text-[#A1A1AA]">
            No se pudo cargar la ficha solicitada. Vuelve al catálogo principal.
          </p>
          <a
            href="./index.html"
            className="mt-6 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#09090B]"
          >
            Volver a CINE FANS
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <DetailErrorBoundary>
    <DetailApp />
  </DetailErrorBoundary>,
);
