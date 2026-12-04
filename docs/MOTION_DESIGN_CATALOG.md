# Catálogo de Efectos Web Motion Design & Selección Oficial MINJIN GLAM STUDIO

Este documento conserva el **catálogo completo de 185 efectos de Web Motion Design** compartido para el proyecto y especifica **cuáles han sido seleccionados e implementados** en el sitio web de **MINJIN GLAM STUDIO** para lograr un diseño impactante, vibrante, fluido (60 FPS) y 100% coherente con la estética *Coquette-Glam*.

---

## Matriz de Efectos Seleccionados e Implementados en el Sitio Web

> **Criterio de curaduría:** Elegimos efectos que evocan **brillo de gel, cristales, seda rosa, destellos dorados y lujo táctil 3D**, evitando efectos agresivos o cyberpunk (como *Glitch*, *Digital Rain* o *Fire Simulation*) que romperían la identidad femenina y sofisticada de MINJIN.

| # Catálogo | Efecto Implementado | Dónde vive en la Web | Propósito UX / Marca |
| :---: | :--- | :--- | :--- |
| **1** | **3D Floating Objects** | Hero WebGL (`Three.js`) | Perlas, cristales rosados y destellos flotando con física orgánica |
| **2** | **3D Scroll Animation** | Hero → Servicios | La escena 3D gira, se acerca y cambia de ángulo al hacer scroll |
| **5** | **3D Object Rotation** | Hero & 3D Nail Finish Lab | Rotación interactiva de la **Estrella Disco Rosa 3D** y gemas de acabado |
| **8** | **3D Parallax** | Escena Hero WebGL | Profundidad por capas 3D que reacciona al movimiento del cursor |
| **9** | **3D Camera Movement** | Escena Hero WebGL | Movimiento cinematográfico suave de cámara (orbit + dolly con scroll) |
| **10** | **3D Product Showcase** | Sección **Laboratorio de Acabados 3D** | Escaparate 3D interactivo para girar y cambiar acabados (*Glazed Pearl*, *Rubber Ballet*, *Mauve Velvet*, *Champagne Disco*) |
| **11** | **Infinite 3D Loop** | Escena WebGL & Anillos orbitales | Bucle 3D perpetuo de partículas doradas y órbitas de cristal |
| **12** | **3D Particle System** | Escena WebGL | 260+ partículas luminosas en tono rose-quartz y champagne gold |
| **13–15** | **Cursor Spotlight + Glow + Mouse Tracking** | Global (Desktop) | Halo de luz rosa-champagne que sigue el puntero iluminando tarjetas |
| **16 & 25** | **Magnetic Cursor & Magnetic Buttons** | Botones CTA y Navegación | Atracción magnética elástica en los botones "Agenda tu cita" |
| **17 & 24** | **3D Tilt Effect + Interactive Light Reflection** | Tarjetas de Promociones y Servicios | Inclinación 3D en perspectiva con destello especular dinámico al pasar el mouse |
| **19 & 20** | **Cursor Trail + Custom Animated Cursor** | Global (Desktop) | Cursor personalizado con anillo suave y estado contextual interactivo |
| **26** | **Hover Image Expansion** | Galería Editorial / Bento Grid | Zoom suave y elevación cinematográfica en fotografías de uñas y pestañas |
| **27, 33, 36** | **Scroll-Driven, Parallax & Scroll Reveal** | Todas las secciones | Aparición coreografiada con resorte y paralaje editorial |
| **41, 43–46** | **Glassmorphism + Soft/Dynamic Shadow + Glow** | Navbar, Tarjetas de Precio, Modales | Cristales esmerilados con reflejos de seda rosa y sombras suaves |
| **50, 54–57** | **Light Sweep, Holographic, Iridescent, Metallic, Fresnel** | Shaders 3D y Badges de Promoción | Reflejo holográfico tipo *glazed donut* en botones, badges y geometría 3D |
| **62** | **Clip-Path Reveal** | Galería y Fotografías de Estudio | Revelado suave por máscara geométrica al entrar en pantalla |
| **78** | **Before/After Slider** | Sección **Efecto MINJIN** | Deslizador interactivo para comparar acabado natural vs. Glam Studio |
| **79–82** | **Kinetic / Split / Staggered Text Reveal** | Titulares Hero y Secciones | Animación letra por letra y línea por línea de `MINJIN GLAM STUDIO` |
| **92 & 94** | **Gradient Text Animation & Infinite Marquee** | Ticker Glam y Precios | Cinta infinita de servicios (`UÑAS ✦ RUBBER GEL ✦ PESTAÑAS ✦ DICIEMBRE`) y textos con brillo animado |
| **95** | **Counter Animation** | Métricas de Experiencia | Contadores animados de tonos de gel, duración y promos |
| **100** | **Curtain Reveal** | Preloader inicial | Telón de seda rosa que se eleva tras la animación del logotipo |
| **110–112** | **Mesh Gradient + Aurora Background** | Fondo de secciones | Auroras suaves animadas en Porcelain Silk, Blush Satin y Champagne |
| **128–131, 136, 139** | **Microinteractions, Elastic/Ripple, Hover Card Lift, Spring Physics** | Selector de Cita y Tarjetas | Respuesta táctil con resortes reales de `framer-motion` |
| **140, 142–144** | **Loading Animation, Progress Bar, Toast, Floating Action Button** | Global | Barra superior de progreso de lectura, Toast de confirmación y botón flotante de WhatsApp |
| **157 & 161** | **SVG Path Animation & Animated Logo Reveal** | Preloader y Destellos ✦ | Trazado SVG animado de estrellas y marca `MINJIN` |
| **176 & 179–180** | **Bento Grid Animation, Layered Depth & Sticky Stacking** | Sección Promociones & Galería | Composición moderna tipo revista de lujo con profundidad por capas |

