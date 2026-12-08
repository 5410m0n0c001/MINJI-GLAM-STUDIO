# MINJIN GLAM STUDIO — Brand Kit Oficial V2
### Manual Maestro de Identidad Visual, Tipografía, Logotipo, Overlays y Redes Sociales
> **Versión:** 2.0 · **Actualización:** Diciembre 2026  
> **Sede:** Av. José María Morelos y Pavón, Col. Carolina / Tlaltenango, Cuernavaca, Morelos, C.P. 62190  
> **Giro:** Estudio boutique de Uñas (Gel, Rubber Base, Nail Art, Soft Gel) y Pestañas (Clásicas, Híbridas, Volumen Tecnológico, Wispy/Anime, Lash Lifting)  
> **WhatsApp Oficial de Citas:** `+52 777 499 5211` (`https://wa.me/527774995211`)  
> **Ubicación Google Maps:** `https://maps.app.goo.gl/8c5GhAJMgt3EdBp6A`

---

## 1. Esencia de Marca y Posicionamiento

**MINJIN GLAM STUDIO** fusiona la precisión limpia del **K-Beauty / Seoul Nail Studio** con una estética **Coquette-Luxe minimalista**: feminidad luminosa, acabado *glazed*, destellos en oro champagne y detalles en rosa seda que elevan cada cita a un ritual de autocuidado.

- **Nombre oficial obligatorio:** `MINJIN GLAM STUDIO` *(siempre con **N** al final en toda pieza visible, bio, Google Maps y papelería; `@minjinglamstudio` o `@minjiglam` solo como alias de handle si fuera necesario)*.
- **Propuesta de valor:** *Glam Accesible* — estética y trato de estudio boutique de lujo con precios transparentes y accesibles para consentirse cada 2 a 3 semanas.
- **Público objetivo:**
  - **Primario (55%):** Mujeres de 18–25 años (Gen Z / universitarias en Cuernavaca) atraídas por tendencias K-Beauty, diseño limpio y contenido fotogénico.
  - **Secundario (30%):** Mujeres de 26–34 años (Millennials profesionistas) que priorizan higiene, puntualidad, duración y acabados pulidos.
- **Arquetipo:** *La Amante Aesthetic + La Mejor Amiga Cómplice* (cálida, moderna, detallista, aspiracional y cercana).

### Eslogan Oficial
> **"Brilla suave. Brilla MINJIN."**

#### Variantes Secundarias por Campaña
- **Hero Web / Institucional:** *"Tu ritual glam en uñas y pestañas."*
- **Reels / TikTok (Coquette Gen Z):** *"Detalles en rosa, miradas que hipnotizan."*
- **Conversión / Promociones:** *"Lujo aesthetic a tu alcance, cada cita un momento para ti."*
- **Sello breve / Packaging:** *"Soft Luxury. Pure Glam."*

---

## 2. Paleta de Colores Oficial (HEX, RGB y Roles)

Conserva la paleta oficial de `docs/BRAND_KIT.md` y documenta la calibración real extraída directamente de los píxeles del logotipo `public/assets/brand/logo-minjin.jpeg`.

### Auditoría de Color Real del Logotipo Actual (`logo-minjin.jpeg`)
- **Fondo original del JPEG:** `#FDF9F6` (`rgb(253, 249, 246)`) — prácticamente idéntico a **Porcelain Silk** (`#FDF9F8`).
- **Tono real de las letras `MINJIN` (textura metálica rosa):** degradado suave entre `#E19FA7` (sombras), `#E8A2AA` / `#ECA8AF` (tono medio dominante) y `#F1BEC1` (brillos especulares).
- **Decisión de paleta:** Se conserva **`#E898AA` (Minjin Rose)** como color digital oficial por su mayor vitalidad en pantalla y armonía con el tono real `#E8A2AA` del logotipo, incorporando **`#3E1824` (Velvet Plum Dark)** para máxima legibilidad en monocromía oscura y alto contraste.

### Tabla Maestra de Colores

