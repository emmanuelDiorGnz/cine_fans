import React from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if ('serviceWorker' in navigator) {
  registerSW({ immediate: true });
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] flex flex-col items-center justify-center p-6 text-center">
          <h1 className="font-display text-3xl font-bold">CINE FANS</h1>
          <p className="mt-3 text-sm text-[#A1A1AA]">
            Ocurrió un problema al cargar la página. Recarga para intentarlo de nuevo.
          </p>
          <a
            href="./index.html"
            className="mt-6 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#09090B]"
          >
            Recargar
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>,
);