---

## Catálogo Completo de Referencia (185 Efectos Guardados)

### 1. Animaciones 3D
1. 3D Floating Objects ✅ *(Implementado)*
2. 3D Scroll Animation ✅ *(Implementado)*
3. 3D Exploded View *(Fase 2 — requiere modelo `.glb` multi-capa)*
4. 3D Assembly Animation *(Fase 2)*
5. 3D Object Rotation ✅ *(Implementado)*
6. 3D Morphing *(Fase 2)*
7. 3D Model Transition ✅ *(Implementado en Laboratorio 3D)*
8. 3D Parallax ✅ *(Implementado)*
9. 3D Camera Movement ✅ *(Implementado)*
10. 3D Product Showcase ✅ *(Implementado — Laboratorio de Acabados 3D)*
11. Infinite 3D Loop ✅ *(Implementado)*
12. 3D Particle System ✅ *(Implementado)*

### 2. Efectos de cursor e interacción
13. Cursor Spotlight ✅ *(Implementado)*
14. Cursor Glow Effect ✅ *(Implementado)*
15. Mouse Tracking ✅ *(Implementado)*
16. Magnetic Cursor ✅ *(Implementado)*
17. 3D Tilt Effect ✅ *(Implementado)*
18. Parallax Mouse Movement ✅ *(Implementado)*
19. Cursor Trail ✅ *(Implementado)*
20. Custom Animated Cursor ✅ *(Implementado)*
21. Hover Reveal ✅ *(Implementado)*
22. Liquid Hover Effect *(Fase 2)*
23. Image Distortion *(Fase 2)*
24. Interactive Light Reflection ✅ *(Implementado)*
25. Magnetic Buttons ✅ *(Implementado)*
26. Hover Image Expansion ✅ *(Implementado)*

### 3. Animaciones por desplazamiento
27. Scroll-Driven Animation ✅ *(Implementado)*
28. Scroll Scrubbing ✅ *(Implementado en cámara 3D)*
29. Scroll Pinning *(Fase 2)*
30. Scrollytelling ✅ *(Implementado)*
31. Scroll Morphing *(Fase 2)*
32. Scroll Transformation ✅ *(Implementado)*
33. Parallax Scrolling ✅ *(Implementado)*
34. Horizontal Scroll *(Opcional Fase 2 para galería extendida)*
35. Sticky Animation ✅ *(Implementado)*
36. Scroll Reveal ✅ *(Implementado)*
37. Image Sequence Scroll *(Fase 2 — requiere video/secuencia de 60 frames reales)*
38. Scroll Zoom ✅ *(Implementado)*
39. Scroll Rotation ✅ *(Implementado en Estrella Disco 3D)*
40. Scroll Fade Transition ✅ *(Implementado)*