| Token CSS | Nombre de Color | HEX | RGB | Rol y Uso Obligatorio |
| :--- | :--- | :---: | :---: | :--- |
| `--minjin-porcelain` | **Porcelain Silk** | `#FDF9F8` | `253, 249, 248` | Fondo base principal en web, papelería limpia y respiro visual. |
| `--minjin-blush` | **Blush Satin** | `#FDE4EA` | `253, 228, 234` | Fondos secundarios, foto de perfil circular, tarjetas suaves y flyers. |
| `--minjin-ribbon` | **Cotton Ribbon** | `#F9B8CE` | `249, 184, 206` | Badges de precio, pinceladas decorativas, lazos y acentos juveniles. |
| `--minjin-rose` | **Minjin Rose** | `#E898AA` | `232, 152, 170` | Color firma del logotipo (`#E8A2AA` real en JPEG), iconos y bordes suaves. |
| `--minjin-mauve` | **Mauve Berry** | `#B06776` | `176, 103, 118` | Titulares de impacto, botones primarios, precios clave y subtítulos. |
| `--minjin-plum` | **Velvet Plum Dark** | `#3E1824` | `62, 24, 36` | Textos de lectura (WCAG AAA), versión monocromática oscura del logo y fondos dark-glam. |
| `--minjin-gold` | **Champagne Gold** | `#D4AF6A` | `212, 175, 106` | **Marcos/overlays dorados de redes**, destellos `✦`, detalles premium y festivos. |
| `--minjin-pearl` | **Pearl Iridescent** | `#FFF5F8` | `255, 245, 248` | Reflejos especulares, brillos tipo *glazed* y fondos translúcidos. |

### Degradados Oficiales
- **Logo Rose Shimmer:** `linear-gradient(135deg, #E19FA7 0%, #ECA8AF 50%, #F1BEC1 100%)`
- **Coquette Aurora:** `radial-gradient(circle at 20% 20%, #FDE4EA 0%, #FDF9F8 55%, #F9D7E3 100%)`
- **Champagne Glam Glow:** `linear-gradient(120deg, #B06776 0%, #E898AA 50%, #D4AF6A 100%)`

### Colores PROHIBIDOS
- ❌ **Café/marrón terroso, naranja neón, verde/azul/rojo planos saturados, negro puro `#000000` en textos sobre rosa** (usar siempre `#3E1824`), o dorados amarillentos/verdosos fuera de `#D4AF6A`.

---

## 3. Sistema Tipográfico (Propuesta V2 — Google Fonts OFL)

### Propuesta Recomendada (Juvenil, Minimalista y Glam Coquette)
- **Títulos / Display:** **`Bodoni Moda`** *(Google Fonts · Licencia SIL OFL · Pesos 400–700 + Italic)*
- **Cuerpo / UI / Subtítulos:** **`Outfit`** *(Google Fonts · Licencia SIL OFL · Pesos 300–600)*
- **Acento Script (Opcional):** **`Great Vibes`** *(Google Fonts · Licencia SIL OFL · Regular 400 — máximo 1 a 2 palabras por pieza)*

**Justificación:** **`Bodoni Moda`** aporta un contraste editorial de revista (*Vogue* / boutiques K-Beauty) con trazos finos y modernos que rejuvenecen la marca frente a *Cormorant Garamond*, manteniendo gran legibilidad en precios y titulares en redes. **`Outfit`** suma geometría limpia y minimalista que armoniza con las mayúsculas espaciadas de `GLAM STUDIO` en el logotipo, dejando **`Great Vibes`** únicamente como firma coquette puntual.

### Comparativa: Propuesta V2 vs. Tipografías Actuales

