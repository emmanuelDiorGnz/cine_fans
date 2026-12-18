import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2.5 rounded-lg border border-[#F2B705]/40 bg-[#121215] px-4 py-2.5 text-xs font-medium text-[#F4F4F5] shadow-xl"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-[#F2B705]" aria-hidden="true" />
      <span>Sin conexión · Mostrando el catálogo guardado en caché</span>
    </div>
  );
};