### 4. Iluminación y sombras
41. Glassmorphism ✅ *(Implementado)*
42. Neumorphism *(No elegido — Glassmorphism luce mucho más lujoso para belleza)*
43. Soft Shadow ✅ *(Implementado)*
44. Dynamic Shadow ✅ *(Implementado)*
45. Ambient Lighting ✅ *(Implementado en Three.js)*
46. Glow Effect ✅ *(Implementado)*
47. Neon Glow *(Sutil en badge de Inauguración)*
48. Inner Glow ✅ *(Implementado)*
49. Outer Glow ✅ *(Implementado)*
50. Light Sweep ✅ *(Implementado)*
51. Light Rays ✅ *(Sutil en aurora Hero)*
52. God Rays *(No necesario)*
53. Bloom Effect ✅ *(Emulado en halo de luz 3D)*
54. Holographic Effect ✅ *(Implementado en tarjetas y acabados)*
55. Iridescent Material ✅ *(Implementado con MeshPhysicalMaterial iridescence)*
56. Metallic Reflection ✅ *(Implementado en Estrella Disco y Oro Champagne)*
57. Fresnel Effect ✅ *(Implementado en materiales físicos 3D)*
58. Caustics *(Fase 2)*
59. Volumetric Lighting *(Fase 2)*
60. Depth of Field *(Emulado en bokeh y capas blur)*

### 5. Efectos de imágenes
61. Image Reveal ✅ *(Implementado)*
62. Clip-Path Reveal ✅ *(Implementado)*
63. Mask Transition ✅ *(Implementado)*
64. Image Displacement *(Fase 2)*
65. Liquid Image Distortion *(Fase 2)*
66. RGB Split / Chromatic Aberration *(Descartado — estética muy tech/cyber)*
67. Glitch Effect *(Descartado — rompe la elegancia coquette)*
68. Image Zoom Transition ✅ *(Implementado)*
69. Ken Burns Effect ✅ *(Implementado en ambiente del estudio)*
70. Image Crossfade ✅ *(Implementado)*
71. Image Parallax ✅ *(Implementado)*
72. Image Mask Morphing *(Fase 2)*
73. Pixel Dissolve *(Descartado)*
74. Particle Dissolve *(Fase 2)*
75. Shatter Effect *(Descartado)*
76. Torn Paper Transition *(Descartado)*
77. Image Hover Preview ✅ *(Implementado)*
78. Before/After Slider ✅ *(Implementado)*

### 6. Animaciones tipográficas
79. Kinetic Typography ✅ *(Implementado)*
80. Text Reveal ✅ *(Implementado)*
81. Staggered Text Animation ✅ *(Implementado)*
82. Split Text Animation ✅ *(Implementado)*
83. Text Scramble *(Descartado — estilo hacker)*
84. Typewriter Effect *(Opcional para citas)*
85. 3D Text Extrusion *(Sutil en precios heroicos)*
86. Text Morphing *(Fase 2)*
87. Text Mask Reveal ✅ *(Implementado)*
88. Variable Font Animation *(Fase 2)*
89. Text Wave Effect *(Sutil en hover)*
90. Text Blur Reveal ✅ *(Implementado)*
91. Text Rotation ✅ *(Sutil en sello circular "AGENDA DICIEMBRE")*
92. Gradient Text Animation ✅ *(Implementado)*
93. Outline to Fill ✅ *(Implementado en texto decorativo `INAUGURACIÓN`)*
94. Infinite Marquee ✅ *(Implementado)*
95. Counter Animation ✅ *(Implementado)*

### 7. Transiciones de páginas y secciones
96. Page Transition ✅ *(Implementado)*
97. Liquid Transition *(Fase 2)*
98. Morph Transition ✅ *(Implementado con Framer Motion layoutId)*
99. Circular Wipe *(Fase 2)*
100. Curtain Reveal ✅ *(Implementado en Preloader)*
101. Split Screen Transition *(Fase 2)*
102. Diagonal Wipe *(Fase 2)*
103. Pixel Transition *(Descartado)*
104. Zoom Transition ✅ *(Implementado en Lightbox de flyers)*
105. Blur Transition ✅ *(Implementado)*
106. Shared Element Transition ✅ *(Implementado en tabs de servicios)*
107. Scroll Section Wipe *(Fase 2)*
108. 3D Flip Transition *(Opcional en tarjetas de promo)*
109. Liquid Page Navigation *(Fase 2)*

### 8. Fondos animados
110. Mesh Gradient ✅ *(Implementado)*
111. Animated Gradient ✅ *(Implementado)*
112. Aurora Background ✅ *(Implementado)*
113. Particle Background ✅ *(Implementado)*
114. Interactive Particles ✅ *(Implementado en WebGL)*
115. Constellation Effect *(Fase 2)*
116. Liquid Background *(Fase 2)*
117. Animated Noise ✅ *(Grano editorial sutil)*
118. Wave Background *(Sutil en separadores)*
119. 3D Grid Background *(Descartado — muy sci-fi)*
120. Wireframe Animation *(Descartado)*
121. Geometric Morphing *(Fase 2)*
122. Shader Background *(Fase 2 — shaders personalizados GLSL)*
123. Fluid Simulation *(Fase 2)*
124. Digital Rain *(Descartado)*
125. Starfield Effect ✅ *(Versión Glam Sparkle Field)*
126. Smoke Simulation *(Descartado)*
127. Fire Simulation *(Descartado)*

