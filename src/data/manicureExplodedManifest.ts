/**
 * Cropped WebP layer manifest for ManicureExploded (section #anatomia).
 * Coordinates (x, y, w, h) and centroids (cx, cy) are in the 1000x1500
 * reference space of public/assets/manicure-exploded/original.png.
 *
 * Generated from lossless PNG originals into public/assets/manicure-exploded/web2/.
 */
export interface CroppedLayerMeta {
  readonly file: string;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly cx: number;
  readonly cy: number;
}

export const MANICURE_ASSET_BASE = 'assets/manicure-exploded/web2';

export const MANICURE_LAYERS = {
  'hand-base': {
    file: 'hand-base.webp',
    x: 0,
    y: 76,
    w: 1000,
    h: 975,
    cx: 511.9,
    cy: 537.0,
  },
  'ring-ring': {
    file: 'ring-ring.webp',
    x: 197,
    y: 161,
    w: 242,
    h: 196,
    cx: 323.0,
    cy: 237.3,
  },
  'ring-index': {
    file: 'ring-index.webp',
    x: 666,
    y: 434,
    w: 266,
    h: 140,
    cx: 797.8,
    cy: 486.7,
  },
  'nail-pinky': {
    file: 'nail-pinky.webp',
    x: 81,
    y: 624,
    w: 131,
    h: 258,
    cx: 149.8,
    cy: 743.7,
  },
  'nail-ring': {
    file: 'nail-ring.webp',
    x: 287,
    y: 707,
    w: 164,
    h: 324,
    cx: 371.7,
    cy: 857.7,
  },
  'nail-middle': {
    file: 'nail-middle.webp',
    x: 491,
    y: 775,
    w: 147,
    h: 343,
    cx: 566.3,
    cy: 931.9,
  },
  'nail-index': {
    file: 'nail-index.webp',
    x: 720,
    y: 705,
    w: 146,
    h: 330,
    cx: 793.5,
    cy: 857.3,
  },
  'nail-thumb': {
    file: 'nail-thumb.webp',
    x: 913,
    y: 672,
    w: 87,
    h: 211,
    cx: 967.1,
    cy: 777.2,
  },
  'protag-tip': {
    file: 'protag-tip.webp',
    x: 275,
    y: 703,
    w: 192,
    h: 349,
    cx: 371.9,
    cy: 858.4,
  },
  'protag-gel': {
    file: 'protag-gel.webp',
    x: 273,
    y: 703,
    w: 198,
    h: 354,
    cx: 371.5,
    cy: 856.3,
  },
  'protag-nude': {
    file: 'protag-nude.webp',
    x: 275,
    y: 704,
    w: 194,
    h: 351,
    cx: 371.7,
    cy: 857.7,
  },
  'protag-french': {
    file: 'protag-french.webp',
    x: 488,
    y: 910,
    w: 166,
    h: 234,
    cx: 571.0,
    cy: 1042.6,
  },
  'protag-topcoat': {
    file: 'protag-topcoat.webp',
    x: 272,
    y: 702,
    w: 200,
    h: 356,
    cx: 365.9,
    cy: 853.1,
  },
  'protag-flower': {
    file: 'protag-flower.webp',
    x: 279,
    y: 766,
    w: 165,
    h: 230,
    cx: 354.0,
    cy: 872.0,
  },
  'protag-gold-line': {
    file: 'protag-gold-line.webp',
    x: 482,
    y: 907,
    w: 171,
    h: 149,
    cx: 568.2,
    cy: 979.3,
  },
} as const satisfies Record<string, CroppedLayerMeta>;

export type ManicureLayerKey = keyof typeof MANICURE_LAYERS;
