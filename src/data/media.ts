import type { ProductSlug } from '../config';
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

// Foto de cada bloque gemelo del hero (una por línea de servicio).
export const linePhoto: Record<SolutionId, Shot> = {
  vestibular: img('anna', 849, 737),
  motion: img('vicon6', 540, 540),
};
