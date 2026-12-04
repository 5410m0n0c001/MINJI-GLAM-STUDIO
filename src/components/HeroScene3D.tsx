import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createStarShape(outerRadius: number, innerRadius: number, points = 5): THREE.Shape {
  const shape = new THREE.Shape();
  const step = Math.PI / points;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = i * step - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function createDiscoMirrorTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const tiles = 10;
  const tileSize = size / tiles;
  const palette = ['#F9B8CE', '#FDE4EA', '#E898AA', '#FFF5F8', '#F4A9BD', '#F7C9D7'];

  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      const idx = (x * 7 + y * 13) % palette.length;
      ctx.fillStyle = palette[idx];
      ctx.fillRect(x * tileSize + 2, y * tileSize + 2, tileSize - 4, tileSize - 4);

      ctx.strokeStyle = 'rgba(176, 103, 118, 0.55)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x * tileSize + 1, y * tileSize + 1, tileSize - 2, tileSize - 2);

      // Specular glint inside selected mirror facets
      if ((x + y) % 3 === 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.fillRect(x * tileSize + 4, y * tileSize + 4, tileSize * 0.35, tileSize * 0.35);
      }

      // Bump map: bright bevel tile, dark grout
      bCtx.fillStyle = '#FFFFFF';
      bCtx.fillRect(x * tileSize + 2, y * tileSize + 2, tileSize - 4, tileSize - 4);
      bCtx.strokeStyle = '#303030';
      bCtx.lineWidth = 3;
      bCtx.strokeRect(x * tileSize + 1, y * tileSize + 1, tileSize - 2, tileSize - 2);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(0.65, 0.65);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(0.65, 0.65);

  return { map, bumpMap };
}

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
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

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#FDF9F8', 0.045);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 8.6);

    // Luxury Rose-Champagne Lighting Rig (#45, #55, #56, #57)
    const ambient = new THREE.AmbientLight('#FFF0F5', 1.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.4);
    keyLight.position.set(5, 7, 7);
    scene.add(keyLight);

    const roseRimLight = new THREE.PointLight('#E898AA', 9.5, 22);
    roseRimLight.position.set(-4.5, 2.5, 4);
    scene.add(roseRimLight);

    const champagneLight = new THREE.PointLight('#D4AF6A', 8.5, 22);
    champagneLight.position.set(4.5, -2.2, 4.5);
    scene.add(champagneLight);

    const softFillLight = new THREE.PointLight('#F9B8CE', 6.5, 18);
    softFillLight.position.set(0, -4, 3);
    scene.add(softFillLight);

    // Master hero cluster positioned gracefully to balance typography
    const heroCluster = new THREE.Group();
    const isMobile = width < 900;
    heroCluster.position.set(isMobile ? 0 : 2.35, isMobile ? 0.85 : 0.15, 0);
    heroCluster.scale.setScalar(isMobile ? 0.72 : 1.0);
    scene.add(heroCluster);

    // 1. Signature Pink Mirror Disco Star (inspired by Inauguración flyer!)
    const { map: discoMap, bumpMap: discoBump } = createDiscoMirrorTextures();
    const starShape = createStarShape(1.58, 0.76, 5);
    const starGeo = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.22,
      bevelSize: 0.14,
      bevelSegments: 4,
    });
    starGeo.center();

    const starMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F9B8CE'),
      map: discoMap,
      bumpMap: discoBump,
      bumpScale: 0.045,
      metalness: 0.42,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.95,
      iridescenceIOR: 1.45,
      emissive: new THREE.Color('#8A3D52'),
      emissiveIntensity: 0.16,
    });

    const discoStar = new THREE.Mesh(starGeo, starMat);
    heroCluster.add(discoStar);

    // 2. Orbiting Satin Rose-Gold Rings (#11 Infinite 3D Loop)
    const ringGeo1 = new THREE.TorusGeometry(2.35, 0.032, 24, 120);
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E3C07A'),
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 1.0,
    });
    const ring1 = new THREE.Mesh(ringGeo1, goldMat);
    ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.16, 0);
    heroCluster.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.85, 0.022, 20, 120);
    const roseMetalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E898AA'),
      metalness: 0.72,
      roughness: 0.18,
      clearcoat: 1.0,
      iridescence: 0.7,
    });
    const ring2 = new THREE.Mesh(ringGeo2, roseMetalMat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0.35);
    heroCluster.add(ring2);

    // 3. Floating Glossy Pearls & Crystal Octahedron Sparkles (#1 3D Floating Objects)
    const pearlGeo = new THREE.SphereGeometry(0.24, 32, 32);
    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFF5F8'),
      roughness: 0.08,
      metalness: 0.08,
      clearcoat: 1.0,
      iridescence: 1.0,
      iridescenceIOR: 1.35,
    });

    const sparkleGeo = new THREE.OctahedronGeometry(0.18, 0);
    const floaters: Array<{
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      speed: number;
      phase: number;
      orbitAmp: number;
    }> = [];

    const floaterConfigs = [
      { pos: [-2.1, 1.5, 0.9], scale: 1.05, type: 'pearl' },
      { pos: [2.25, -1.35, 0.7], scale: 0.9, type: 'pearl' },
      { pos: [-1.85, -1.7, -0.4], scale: 0.72, type: 'pearl' },
      { pos: [1.95, 1.75, -0.5], scale: 0.85, type: 'sparkle' },
      { pos: [-2.6, 0.15, -0.3], scale: 0.95, type: 'sparkle' },
      { pos: [0.35, 2.55, 0.5], scale: 0.7, type: 'sparkle' },
      { pos: [2.75, 0.45, -0.8], scale: 0.65, type: 'pearl' },
      { pos: [-0.4, -2.4, 0.8], scale: 0.75, type: 'sparkle' },
    ];

    floaterConfigs.forEach((cfg, i) => {
      const isPearl = cfg.type === 'pearl';
      const mesh = new THREE.Mesh(
        isPearl ? pearlGeo : sparkleGeo,
        isPearl ? pearlMat : i % 2 === 0 ? goldMat : roseMetalMat,
      );
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      mesh.scale.setScalar(cfg.scale);
      if (!isPearl) {
        mesh.scale.set(cfg.scale * 0.75, cfg.scale * 1.45, cfg.scale * 0.75);
      }
      heroCluster.add(mesh);
      floaters.push({
        mesh,
        basePos: mesh.position.clone(),
        speed: 0.8 + i * 0.16,
        phase: i * 1.1,
        orbitAmp: 0.22 + (i % 3) * 0.08,
      });
    });

    // 4. 3D Glam Particle System (#12 & #125)
    const particleCount = 240;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const particleColors = [
      new THREE.Color('#E898AA'),
      new THREE.Color('#D4AF6A'),
      new THREE.Color('#F9B8CE'),
      new THREE.Color('#B06776'),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 9 - 1.5;

      const c = particleColors[i % particleColors.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Interactive state: pointer + scroll scrubbing (#2, #8, #9, #15, #28)
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleScroll = () => {
      const maxHeroScroll = window.innerHeight * 1.15;
      scrollFactor = Math.min(window.scrollY / maxHeroScroll, 1.3);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const mobileNow = w < 900;
      heroCluster.position.x = mobileNow ? 0 : 2.35;
      heroCluster.position.y = mobileNow ? 0.85 : 0.15;
      heroCluster.scale.setScalar(mobileNow ? 0.72 : 1.0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      // Smooth 3D star idle + mouse + scroll rotation (#5, #39)
      discoStar.rotation.y = t * 0.45 + pointer.x * 0.55 + scrollFactor * 1.8;
      discoStar.rotation.x = Math.sin(t * 0.7) * 0.18 - pointer.y * 0.35 + scrollFactor * 0.5;
      discoStar.rotation.z = Math.cos(t * 0.5) * 0.1;
      discoStar.position.y = Math.sin(t * 1.15) * 0.18;

      // Infinite 3D orbital rings
      ring1.rotation.z = t * 0.28;
      ring1.rotation.x = Math.PI * 0.34 + pointer.y * 0.25;
      ring2.rotation.y = Math.PI * 0.42 - t * 0.22;
      ring2.rotation.z = 0.35 + pointer.x * 0.2;

      // Floating pearls & sparkles
      floaters.forEach((f) => {
        f.mesh.position.y = f.basePos.y + Math.sin(t * f.speed + f.phase) * f.orbitAmp;
        f.mesh.position.x = f.basePos.x + Math.cos(t * f.speed * 0.7 + f.phase) * (f.orbitAmp * 0.55);
        f.mesh.rotation.y = t * 1.1 + f.phase;
        f.mesh.rotation.x = t * 0.6;
      });

      // Camera dolly & subtle parallax (#9, #146)
      camera.position.x = pointer.x * 0.55;
      camera.position.y = 0.1 + pointer.y * 0.4 - scrollFactor * 0.9;
      camera.position.z = 8.6 - scrollFactor * 1.15;
      camera.lookAt(0, -scrollFactor * 0.35, 0);

      // Orbit dynamic rim lights
      roseRimLight.position.x = Math.cos(t * 0.6) * 5;
      champagneLight.position.y = Math.sin(t * 0.75) * 3.2;

      // Gentle particle drift
      particles.rotation.y = t * 0.035 + pointer.x * 0.08;
      particles.rotation.x = pointer.y * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      starGeo.dispose();
      starMat.dispose();
      discoMap.dispose();
      discoBump.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      goldMat.dispose();
      roseMetalMat.dispose();
      pearlGeo.dispose();
      pearlMat.dispose();
      sparkleGeo.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
