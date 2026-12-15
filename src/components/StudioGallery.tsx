import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

/* Fotos reales de las instalaciones (inauguración, 1-dic-2026). Sin repetir las del resto del sitio. */
const STUDIO_PHOTOS = [
  { src: 'assets/studio/rincon-pedicure.jpg', title: 'Rincón de pedicure', caption: 'Sillón concha rosa sobre tarima de mármol' },
  { src: 'assets/studio/vista-ventanal.jpg', title: 'Luz natural', caption: 'Estación de manicure junto al ventanal de Av. Morelos' },
  { src: 'assets/studio/estacion-detalle.jpg', title: 'Estación de manicure', caption: 'Apoyabrazos acojinado y equipo profesional' },
  { src: 'assets/studio/coleccion-geles.jpg', title: 'Nuestra colección', caption: 'Geles de color y cat eye para elegir tu tono' },
  { src: 'assets/studio/sala-espera.jpg', title: 'Sala de espera & café', caption: 'Sofá blush, café y algo dulce mientras esperas' },
  { src: 'assets/studio/mesa-bienvenida.jpg', title: 'Bienvenida', caption: 'Detalles coquette desde que entras' },
  { src: 'assets/studio/brindis-estudio.jpg', title: 'Un espacio para disfrutar', caption: 'Vista del estudio desde la barra' },
];

interface StudioGalleryProps {
  onPreviewImage: (img: { src: string; title: string }) => void;
}

export function StudioGallery({ onPreviewImage }: StudioGalleryProps) {
  return (
    <div className="mt-16">
      <div className="mb-8 text-center">
        <span className="text-[11px] font-semibold tracking-[0.26em] text-[#B06776] uppercase">
          Instalaciones reales · Cuernavaca
        </span>
        <h3 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold text-[#3E1824] sm:text-5xl">
          Conoce nuestro{' '}
          <span className="font-[family-name:var(--font-script)] font-normal text-[#B06776]">estudio</span>
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#6B3A48]">
          Así se ve MINJIN por dentro. Toca cualquier foto para verla en grande.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {STUDIO_PHOTOS.map((photo, idx) => (
          <motion.button
            key={photo.src}
            type="button"
            onClick={() => onPreviewImage({ src: photo.src, title: `${photo.title} — MINJIN GLAM STUDIO` })}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: idx * 0.05 }}
            className={`group relative overflow-hidden rounded-[1.5rem] border border-[#E898AA]/30 text-left shadow-md ${
              idx === 0 ? 'col-span-2 row-span-2' : idx >= 5 ? 'lg:col-span-2' : ''
            }`}
          >
            <img
              src={photo.src}
              alt={`${photo.title}: ${photo.caption} — MINJIN GLAM STUDIO`}
              loading="lazy"
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                idx === 0 ? 'h-full min-h-64' : idx >= 5 ? 'aspect-[4/3] lg:aspect-[8/3]' : 'aspect-[4/3]'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3E1824]/75 via-transparent to-transparent" />
            <div className="absolute right-3 bottom-3 left-3 text-white">
              <p className="font-[family-name:var(--font-display)] text-lg font-semibold leading-tight sm:text-xl">
                {photo.title}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[11px] text-[#FDE4EA]/85">{photo.caption}</p>
            </div>
            <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/35 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
              <Eye className="h-4 w-4" />
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
