import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Sparkles, Heart } from 'lucide-react';
import { EDITORIAL_LOOKBOOK, type LookbookItem } from '../data/studioData';
import { TiltCard } from './TiltCard';

interface EditorialLookbookProps {
  onPreviewImage: (img: { src: string; title: string }) => void;
  onBookStyle: (styleName: string) => void;
}

const FILTER_TABS: Array<{ id: 'todos' | 'unas' | 'pestanas' | 'backstage'; label: string }> = [
  { id: 'todos', label: '✦ Todo el Lookbook' },
  { id: 'unas', label: '💅 Uñas & 2027' },
  { id: 'pestanas', label: '✨ Pestañas Editorial' },
  { id: 'backstage', label: '🎀 Precisión Pro' },
];

export function EditorialLookbook({ onPreviewImage, onBookStyle }: EditorialLookbookProps) {
  const [filter, setFilter] = useState<'todos' | 'unas' | 'pestanas' | 'backstage'>('todos');

  const items: LookbookItem[] =
    filter === 'todos'
      ? EDITORIAL_LOOKBOOK
      : EDITORIAL_LOOKBOOK.filter((item) => item.category === filter);

  return (
    <div className="mt-20">
      <div className="mb-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FDE4EA] to-[#FCE7F3] px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#B06776] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
            Inspiración Editorial & Tendencias 2027
          </span>
          <h3 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold text-[#3E1824] sm:text-5xl">
            Lookbook{' '}
            <span className="font-[family-name:var(--font-script)] text-5xl font-normal text-[#B06776] sm:text-6xl">
              Vibrante
            </span>
          </h3>
        </div>

        {/* Morphing Filter Pills (#98, #106) */}
        <div className="flex flex-wrap gap-2 rounded-3xl border border-[#E898AA]/35 bg-white/80 p-1.5 shadow-sm backdrop-blur-md">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active ? 'text-white' : 'text-[#5C2A36] hover:text-[#B06776]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="lookbookFilterPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B06776] via-[#D9468F] to-[#B06776] shadow-[0_8px_22px_-6px_rgba(217,70,143,0.65)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vibrant Color-Shadow Bento Grid (#176, #17, #26, #44) */}
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.25) }}
              className={item.featured && filter === 'todos' ? 'sm:col-span-2 lg:col-span-2' : ''}
            >
              <TiltCard
                maxTilt={7}
                className={`group relative h-full overflow-hidden rounded-[2rem] border border-white/80 bg-[#260E16] shadow-[0_18px_45px_-20px_rgba(62,24,36,0.38)] transition-all duration-500 ${item.glowShadow}`}
              >
                <div
                  className={`relative overflow-hidden ${
                    item.featured && filter === 'todos' ? 'h-80 sm:h-96' : 'h-80'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                      item.objectPosition ?? 'object-center'
                    }`}
                  />

                  {/* Dynamic Rich Color Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F0911]/90 via-[#1F0911]/25 to-transparent transition-opacity duration-300 group-hover:from-[#1F0911]/95" />

                  {/* Top Tag & Zoom Button */}
                  <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase backdrop-blur-md ${item.badgeColor}`}
                    >
                      {item.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => onPreviewImage({ src: item.src, title: item.title })}
                      aria-label={`Ampliar ${item.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-black/40 text-white backdrop-blur-md transition hover:scale-110 hover:bg-[#EC4899]"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Bottom Hover Reveal Content (#21) */}
                  <div className="absolute right-5 bottom-5 left-5 text-white">
                    <h4 className="font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight sm:text-3xl">
                      {item.title}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-xs text-[#FDE4EA]/85">{item.subtitle}</p>
                    {item.decorative && (
                      <p className="mt-1 text-[10px] tracking-wide text-[#FDE4EA]/60 italic">
                        Imagen ilustrativa · crédito a su autor original
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        onBookStyle(
                          item.decorative ? 'Análisis de ojos de cortesía' : `Estilo "${item.title}"`
                        )
                      }
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#F9B8CE]/50 bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-[#EC4899] hover:border-[#EC4899]"
                    >
                      <Heart className="h-3 w-3 fill-current" />
                      {item.decorative ? 'Agenda tu análisis de ojos' : 'Quiero este estilo'}
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
