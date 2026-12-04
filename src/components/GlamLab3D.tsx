import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Sparkles, RotateCw, MoveHorizontal } from 'lucide-react';
import { FINISH_PRESETS_3D, type FinishPreset3D } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

interface GlamLab3DProps {
  onSelectFinishForBooking: (finishName: string) => void;
}

function createAlmondNailGemGeometry(): THREE.BufferGeometry {
  // Sculpted 3D almond-shaped glossy nail tip geometry
  const geo = new THREE.SphereGeometry(0.62, 48, 48);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Taper smoothly toward the top almond point
    const normalizedY = (y + 0.62) / 1.24; // 0 bottom -> 1 top
    const taper = normalizedY > 0.45 ? 1 - Math.pow((normalizedY - 0.45) / 0.55, 1.55) * 0.58 : 0.92 + normalizedY * 0.16;

    x *= 0.62 * taper;
    y *= 1.65;
    // Slight natural arch curvature
    z = z * 0.28 + Math.cos(normalizedY * Math.PI) * 0.08;

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

export function GlamLab3D({ onSelectFinishForBooking }: GlamLab3DProps) {
  const [activePreset, setActivePreset] = useState<FinishPreset3D>(FINISH_PRESETS_3D[0]);
  const presetRef = useRef<FinishPreset3D>(FINISH_PRESETS_3D[0]);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    presetRef.current = activePreset;
  }, [activePreset]);

  useEffect(() => {
    const container = viewportRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 440;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 0.25, 6.2);

    // Studio Jewelry Lighting
    const ambient = new THREE.AmbientLight('#FFEBF2', 1.3);
    scene.add(ambient);

    const spotTop = new THREE.DirectionalLight('#FFFFFF', 2.8);
    spotTop.position.set(4, 6, 6);
    scene.add(spotTop);

    const accentLight1 = new THREE.PointLight('#F9B8CE', 14, 18);
    accentLight1.position.set(-3.5, 2, 3.5);
    scene.add(accentLight1);

    const accentLight2 = new THREE.PointLight('#D4AF6A', 12, 18);
    accentLight2.position.set(3.5, -1.5, 3.2);
    scene.add(accentLight2);

    // Master showcase stage group
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Sculpted trio of 3D Glossy Almond Nail Tips (#10 3D Product Showcase)
    const nailGeo = createAlmondNailGemGeometry();
    const nailMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(presetRef.current.baseHex),
      emissive: new THREE.Color(presetRef.current.emissiveHex),
      emissiveIntensity: 0.28,
      roughness: presetRef.current.roughness,
      metalness: presetRef.current.metalness,
      clearcoat: presetRef.current.clearcoat,
      clearcoatRoughness: 0.04,
      iridescence: presetRef.current.iridescence,
      iridescenceIOR: 1.5,
      sheen: 0.6,
      sheenColor: new THREE.Color('#FFF0F6'),
    });

    const nailPositions = [
      { x: -1.18, y: -0.15, z: -0.35, rotZ: 0.26, rotY: 0.28, scale: 0.88 },
      { x: 0, y: 0.15, z: 0.25, rotZ: 0, rotY: 0, scale: 1.08 },
      { x: 1.18, y: -0.15, z: -0.35, rotZ: -0.26, rotY: -0.28, scale: 0.88 },
    ];

    const nailMeshes: THREE.Mesh[] = [];
    const pearlGeo = new THREE.SphereGeometry(0.085, 24, 24);
    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: '#FFF9FB',
      roughness: 0.06,
      metalness: 0.15,
      clearcoat: 1,
      iridescence: 1,
    });

    nailPositions.forEach((cfg) => {
      const nailGroup = new THREE.Group();
      const mesh = new THREE.Mesh(nailGeo, nailMat);
      nailGroup.add(mesh);

      // Cute micro-pearl cuticle accent on each nail
      const pCenter = new THREE.Mesh(pearlGeo, pearlMat);
      pCenter.position.set(0, -0.68, 0.24);
      nailGroup.add(pCenter);

      const pLeft = new THREE.Mesh(pearlGeo, pearlMat);
      pLeft.scale.setScalar(0.65);
      pLeft.position.set(-0.14, -0.63, 0.21);
      nailGroup.add(pLeft);

      const pRight = new THREE.Mesh(pearlGeo, pearlMat);
      pRight.scale.setScalar(0.65);
      pRight.position.set(0.14, -0.63, 0.21);
      nailGroup.add(pRight);

      nailGroup.position.set(cfg.x, cfg.y, cfg.z);
      nailGroup.rotation.set(0.12, cfg.rotY, cfg.rotZ);
      nailGroup.scale.setScalar(cfg.scale);
      stageGroup.add(nailGroup);
      nailMeshes.push(mesh);
    });

    // Floating Champagne Halo Ring & Sparkle Diamonds
    const haloGeo = new THREE.TorusGeometry(2.05, 0.02, 20, 120);
    const haloMat = new THREE.MeshPhysicalMaterial({
      color: '#E6C682',
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.set(Math.PI * 0.42, 0.15, 0);
    stageGroup.add(halo);

    // Floating crystal dust around stage
    const sparkCount = 90;
    const sparkPos = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.6 + Math.random() * 1.9;
      sparkPos[i * 3] = Math.cos(angle) * radius;
      sparkPos[i * 3 + 1] = (Math.random() - 0.5) * 3.0;
      sparkPos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: '#F9D99B',
      size: 0.065,
      transparent: true,
      opacity: 0.82,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    stageGroup.add(sparks);

    // Interactive 360° Drag-to-Orbit state (#169)
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0;
    let targetRotX = 0.08;
    let currentRotY = 0;
    let currentRotX = 0.08;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      setIsDragging(true);
      prevX = e.clientX;
      prevY = e.clientY;
      container.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.012;
      targetRotX = Math.max(-0.55, Math.min(0.65, targetRotX + dy * 0.008));
    };

    const onUp = (e: PointerEvent) => {
      dragging = false;
      setIsDragging(false);
      try {
        container.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
    };

    container.addEventListener('pointerdown', onDown);
    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerup', onUp);
    container.addEventListener('pointercancel', onUp);

    const onResize = () => {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const targetColor = new THREE.Color();
    const targetEmissive = new THREE.Color();
    const targetAccent = new THREE.Color();
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const preset = presetRef.current;

      // Smoothly morph 3D physical finish parameters (#7 3D Model Transition / #55 Iridescent)
      targetColor.set(preset.baseHex);
      targetEmissive.set(preset.emissiveHex);
      targetAccent.set(preset.accentHex);

      nailMat.color.lerp(targetColor, 0.08);
      nailMat.emissive.lerp(targetEmissive, 0.08);
      nailMat.roughness += (preset.roughness - nailMat.roughness) * 0.08;
      nailMat.metalness += (preset.metalness - nailMat.metalness) * 0.08;
      nailMat.clearcoat += (preset.clearcoat - nailMat.clearcoat) * 0.08;
      nailMat.iridescence += (preset.iridescence - nailMat.iridescence) * 0.08;
      accentLight1.color.lerp(targetAccent, 0.08);

      if (!dragging) {
        targetRotY += 0.0055;
      }

      currentRotY += (targetRotY - currentRotY) * 0.08;
      currentRotX += (targetRotX - currentRotX) * 0.08;

      stageGroup.rotation.y = currentRotY;
      stageGroup.rotation.x = currentRotX;
      stageGroup.position.y = Math.sin(t * 1.3) * 0.1;

      halo.rotation.z = t * 0.35;
      sparks.rotation.y = -t * 0.18;

      // Orbit specular highlight across glossy nail curve
      spotTop.position.x = Math.cos(t * 0.9) * 5;
      spotTop.position.z = 5 + Math.sin(t * 0.9) * 1.5;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointerdown', onDown);
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerup', onUp);
      container.removeEventListener('pointercancel', onUp);
      window.removeEventListener('resize', onResize);

      nailGeo.dispose();
      nailMat.dispose();
      pearlGeo.dispose();
      pearlMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="lab-3d"
      className="relative overflow-hidden bg-gradient-to-b from-[#250D15] via-[#34121E] to-[#230B13] py-24 text-[#FDF9F8] sm:py-32"
    >
      {/* Ambient velvet glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#E898AA]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-[#D4AF6A]/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F9B8CE]/30 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-[0.24em] text-[#F9B8CE] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
              Experiencia Interactiva 3D
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Laboratorio de <span className="font-[family-name:var(--font-script)] text-5xl font-normal text-[#F9B8CE] sm:text-6xl lg:text-7xl">Acabados</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#FDE4EA]/75 sm:text-base">
            Explora en tiempo real el brillo espejo, el reflejo iridiscente y la profundidad de nuestros tonos estrella.{' '}
            <span className="text-[#F9B8CE]">Arrastra el modelo 360°</span> para ver cómo baila la luz.
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive 3D Viewport */}
          <div className="relative lg:col-span-7">
            <div className="glass-velvet relative overflow-hidden rounded-[2rem] p-2">
              <div
                ref={viewportRef}
                className={`relative h-[380px] w-full touch-none select-none rounded-[1.6rem] bg-[radial-gradient(circle_at_50%_40%,rgba(232,152,170,0.22),rgba(28,9,16,0.92))] sm:h-[460px] ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
              />

              {/* Floating 3D HUD badges */}
              <div className="pointer-events-none absolute top-5 left-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3.5 py-1.5 text-xs text-[#FDE4EA] backdrop-blur-md">
                <RotateCw className="h-3.5 w-3.5 text-[#D4AF6A]" />
                <span>360° Vista Interactiva</span>
              </div>

              <div className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#F9B8CE]/25 bg-black/40 px-4 py-1.5 text-[11px] tracking-wider text-[#FDE4EA]/90 uppercase backdrop-blur-md">
                <MoveHorizontal className="h-3.5 w-3.5 text-[#F9B8CE]" />
                Arrastra para girar los acabados
              </div>
            </div>
          </div>

          {/* Preset Selector & Finish Details */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {FINISH_PRESETS_3D.map((preset) => {
                const isActive = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setActivePreset(preset)}
                    className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-[#F9B8CE] bg-white/12 shadow-[0_0_30px_-8px_rgba(249,184,206,0.55)]'
                        : 'border-white/12 bg-white/[0.04] hover:border-[#F9B8CE]/50 hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="h-7 w-7 rounded-full border border-white/50 shadow-inner"
                        style={{
                          background: `radial-gradient(circle at 30% 30%, #FFFFFF, ${preset.baseHex} 60%, ${preset.emissiveHex})`,
                        }}
                      />
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#F9B8CE]">
                        {preset.tag}
                      </span>
                    </div>
                    <p className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                      {preset.name}
                    </p>
                    <p className="text-xs text-[#FDE4EA]/70">{preset.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activePreset.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="glass-velvet rounded-3xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#D4AF6A] uppercase">
                  Acabado Seleccionado
                </span>
                <span className="text-xs text-[#F9B8CE]">Brillo Espejo · Larga Duración</span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-white">
                {activePreset.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#FDE4EA]/80">
                {activePreset.description}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2 border-y border-white/10 py-3 text-center">
                <div>
                  <p className="text-[10px] tracking-widest text-[#FDE4EA]/60 uppercase">Brillo</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {Math.round(activePreset.clearcoat * 100)}%
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-widest text-[#FDE4EA]/60 uppercase">Iridiscencia</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F9B8CE]">
                    {Math.round(activePreset.iridescence * 100)}%
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-widest text-[#FDE4EA]/60 uppercase">Metálico</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#D4AF6A]">
                    {Math.round(activePreset.metalness * 100)}%
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <MagneticButton
                  variant="champagne"
                  className="w-full justify-center"
                  onClick={() => onSelectFinishForBooking(`Uñas con acabado ${activePreset.name}`)}
                >
                  Quiero este acabado en mi cita ♡
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
