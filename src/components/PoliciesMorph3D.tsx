import { useEffect, useRef, useState, type ComponentType } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { motion } from 'framer-motion';
import { intro, playSfx } from '../lib/sfx';
import {
  Clock,
  Ban,
  Eye,
  Calendar,
  Hand,
  Coins,
  Sparkles,
  Hourglass,
  Brush,
  ShieldCheck,
  Heart,
} from 'lucide-react';

type PolicyModelId =
  | 'clock'
  | 'noChildren'
  | 'eyeLashes'
  | 'calendar'
  | 'stylizedNail'
  | 'coin'
  | 'fourPointStar'
  | 'hourglass'
  | 'mascaraBrush'
  | 'shieldHeart';

interface PolicyItem {
  id: PolicyModelId;
  number: string;
  tag: string;
  iconLabel: string;
  text: string;
  StaticIcon: ComponentType<{ className?: string }>;
}

const POLICIES: PolicyItem[] = [
  {
    id: 'clock',
    number: '01',
    tag: 'Puntualidad',
    iconLabel: 'Reloj · 10 min',
    text: 'Tolerancia de 10 min únicamente.',
    StaticIcon: Clock,
  },
  {
    id: 'noChildren',
    number: '02',
    tag: 'Ambiente Boutique',
    iconLabel: 'Espacio solo adultos',
    text: 'No se permiten niños.',
    StaticIcon: Ban,
  },
  {
    id: 'eyeLashes',
    number: '03',
    tag: 'Retoque de Pestañas',
    iconLabel: 'Ojo con pestañas · 50%',
    text: 'Para retoque de pestañas contar con mínimo el 50% de ellas.',
    StaticIcon: Eye,
  },
  {
    id: 'calendar',
    number: '04',
    tag: 'Mantenimiento de Uñas',
    iconLabel: 'Calendario · 4 semanas',
    text: 'Para uñas es retiro y no retoque después de 4 semanas.',
    StaticIcon: Calendar,
  },
  {
    id: 'stylizedNail',
    number: '05',
    tag: 'Trabajo Externo',
    iconLabel: 'Retiro completo previo',
    text: 'Para uñas y pestañas de otros estudios se debe hacer retiro completo antes de cualquier otro set.',
    StaticIcon: Hand,
  },
  {
    id: 'coin',
    number: '06',
    tag: 'Reservación',
    iconLabel: 'Anticipo 25%',
    text: 'Apartar cita con el 25% del servicio.',
    StaticIcon: Coins,
  },
  {
    id: 'fourPointStar',
    number: '07',
    tag: 'Fines de Semana',
    iconLabel: 'Destello MINJIN · 50%',
    text: 'Fines de semana solo se trabaja si apartas con el 50% del servicio.',
    StaticIcon: Sparkles,
  },
  {
    id: 'hourglass',
    number: '08',
    tag: 'Cambios y Cancelaciones',
    iconLabel: 'Reloj de arena · 12 hrs',
    text: 'En caso de cancelaciones o cambio de cita, no habrá devolución del dinero si no se hace con mínimo 12 hrs de anticipación.',
    StaticIcon: Hourglass,
  },
  {
    id: 'mascaraBrush',
    number: '09',
    tag: 'Preparación Pestañas',
    iconLabel: 'Sin maquillaje ni rímel',
    text: 'Para aplicación de pestañas se debe llegar sin maquillaje (sombras y rímel) o habrá un cargo extra.',
    StaticIcon: Brush,
  },
  {
    id: 'shieldHeart',
    number: '10',
    tag: 'Garantía MINJIN',
    iconLabel: 'Escudo con corazón · 7 días',
    text: 'En uñas se da garantía de 7 días, después de eso se cobrará la reposición.',
    StaticIcon: ShieldCheck,
  },
];

// ============================================================================
// Math & Easing Helpers (reused from Haziel's wedding invitation escena3d.js)
// ============================================================================
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const clamp01 = (v: number) => clamp(v, 0, 1);
const suave = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rebote = (t: number) => {
  const c = 1.45;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

// ============================================================================
// Procedural 3D Sculpted Models (reusing modelos3d.js technique with MINJIN palette)
// ============================================================================
interface PolicyMaterials {
  gold: THREE.MeshPhysicalMaterial;
  roseGold: THREE.MeshPhysicalMaterial;
  minjinRose: THREE.MeshPhysicalMaterial;
  cottonRibbon: THREE.MeshPhysicalMaterial;
  mauveBerry: THREE.MeshPhysicalMaterial;
  porcelain: THREE.MeshPhysicalMaterial;
  velvetPlum: THREE.MeshPhysicalMaterial;
  forbiddenRose: THREE.MeshPhysicalMaterial;
  glass: THREE.MeshPhysicalMaterial;
  pearl: THREE.MeshPhysicalMaterial;
  disposeAll: () => void;
}

function createPolicyMaterials(): PolicyMaterials {
  const gold = new THREE.MeshPhysicalMaterial({
    color: '#D4AF6A',
    metalness: 0.96,
    roughness: 0.18,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
  });
  const roseGold = new THREE.MeshPhysicalMaterial({
    color: '#E7A9B7',
    metalness: 0.85,
    roughness: 0.22,
    clearcoat: 0.7,
  });
  const minjinRose = new THREE.MeshPhysicalMaterial({
    color: '#E898AA',
    roughness: 0.24,
    metalness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    sheen: 0.75,
    sheenColor: new THREE.Color('#F9B8CE'),
    sheenRoughness: 0.35,
  });
  const cottonRibbon = new THREE.MeshPhysicalMaterial({
    color: '#F9B8CE',
    roughness: 0.26,
    metalness: 0.08,
    clearcoat: 0.92,
    clearcoatRoughness: 0.1,
    sheen: 0.8,
    sheenColor: new THREE.Color('#FFF2F6'),
    sheenRoughness: 0.3,
  });
  const mauveBerry = new THREE.MeshPhysicalMaterial({
    color: '#B06776',
    roughness: 0.3,
    metalness: 0.14,
    clearcoat: 0.85,
    sheen: 0.6,
    sheenColor: new THREE.Color('#F9B8CE'),
  });
  const porcelain = new THREE.MeshPhysicalMaterial({
    color: '#FDF9F8',
    roughness: 0.22,
    metalness: 0.04,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    sheen: 0.55,
    sheenColor: new THREE.Color('#FFFFFF'),
  });
  const velvetPlum = new THREE.MeshPhysicalMaterial({
    color: '#3E1824',
    roughness: 0.18,
    metalness: 0.2,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
  });
  const forbiddenRose = new THREE.MeshPhysicalMaterial({
    color: '#DB4B76',
    emissive: '#6E1432',
    emissiveIntensity: 0.28,
    roughness: 0.22,
    metalness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });
  const glass = new THREE.MeshPhysicalMaterial({
    color: '#FFF2F6',
    roughness: 0.06,
    metalness: 0.05,
    clearcoat: 1,
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const pearl = new THREE.MeshPhysicalMaterial({
    color: '#FFF9FB',
    roughness: 0.08,
    metalness: 0.14,
    clearcoat: 1,
    iridescence: 1,
    iridescenceIOR: 1.45,
  });

  const list = [
    gold,
    roseGold,
    minjinRose,
    cottonRibbon,
    mauveBerry,
    porcelain,
    velvetPlum,
    forbiddenRose,
    glass,
    pearl,
  ];

  return {
    gold,
    roseGold,
    minjinRose,
    cottonRibbon,
    mauveBerry,
    porcelain,
    velvetPlum,
    forbiddenRose,
    glass,
    pearl,
    disposeAll: () => list.forEach((m) => m.dispose()),
  };
}

const makeMesh = (
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  x = 0,
  y = 0,
  z = 0
) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  return m;
};

const makeGroup = (...children: THREE.Object3D[]) => {
  const g = new THREE.Group();
  g.add(...children);
  return g;
};

const makeLathe = (points: [number, number][], seg = 56) =>
  new THREE.LatheGeometry(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
    seg
  );

function buildHeartGeometry(scale = 0.0082): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(25, 25);
  s.bezierCurveTo(25, 25, 20, 0, 0, 0);
  s.bezierCurveTo(-30, 0, -30, 35, -30, 35);
  s.bezierCurveTo(-30, 55, -10, 77, 25, 95);
  s.bezierCurveTo(60, 77, 80, 55, 80, 35);
  s.bezierCurveTo(80, 35, 80, 0, 50, 0);
  s.bezierCurveTo(35, 0, 25, 25, 25, 25);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 14,
    bevelEnabled: true,
    bevelThickness: 8,
    bevelSize: 7,
    bevelSegments: 6,
    curveSegments: 32,
  });
  geo.center();
  geo.rotateZ(Math.PI);
  geo.scale(scale, scale, scale);
  return geo;
}