| Rol | Actuales (`BRAND_KIT.md` / Web) | Propuesta V2 (Google Fonts OFL) | Ventaja Clave del Cambio |
| :--- | :--- | :--- | :--- |
| **Display / Títulos** | `Cormorant Garamond` | **`Bodoni Moda`** | Menos clásica/literaria y mucho más *fashion-editorial*, juvenil y glam; sus ejes verticales limpios y remates agudos dialogan directamente con la `M` y `J` del logotipo oficial. |
| **Cuerpo / UI / Subtítulos** | `Plus Jakarta Sans` | **`Outfit`** *(alternativa válida: conservar `Plus Jakarta Sans`)* | Trazo geométrico minimalista más aireado y contemporáneo (estética Seoul/Canva pro); luce impecable en `— GLAM STUDIO —` con tracking amplio (`0.28em`). |
| **Script Coquette (Opcional)** | `Great Vibes` | **`Great Vibes`** *(conservada como acento opcional)* | Mantiene el guiño romántico coquette ya reconocible en los flyers actuales; restringir a 1–2 palabras heroicas (*Políticas*, *Diciembre*, *Gracias*) para evitar saturación. |

### Reglas de Uso Tipográfico
1. **Máximo 2 familias por bloque:** `Bodoni Moda` (título/precio) + `Outfit` (descripción/CTA). Usar `Great Vibes` solo en un detalle emocional breve.
2. **Subtítulo oficial `GLAM STUDIO`:** Siempre en **MAYÚSCULAS**, peso `400` o `500`, `letter-spacing: 0.28em`, flanqueado por líneas finas horizontales.
3. **Jerarquía en redes (1080 px de ancho):** Titular `64–88 px`, Subtítulo `24–30 px`, Cuerpo/Listas `28–34 px`, Legales/Handle `20–24 px`.

---

## 4. Voz, Tono y Reglas de Copywriting

### Personalidad Verbal
- **Cálida y cómplice:** Habla de *tú*, cercana y femenina, como la amiga que cuida cada detalle.
- **Sensorial y estética:** Prioriza adjetivos visuales (*glazed, brillo espejo, mirada de muñeca, delicado, limpio, tu momento*).
- **Transparente y directa al agendar:** Precios claros, inclusiones exactas (ej. *"Incluye 2 tonos de gel"*) y políticas sin letras chiquitas.

### Matriz SÍ vs. EVITAR

| SÍ (Voz MINJIN) | EVITAR |
| :--- | :--- |
| *"Tu mirada, nivel protagonista ✨"* | *"Servicio económico de pestañas."* (devalúa la marca) |
| *"Gel + Rubber para uñas fuertes, glossy y listas para todo 🎀"* | *"Aplicación de acrílico barato."* |
| *"¡Asegura tu cita y comienza el mes luciendo increíble! ♡"* | *"Favor de reservar su turno a la brevedad."* (frío/burocrático) |
| *"Aparta con el 25% y disfruta tu espacio sin prisas."* | *"Si no depositas pierdes tu lugar."* (tono agresivo) |

### Emojis Oficiales (Máx. 2–3 por texto)
`🎀` `✨` `🩷` `💅` `🫧` `🤍` `✦` `♡` `🥂`

### Hooks y Estructura de Conversión en Redes
- **Gancho obligatorio en línea 1 (3 segundos):** Pregunta visual, promesa de resultado o tendencia (*"¿Uñas glossy que sí duran 3 semanas intactas? ✨"*).
- **SEO / AEO Local (Cuernavaca):** Incluir de forma natural términos de búsqueda como *uñas en Cuernavaca*, *gel y rubber base Cuernavaca*, *extensiones de pestañas Cuernavaca*, *Av. Morelos / Tlaltenango*.
- **Estructura Anti-Spam para WhatsApp (4 Pilares):** En mensajes automáticos o de bienvenida a clientas nuevas:
  1. **Identificación:** *"¡Hola! Gracias por escribir a MINJIN GLAM STUDIO en Cuernavaca 🎀"*
  2. **Atención de valor:** Entregar menú de precios, disponibilidad o enlace de ubicación.
  3. **Consentimiento (Opt-in):** Consultar si desea recibir promociones de temporada por WhatsApp.
  4. **Salida clara (Opt-out):** *"Si prefieres no recibir promociones, responde BAJA en cualquier momento."*

---

## 5. Reglas de Uso del Logotipo

