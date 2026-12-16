import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Cada visita empieza desde la parte superior: el navegador no restaura la posición de la última vez
// (GSAP ScrollTrigger también recuerda y restaura la posición: se le borra y se fija en manual)
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.clearScrollMemory('manual');
const toTop = () => window.scrollTo(0, 0);
toTop();
window.addEventListener('load', toTop);
// Al volver con el botón Atrás (página guardada en caché) también arranca arriba
window.addEventListener('pageshow', (e) => {
  if (e.persisted) toTop();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
