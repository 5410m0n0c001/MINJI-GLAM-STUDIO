# CLAUDE.md — Contexto Completo del Proyecto MINJIN GLAM STUDIO

Este archivo proporciona el contexto completo del negocio, identidad de marca, arquitectura técnica, decisiones de diseño y reglas de despliegue para que **Claude** (o cualquier otro asistente/desarrollador) pueda continuar trabajando en este repositorio con total precisión.

---

## 1. Resumen del Negocio

- **Nombre oficial en logotipo y Google Maps:** `MINJIN GLAM STUDIO` *(el repositorio se llama `MINJI-GLAM-STUDIO`, pero en el logo oficial, flyers y Google Maps el nombre es `MINJIN` con N al final; mantener `MINJIN GLAM STUDIO` en todo el contenido visible)*.
- **Giro:** Estudio boutique especializado en **Uñas** (Gel, Rubber Base, Nail Art, Soft Gel) y **Pestañas** (Wispy/Anime, Clásicas, Híbridas, Volumen, Lash Lifting).
- **Ubicación exacta (Google Maps):**
  - Enlace corto: `https://maps.app.goo.gl/8c5GhAJMgt3EdBp6A`
  - Coordenadas: `18.9364283, -99.240128`
  - Zona: **Av. José María Morelos y Pavón, Col. Carolina / Tlaltenango, Cuernavaca, Morelos, C.P. 62190, México**.
- **WhatsApp oficial de citas:** `+52 777 499 5211` (`https://wa.me/527774995211`).
- **Promociones activas de Inauguración & Temporada (extraídas de los flyers oficiales):**
  1. **Gel + Rubber:** `$150 MXN` — *Incluye 2 tonos de gel sin diseño*.
  2. **Gel Manos + Pies (sobre uña natural):** `$200 MXN` — *Incluye 2 tonos de gel únicamente*.
  3. **Agenda Abierta para Diciembre (y temporada Año Nuevo 2027):** Uñas & Pestañas — *"¡Asegura tu cita y comienza el mes luciendo increíble! ♡"*.

---

## 2. Identidad Visual y Brand Kit (Resumen Rápido)

Ver detalle completo en `docs/BRAND_KIT.md` y análisis de mercado en `docs/TARGET_AUDIENCE_ANALYSIS.md`.

- **Estética:** *Coquette-Luxe × Seoul K-Beauty × Glam Vibrante* (lazos de satín rosa, estrella disco rosa facetada, perlas iridiscentes, destellos dorados y contrastes dramáticos en terciopelo plum-magenta).
- **Paleta oficial:**
  - Porcelain Silk: `#FDF9F8` (fondo principal limpio)
  - Blush Satin: `#FDE4EA` (tarjetas suaves y fondos coquette)
  - Cotton Ribbon: `#F9B8CE` (pinceladas de precio, lazos, energía Gen Z)
  - Minjin Rose: `#E898AA` (color firma del logotipo)
  - Mauve Berry: `#B06776` (titulares, botones principales y contraste)
  - Deep Plum Rose / Velvet Dark: `#3E1824` / `#250D15` (texto de alto contraste y secciones dark-glam 3D)
  - Hot Pink / Magenta Accent: `#EC4899` / `#F472B6` (sombras luminosas, guantes editoriales y energía vibrante)
  - Champagne Gold: `#D4AF6A` (destellos ✦, acentos de inauguración y reflejos 3D)
- **Tipografías (cargadas en `index.html`):**
  - Display Serif: `Cormorant Garamond`
  - Script Coquette: `Great Vibes`
  - UI / Cuerpo / Subtítulos tracked: `Plus Jakarta Sans`
- **Eslogan principal:** *"Brilla suave. Brilla MINJIN."*
- **Bio corta de Facebook (≤ 100 caracteres):**
  - `🎀 Estudio de uñas y pestañas en Cuernavaca ✨ Brilla suave, brilla MINJIN. Citas: 777 499 5211` (94 caracteres)
