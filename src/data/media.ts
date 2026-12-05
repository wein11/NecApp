import type { ProductSlug, CatalogId, ComboId } from '../config';
import type { SolutionId } from '../i18n';

// Imágenes reales de los fabricantes (kit de distribuidor). Las fotos de Vicon
// están pasadas a duotono con los colores de NecApp; los originales están en Necapp/.

export interface Shot {
  src: string;
  w: number;
  h: number;
}

const img = (name: string, w: number, h: number): Shot => ({ src: `/img/${name}.webp`, w, h });

export const productPhoto: Record<ProductSlug, Shot> = {
  anna: img('anna', 849, 737),
  thera: img('thera', 874, 726),
  captureu: img('vicon7', 540, 540),
  nexus: img('vicon6', 540, 540),
  reports: img('polygon1', 600, 317),
  polygon: img('polygon1', 600, 317),
};

// Las leyendas de cada captura están en i18n (product.pages[slug].gallery), en el mismo orden.
export const gallery: Record<ProductSlug, Shot[]> = {
  anna: [1, 2, 3, 4].map((i) => img(`anna_en_${i}`, 1600, 900)).concat(img('anna_en_5', 1080, 608)),
  thera: [1, 2, 3, 4, 5].map((i) => img(`thera_en_${i}`, 1600, 900)),
  captureu: [img('vicon7', 540, 540)],
  nexus: [img('vicon10', 510, 510), img('vicon1', 500, 700), img('vicon8', 510, 510), img('vicon2', 540, 491), img('vicon7', 540, 540)],
  reports: [img('polygon1', 600, 317)],
  polygon: [img('polygon1', 600, 317), img('vicon4', 540, 540), img('vicon11', 510, 510)],
};

// Tarjetas de la pila de productos de la home.
export const stack: Record<ProductSlug, Shot> = {
  anna: img('anna_en_5', 1080, 608),
  thera: img('thera_en_1', 1600, 900),
  captureu: img('vicon7', 540, 540),
  nexus: img('vicon10', 510, 510),
  reports: img('polygon1', 600, 317),
  polygon: img('polygon1', 600, 317),
};

export const logos = {
  vicon: { src: '/brand/vicon-navy.svg', w: 559, h: 144 },
  neuroears: img('neuroears', 384, 69),
  anna: img('neuroearsannalogo', 640, 117),
  thera: img('neurearstheralogo', 640, 113),
};

// Fotos del selector "Para quién", en el mismo orden que audience.words:
// hospitales (anna), universidades (vicon10: corredora, ciencias del movimiento),
// alto rendimiento (vicon6: atleta con marcadores), consultorios (thera).
export const audiencePhotos: Shot[] = [
  img('anna', 849, 737),
  img('vicon10', 510, 510),
  img('vicon6', 540, 540),
  img('thera', 874, 726),
];

// Líneas del catálogo de Vicon que tienen una foto razonable para la pila de productos.
// El resto (Markerless, Shōgun, Tracker, SDK) y Nexus Reports van como tarjeta de texto
// hasta tener foto propia (ver docs/fotos-faltantes.md).
export const catalogPhoto: Partial<Record<CatalogId, Shot>> = {
  cameras: img('vicon2', 540, 491),
  sync: img('vicon4', 540, 540),
};

// Fotos genéricas de los combos de Vicon, hasta tener material propio de cada uno.
export const comboPhoto: Record<ComboId, Shot> = {
  imu: img('vicon7', 540, 540),
  run: img('vicon11', 510, 510),
  gait: img('vicon1', 500, 700),
  force: img('vicon4', 540, 540),
  emg: img('vicon6', 540, 540),
};

// Visual del hero: alterna movimiento y vestibular, en el mismo orden que hero.lines
// ("a la medida", "vestibular", "movimiento", "acompañamiento"), para que la foto
// acompañe a la línea que se está escribiendo.
export const heroShots: { shot: Shot; world: SolutionId }[] = [
  { shot: img('vicon10', 510, 510), world: 'motion' },
  { shot: img('anna', 849, 737), world: 'vestibular' },
  { shot: img('vicon11', 510, 510), world: 'motion' },
  { shot: img('thera', 874, 726), world: 'vestibular' },
];

// Foto de cada bloque de línea de servicio (sección debajo del hero).
export const linePhoto: Record<SolutionId, Shot> = {
  vestibular: img('anna', 849, 737),
  motion: img('vicon6', 540, 540),
};