### Anatomía y Variantes Oficiales (`public/assets/brand/logo/`)
El logotipo oficial de **MINJIN GLAM STUDIO** es un **imagotipo tipográfico horizontal** (relación natural `2.82 : 1` del bloque de letras `MINJIN` + `— GLAM STUDIO —`), sin isotipo gráfico independiente.

| Archivo | Dimensiones | Formato / Fondo | Uso Oficial |
| :--- | :---: | :--- | :--- |
| `logo-transparente.png` | `1254 × 1254 px` | PNG RGBA transparente | Archivo maestro para montajes, web, flyers y overlays. |
| `logo-redondo-1080.png` | `1080 × 1080 px` | PNG RGBA circular, fondo `#FDE4EA` | Foto de perfil oficial de Instagram, Facebook, TikTok y WhatsApp Business. |
| `logo-cuadrado-1080.png` | `1080 × 1080 px` | PNG RGB/RGBA cuadrado, fondo `#FDF9F8` | Portadas cuadradas, catálogos, firmas y avatares cuadrados. |
| `logo-horizontal.png` | `1200 × 480 px` | PNG RGBA transparente (recorte horizontal nativo balanceado) | Encabezados web, banners, overlays, documentos y papelería horizontal. |
| `logo-mono-oscuro.png` | `1254 × 1254 px` | PNG RGBA transparente, 1 color `#3E1824` | Sellos, impresión en 1 tinta, fondos claros/rosas donde el rosa original pierde contraste. |
| `logo-mono-claro.png` | `1254 × 1254 px` | PNG RGBA transparente, 1 color `#FDF9F8` | Fotos oscuras, fondos `#3E1824` / `#B06776`, marcas de agua sobre fotografía. |

> **Nota sobre `logo-vertical.png`:** El diseño actual **no permite una variante vertical oficial** sin deformar las letras o inventar un emblema/isotipo no aprobado, ya que `MINJIN` es un *wordmark* ancho (`2.82 : 1`) con ligaduras personalizadas (`M` y `J`) y sin icono independiente apilable. Para espacios verticales o cuadrados, utilizar `logo-cuadrado-1080.png` o `logo-horizontal.png` centrado con margen generoso.

### Área de Resguardo y Tamaños Mínimos
- **Área de resguardo (`X`):** Equivalente a **2× la altura del subtítulo `GLAM STUDIO`** alrededor de los cuatro lados del logotipo. Ningún texto, lazo, marco o borde de foto debe invadir esa zona.
- **Tamaño mínimo digital:**
  - Con subtítulo `GLAM STUDIO`: mínimo **`160 px` de ancho** (debajo de `160 px`, el subtítulo pierde legibilidad).
  - En foto de perfil circular (`1080 × 1080`): el logotipo ocupa el **`74%` del diámetro** para no cortarse en el recorte circular de IG/FB/WA.
- **Tamaño mínimo impreso:** **`3.5 cm` de ancho** (tarjetas de presentación, stickers de bolsas, tarjetas de lealtad).

### Fondos Permitidos
- **Logo original (Minjin Rose `#E8A2AA`):** Solo sobre `#FDF9F8` (Porcelain Silk), `#FFFFFF` (blanco puro) o `#3E1824` (Velvet Plum Dark) donde mantenga contraste limpio.
- **Logo monocromático oscuro (`#3E1824`):** Obligatorio sobre `#FDE4EA` (Blush Satin), `#F9B8CE` (Cotton Ribbon) o fotografías claras/luminosas.
- **Logo monocromático claro (`#FDF9F8`):** Obligatorio sobre fotografías de uñas/pestañas con sombras, fondos oscuros o `#B06776` (Mauve Berry).

### Usos Estrictamente Prohibidos
- ❌ Estirar, comprimir o alterar la proporción del *wordmark*.
- ❌ Escribir `"MINJI"` (sin `N`) en el logotipo oficial o recrearlo con otra fuente.
- ❌ Colocar el logo rosa original sobre fondos rosas medios (`#F9B8CE` / `#E898AA`) o fotografías cargadas sin contraste.
- ❌ Añadir contornos gruesos, sombras negras duras, biseles 3D artificiales o rotaciones inclinadas.
- ❌ Usar la versión con fondo opaco `#FDF9F6` pegada como "parche blanco" sobre fotografías (usar siempre los PNG transparentes).