### 9. Microinteracciones de interfaz
128. Microinteractions ✅ *(Implementado)*
129. Button Morphing ✅ *(Implementado)*
130. Elastic Button ✅ *(Implementado)*
131. Ripple Effect ✅ *(Implementado)*
132. Animated Toggle ✅ *(Implementado en selector de servicio/acabado)*
133. Accordion Animation ✅ *(Implementado en Preguntas Frecuentes)*
134. Animated Navigation ✅ *(Implementado)*
135. Mega Menu Animation *(No requerido en landing enfocada)*
136. Hover Card Lift ✅ *(Implementado)*
137. Card Stacking ✅ *(Implementado)*
138. Drag and Drop Animation *(No requerido)*
139. Spring Physics ✅ *(Implementado)*
140. Loading Animation ✅ *(Implementado)*
141. Skeleton Loading *(Fase 2 cuando haya backend)*
142. Animated Progress Bar ✅ *(Implementado — barra de progreso de scroll)*
143. Toast Notification Animation ✅ *(Implementado al copiar/generar cita)*
144. Floating Action Button ✅ *(Implementado — botón flotante WhatsApp)*

### 10. Movimiento cinematográfico
145. Cinematic Scroll ✅ *(Implementado)*
146. Camera Dolly Effect ✅ *(Implementado en Three.js)*
147. Camera Orbit ✅ *(Implementado en Laboratorio 3D)*
148. Camera Pan ✅ *(Implementado con mouse tracking)*
149. Camera Tracking ✅ *(Implementado)*
150. Depth Transition ✅ *(Implementado)*
151. Motion Blur *(Emulado sutilmente en transiciones)*
152. Slow Motion Effect *(Reservado para reels de video real)*
153. Speed Ramp *(Reservado para reels de video real)*
154. Time Remapping *(Reservado para reels de video real)*
155. Atmospheric Perspective ✅ *(Implementado con fog suave en Three.js)*
156. Layered Scene Transition ✅ *(Implementado)*

### 11. Animaciones SVG y vectoriales
157. SVG Path Animation ✅ *(Implementado)*
158. SVG Draw Effect ✅ *(Implementado)*
159. SVG Morphing *(Fase 2)*
160. SVG Motion Path *(Fase 2)*
161. Animated Logo Reveal ✅ *(Implementado)*
162. Lottie Animation *(Fase 2 — si se diseña mascota gatito animada)*
163. Rive Animation *(Fase 2)*
164. SVG Stroke Animation ✅ *(Implementado)*
165. Animated Infographics *(Fase 2)*

### 12. Video y experiencias inmersivas
166. Scroll-Controlled Video *(Fase 2 — requiere video real del estudio en MP4/WebM)*
167. Background Video *(Fase 2 — requiere clip real de 10s en alta definición)*
168. Video Masking *(Fase 2)*
169. 360° Product Viewer ✅ *(Implementado en Laboratorio 3D de Acabados)*
170. 360° Panorama *(Fase 2 — requiere foto 360° real del estudio)*
171. Virtual Showroom ✅ *(Versión Laboratorio Glam 3D)*
172. Interactive 3D Environment ✅ *(Implementado en Hero + Lab 3D)*
173. WebXR Experience *(Fase 3 — AR try-on)*
174. Video Crossfade *(Fase 2)*
175. Interactive Video Hotspots *(Fase 2)*

### 13. Composición y diseño avanzado
176. Bento Grid Animation ✅ *(Implementado)*
177. Masonry Layout Animation *(Fase 2 para portafolio extenso de 30+ fotos)*
178. Infinite Canvas *(Fase 2)*
179. Layered Depth Design ✅ *(Implementado)*
180. Sticky Stacking Cards ✅ *(Implementado)*
181. FLIP Animation ✅ *(Implementado con Framer Motion layout)*
182. Perspective Transform ✅ *(Implementado)*
183. Split Layout Animation ✅ *(Implementado)*
184. Dynamic Grid ✅ *(Implementado)*
185. Scroll Snap *(Opcional; se priorizó scroll fluido cinematográfico)*
