// Efectos de sonido del sitio con Web Audio: arrancan sin retraso y se pueden programar en secuencia.
// El navegador mantiene el audio suspendido hasta el primer toque del visitante; unlockSfx() lo libera.

const FILES = {
  riser: 'assets/audio/riser.mp3',
  reflexion: 'assets/audio/reflexion.mp3',
  coreano: 'assets/audio/frase-coreano.mp3',
  click: 'assets/audio/click.mp3',
  whoosh: 'assets/audio/whoosh.mp3',
  zoom: 'assets/audio/zoom.mp3',
} as const;

export type SfxName = keyof typeof FILES;

/** La entrada (pantalla "Adelante" y su secuencia sonora) sigue en curso hasta que se dispara 'minjin:entrada-fin'. */
export const intro = { done: false };

let ctx: AudioContext | null = null;
const buffers: Partial<Record<SfxName, Promise<AudioBuffer | null>>> = {};

function getCtx(): AudioContext | null {
  if (ctx) return ctx;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  return ctx;
}

function load(name: SfxName): Promise<AudioBuffer | null> {
  const c = getCtx();
  if (!c) return Promise.resolve(null);
  buffers[name] ??= fetch(FILES[name])
    .then((r) => r.arrayBuffer())
    .then((data) => c.decodeAudioData(data))
    .catch(() => null);
  return buffers[name]!;
}

/** Descarga y decodifica los sonidos por adelantado. */
export function preloadSfx() {
  (Object.keys(FILES) as SfxName[]).forEach(load);
}

/** Debe llamarse dentro de un toque o clic del visitante. */
export function unlockSfx() {
  const c = getCtx();
  if (c && c.state !== 'running') void c.resume();
}

/** Reproduce un sonido; `delay` en segundos desde ahora, `offset` = desde qué segundo del archivo. */
export function playSfx(name: SfxName, opts: { delay?: number; offset?: number; volume?: number } = {}) {
  const c = getCtx();
  if (!c) return;
  const startAt = c.currentTime + (opts.delay ?? 0);
  void load(name).then((buffer) => {
    if (!buffer) return;
    const src = c.createBufferSource();
    const gain = c.createGain();
    gain.gain.value = opts.volume ?? 1;
    src.buffer = buffer;
    src.connect(gain).connect(c.destination);
    src.start(Math.max(startAt, c.currentTime), opts.offset ?? 0);
  });
}

/** Sonido de clic en cualquier parte de la página. */
export function installClickSound() {
  const onClick = () => {
    unlockSfx();
    if (!intro.done) return; // durante la entrada solo suena su propia secuencia
    playSfx('click', { volume: 1 });
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