---

## 6. Overlays y Marcos Dorados (Sistema para Publicaciones)

Inspirado en la arquitectura de marcos limpios de alta gama —con borde dorado fino perimetral y el centro 100% libre para la fotografía—, adaptado integralmente a la paleta **Champagne Gold (`#D4AF6A`)** y el logotipo transparente de **MINJIN GLAM STUDIO**.

### Archivos Maestros (`docs/social/overlays/`)

| Archivo | Dimensiones | Relación | Uso en Redes |
| :--- | :---: | :---: | :--- |
| `overlay-post-1080x1350.png` | `1080 × 1350 px` | `4:5` | Feed de Instagram y Facebook (formato vertical óptimo). |
| `overlay-cuadrado-1080x1080.png` | `1080 × 1080 px` | `1:1` | Carruseles cuadrados, catálogo de WhatsApp y Facebook. |
| `overlay-historia-1080x1920.png` | `1080 × 1920 px` | `9:16` | Instagram Stories, Facebook Stories, Reels y TikTok covers. |

### Especificaciones Técnicas del Marco Dorado MINJIN
- **Color del marco:** Champagne Gold `#D4AF6A` al `92%` de opacidad (`rgba(212, 175, 106, 0.92)`).
- **Margen exterior (`inset`):** `38 px` en lienzos `4:5` y `1:1`; en `9:16` (Historias `1080 × 1920`) los márgenes verticales respetan la interfaz de Stories (`110 px` arriba / `130 px` abajo, `38 px` laterales).
- **Grosor del trazo:** `3 px` fino (`~0.28 vmin`), con acentos internos minimalistas en L en esquinas, micro-destello `✦` en la esquina superior derecha y sombra proyectada suave (`rgba(62, 24, 36, 0.32)`) para máxima visibilidad sobre fondos claros y oscuros.
- **Ubicación del logotipo:** Versión transparente reducida en acabado metálico **Champagne Gold (`#D4AF6A`)** (`175 px` de ancho en `4:5`/`1:1`; `185 px` en `9:16`) en la **esquina inferior izquierda** dentro del marco, dejando el **centro de la fotografía 100% libre**.
- **Regla de marca única:** Aplicar el overlay **solo sobre fotografías limpias** sin marcas de agua previas; verificar en piezas tipográficas que el logotipo de esquina no invada textos o elementos clave.

---

## 7. Plantillas y Reglas Técnicas para Redes Sociales

### Formatos y Reglas por Plataforma

| Plataforma | Formato Recomendado | Estructura de Copy | Extensión Óptima | CTA Principal |
| :--- | :--- | :--- | :--- | :--- |
| **Instagram Feed / Carrusel** | `1080 × 1350 px` (4:5) + `overlay-post` | Hook 1 línea + beneficios/inclusiones + CTA a WhatsApp/link en bio + 6–10 hashtags locales al final. | `80–140 palabras` | *"Agenda tu cita por WhatsApp (link en bio) 🎀"* |
| **Instagram / FB Stories** | `1080 × 1920 px` (9:16) + `overlay-historia` | 1 sola idea por slide + sticker de WhatsApp / encuesta / ubicación Cuernavaca. | `1–2 frases breves` | Sticker *"Agenda aquí"* → `wa.me/527774995211` |
| **Facebook** | `1080 × 1350 px` o `1080 × 1080 px` | **Versión A (Post):** Copy cálido y claro **sin enlaces externos** para no limitar alcance. **Versión B (Primer Comentario):** Enlace de WhatsApp + Google Maps. | `90–180 palabras` | *"Te dejamos WhatsApp y ubicación en el primer comentario 👇"* |
| **TikTok / Reels** | `1080 × 1920 px` (9:16, 7–15 seg) | Hook visual + texto en pantalla en los primeros 2 seg + sonido tendencia / ASMR + descripción breve. | `< 140 caracteres` | *"Citas en Cuernavaca ✨ link en bio"* |
| **WhatsApp Business (Catálogo)** | `1080 × 1080 px` + `overlay-cuadrado` | Nombre exacto del servicio + precio + qué incluye + duración aproximada. | `2–3 líneas` | Confirmación de anticipo (`25%` L–V / `50%` fin de semana). |