function buildFourPointStarShape(outerR: number, innerCtrl: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, outerR);
  s.quadraticCurveTo(innerCtrl, innerCtrl, outerR, 0);
  s.quadraticCurveTo(innerCtrl, -innerCtrl, 0, -outerR);
  s.quadraticCurveTo(-innerCtrl, -innerCtrl, -outerR, 0);
  s.quadraticCurveTo(-innerCtrl, innerCtrl, 0, outerR);
  return s;
}

function buildPolicyModels(M: PolicyMaterials): Record<PolicyModelId, THREE.Group> {
  // 1. RELOJ (Tolerancia 10 min)
  const buildClock = () => {
    const body = makeMesh(new THREE.CylinderGeometry(0.62, 0.62, 0.16, 64), M.gold);
    body.rotation.x = Math.PI / 2;
    const face = makeMesh(new THREE.CylinderGeometry(0.54, 0.54, 0.02, 64), M.porcelain, 0, 0, 0.082);
    face.rotation.x = Math.PI / 2;
    const bezel = makeMesh(new THREE.TorusGeometry(0.575, 0.042, 16, 72), M.gold, 0, 0, 0.086);

    // 10-minute rose wedge highlight (12 o'clock to 2 o'clock)
    const wedge = makeMesh(
      new THREE.CircleGeometry(0.47, 24, Math.PI / 6, Math.PI / 3),
      M.cottonRibbon,
      0,
      0,
      0.095
    );

    const g = makeGroup(body, face, bezel, wedge);

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const major = i % 3 === 0;
      const tick = makeMesh(
        new THREE.BoxGeometry(major ? 0.036 : 0.024, major ? 0.105 : 0.055, 0.02),
        major ? M.gold : M.velvetPlum,
        Math.sin(a) * 0.45,
        Math.cos(a) * 0.45,
        0.102
      );
      tick.rotation.z = -a;
      g.add(tick);
    }

    const hand = (len: number, width: number, ang: number, mat: THREE.Material) => {
      const m = makeMesh(
        new THREE.BoxGeometry(width, len, 0.024),
        mat,
        (Math.sin(ang) * len) / 2,
        (Math.cos(ang) * len) / 2,
        0.118
      );
      m.rotation.z = -ang;
      return m;
    };
    // 12:10 to reinforce the 10-minute tolerance policy
    g.add(
      hand(0.28, 0.044, 0, M.velvetPlum),
      hand(0.42, 0.03, (2 / 12) * Math.PI * 2, M.forbiddenRose),
      makeMesh(new THREE.SphereGeometry(0.048, 16, 12), M.gold, 0, 0, 0.125)
    );

    const crown = makeMesh(new THREE.CylinderGeometry(0.072, 0.072, 0.12, 24), M.gold, 0, 0.67, 0);
    const ring = makeMesh(new THREE.TorusGeometry(0.13, 0.03, 12, 36), M.gold, 0, 0.85, 0);
    g.add(crown, ring);
    g.position.y = -0.06;
    const root = makeGroup(g);
    root.userData.oscila = true;
    return root;
  };

  // 2. SEÑAL CIRCULAR DE PROHIBIDO (No se permiten niños)
  const buildNoChildren = () => {
    const mainRing = makeMesh(new THREE.TorusGeometry(0.56, 0.095, 24, 88), M.forbiddenRose);
    const outerGold = makeMesh(new THREE.TorusGeometry(0.655, 0.017, 12, 88), M.gold);
    const innerGold = makeMesh(new THREE.TorusGeometry(0.465, 0.015, 12, 88), M.gold);

    const glassDisc = makeMesh(new THREE.CylinderGeometry(0.52, 0.52, 0.036, 56), M.glass);
    glassDisc.rotation.x = Math.PI / 2;

    const slash = makeMesh(
      new RoundedBoxGeometry(1.12, 0.16, 0.145, 4, 0.04),
      M.forbiddenRose,
      0,
      0,
      0.01
    );
    slash.rotation.z = -Math.PI / 4;

    const slashTrimFront = makeMesh(
      new RoundedBoxGeometry(1.06, 0.025, 0.025, 2, 0.01),
      M.gold,
      0,
      0,
      0.082
    );
    slashTrimFront.rotation.z = -Math.PI / 4;

    const g = makeGroup(mainRing, outerGold, innerGold, glassDisc, slash, slashTrimFront);
    g.userData.oscila = true;
    return g;
  };

  // 3. OJO CON PESTAÑAS (Mínimo 50% para retoque)
  const buildEyeLashes = () => {
    const eyeShape = new THREE.Shape();
    eyeShape.moveTo(-0.62, 0);
    eyeShape.quadraticCurveTo(0, 0.42, 0.62, 0);
    eyeShape.quadraticCurveTo(0, -0.42, -0.62, 0);

    const scleraGeo = new THREE.ExtrudeGeometry(eyeShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.025,
      bevelSegments: 5,
      curveSegments: 36,
    });
    scleraGeo.center();
    const sclera = makeMesh(scleraGeo, M.porcelain);

    // Sculpted upper & lower eyelid rims
    const upperCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.66, 0, 0.065),
      new THREE.Vector3(0, 0.46, 0.11),
      new THREE.Vector3(0.66, 0, 0.065)
    );
    const lowerCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.64, 0, 0.055),
      new THREE.Vector3(0, -0.44, 0.09),
      new THREE.Vector3(0.64, 0, 0.055)
    );
    const upperRim = makeMesh(new THREE.TubeGeometry(upperCurve, 40, 0.038, 12, false), M.velvetPlum);
    const lowerRim = makeMesh(new THREE.TubeGeometry(lowerCurve, 40, 0.022, 10, false), M.gold);

    // Iris, gold shimmer ring, pupil & pearl glints
    const iris = makeMesh(new THREE.CylinderGeometry(0.24, 0.25, 0.06, 48), M.minjinRose, 0, 0, 0.065);
    iris.rotation.x = Math.PI / 2;
    const irisRing = makeMesh(new THREE.TorusGeometry(0.245, 0.016, 10, 56), M.gold, 0, 0, 0.095);
    const pupil = makeMesh(new THREE.CylinderGeometry(0.115, 0.115, 0.07, 36), M.velvetPlum, 0, 0, 0.072);
    pupil.rotation.x = Math.PI / 2;
    const glint1 = makeMesh(new THREE.SphereGeometry(0.044, 16, 12), M.pearl, -0.075, 0.075, 0.115);
    const glint2 = makeMesh(new THREE.SphereGeometry(0.022, 12, 10), M.pearl, 0.065, -0.055, 0.112);

    const g = makeGroup(sclera, upperRim, lowerRim, iris, irisRing, pupil, glint1, glint2);

    // 9 lush wispy curved 3D eyelashes along upper rim
    const lashCount = 9;
    for (let i = 0; i < lashCount; i++) {
      const t = 0.08 + (i / (lashCount - 1)) * 0.84;
      const base = upperCurve.getPoint(t);
      const fanAngle = (t - 0.5) * 1.45;
      const isSpike = i % 2 === 1;
      const len = isSpike ? 0.38 : 0.28;
      const mid = new THREE.Vector3(
        base.x + Math.sin(fanAngle) * len * 0.52,
        base.y + Math.cos(fanAngle) * len * 0.56,
        base.z + 0.065
      );
      const tip = new THREE.Vector3(
        base.x + Math.sin(fanAngle) * len * 1.08,
        base.y + Math.cos(fanAngle) * len * 1.05,
        base.z + 0.14
      );
      const lashCurve = new THREE.QuadraticBezierCurve3(base, mid, tip);
      const lashMesh = makeMesh(
        new THREE.TubeGeometry(lashCurve, 12, isSpike ? 0.02 : 0.015, 8, false),
        isSpike ? M.velvetPlum : M.gold
      );
      g.add(lashMesh);
    }

    g.position.y = -0.08;
    const root = makeGroup(g);
    root.userData.oscila = true;
    return root;
  };

  // 4. CALENDARIO (Retiro después de 4 semanas)
  const buildCalendar = () => {
    const body = makeMesh(
      new RoundedBoxGeometry(1.1, 1.04, 0.14, 4, 0.06),
      M.porcelain,
      0,
      -0.06,
      0
    );
    const header = makeMesh(
      new RoundedBoxGeometry(1.12, 0.27, 0.16, 4, 0.05),
      M.minjinRose,
      0,
      0.35,
      0
    );
    const trim = makeMesh(
      new RoundedBoxGeometry(1.12, 0.032, 0.165, 2, 0.01),
      M.gold,
      0,
      0.21,
      0
    );

    const g = makeGroup(body, header, trim);

    // 3 spiral gold binder rings
    for (const x of [-0.34, 0, 0.34]) {
      const ring = makeMesh(new THREE.TorusGeometry(0.088, 0.025, 14, 36), M.gold, x, 0.52, 0.01);
      ring.rotation.y = Math.PI / 2;
      g.add(ring);
    }

    // 4 rows (4 weeks!) × 5 columns
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5; col++) {
        const x = (col - 2) * 0.185;
        const y = 0.08 - row * 0.17;
        const isWeek4 = row === 3;
        const mat = isWeek4 ? M.gold : M.cottonRibbon;
        const tile = makeMesh(
          new RoundedBoxGeometry(0.13, 0.11, 0.042, 2, 0.018),
          mat,
          x,
          y,
          0.075
        );
        g.add(tile);
      }
    }

    // Highlight pearl dot on final day of week 4
    const marker = makeMesh(new THREE.SphereGeometry(0.042, 16, 12), M.forbiddenRose, 0.37, -0.43, 0.115);
    g.add(marker);

    g.userData.oscila = true;
    return g;
  };

  // 5. UÑA / MANO ESTILIZADA (Retiro completo de otros estudios)
  const buildStylizedNail = () => {
    const g = new THREE.Group();

    // Sculpted graceful palm
    const palmShape = new THREE.Shape();
    palmShape.moveTo(-0.22, -0.46);
    palmShape.quadraticCurveTo(-0.32, -0.18, -0.3, 0.06);
    palmShape.quadraticCurveTo(-0.28, 0.16, 0.28, 0.14);
    palmShape.quadraticCurveTo(0.32, -0.12, 0.22, -0.46);
    palmShape.quadraticCurveTo(0, -0.54, -0.22, -0.46);

    const palmGeo = new THREE.ExtrudeGeometry(palmShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.045,
      bevelSegments: 5,
      curveSegments: 24,
    });
    palmGeo.translate(0, 0, -0.05);
    g.add(makeMesh(palmGeo, M.porcelain));

    // Gold wrist cuff bracelet
    const bracelet = makeMesh(new THREE.TorusGeometry(0.24, 0.026, 14, 48), M.gold, 0, -0.47, 0);
    bracelet.rotation.x = Math.PI / 2;
    bracelet.scale.set(1.05, 0.56, 1);
    g.add(bracelet);

    // Sculpted glossy almond nail tip helper
    const createNailTip = (scale = 1, mat: THREE.Material = M.minjinRose) => {
      const geo = new THREE.SphereGeometry(0.062, 24, 20);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const ny = (y + 0.062) / 0.124;
        const taper = ny > 0.45 ? 1 - Math.pow((ny - 0.45) / 0.55, 1.5) * 0.58 : 0.95;
        pos.setXYZ(i, x * 0.78 * taper, y * 1.95, z * 0.36);
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.scale.setScalar(scale);
      return mesh;
    };

    // 4 slender fingers + manicured glossy almond nails
    const fingers = [
      { x: -0.24, y: 0.1, len: 0.42, r: 0.056, rotZ: 0.14, mat: M.cottonRibbon }, // pinky
      { x: -0.08, y: 0.13, len: 0.54, r: 0.06, rotZ: 0.04, mat: M.minjinRose, hasRing: true }, // ring
      { x: 0.085, y: 0.14, len: 0.59, r: 0.062, rotZ: -0.03, mat: M.cottonRibbon }, // middle
      { x: 0.245, y: 0.1, len: 0.5, r: 0.06, rotZ: -0.12, mat: M.minjinRose }, // index
    ];

    fingers.forEach((f) => {
      const fg = new THREE.Group();
      fg.position.set(f.x, f.y, 0);
      fg.rotation.z = f.rotZ;

      const shaft = makeMesh(
        new THREE.CapsuleGeometry(f.r, f.len, 10, 20),
        M.porcelain,
        0,
        f.len * 0.45,
        0
      );
      fg.add(shaft);

      const nail = createNailTip(1.05, f.mat);
      nail.position.set(0, f.len * 0.94, f.r * 0.65);
      fg.add(nail);

      const pearlDot = makeMesh(new THREE.SphereGeometry(0.016, 10, 8), M.pearl, 0, f.len * 0.82, f.r * 0.96);
      fg.add(pearlDot);

      if (f.hasRing) {
        const ringBand = makeMesh(
          new THREE.TorusGeometry(f.r + 0.012, 0.016, 10, 32),
          M.gold,
          0,
          f.len * 0.28,
          0
        );
        ringBand.rotation.x = Math.PI / 2;
        const gem = makeMesh(
          new THREE.OctahedronGeometry(0.034, 0),
          M.pearl,
          0,
          f.len * 0.28,
          f.r + 0.032
        );
        fg.add(ringBand, gem);
      }

      g.add(fg);
    });

    // Graceful thumb on right side
    const thumbGroup = new THREE.Group();
    thumbGroup.position.set(0.27, -0.22, 0.03);
    thumbGroup.rotation.z = -0.68;
    thumbGroup.add(
      makeMesh(new THREE.CapsuleGeometry(0.064, 0.32, 10, 20), M.porcelain, 0, 0.16, 0)
    );
    const thumbNail = createNailTip(1.05, M.minjinRose);
    thumbNail.position.set(0, 0.34, 0.048);
    thumbGroup.add(thumbNail);
    g.add(thumbGroup);

    g.position.y = -0.14;
    const root = makeGroup(g);
    root.userData.oscila = true;
    return root;
  };

  // 6. MONEDA (Apartar cita con el 25%)
  const buildCoin = () => {
    const disc = makeMesh(new THREE.CylinderGeometry(0.62, 0.62, 0.13, 72), M.gold);
    disc.rotation.x = Math.PI / 2;

    const rimFront = makeMesh(new THREE.TorusGeometry(0.615, 0.038, 16, 72), M.gold, 0, 0, 0.052);
    const rimBack = makeMesh(new THREE.TorusGeometry(0.615, 0.038, 16, 72), M.gold, 0, 0, -0.052);

    const innerFront = makeMesh(new THREE.TorusGeometry(0.49, 0.016, 10, 64), M.roseGold, 0, 0, 0.068);
    const innerBack = makeMesh(new THREE.TorusGeometry(0.49, 0.016, 10, 64), M.roseGold, 0, 0, -0.068);

    // 25% inlaid rose-pink quarter arc on both faces
    const arcFront = makeMesh(
      new THREE.TorusGeometry(0.42, 0.028, 12, 32, Math.PI / 2),
      M.minjinRose,
      0,
      0,
      0.072
    );
    const arcBack = makeMesh(
      new THREE.TorusGeometry(0.42, 0.028, 12, 32, Math.PI / 2),
      M.minjinRose,
      0,
      0,
      -0.072
    );

    const makePercentEmblem = (z: number) => {
      const eg = new THREE.Group();
      const bar = makeMesh(new RoundedBoxGeometry(0.082, 0.56, 0.042, 3, 0.018), M.porcelain);
      bar.rotation.z = -0.62;
      const topDot = makeMesh(new THREE.TorusGeometry(0.11, 0.036, 14, 36), M.porcelain, -0.17, 0.16, 0);
      const botDot = makeMesh(new THREE.TorusGeometry(0.11, 0.036, 14, 36), M.porcelain, 0.17, -0.16, 0);
      eg.add(bar, topDot, botDot);
      eg.position.z = z;
      return eg;
    };

    const g = makeGroup(
      disc,
      rimFront,
      rimBack,
      innerFront,
      innerBack,
      arcFront,
      arcBack,
      makePercentEmblem(0.078),
      makePercentEmblem(-0.078)
    );
    g.userData.oscila = true;
    return g;
  };

  // 7. ESTRELLA / DESTELLO DE 4 PUNTAS COMO EL LOGO (Fines de semana 50%)
  const buildFourPointStar = () => {
    const mainShape = buildFourPointStarShape(0.76, 0.15);
    const mainGeo = new THREE.ExtrudeGeometry(mainShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.11,
      bevelSize: 0.055,
      bevelSegments: 6,
      curveSegments: 32,
    });
    mainGeo.center();
    const mainStar = makeMesh(mainGeo, M.minjinRose);

    const innerShape = buildFourPointStarShape(0.48, 0.09);
    const innerGeo = new THREE.ExtrudeGeometry(innerShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 24,
    });
    innerGeo.center();
    const innerStar = makeMesh(innerGeo, M.gold);

    const centerGem = makeMesh(new THREE.OctahedronGeometry(0.15, 0), M.pearl);
    centerGem.scale.set(1, 1, 1.35);

    const halo = makeMesh(new THREE.TorusGeometry(0.68, 0.015, 12, 88), M.gold);
    halo.rotation.set(0.65, 0.4, 0.2);

    // 2 satellite mini 4-point sparkles
    const miniShape = buildFourPointStarShape(0.17, 0.035);
    const miniGeo = new THREE.ExtrudeGeometry(miniShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.012,
      bevelSegments: 3,
      curveSegments: 16,
    });
    miniGeo.center();
    const sat1 = makeMesh(miniGeo, M.gold, -0.56, 0.45, 0.18);
    const sat2 = makeMesh(miniGeo, M.cottonRibbon, 0.52, -0.46, -0.14);
    sat2.scale.setScalar(0.8);

    // Symmetric 3D object -> continuous slow spin (oscila = false)
    return makeGroup(mainStar, innerStar, centerGem, halo, sat1, sat2);
  };

  // 8. RELOJ DE ARENA (Cancelaciones / cambio mínimo 12 hrs)
  const buildHourglass = () => {
    const capGeo = new THREE.CylinderGeometry(0.46, 0.48, 0.08, 48);
    const topCap = makeMesh(capGeo, M.gold, 0, 0.65, 0);
    const botCap = makeMesh(capGeo, M.gold, 0, -0.65, 0);

    const ringGeo = new THREE.TorusGeometry(0.46, 0.028, 12, 56);
    const topRing = makeMesh(ringGeo, M.gold, 0, 0.61, 0);
    topRing.rotation.x = Math.PI / 2;
    const botRing = makeMesh(ringGeo, M.gold, 0, -0.61, 0);
    botRing.rotation.x = Math.PI / 2;

    // Sculpted glass bulbs
    const glassGeo = makeLathe(
      [
        [0.01, -0.61],
        [0.34, -0.61],
        [0.35, -0.45],
        [0.31, -0.28],
        [0.18, -0.12],
        [0.048, -0.02],
        [0.048, 0.02],
        [0.18, 0.12],
        [0.31, 0.28],
        [0.35, 0.45],
        [0.34, 0.61],
        [0.01, 0.61],
      ],
      48
    );
    const bulbs = makeMesh(glassGeo, M.glass);

    // Upper draining sand + stream + lower rose-gold sand pile
    const topSand = makeMesh(new THREE.ConeGeometry(0.24, 0.34, 32), M.cottonRibbon, 0, 0.23, 0);
    topSand.rotation.x = Math.PI;
    const stream = makeMesh(new THREE.CylinderGeometry(0.013, 0.013, 0.46, 10), M.gold, 0, -0.14, 0);
    const botSand = makeMesh(new THREE.ConeGeometry(0.29, 0.34, 32), M.minjinRose, 0, -0.44, 0);

    const g = makeGroup(topCap, botCap, topRing, botRing, bulbs, topSand, stream, botSand);

    // 3 slender gold pillars
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const pillar = makeMesh(
        new THREE.CylinderGeometry(0.022, 0.022, 1.3, 14),
        M.gold,
        Math.cos(a) * 0.4,
        0,
        Math.sin(a) * 0.4
      );
      g.add(pillar);
    }

    return g;
  };

  // 9. PINCEL / RÍMEL (Llegar sin maquillaje ni rímel)
  const buildMascaraBrush = () => {
    // Sleek luxury mascara bottle
    const bottle = new THREE.Group();
    const tube = makeMesh(new THREE.CylinderGeometry(0.145, 0.145, 0.84, 36), M.minjinRose);
    const collar = makeMesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 36), M.gold, 0, 0.4, 0);
    const neck = makeMesh(new THREE.CylinderGeometry(0.075, 0.085, 0.11, 24), M.velvetPlum, 0, 0.5, 0);
    const baseCap = makeMesh(new THREE.CylinderGeometry(0.148, 0.142, 0.07, 36), M.gold, 0, -0.43, 0);
    const stripe = makeMesh(
      new RoundedBoxGeometry(0.045, 0.56, 0.02, 2, 0.01),
      M.cottonRibbon,
      0,
      -0.02,
      0.142
    );
    bottle.add(tube, collar, neck, baseCap, stripe);
    bottle.position.set(-0.26, -0.06, 0);
    bottle.rotation.z = 0.2;

    // Sleek mascara spoolie wand
    const wand = new THREE.Group();
    const handle = makeMesh(new THREE.CylinderGeometry(0.1, 0.125, 0.44, 32), M.gold, 0, -0.34, 0);
    const handleCap = makeMesh(new THREE.SphereGeometry(0.1, 24, 16), M.roseGold, 0, -0.12, 0);
    const stem = makeMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.54, 16), M.gold, 0, 0.14, 0);
    const core = makeMesh(new THREE.CylinderGeometry(0.016, 0.022, 0.4, 12), M.velvetPlum, 0, 0.44, 0);
    wand.add(handle, handleCap, stem, core);

    // Sculpted spiral spoolie bristles
    const bristleRings = 11;
    for (let i = 0; i < bristleRings; i++) {
      const u = i / (bristleRings - 1);
      const y = 0.26 + u * 0.36;
      const radius = 0.04 + Math.sin(u * Math.PI) * 0.072;
      const disc = makeMesh(
        new THREE.TorusGeometry(radius, 0.015, 8, 16),
        i % 3 === 0 ? M.cottonRibbon : M.velvetPlum,
        0,
        y,
        0
      );
      disc.rotation.x = Math.PI / 2 + 0.18;
      disc.rotation.y = i * 0.55;
      wand.add(disc);
    }

    wand.position.set(0.28, -0.02, 0.06);
    wand.rotation.z = -0.24;

    const sparkle = makeMesh(new THREE.OctahedronGeometry(0.07, 0), M.gold, 0.48, 0.54, 0.12);
    const g = makeGroup(bottle, wand, sparkle);
    g.userData.oscila = true;
    return g;
  };

  // 10. ESCUDO CON CORAZÓN (Garantía de 7 días)
  const buildShieldHeart = () => {
    const createShieldShape = (s: number) => {
      const sh = new THREE.Shape();
      sh.moveTo(0, 0.62 * s);
      sh.quadraticCurveTo(0.28 * s, 0.52 * s, 0.56 * s, 0.47 * s);
      sh.quadraticCurveTo(0.57 * s, -0.08 * s, 0.32 * s, -0.4 * s);
      sh.quadraticCurveTo(0.16 * s, -0.58 * s, 0, -0.68 * s);
      sh.quadraticCurveTo(-0.16 * s, -0.58 * s, -0.32 * s, -0.4 * s);
      sh.quadraticCurveTo(-0.57 * s, -0.08 * s, -0.56 * s, 0.47 * s);
      sh.quadraticCurveTo(-0.28 * s, 0.52 * s, 0, 0.62 * s);
      return sh;
    };

    const outerGeo = new THREE.ExtrudeGeometry(createShieldShape(1.06), {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.04,
      bevelSegments: 5,
      curveSegments: 32,
    });
    outerGeo.center();
    const outerShield = makeMesh(outerGeo, M.gold, 0, 0, -0.02);

    const innerGeo = new THREE.ExtrudeGeometry(createShieldShape(0.9), {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.038,
      bevelSize: 0.028,
      bevelSegments: 4,
      curveSegments: 32,
    });
    innerGeo.center();
    const innerShield = makeMesh(innerGeo, M.porcelain, 0, 0, 0.035);

    const heartGeo = buildHeartGeometry(0.0068);
    const heart = makeMesh(heartGeo, M.minjinRose, 0, 0.02, 0.145);

    const glint = makeMesh(new THREE.SphereGeometry(0.036, 16, 12), M.pearl, -0.1, 0.13, 0.245);

    const g = makeGroup(outerShield, innerShield, heart, glint);
    g.userData.oscila = true;
    return g;
  };

  return {
    clock: buildClock(),
    noChildren: buildNoChildren(),
    eyeLashes: buildEyeLashes(),
    calendar: buildCalendar(),
    stylizedNail: buildStylizedNail(),
    coin: buildCoin(),
    fourPointStar: buildFourPointStar(),
    hourglass: buildHourglass(),
    mascaraBrush: buildMascaraBrush(),
    shieldHeart: buildShieldHeart(),
  };
}