- **Público objetivo principal:** Mujeres **18–25 años (Gen Z / Universitarias en Cuernavaca — 55%)** y secundario **26–34 años (Millennials profesionistas — 30%)**.

---

## 3. Arquitectura Técnica del Sitio Web

- **Stack:** Vite 6 + React 19 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) + Three.js (`three`) + Framer Motion (`framer-motion`) + Lucide React (`lucide-react`).
- **Archivo central de datos (Single Source of Truth):** `src/data/studioData.ts`
  - Contiene `STUDIO_INFO`, `PROMO_ITEMS`, `SERVICES`, `FINISH_PRESETS_3D`, `EDITORIAL_LOOKBOOK`, `OFFICIAL_BRAND_GALLERY`, `FAQ_ITEMS` y `buildWhatsAppBookingUrl()`.
  - **Regla importante:** Para actualizar precios, horarios, redes sociales o fotos, editar primero `src/data/studioData.ts`.

### Secciones y Componentes Implementados
1. **`src/components/Preloader.tsx`** — Cortina de seda rosa (`Curtain Reveal #100`) con trazado SVG de destello 4 puntas (`#158`) y reveal animado del logotipo `MINJIN — GLAM STUDIO` (`#161`).
2. **`src/components/CustomCursor.tsx`** — Cursor animado personalizado (`#20`) con halo spotlight rosa-champagne (`#13`, `#14`) únicamente en dispositivos con puntero fino (`pointer: fine`).
3. **`src/components/Navbar.tsx`** — Barra flotante Glassmorphism (`#41`) + barra superior animada de progreso de scroll (`#142`) + menú móvil responsivo.
4. **`src/components/HeroScene3D.tsx`** — Escena WebGL interactiva en `Three.js`:
   - **Estrella Disco Rosa 3D facetada** procedimental (con mapa de mosaico espejo y bump map inspirada en `promo-inauguracion.jpeg`).
   - Anillos orbitales metálicos en Champagne Gold y Rose Metal (`#11`).
   - Perlas iridiscentes y destellos octaédricos flotantes (`#1`) + 240 partículas 3D (`#12`).
   - Parallax con cursor (`#8`, `#15`) y cámara reactiva al scroll (`#2`, `#9`, `#28`, `#39`).
5. **Promociones x Inauguración (en `src/App.tsx`)** — Tarjetas 3D Tilt con reflejo especular (`src/components/TiltCard.tsx`), titular *Outline to Fill* (`#93`), badges de precio fieles a los flyers oficiales (`$150` pincelada rosa y `$200` pill malva) y Lightbox para abrir los flyers originales.
6. **`src/components/ScrollGloveShowcase.tsx`** — Sección *"¡Estamos Abiertos! · Arte, Higiene & Precisión Glam"*:
   - **Guantes rosas recortados sin fondo (`public/assets/custom/pink-gloves-cutout.png`)** que emergen dinámicamente con el scroll (`useScroll` + `useTransform` + `useSpring`) con rotación sutil, sombras luminosas magenta/champagne y tipografía cinética en parallax detrás.
   - **Foto personalizada del guante rosa (`public/assets/custom/glove-minjin-te-esperamos.jpg`)** con texto escrito a mano `"MINJIN / ¡Te esperamos! ♡"` (reemplazando el original `"New Post"`).
   - Tarjetas de precisión macro (pinzas esterilizadas en vaso magenta + aplicación pelo a pelo).
7. **`src/components/GlamLab3D.tsx`** — **Laboratorio de Acabados 3D** (`#10`, `#169`, `#172`):
   - Escena Three.js interactiva 360° arrastrable con trío de uñas almendra 3D esculpidas con perlas en cutícula.
   - 4 acabados físicos en tiempo real (`Glazed Coquette Pearl`, `Ballet Rubber Milky`, `Mauve Berry Velvet`, `Champagne Disco Star`) que interpolan `color`, `clearcoat`, `iridescence` y `metalness`.
