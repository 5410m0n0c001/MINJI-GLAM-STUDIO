# MINJIN GLAM STUDIO — Sitio Web 3D, Brand Kit & Estrategia Digital 🎀✨

Proyecto oficial de identidad digital y sitio web interactivo en 3D para **MINJIN GLAM STUDIO**, estudio boutique especializado en **uñas y pestañas** ubicado en **Cuernavaca, Morelos** ([Ver en Google Maps](https://maps.app.goo.gl/8c5GhAJMgt3EdBp6A)).

---

## Contenido del Repositorio

### Documentación Estratégica (`docs/`)
- **[Brand Kit Oficial](docs/BRAND_KIT.md):** Paleta de colores oficial extraída del logotipo y flyers, tipografías, eslogan, voz y tono de marca, y pilares de contenido para Instagram y TikTok.
- **[Análisis de Público Objetivo y Mercado Local](docs/TARGET_AUDIENCE_ANALYSIS.md):** Segmentación por edades (Core Target 18–25 años Gen Z / Universitarias y Secundario 26–34 años), análisis geográfico en Av. José María Morelos y Pavón (Carolina / Tlaltenango, Cuernavaca) y estrategia de precios/upselling.
- **[Catálogo de 185 Efectos Web Motion Design & Selección](docs/MOTION_DESIGN_CATALOG.md):** Catálogo completo de referencia y matriz de efectos implementados en esta web.
- **[Guía de Imágenes y Recursos Recomendados](docs/ASSETS_WISHLIST.md):** Checklist de fotografías reales, datos de contacto y modelos opcionales para Fase 2.

### Sitio Web Interactivo 3D (`src/` + `public/`)
- **Escena Hero WebGL (`Three.js`):** Estrella Disco Rosa 3D facetada (inspirada en el flyer oficial de inauguración), anillos orbitales en oro champagne, perlas iridiscentes flotantes, partículas luminosas y movimiento de cámara reactivo al cursor y al scroll.
- **Laboratorio de Acabados 3D (`GlamLab3D`):** Escaparate interactivo 360° donde las clientas pueden girar uñas 3D esculpidas y probar en tiempo real 4 acabados (*Glazed Coquette Pearl*, *Ballet Rubber Milky*, *Mauve Berry Velvet* y *Champagne Disco Star*).
- **Promociones x Inauguración:** Tarjetas 3D Tilt con reflejo especular para **Gel + Rubber ($150)**, **Gel Manos + Pies ($200)** y **Agenda Abierta Diciembre**, con visor Lightbox para los flyers oficiales.
- **Comparador Antes/Después & Galería Bento:** Deslizador interactivo, revelado con `clip-path`, animación *Ken Burns* y menú de servicios con pestañas animadas.
- **Agenda Diciembre & Google Maps:** Modal inteligente generador de mensaje de WhatsApp y mapa embebido con ruta directa al estudio.

---

## Cómo ejecutarlo localmente

```bash
npm install
npm run dev
```

Para generar el build de producción (listo para Vercel, Netlify o GitHub Pages):

```bash
npm run build
npm run preview
```

---

## Personalización rápida antes de lanzar

Edita `src/data/studioData.ts` para actualizar:
1. `whatsappNumber` con el número real de WhatsApp del estudio (`52777...`).
2. `instagramHandle`, `tiktokHandle` y horarios reales.
3. Precios específicos de pestañas en `SERVICES`.