function disposeObject3D(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
      obj.geometry?.dispose();
    }
  });
}

// ============================================================================
// Component — Inverted Scroll-Travel 3D (modeled on abigail y jasiel/escena3d.js)
// Policy cards sit naturally in alternating left/right document flow while the
// 3D object travels downward across the full-viewport sticky stage, gliding
// from side to side and morphing (shrink -> spin -> swap -> bounce) at each policy.
// ============================================================================
export function PoliciesMorph3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [webglReady, setWebglReady] = useState(true);

  // Listen to prefers-reduced-motion dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Paso a paso: dentro de las tarjetas, al soltar el scroll la página termina el recorrido sola
  // hasta la siguiente tarjeta en la dirección en que se iba (nunca queda a medio camino).
  useEffect(() => {
    if (reducedMotion) return;
    const centerY = (i: number) => {
      const el = cardRefs.current[i];
      if (!el) return NaN;
      const rect = el.getBoundingClientRect();
      return rect.top + window.scrollY + rect.height / 2 - window.innerHeight / 2;
    };
    let lastY = window.scrollY;
    let dir = 1;
    let timer = 0;
    let raf = 0;
    let animating = false;
    let touching = false;

    const stop = () => {
      cancelAnimationFrame(raf);
      animating = false;
    };
    const glideTo = (target: number) => {
      const from = window.scrollY;
      const dist = target - from;
      const duration = Math.min(750, Math.max(380, Math.abs(dist) * 0.9));
      const t0 = performance.now();
      animating = true;
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / duration);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        window.scrollTo(0, from + dist * e);
        if (k < 1) raf = requestAnimationFrame(step);
        else {
          animating = false;
          lastY = window.scrollY;
        }
      };
      raf = requestAnimationFrame(step);
    };
    const settle = () => {
      if (touching || animating) return;
      const ys = POLICIES.map((_, i) => centerY(i)).filter((v) => !Number.isNaN(v));
      if (ys.length < 2) return;
      const y = window.scrollY;
      if (y < ys[0] - 4 || y > ys[ys.length - 1] + 4) return; // fuera de las tarjetas: scroll libre
      if (ys.some((v) => Math.abs(v - y) < 6)) return; // ya está centrada en una tarjeta
      const target = dir > 0 ? ys.find((v) => v > y) : [...ys].reverse().find((v) => v < y);
      if (target !== undefined) glideTo(target);
    };
    const onScroll = () => {
      if (animating) return;
      const y = window.scrollY;
      if (y !== lastY) dir = y > lastY ? 1 : -1;
      lastY = y;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 140);
    };
    const onUserInput = () => {
      if (animating) stop(); // la persona retoma el control
    };
    const onTouchStart = () => {
      touching = true;
      onUserInput();
    };
    const onTouchEnd = () => {
      touching = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 220); // deja terminar la inercia del dedo
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onUserInput, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      stop();
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onUserInput);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [reducedMotion]);

  // Three.js traveling scroll-morph scene (full-viewport sticky canvas, DPR <= 1.5, IO pause)
  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    const container = canvasHostRef.current;
    if (!section || !container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: window.devicePixelRatio < 2,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const isMobileNow = () => window.innerWidth < 1024;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobileNow() ? 1.25 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Luxury studio reflections via RoomEnvironment + PMREM
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.85;

    // 3-point glamour lighting
    const keyLight = new THREE.DirectionalLight(0xfff1f5, 2.3);
    keyLight.position.set(2.5, 3.2, 3.4);
    const rimLight = new THREE.DirectionalLight(0xf9b8ce, 2.2);
    rimLight.position.set(-3.2, 1.4, -2.4);
    const goldFill = new THREE.DirectionalLight(0xd4af6a, 1.25);
    goldFill.position.set(1.6, -2.4, 2.6);
    scene.add(keyLight, rimLight, goldFill);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0, 4.65);
    camera.lookAt(0, 0, 0);

    // Build all 10 procedural sculpted 3D policy models
    const materials = createPolicyMaterials();
    const modelsMap = buildPolicyModels(materials);
    const orderedModels = POLICIES.map((p) => modelsMap[p.id]);

    // Orbiting brand sparkle particles (travel with anchorGroup!)
    const particleCount = isMobileNow() ? 120 : 220;
    const positions = new Float32Array(particleCount * 3);
    const phases = new Float32Array(particleCount);
    const sizes = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color('#E898AA'), // Minjin Rose
      new THREE.Color('#F9B8CE'), // Cotton Ribbon
      new THREE.Color('#D4AF6A'), // Champagne Gold
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 0.72 + Math.random() * 1.15;
      const th = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 2.1;
      positions.set([Math.cos(th) * r, y, Math.sin(th) * r], i * 3);
      phases[i] = Math.random() * Math.PI * 2;
      sizes[i] = 0.55 + Math.random() * 1.45;
      const c = palette[i % 3 === 0 ? 2 : i % 2 === 0 ? 0 : 1];
      colors.set([c.r, c.g, c.b], i * 3);
    }

    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sparkGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    sparkGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    sparkGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    const sparkMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uT: { value: 0 },
        uPR: { value: dpr },
        uMorph: { value: 0 },
      },
      vertexShader: /* glsl */ `
        attribute float aPhase;
        attribute float aSize;
        attribute vec3 aColor;
        uniform float uT;
        uniform float uPR;
        uniform float uMorph;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vec3 p = position;
          float angle = uMorph * 1.45 + sin(uT * 0.6 + aPhase) * 0.08;
          float ca = cos(angle);
          float sa = sin(angle);
          p.xz = mat2(ca, -sa, sa, ca) * p.xz * (1.0 + uMorph * 0.28);
          p.y += sin(uT * 1.1 + aPhase) * 0.08;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float tw = 0.5 + 0.5 * sin(uT * 2.1 + aPhase);
          vAlpha = (0.35 + 0.65 * tw * tw) * (0.72 + uMorph * 0.6);
          vColor = aColor;
          gl_PointSize = aSize * uPR * (28.0 / max(1.2, -mv.z)) * (0.65 + 0.45 * tw + uMorph * 0.35);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float core = smoothstep(0.5, 0.0, d);
          float crossStar = max(
            smoothstep(0.065, 0.0, abs(c.x)),
            smoothstep(0.065, 0.0, abs(c.y))
          ) * smoothstep(0.5, 0.08, d);
          float alpha = clamp((core * core + crossStar * 0.72) * vAlpha, 0.0, 1.0);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
    });

    const sparkles = new THREE.Points(sparkGeo, sparkMat);

    // Subtle luxury rose-gold pedestal halo ring
    const pedestalGeo = new THREE.TorusGeometry(0.92, 0.008, 12, 96);
    const pedestalRing = new THREE.Mesh(pedestalGeo, materials.gold);
    pedestalRing.rotation.x = Math.PI * 0.46;
    pedestalRing.position.y = -0.78;

    const pieceGroup = new THREE.Group();
    let currentModelIdx = 0;
    let lastZoomAt = 0;
    pieceGroup.add(orderedModels[0]);

    const anchorGroup = new THREE.Group();
    anchorGroup.add(pieceGroup, sparkles, pedestalRing);
    scene.add(anchorGroup);

    const swapToModel = (nextIdx: number) => {
      if (nextIdx === currentModelIdx) return;
      pieceGroup.remove(orderedModels[currentModelIdx]);
      currentModelIdx = nextIdx;
      pieceGroup.add(orderedModels[nextIdx]);
    };

    // World-space half-viewport extents (same camera projection technique as escena3d.js)
    let halfHeight = 1.4;
    let halfWidth = 2.0;

    const updateSize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      camera.aspect = w / h;
      const dist = w < 1024 ? 5.15 : 4.65;
      camera.position.set(0, 0, dist);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();

      const vfov = THREE.MathUtils.degToRad(camera.fov);
      halfHeight = dist * Math.tan(vfov / 2);
      halfWidth = halfHeight * camera.aspect;
    };
    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      renderFrame(0);
    });
    resizeObserver.observe(container);

    // Travel + morph state (x, y in half-viewport fractions; s scale; f morph visibility)
    const actual = { x: 0, y: 0, s: 0.9, f: 1 };
    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let lastScrollTime = performance.now();
    let lastReportedIdx = 0;
    let elapsed = 0;
    let frameCounter = 0;

    // Adaptive DPR safeguard
    let samples = 0;
    let accumDt = 0;
    let downgraded = false;

    const onScroll = () => {
      lastScrollTime = performance.now();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetTiltY = (e.clientX / window.innerWidth - 0.5) * 0.45;
      targetTiltX = (e.clientY / window.innerHeight - 0.5) * 0.24;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Compute target 3D pose for policy index i (alternating right/left on desktop, center on mobile)
    const getPolicyPose = (idx: number, cardCenterOffsetPx: number, vh: number) => {
      const mobile = isMobileNow();
      // Even policies have card on LEFT -> 3D object travels on RIGHT (+1); odd -> LEFT (-1)
      const side = idx % 2 === 0 ? 1 : -1;

      // Measure content column width so object stays cleanly beside cards even on ultrawide displays
      const vw = container.clientWidth || window.innerWidth;
      const contentW = contentRef.current ? contentRef.current.clientWidth : Math.min(vw, 1152);
      const desktopFracX = Math.min(0.56, (contentW * 0.27) / Math.max(vw * 0.5, 1));

      // Subtle vertical travel tracking the card's vertical alignment in the sticky viewport
      const normY = clamp(-cardCenterOffsetPx / (vh * 0.5), -0.42, 0.42) * 0.52;

      if (mobile) {
        // En móvil/tablet la tarjeta ocupa ~64% (60% en sm) y el objeto viaja por la franja libre del otro lado
        const cardFrac = vw < 640 ? 0.64 : 0.6;
        return {
          x: side * cardFrac * 0.86 * (contentW / Math.max(vw, 1)),
          y: normY * 0.65,
          s: vw < 640 ? 0.26 : 0.42,
        };
      }
      return {
        x: side * desktopFracX,
        y: normY,
        s: 0.96,
      };
    };

    // Compute traveling target pose + morph factor from policy card positions
    const computeTravelMorph = () => {
      const stickyRect = container.getBoundingClientRect();
      const vh = stickyRect.height || window.innerHeight || 800;
      const anchorY = stickyRect.top + vh * 0.5;

      const offsets: number[] = [];
      let closestIdx = 0;
      let minDist = Infinity;

      for (let i = 0; i < POLICIES.length; i++) {
        const el = cardRefs.current[i];
        if (!el) {
          offsets.push(i * 360);
          continue;
        }
        const rect = el.getBoundingClientRect();
        const c = rect.top + rect.height * 0.5 - anchorY;
        offsets.push(c);
        const dist = Math.abs(c);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      }

      if (offsets[0] >= 0) {
        const pose0 = getPolicyPose(0, offsets[0], vh);
        return { ...pose0, targetIdx: 0, targetF: 1, closestIdx: 0 };
      }

      for (let i = 1; i < offsets.length; i++) {
        if (offsets[i] > 0) {
          const prevC = offsets[i - 1];
          const currC = offsets[i];
          const span = currC - prevC;
          const rawK = span > 0 ? clamp01((0 - prevC) / span) : 1;
          // Rests briefly beside the policy, then smoothly glides across to the next one
          const k = suave(0.16, 0.84, rawK);

          const prevPose = getPolicyPose(i - 1, prevC, vh);
          const currPose = getPolicyPose(i, currC, vh);

          // Gentle vertical arc while crossing between left & right columns
          const travelArcY = Math.sin(k * Math.PI) * -0.07;

          const x = lerp(prevPose.x, currPose.x, k);
          const y = lerp(prevPose.y, currPose.y, k) + travelArcY;
          const s = lerp(prevPose.s, currPose.s, k);

          const targetIdx = k < 0.5 ? i - 1 : i;
          const targetF = Math.abs(1 - 2 * k);
          return { x, y, s, targetIdx, targetF, closestIdx };
        }
      }

      const last = POLICIES.length - 1;
      const lastPose = getPolicyPose(last, offsets[last], vh);
      return { ...lastPose, targetIdx: last, targetF: 1, closestIdx: last };
    };

    const renderFrame = (dt: number) => {
      elapsed += dt;
      const smoothPos = dt === 0 ? 1 : 1 - Math.exp(-dt * 6.2);
      const smoothMorph = dt === 0 ? 1 : 1 - Math.exp(-dt * 7.5);

      const dest = computeTravelMorph();

      if (dest.closestIdx !== lastReportedIdx) {
        lastReportedIdx = dest.closestIdx;
        setActiveIndex(dest.closestIdx);
      }

      let targetF = dest.targetF;
      // If destination model changed (even on fast scroll), shrink current first then swap
      if (dest.targetIdx !== currentModelIdx) {
        targetF = 0;
        if (actual.f < 0.05 || dt === 0) {
          swapToModel(dest.targetIdx);
          // Sonido "zoom" cada vez que el elemento se transforma en el de la siguiente tarjeta
          const now = performance.now();
          if (dt !== 0 && intro.done && now - lastZoomAt > 250) {
            lastZoomAt = now;
            playSfx('zoom', { volume: 0.8 });
          }
        }
      }

      actual.x += (dest.x - actual.x) * smoothPos;
      actual.y += (dest.y - actual.y) * smoothPos;
      actual.s += (dest.s - actual.s) * smoothPos;
      actual.f += (targetF - actual.f) * smoothMorph;

      const f = clamp01(actual.f);
      const morphIntensity = 1 - f;

      tiltX += (targetTiltX - tiltX) * (dt === 0 ? 1 : 1 - Math.exp(-dt * 4));
      tiltY += (targetTiltY - tiltY) * (dt === 0 ? 1 : 1 - Math.exp(-dt * 4));

      const activeModel = orderedModels[currentModelIdx];
      const oscillates = Boolean(activeModel.userData.oscila);

      const baseSpin = elapsed * 0.42 + window.scrollY * 0.0011;
      const swapSpin = morphIntensity * 2.85;
      const rotY = (oscillates ? Math.sin(baseSpin * 0.95) * 0.5 : baseSpin) + tiltY + swapSpin;

      pieceGroup.rotation.set(tiltX, rotY, Math.sin(elapsed * 0.65) * 0.035);
      pieceGroup.position.y = Math.sin(elapsed * 1.25) * 0.055;
      pieceGroup.scale.setScalar(Math.max(0.0001, rebote(f)));

      // Move entire 3D anchor (sculpture + orbiting sparkles + pedestal halo) across the viewport
      anchorGroup.position.set(actual.x * halfWidth, actual.y * halfHeight, 0);
      anchorGroup.scale.setScalar(actual.s);

      sparkles.rotation.y = -elapsed * 0.14;
      pedestalRing.rotation.z = elapsed * 0.22;
      pedestalRing.scale.setScalar(0.92 + f * 0.08);

      sparkMat.uniforms.uT.value = elapsed;
      sparkMat.uniforms.uMorph.value = morphIntensity;

      renderer.render(scene, camera);
    };

    // Pause render when section is offscreen (IntersectionObserver) or tab hidden
    let isVisible = false;
    let rafId = 0;
    const clock = new THREE.Clock();

    const loop = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(loop);

      if (document.hidden) return;
      const dt = Math.min(clock.getDelta(), 0.1);

      // Idle 30fps throttle when user hasn't scrolled recently
      frameCounter++;
      const idle = performance.now() - lastScrollTime > 900;
      if (idle && frameCounter % 2 === 1) return;

      const stepDt = idle ? dt * 2 : dt;
      renderFrame(stepDt);

      // Adaptive DPR check
      if (!downgraded && stepDt > 0 && stepDt < 0.25) {
        accumDt += stepDt;
        samples++;
        if (samples === 90) {
          if (accumDt / samples > 1 / 38 && dpr > 1) {
            dpr = 1;
            renderer.setPixelRatio(dpr);
            sparkMat.uniforms.uPR.value = dpr;
            updateSize();
            downgraded = true;
          }
          samples = 0;
          accumDt = 0;
        }
      }
    };

    const startLoop = () => {
      if (rafId !== 0) return;
      clock.start();
      clock.getDelta();
      renderFrame(0);
      rafId = requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        isVisible = visible;
        if (visible) startLoop();
        else stopLoop();
      },
      { rootMargin: '140px 0px 140px 0px', threshold: 0.01 }
    );
    io.observe(section);

    // Initial render
    renderFrame(0);

    return () => {
      stopLoop();
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);

      orderedModels.forEach((m) => disposeObject3D(m));
      pedestalGeo.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      materials.disposeAll();
      roomEnv.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  const activePolicy = POLICIES[activeIndex] ?? POLICIES[0];
  const ActiveStaticIcon = activePolicy.StaticIcon;

  const scrollToPolicy = (index: number) => {
    const el = cardRefs.current[index];
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="politicas"
      ref={sectionRef}
      className="relative overflow-x-clip bg-gradient-to-b from-[#250D15] via-[#2F111C] to-[#250D15] py-24 text-[#FDF9F8] sm:py-32"
    >
      {/* Ambient Velvet Glow Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/4 h-96 w-96 rounded-full bg-[#E898AA]/16 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/5 bottom-40 h-96 w-96 rounded-full bg-[#D4AF6A]/14 blur-[130px]"
      />

      {/* Section Header */}
      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F9B8CE]/30 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.24em] text-[#F9B8CE] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
          Cuidado & Transparencia · MINJIN
        </span>

        <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[#FDF9F8] sm:text-6xl">
          Nuestras Políticas ♡
        </h2>

        <p className="mx-auto mt-4 max-w-2xl font-[family-name:var(--font-sans)] text-sm leading-relaxed text-[#FDE4EA]/80 sm:text-base">
          Para brindarte la mejor experiencia, te compartimos nuestras políticas. ¡Gracias por tu
          comprensión!
        </p>
      </div>

      {/* ================================================================
          REDUCED MOTION MODE — Static icons grid without 3D travel/morph
         ================================================================ */}
      {reducedMotion ? (
        <div className="relative z-10 mx-auto mt-14 max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {POLICIES.map((policy) => {
              const Icon = policy.StaticIcon;
              return (
                <article
                  key={policy.id}
                  className="glass-velvet flex items-start gap-5 rounded-[1.9rem] p-6 sm:p-7"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF6A]/45 bg-gradient-to-br from-[#3E1824] to-[#250D15] text-[#F9B8CE] shadow-inner">
                    <Icon className="h-6 w-6 text-[#D4AF6A]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3">
                      <span className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[#D4AF6A]">
                        {policy.number}
                      </span>
                      <span className="text-[11px] font-semibold tracking-[0.2em] text-[#F9B8CE]/85 uppercase">
                        {policy.tag}
                      </span>
                    </div>
                    <p className="mt-2 font-[family-name:var(--font-sans)] text-base leading-relaxed text-[#FDF9F8]">
                      {policy.text}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        /* ================================================================
           TRAVELING 3D STAGE OVER NATURAL ALTERNATING POLICY CARDS
           - Sticky full-viewport 3D canvas rides through the entire track
           - 3D object travels downward from side to side accompanying each card
           - Cards stay in place inside normal document flow (alternating left/right)
           ================================================================ */
        <div ref={trackRef} className="relative mt-12 sm:mt-16">
          {/* Full-viewport Sticky 3D Canvas Layer (behind cards on mobile, beside cards on desktop) */}
          <div className="pointer-events-none sticky top-0 z-[1] h-screen w-full overflow-hidden">
            <div ref={canvasHostRef} aria-hidden="true" className="h-full w-full" />

            {/* Graceful fallback if WebGL is unavailable */}
            {!webglReady && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3 rounded-3xl border border-[#D4AF6A]/35 bg-[#250D15]/75 px-6 py-5 text-center backdrop-blur-md">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF6A]/50 bg-[#3E1824]/85">
                    <ActiveStaticIcon className="h-8 w-8 text-[#D4AF6A]" />
                  </div>
                  <span className="text-xs font-medium tracking-widest text-[#F9B8CE] uppercase">
                    {activePolicy.iconLabel}
                  </span>
                </div>
              </div>
            )}

            {/* Subtle Floating Progress Indicator (bottom-left so it never collides with WhatsApp FAB) */}
            <div className="pointer-events-none absolute right-4 bottom-6 left-4 flex items-center justify-center sm:right-auto sm:left-6 sm:justify-start">
              <div className="pointer-events-auto inline-flex items-center gap-3 rounded-full border border-[#F9B8CE]/25 bg-[#250D15]/82 px-3.5 py-2 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65)] backdrop-blur-md">
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#D4AF6A] uppercase">
                  {activePolicy.number}
                  <span className="text-[#F9B8CE]/45">/10</span>
                </span>
                <div className="flex items-center gap-1.5">
                  {POLICIES.map((p, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => scrollToPolicy(idx)}
                        aria-label={`Ir a política ${p.number}: ${p.tag}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          isCurrent
                            ? 'w-5 bg-gradient-to-r from-[#E898AA] via-[#F9B8CE] to-[#D4AF6A]'
                            : 'w-1.5 bg-[#F9B8CE]/30 hover:bg-[#F9B8CE]/70'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Policy Cards in Natural Document Flow (pulled up over the sticky canvas) */}
          <div
            ref={contentRef}
            className="relative z-10 mx-auto -mt-[52vh] max-w-6xl space-y-24 px-5 pb-[42vh] sm:space-y-32 sm:px-8 lg:-mt-[82vh] lg:space-y-40 lg:pb-[36vh]"
          >
            {POLICIES.map((policy, idx) => {
              const isActive = idx === activeIndex;
              const isLeftCard = idx % 2 === 0;
              const Icon = policy.StaticIcon;

              return (
                <div
                  key={policy.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`flex items-center ${
                    isLeftCard ? 'justify-start' : 'justify-end'
                  }`}
                >
                  <motion.article
                    initial={{ opacity: 0, x: isLeftCard ? -32 : 32, y: 16 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-[64%] rounded-[1.6rem] border p-4 backdrop-blur-md transition-all duration-500 sm:w-[60%] sm:rounded-[2rem] sm:p-9 lg:w-[47%] ${
                      isActive
                        ? 'border-[#D4AF6A]/60 bg-[#2A0E19]/84 shadow-[0_28px_70px_-18px_rgba(232,152,170,0.34)]'
                        : 'border-[#F9B8CE]/20 bg-[#250D15]/74 opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex flex-wrap items-baseline gap-3">
                        <span className="font-[family-name:var(--font-display)] text-3xl leading-none font-semibold tracking-tight text-[#D4AF6A] sm:text-5xl lg:text-6xl">
                          {policy.number}
                        </span>
                        <span className="rounded-full border border-[#F9B8CE]/30 bg-[#E898AA]/14 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#F9B8CE] uppercase sm:text-[11px]">
                          {policy.tag}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border transition-colors duration-300 sm:h-11 sm:w-11 ${
                          isActive
                            ? 'border-[#D4AF6A]/60 bg-[#D4AF6A]/15 text-[#D4AF6A]'
                            : 'border-white/15 bg-white/5 text-[#F9B8CE]/70'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <div
                      aria-hidden="true"
                      className="my-5 h-px w-full bg-gradient-to-r from-[#D4AF6A]/50 via-[#E898AA]/35 to-transparent"
                    />

                    <p className="font-[family-name:var(--font-sans)] text-[15px] leading-snug font-normal text-[#FDF9F8] sm:text-xl sm:leading-relaxed lg:text-[1.45rem] lg:leading-[1.48]">
                      {policy.text}
                    </p>

                    <div className="mt-5 flex items-center justify-between text-xs text-[#FDE4EA]/70">
                      <span className="inline-flex items-center gap-1.5">
                        <Heart className="h-3.5 w-3.5 fill-[#E898AA]/75 text-[#E898AA]" />
                        {policy.iconLabel}
                      </span>
                      {idx < POLICIES.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => scrollToPolicy(idx + 1)}
                          className="font-semibold tracking-wider text-[#D4AF6A] uppercase transition hover:text-[#F9B8CE]"
                        >
                          Siguiente ↓
                        </button>
                      ) : (
                        <span className="font-semibold tracking-wider text-[#D4AF6A] uppercase">
                          MINJIN Glam Studio ✦
                        </span>
                      )}
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Section Closing Banner */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65 }}
        className="relative z-10 mx-auto mt-12 max-w-6xl px-5 text-center sm:mt-16 sm:px-8"
      >
        <div className="mx-auto inline-flex flex-col items-center rounded-[2rem] border border-[#D4AF6A]/40 bg-gradient-to-r from-[#381422]/85 via-[#471A2B]/85 to-[#381422]/85 px-8 py-6 shadow-[0_20px_60px_-20px_rgba(212,175,106,0.35)] backdrop-blur-md sm:px-12 sm:py-8">
          <span className="mb-2 h-px w-20 bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent" />
          <p className="font-[family-name:var(--font-display)] text-2xl font-medium tracking-wide text-[#FDF9F8] sm:text-3xl lg:text-4xl">
            ♡ Gracias por ser parte de MINJIN ♡
          </p>
          <span className="mt-3 h-px w-20 bg-gradient-to-r from-transparent via-[#E898AA] to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
