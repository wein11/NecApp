// Datos del negocio. Todo lo que dice PENDIENTE se completa antes de publicar
// (ver la lista de pendientes en docs/brief-landing.md).

export const site = {
  // Número de WhatsApp comercial, solo dígitos con código de país (ej: 5491112345678).
  whatsapp: 'PENDIENTE',
  // Email que recibe las consultas.
  email: 'comercial@necapp.com.ar',
  // Clave de acceso de Web3Forms (https://web3forms.com), gratis, se asocia al email de arriba.
  web3formsKey: 'PENDIENTE',
  // ID de medición de Google Analytics 4 (G-XXXXXXX). Vacío = no se carga GA.
  gaId: '',
  // Píxeles opcionales, solo si hacen campañas pagas. Vacío = desactivado.
  metaPixelId: '',
  linkedinPartnerId: '',
};

export const company = {
  legalName: 'Necod Argentina SRL',
  // Completar cuando estén confirmados. null = no se muestra.
  foundedYear: null as number | null,
  city: null as string | null,
};

export type ProductSlug = 'anna' | 'thera' | 'captureu' | 'nexus' | 'reports' | 'polygon';

// Registro regulatorio por producto. Solo Anna lo declara: ningún otro producto ni texto general lo menciona.
export interface Regulatory {
  fda510k?: string;
  anmat?: boolean;
}

export const regulatory: Partial<Record<ProductSlug, Regulatory>> = {
  anna: { fda510k: 'K243709', anmat: true },
};

// Líneas del catálogo de Vicon que se consultan desde la home.
export const catalogIds = ['markerless', 'shogun', 'tracker', 'cameras', 'sync', 'sdk'] as const;
export type CatalogId = (typeof catalogIds)[number];

// Combos de Vicon destacados en la página de movimiento, de entrada a avanzado.
// Basados en los de necod.com.ar, corregidos con las reglas de material/vicon/combos/combos.md §6.1
// (Lock Lab para plataformas de fuerza y EMG; Nexus Reports en lugar de Polygon).
// A confirmar: el software del combo "run" (la web vieja decía "Tracker y Run") y si el
// Delsys entra por Lock Lab o en forma digital.
export const comboIds = ['imu', 'run', 'gait', 'force', 'emg'] as const;
export type ComboId = (typeof comboIds)[number];

// Piezas de cada combo (los textos de cada pieza están en i18n combos.parts).
export type ComboPart =
  | 'blueTrident' | 'captureu' | 'training' | 'vero3' | 'treadmill' | 'runSoftware'
  | 'vero5' | 'nexus' | 'reports' | 'amti' | 'lockLab' | 'delsys';

export const comboParts: Record<ComboId, ComboPart[]> = {
  imu: ['blueTrident', 'captureu', 'training'],
  run: ['vero3', 'treadmill', 'runSoftware'],
  gait: ['vero5', 'nexus', 'reports'],
  force: ['vero5', 'amti', 'lockLab', 'nexus', 'reports'],
  emg: ['vero5', 'delsys', 'lockLab', 'nexus', 'reports'],
};

// Escalera de crecimiento (material/vicon/combos/combos.md §6.3): a qué combo se pasa después.
export const comboNext: Record<ComboId, ComboId | null> = {
  imu: 'gait',
  run: 'gait',
  gait: 'force',
  force: 'emg',
  emg: null,
};

export const isPending = (v: string) => !v || v.includes('PENDIENTE');
