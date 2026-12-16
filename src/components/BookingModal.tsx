import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CalendarHeart, Send, Copy, Check, Sparkles } from 'lucide-react';
import { buildWhatsAppBookingUrl, STUDIO_INFO } from '../data/studioData';

interface BookingModalProps {
  open: boolean;
  initialService: string;
  onClose: () => void;
  onNotify: (message: string) => void;
}

const QUICK_SERVICES = [
  'Promo Gel + Rubber ($150)',
  'Promo Gel Manos + Pies ($200)',
  'Pestañas Efecto Wispy / Anime',
  'Set Híbrido Glam de Pestañas',
  'Combo Uñas + Pestañas Diciembre',
];

// Martes a sábado de 9 am a 5 pm; la última cita es a las 3 pm
const TIME_SLOTS = ['Mañana (9am–12pm)', 'Mediodía (12pm–3pm, última cita 3pm)'];

export function BookingModal({ open, initialService, onClose, onNotify }: BookingModalProps) {
  const [name, setName] = useState('');
  const [service, setService] = useState(initialService || QUICK_SERVICES[0]);
  const [datePreference, setDatePreference] = useState('');
  const [timePreference, setTimePreference] = useState(TIME_SLOTS[1]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppBookingUrl({
      name,
      service,
      datePreference,
      timePreference,
      notes,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
    onNotify('¡Mensaje listo! Te redirigimos a WhatsApp para confirmar tu cita ♡');
    onClose();
  };

  const handleCopySummary = async () => {
    const summary = `Cita ${STUDIO_INFO.fullName} 🎀 | Nombre: ${name || 'Por confirmar'} | Servicio: ${service} | Día: ${datePreference || 'Flexible'} | Horario: ${timePreference}${notes ? ` | Notas: ${notes}` : ''}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      onNotify('Resumen de cita copiado al portapapeles ✨');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('Puedes enviar tu cita directamente por WhatsApp ♡');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#250D15]/60 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[2rem] border border-[#E898AA]/45 bg-[#FDF9F8] p-6 shadow-[0_32px_90px_-16px_rgba(37,13,21,0.55)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ventana"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#FDE4EA] text-[#4A1F2B] transition hover:bg-[#F9B8CE]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#B06776] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
              Agenda Abierta · Diciembre
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#3E1824] sm:text-4xl">
              Asegura tu momento <span className="font-[family-name:var(--font-script)] text-4xl font-normal text-[#B06776]">Glam</span>
            </h3>
            <p className="mt-1 text-sm text-[#6E3E4B]">
              Personaliza tu solicitud y envíala en un clic por WhatsApp.
            </p>

            <form onSubmit={handleSubmitWhatsApp} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#6E3E4B] uppercase">
                  Tu nombre
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Sofía Martínez"
                  className="w-full rounded-2xl border border-[#E898AA]/45 bg-white px-4 py-3 text-sm text-[#3E1824] outline-none transition focus:border-[#B06776] focus:ring-2 focus:ring-[#F9B8CE]/50"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#6E3E4B] uppercase">
                  Servicio elegido
                </label>
                <div className="flex flex-wrap gap-2">
                  {QUICK_SERVICES.map((item) => {
                    const active = service === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setService(item)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                          active
                            ? 'bg-[#B06776] text-white shadow-md'
                            : 'border border-[#E898AA]/40 bg-white text-[#5C2A36] hover:bg-[#FDE4EA]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-2.5 w-full rounded-2xl border border-[#E898AA]/45 bg-white px-4 py-2.5 text-sm text-[#3E1824] outline-none focus:border-[#B06776]"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#6E3E4B] uppercase">
                    Día ideal
                  </label>
                  <input
                    type="date"
                    value={datePreference}
                    onChange={(e) => setDatePreference(e.target.value)}
                    className="w-full rounded-2xl border border-[#E898AA]/45 bg-white px-4 py-2.5 text-sm text-[#3E1824] outline-none focus:border-[#B06776]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#6E3E4B] uppercase">
                    Horario preferido
                  </label>
                  <select
                    value={timePreference}
                    onChange={(e) => setTimePreference(e.target.value)}
                    className="w-full rounded-2xl border border-[#E898AA]/45 bg-white px-3.5 py-2.5 text-sm text-[#3E1824] outline-none focus:border-[#B06776]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#6E3E4B] uppercase">
                  Tonos o idea de diseño (opcional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej. Milky pink + perlas, o pestañas wispy naturales..."
                  className="w-full resize-none rounded-2xl border border-[#E898AA]/45 bg-white px-4 py-2.5 text-sm text-[#3E1824] outline-none focus:border-[#B06776]"
                />
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="light-sweep flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B06776] via-[#C87687] to-[#B06776] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(176,103,118,0.7)] transition hover:brightness-105"
                >
                  <Send className="h-4 w-4" />
                  Enviar por WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#E898AA]/50 bg-white px-4 py-3.5 text-xs font-semibold text-[#5C2A36] transition hover:bg-[#FDE4EA]"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copiado' : 'Copiar texto'}
                </button>
              </div>
              <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#8B5564]">
                <CalendarHeart className="h-3.5 w-3.5 text-[#E898AA]" />
                Ubicación: {STUDIO_INFO.addressLine}, Cuernavaca
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