8. **Menú de Servicios (en `src/App.tsx`)** — Pestañas con transición *Shared Element* (`layoutId` de Framer Motion) entre **Uñas & Rubber Gel** y **Pestañas Glam**.
9. **`src/components/BeforeAfterSlider.tsx` & `src/components/EditorialLookbook.tsx`** — Comparador deslizable interactivo (`#78`), Bento Grid (`#176`), efecto *Ken Burns* (`#69`), y **Lookbook Vibrante** con filtros (`Todos`, `Uñas & 2027`, `Pestañas Editorial`, `Precisión Pro`), sombras de color dinámicas por tarjeta, 3D Tilt y Lightbox.
10. **Agenda Diciembre, Ubicación & `src/components/BookingModal.tsx`** — Flyer oficial de diciembre, mapa embebido de Google Maps (`18.9364283, -99.240128`), modal generador de cita prellenada hacia WhatsApp (`+52 777 499 5211`), acordeón FAQ (`#133`), Toast (`#143`) y botón flotante (`#144`).

---

## 4. Organización de Assets (`public/assets/`)

- `public/assets/brand/` — Los **5 gráficos oficiales** originales del estudio (`logo-minjin.jpeg`, `flyer-diciembre.jpeg`, `promo-gel-rubber.jpeg`, `promo-gel-manos-pies.jpeg`, `promo-inauguracion.jpeg`).
- `public/assets/custom/` — Piezas editadas a medida:
  - `pink-gloves-cutout.png`: Guantes rosas con fondo gris eliminado (PNG transparente con alpha pulido) para animación por scroll.
  - `glove-minjin-te-esperamos.jpg`: Guante rosa de nitrilo editado con el texto `"MINJIN / ¡Te esperamos! ♡"`.
- `public/assets/editorial/` — 11 fotografías editoriales seleccionadas de uñas 2027 (rose-gold, black-gold, burgundy-gold, black-leopard), pestañas (B&W hot pink, neon pink, crystal wispy, gold glitter) y herramientas/precisión backstage *(se omitió intencionalmente una imagen que tenía marca de agua `RN_LUXX` de otro salón)*.
- `public/assets/generated/` — 4 fotografías editoriales generadas para armonizar con el brand kit (`nails-glazed-coquette.jpg`, `nails-rubber-minimal.jpg`, `lashes-wispy-glam.jpg`, `studio-ambiance-glam.jpg`).

---

## 5. Reglas Críticas de Despliegue (GitHub Pages)

- **Repositorio:** `https://github.com/5410m0n0c001/MINJI-GLAM-STUDIO` (rama `main`).
- **URL pública:** `https://5410m0n0c001.github.io/MINJI-GLAM-STUDIO/`
- **Workflow automático:** `.github/workflows/deploy-pages.yml` (compila `npm ci && npm run build` y sube `./dist` a GitHub Pages en cada push a `main`).
- **IMPORTANTE — Rutas relativas obligatorias:**
  - `vite.config.ts` usa `base: './'`.
  - **NUNCA** usar rutas absolutas con `/` inicial para imágenes (ej. NO usar `"/assets/..."`); usar siempre rutas relativas (`"assets/..."`) para que no den error 404 bajo el subdirectorio `/MINJI-GLAM-STUDIO/`.
- **Configuración requerida en GitHub:** `Settings → Pages → Build and deployment → Source: GitHub Actions` (NO usar `Deploy from a branch / main (root)` porque serviría el `index.html` sin compilar con `/src/main.tsx`).

---

## 6. Pendientes Opcionales para Siguientes Iteraciones

1. Agregar usuarios oficiales de **Instagram**, **Facebook** y **TikTok** en `src/data/studioData.ts`.
2. Sustituir `"Cotizar"` por los **precios exactos de pestañas** (Clásicas, Híbridas, Wispy, Lifting) cuando el estudio los defina.
3. Reemplazar o complementar el lookbook con **fotografías reales** de trabajos hechos en MINJIN GLAM STUDIO y el logotipo en **SVG/PNG transparente**.
4. Revisar `docs/MOTION_DESIGN_CATALOG.md` (contiene el catálogo completo de los 185 efectos Web Motion Design compartidos por el cliente) si se desean agregar efectos de Fase 2.