### Pilares de Contenido Semanal
1. **Resultados & Macro ASMR (40%):** Uñas recién salidas de lámpara (*glazed*, *rubber base*, *nail art*) y pestañas *wispy/híbridas* con luz suave y `overlay-post-1080x1350.png`.
2. **Precios, Promos & Agenda Abierta (25%):** Piezas limpias en `#FDE4EA` / `#FDF9F8` con precios destacados en `Bodoni Moda` (`$150`, `$200`, catálogo pestañas) y políticas claras.
3. **Educación & Confianza (20%):** Cuidados post-aplicación, diferencia entre *gel* y *rubber*, por qué llegar sin rímel, higiene y esterilización de pinzas.
4. **Experiencia en el Estudio (15%):** Detrás de escena, detalles coquette, guantes rosas, ambiente acogedor en Av. Morelos, Cuernavaca.

### Bloque Maestro de Datos y Enlaces MINJIN
- **WhatsApp Citas:** `https://wa.me/527774995211` (`+52 777 499 5211`)
- **Ubicación Google Maps:** `https://maps.app.goo.gl/8c5GhAJMgt3EdBp6A` *(Av. José María Morelos y Pavón, Col. Carolina / Tlaltenango, Cuernavaca, Mor.)*
- **Bio corta oficial (≤100 car.):** `🎀 Estudio de uñas y pestañas en Cuernavaca ✨ Brilla suave, brilla MINJIN. Citas: 777 499 5211`
- **Hashtags base:** `#MinjinGlamStudio` `#UñasCuernavaca` `#PestañasCuernavaca` `#NailsCuernavaca` `#LashesCuernavaca` `#RubberBaseCuernavaca` `#CuernavacaMorelos` `#CoquetteNails`

---

## 8. Dirección de Fotografía y Estética Visual

### Iluminación y Atmósfera
- **Luz:** Suave, difusa y neutra-cálida (`4800K–5200K`) con aro de luz o *softbox* lateral que genere reflejo limpio (*specular highlight*) sobre el *top coat* sin quemar tonos de piel.
- **Evitar:** Luz amarilla doméstica, sombras duras de flash directo o fondos desordenados con botes/cables visibles.

### Composición por Servicio
- **Uñas:** Encuadre macro limpio con manos relajadas sosteniendo un objeto neutro/coquette (cinta de satín rosa, perlas, vaso minimalista, tela bouclé o fondo `#FDF9F8` / `#FDE4EA`). Dejar **15–20% de aire en los bordes** para que el marco dorado `#D4AF6A` respire sin tapar las uñas.
- **Pestañas:** Toma 3/4 o frontal simétrica en enfoque nítido sobre la línea de pestañas; piel natural con textura real (sin filtro plástico extremo).
- **Backstage / Higiene:** Guantes rosas de nitrilo, herramientas esterilizadas, mesa impecable.

### Regla de Retoque Natural
- **Permitido:** Corrección suave de exposición, balance de blancos limpio, leve micro-contraste (`+3%` a `+5%`) y nitidez fina en uñas/pestañas.
- **Prohibido:** Sobre-saturación artificial, suavizado excesivo que borre la piel, filtros amarillentos o mezclar fotos con marcas de agua de otros salones.

### Elementos Gráficos Firma
- **Marco dorado fino Champagne Gold (`#D4AF6A`)** en todas las fotografías de portafolio en redes.
- **Destellos de 4 puntas (`✦`)** sutiles en `#D4AF6A` o `#E898AA`.
- **Lazos de satín rosa** únicamente en flyers promocionales o portadas editoriales (nunca recargar fotografías de trabajos).
