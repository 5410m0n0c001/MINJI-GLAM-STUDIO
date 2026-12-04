# Guía de Imágenes, Fotos y Recursos Recomendados — MINJIN GLAM STUDIO

El sitio web ya cuenta con:
1. **Tus 5 gráficos oficiales** integrados en `public/assets/brand/` (logotipo, flyer Diciembre, promo Gel + Rubber $150, promo Gel manos + pies $200 y promo Inauguración).
2. **4 fotografías editoriales generadas a medida** en `public/assets/generated/` (uñas *glazed coquette*, uñas *rubber gel 2 tonos*, pestañas *wispy glam* y ambiente boutique con estrella disco rosa).
3. **Modelos 3D creados procedimentalmente en código (`Three.js`)**: Estrella Disco Rosa facetada, perlas iridiscentes, anillos de cuarzo rosa, partículas doradas y un **Laboratorio 3D interactivo de acabados de uñas** (sin necesidad de descargar archivos pesados).

Sin embargo, para llevar el sitio a **conversión real máxima** y desbloquear efectos de Fase 2 (como *Before/After real*, *Scroll-Controlled Video* y *Galería de clientas*), te recomiendo recopilar las siguientes piezas:

---

## 1. Datos Esenciales para Publicar (Prioridad Alta)

| Recurso | Para qué se usa en la web | Cómo actualizarlo |
| :--- | :--- | :--- |
| **Número de WhatsApp oficial** | ✅ Configurado (`+52 777 499 5211`) en botones de **"Agenda tu cita"** y generador automático de mensaje | `whatsappNumber` en `src/data/studioData.ts` |
| **Usuarios de Instagram y TikTok** | Botones sociales del header, galería y footer | Editar `SOCIAL_LINKS` en `src/data/studioData.ts` |
| **Menú completo de Pestañas y Uñas** | Precios reales de pestañas (Clásicas, Híbridas, Volumen, Wispy, Lifting) y extras de Nail Art | Editar `SERVICES` en `src/data/studioData.ts` |
| **Horarios de atención exactos** | Mostrar disponibilidad real en la sección de Ubicación y Diciembre | Editar `STUDIO_INFO` en `src/data/studioData.ts` |

---

## 2. Fotografías Reales Recomendadas (Sustituyen o complementan las editoriales)

| # | Foto / Video Sugerido | Formato Ideal | Efecto Web que Potencia |
| :-: | :--- | :--- | :--- |
| 1 | **Logotipo `MINJIN GLAM STUDIO` en PNG transparente o SVG vectorial** | `.svg` o `.png` (sin fondo blanco) | **Animated Logo Reveal (#161)** ultra nítido sobre fondos rosa y oscuros |
| 2 | **6 a 12 fotos reales de sets de uñas terminados** (con buena luz natural o aro de luz, fondo neutro/seda rosa) | Vertical `4:5` (1080×1350 px) | **Bento Grid (#176)**, **Clip-Path Reveal (#62)** y **Hover Expansion (#26)** |
| 3 | **4 a 6 fotos macro reales de pestañas** (ojos cerrados y abiertos, enfoque nítido en la curvatura) | Vertical `4:5` o `1:1` | Tarjetas **3D Tilt (#17)** de servicios de pestañas |
| 4 | **1 par real de Antes y Después** (misma mano o mismo ojo, misma luz y encuadre exacto) | `4:5` o `1:1` idéntico | **Before/After Interactive Slider (#78)** con impacto brutal en conversión |
| 5 | **2 a 3 fotos reales del interior del estudio** (mesa de manicure, camilla de pestañas, espejo, decoración rosa) | Horizontal `16:9` (1920×1080 px) | Sección **Conoce el Estudio** con **Ken Burns (#69)** y confianza local en Cuernavaca |
| 6 | **1 video corto de 8–12 s en cámara lenta** (aplicando brillo top coat o cepillando pestañas) | `.mp4` / `.webm` (sin audio, < 6 MB) | **Background Video (#167)** o **Scroll-Controlled Video (#166)** en Fase 2 |

---

## 3. Modelos 3D Opcionales (Si quieres ir aún más lejos en Fase 2)

Actualmente **NO necesitas ningún modelo 3D externo** porque creamos la **Estrella Disco Rosa 3D**, las **gemas/uñas con acabados iridiscentes**, las **perlas** y las **partículas champagne** directamente con geometría matemática y materiales físicos (`MeshPhysicalMaterial` + Fresnel + Iridescence) en Three.js — lo cual carga en milisegundos.

Si más adelante deseas agregar objetos 3D hiperrealistas (`.glb` optimizados con Draco, < 2 MB cada uno):
- **Frasco de esmalte en gel 3D** con etiqueta `MINJIN` personalizada (para **3D Exploded View #3** y **3D Product Showcase #10**).
- **Lazo Coquette de satín 3D esculpido** (para **3D Floating Objects #1**).
- **Gatito mascota de MINJIN en 3D** (como el del flyer de Diciembre, para campañas estacionales interactivas).

> **Tip práctico:** Cuando tengas fotos reales, solo colócalas en `public/assets/gallery/` y cambia las rutas en `src/data/studioData.ts`. El sitio aplicará automáticamente todos los efectos 3D, máscaras y animaciones sobre tus fotos nuevas.
