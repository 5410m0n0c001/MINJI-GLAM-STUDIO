# MINJIN GLAM STUDIO — Sitio Web 3D, Brand Kit & Estrategia Digital 🎀✨

Proyecto oficial de identidad de marca y sitio web interactivo en 3D para **MINJIN GLAM STUDIO**, estudio boutique especializado en **uñas y pestañas** ubicado en **Cuernavaca, Morelos**.

* **Sitio en vivo (GitHub Pages):** `https://5410m0n0c001.github.io/MINJI-GLAM-STUDIO/`
* **WhatsApp oficial de citas:** `+52 777 499 5211` ([Enviar mensaje](https://wa.me/527774995211))
* **Ubicación Google Maps:** [MINJIN glam studio — Av. José María Morelos y Pavón, Carolina / Tlaltenango, Cuernavaca](https://maps.app.goo.gl/8c5GhAJMgt3EdBp6A)
* **Contexto técnico completo para IA / colaboradores:** Ver [`CLAUDE.md`](CLAUDE.md)

---

## Documentación Estratégica (`docs/`)

| Documento | Contenido |
| :--- | :--- |
| **[`CLAUDE.md`](CLAUDE.md)** | Contexto maestro completo del proyecto, arquitectura, reglas de GitHub Pages y checklist de continuación para Claude u otras IA |
| **[`docs/BRAND_KIT.md`](docs/BRAND_KIT.md)** | Paleta de colores HEX oficial, sistema tipográfico, eslogan, voz/tono de marca y pilares de contenido para redes |
| **[`docs/TARGET_AUDIENCE_ANALYSIS.md`](docs/TARGET_AUDIENCE_ANALYSIS.md)** | Análisis de edades (Core Target 18–25 años Gen Z + 26–34 años), ubicación en Cuernavaca y estrategia de precios/upselling |
| **[`docs/MOTION_DESIGN_CATALOG.md`](docs/MOTION_DESIGN_CATALOG.md)** | Catálogo completo guardado de los **185 efectos Web Motion Design** y matriz de los efectos implementados |
| **[`docs/ASSETS_WISHLIST.md`](docs/ASSETS_WISHLIST.md)** | Inventario de assets generados/recortados y guía de fotos/datos reales recomendados |

---

## Experiencia Web 3D & Efectos Destacados (`src/`)

1. **Escena Hero WebGL (`src/components/HeroScene3D.tsx`):** Estrella Disco Rosa 3D facetada en `Three.js` (inspirada en el flyer de inauguración), anillos en oro champagne, perlas iridiscentes flotantes, 240 partículas luminosas, parallax con cursor y movimiento de cámara ligado al scroll.
2. **Promociones x Inauguración:** Tarjetas con **3D Tilt + Reflejo Especular Dinámico** (`TiltCard.tsx`) para **Gel + Rubber ($150)**, **Gel Manos + Pies ($200)** y **Agenda Abierta Diciembre**, con visor Lightbox para los flyers oficiales.
3. **Sección Scroll de Guantes Rosas & "¡Estamos Abiertos!" (`src/components/ScrollGloveShowcase.tsx`):**
   * Guantes rosas recortados en PNG transparente (`public/assets/custom/pink-gloves-cutout.png`) que **emergen con el scroll** con sombras luminosas magenta/champagne y tipografía cinética de fondo.
   * Fotografía personalizada del guante rosa con el mensaje **`MINJIN · ¡Te esperamos! ♡`** (`public/assets/custom/glove-minjin-te-esperamos.jpg`).
4. **Laboratorio de Acabados 3D (`src/components/GlamLab3D.tsx`):** Escaparate interactivo 360° en `Three.js` para rotar uñas 3D esculpidas y probar 4 acabados físicos iridiscentes en tiempo real.
5. **Lookbook Vibrante 2027 & Comparador Antes/Después (`EditorialLookbook.tsx` + `BeforeAfterSlider.tsx`):** Galería filtrable con tendencias de uñas 2027, pestañas editoriales (B&W Hot Pink, Neon Glow, Crystal Wispy, Golden Cat-Eye), sombras de color reactivas y Lightbox.
6. **Agenda Diciembre & WhatsApp Directo (`BookingModal.tsx`):** Generador inteligente de mensajes de cita hacia `+52 777 499 5211` + mapa embebido de Google Maps.

---

## Desarrollo Local y Despliegue

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
```

### Despliegue en GitHub Pages
El repositorio incluye el workflow automático `.github/workflows/deploy-pages.yml`.
1. En GitHub entra a **Settings → Pages**.
2. En **Build and deployment → Source**, selecciona **`GitHub Actions`**.
3. Cada push a la rama `main` compilará y publicará automáticamente en `https://5410m0n0c001.github.io/MINJI-GLAM-STUDIO/`.
