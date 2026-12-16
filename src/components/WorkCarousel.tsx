import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* Trabajos reales hechos en MINJIN (fotos tratadas: nitidez, contraste y color). */
const WORKS = [
  { src: 'assets/trabajos/unas-invierno-tips.webp', title: 'Colección invierno', caption: 'Stiletto con perlas, copos y glitter', pos: '50% 75%' },
  { src: 'assets/trabajos/unas-rosa-dorado.webp', title: 'Milky rosa & dorado', caption: 'Rosa lechoso con destellos y puntos dorados', pos: '45% 70%' },
  { src: 'assets/trabajos/unas-borgona-negro.webp', title: 'Borgoña & negro', caption: 'Almendra con efecto pincelada', pos: '45% 55%' },
  { src: 'assets/trabajos/unas-francesa.webp', title: 'Francesa natural', caption: 'Nude con punta blanca y un cristal', pos: '50% 60%' },
  { src: 'assets/trabajos/unas-calavera.webp', title: 'Nail art calavera', caption: 'Calavera en blanco y negro con borgoña', pos: '50% 50%' },
];

interface WorkCarouselProps {
  onPreviewImage: (img: { src: string; title: string }) => void;
}

export function WorkCarousel({ onPreviewImage }: WorkCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('[data-card]');
    track.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 16), behavior: 'smooth' });
  };

  return (
    <div className="mt-16">
      <div className="mb-8 text-center">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.26em] text-[#B06776] uppercase">
            Hecho en MINJIN
          </span>
          <h3 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold text-[#3E1824] sm:text-5xl">
            Nuestros{' '}
            <span className="font-[family-name:var(--font-script)] font-normal text-[#B06776]">trabajos</span>
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#6B3A48]">Desliza para ver más · toca una foto para verla en grande.</p>
        </div>
      </div>

      <div
        ref={trackRef}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {WORKS.map((work, idx) => (
          <motion.button
            key={work.src}
            data-card
            type="button"
            onClick={() => onPreviewImage({ src: work.src, title: `${work.title} — MINJIN GLAM STUDIO` })}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: idx * 0.06 }}
            className="group relative w-[74vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-[1.75rem] border border-[#E898AA]/30 text-left shadow-md sm:w-[300px] sm:snap-start"
          >
            <img
              src={work.src}
              alt={`${work.title}: ${work.caption} — MINJIN GLAM STUDIO`}
              loading="lazy"
              style={{ objectPosition: work.pos }}
              className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3E1824]/75 via-transparent to-transparent" />
            <div className="absolute right-4 bottom-4 left-4 text-white">
              <p className="font-[family-name:var(--font-display)] text-xl font-semibold leading-tight">{work.title}</p>
              <p className="mt-0.5 line-clamp-1 text-[11px] text-[#FDE4EA]/85">{work.caption}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Flechas centradas bajo el carrusel (en computadora), lejos de los botones fijos */}
        <div className="mt-4 hidden justify-center gap-3 sm:flex">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => scrollBy(dir)}
              aria-label={dir === -1 ? 'Trabajo anterior' : 'Siguiente trabajo'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E898AA]/50 bg-white text-[#B06776] shadow-sm transition hover:bg-[#B06776] hover:text-white"
            >
              {dir === -1 ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
            </button>
          ))}
        </div>
    </div>
  );
}
