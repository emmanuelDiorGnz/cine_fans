import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import DetailApp from './DetailApp.tsx';
import './index.css';

registerSW({ immediate: true });

createRoot(document.getElementById('root')!).render(<DetailApp />);
