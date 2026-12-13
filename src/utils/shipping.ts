import { CartItem, Product } from '../types.ts';

export const POSTAL_CODE_STORAGE_KEY = 'cstore_postal_code';
export const SHIPPING_METHOD_STORAGE_KEY = 'cstore_shipping_method';
export const FREE_SHIPPING_THRESHOLD = 35000;

export type ShippingMethodId =
  | 'correo-domicilio'
  | 'correo-sucursal'
  | 'moto-express'
  | 'retiro-showroom';

export interface ShippingQuoteOption {
  id: ShippingMethodId;
  title: string;
  subtitle: string;
  eta: string;
  cost: number;
  isFree: boolean;
  requiresAddress: boolean;
  recommended?: boolean;
}

export interface ShippingZoneInfo {
  code: string;
  zoneName: string;
  provinceHint: string;
  isAmba: boolean;
  isLocalTigre: boolean;
  domicilioBaseCost: number;
  sucursalBaseCost: number;
  motoBaseCost?: number;
  domicilioEta: string;
  sucursalEta: string;
  motoEta?: string;
}

export interface ShippingQuoteResult {
  valid: boolean;
  normalizedCode: string;
  error?: string;
  zone?: ShippingZoneInfo;
  qualifiesFreeShipping: boolean;
  amountForFreeShipping: number;
  options: ShippingQuoteOption[];
}

export function normalizePostalCode(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  return digits.slice(0, 4);
}

export function getSavedPostalCode(): string {
  try {
    return normalizePostalCode(localStorage.getItem(POSTAL_CODE_STORAGE_KEY) || '');
  } catch {
    return '';
  }
}

export function savePostalCode(raw: string): void {
  const clean = normalizePostalCode(raw);
  try {
    if (clean.length === 4) {
      localStorage.setItem(POSTAL_CODE_STORAGE_KEY, clean);
    }
  } catch {
    // ignore storage errors
  }
}

export function getSavedShippingMethod(): ShippingMethodId | null {
  try {
    const val = localStorage.getItem(SHIPPING_METHOD_STORAGE_KEY);
    if (
      val === 'correo-domicilio' ||
      val === 'correo-sucursal' ||
      val === 'moto-express' ||
      val === 'retiro-showroom'
    ) {
      return val;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveShippingMethod(method: ShippingMethodId): void {
  try {
    localStorage.setItem(SHIPPING_METHOD_STORAGE_KEY, method);
  } catch {
    // ignore storage errors
  }
}

export function resolveArgentinaZone(rawCode: string): {
  valid: boolean;
  normalizedCode: string;
  error?: string;
  zone?: ShippingZoneInfo;
} {
  const normalizedCode = normalizePostalCode(rawCode);

  if (!normalizedCode) {
    return {
      valid: false,
      normalizedCode,
      error: 'Ingresá un Código Postal argentino de 4 dígitos (ej: 1648).',
    };
  }

  if (normalizedCode.length < 4) {
    return {
      valid: false,
      normalizedCode,
      error: 'El Código Postal debe tener 4 dígitos.',
    };
  }

  const num = parseInt(normalizedCode, 10);
  if (Number.isNaN(num) || num < 1000 || num > 9499) {
    return {
      valid: false,
      normalizedCode,
      error: 'Código Postal fuera de cobertura nacional (1000 a 9499).',
    };
  }

  // Tigre / Zona Norte GBA
  if (num >= 1600 && num <= 1689) {
    return {
      valid: true,
      normalizedCode,
      zone: {
        code: normalizedCode,
        zoneName: num === 1648 ? 'Tigre · Mercado del Delta' : 'Zona Norte GBA',
        provinceHint: 'Buenos Aires',
        isAmba: true,
        isLocalTigre: true,
        domicilioBaseCost: 3900,
        sucursalBaseCost: 2900,
        motoBaseCost: 3500,
        domicilioEta: '1 a 2 días hábiles',
        sucursalEta: '1 a 2 días hábiles',
        motoEta: 'En el día / 24 hs hábiles',
      },
    };
  }

  // CABA
  if (num >= 1000 && num <= 1499) {
    return {
      valid: true,
      normalizedCode,
      zone: {
        code: normalizedCode,
        zoneName: 'Ciudad Autónoma de Buenos Aires (CABA)',
        provinceHint: 'CABA',
        isAmba: true,
        isLocalTigre: false,
        domicilioBaseCost: 4300,
        sucursalBaseCost: 3200,
        motoBaseCost: 4900,
        domicilioEta: '2 a 3 días hábiles',
        sucursalEta: '1 a 2 días hábiles',
        motoEta: '24 hs hábiles',
      },
    };
  }

  // Resto de GBA y La Plata
  if ((num >= 1500 && num <= 1599) || (num >= 1690 && num <= 1999)) {
    const isLaPlata = num >= 1900;
    return {
      valid: true,
      normalizedCode,
      zone: {
        code: normalizedCode,
        zoneName: isLaPlata ? 'La Plata y alrededores' : 'Gran Buenos Aires (GBA)',
        provinceHint: 'Buenos Aires',
        isAmba: !isLaPlata,
        isLocalTigre: false,
        domicilioBaseCost: 4600,
        sucursalBaseCost: 3500,
        motoBaseCost: isLaPlata ? undefined : 5800,
        domicilioEta: '2 a 4 días hábiles',
        sucursalEta: '2 a 3 días hábiles',
        motoEta: isLaPlata ? undefined : '24 a 48 hs hábiles',
      },
    };
  }

  // Litoral & Santa Fe / Entre Ríos / Corrientes / Misiones / Chaco
  if (num >= 2000 && num <= 3999) {
    return {
      valid: true,
      normalizedCode,
      zone: {
        code: normalizedCode,
        zoneName: 'Litoral y Región Pampeana',
        provinceHint: 'Santa Fe / Entre Ríos / NEA',
        isAmba: false,
        isLocalTigre: false,
        domicilioBaseCost: 5600,
        sucursalBaseCost: 4300,
        domicilioEta: '3 a 5 días hábiles',
        sucursalEta: '2 a 4 días hábiles',
      },
    };
  }

  // NOA
  if (num >= 4000 && num <= 4999) {
    return {
      valid: true,
      normalizedCode,
      zone: {
        code: normalizedCode,
        zoneName: 'Noroeste Argentino (NOA)',
        provinceHint: 'Tucumán / Salta / Jujuy / Sgo.',
        isAmba: false,
        isLocalTigre: false,
        domicilioBaseCost: 6600,
        sucursalBaseCost: 5100,
        domicilioEta: '4 a 6 días hábiles',
        sucursalEta: '3 a 5 días hábiles',
      },
    };
  }

  // Centro y Cuyo
  if (num >= 5000 && num <= 5999) {
    return {
      valid: true,
      normalizedCode,
      zone: {
        code: normalizedCode,
        zoneName: 'Centro y Región de Cuyo',
        provinceHint: 'Córdoba / Mendoza / San Juan / San Luis',
        isAmba: false,
        isLocalTigre: false,
        domicilioBaseCost: 5800,
        sucursalBaseCost: 4500,
        domicilioEta: '3 a 5 días hábiles',
        sucursalEta: '2 a 4 días hábiles',
      },
    };
  }

  // Interior Buenos Aires & La Pampa
  if (num >= 6000 && num <= 7999) {
    return {
      valid: true,
      normalizedCode,
      zone: {
        code: normalizedCode,
        zoneName: 'Interior de Buenos Aires y La Pampa',
        provinceHint: 'Buenos Aires / La Pampa',
        isAmba: false,
        isLocalTigre: false,
        domicilioBaseCost: 5400,
        sucursalBaseCost: 4100,
        domicilioEta: '3 a 5 días hábiles',
        sucursalEta: '2 a 4 días hábiles',
      },
    };
  }

  // Patagonia
  return {
    valid: true,
    normalizedCode,
    zone: {
      code: normalizedCode,
      zoneName: 'Patagonia Argentina',
      provinceHint: 'Neuquén / Río Negro / Chubut / Sur',
      isAmba: false,
      isLocalTigre: false,
      domicilioBaseCost: 7900,
      sucursalBaseCost: 6200,
      domicilioEta: '5 a 8 días hábiles',
      sucursalEta: '4 a 6 días hábiles',
    },
  };
}

export function calculateShippingQuotes(params: {
  postalCode: string;
  items?: CartItem[];
  singleProduct?: { product: Product; quantity: number };
}): ShippingQuoteResult {
  const { postalCode, items, singleProduct } = params;

  let subtotal = 0;
  let allProductsFreeShipping = false;
  let hasMuseumItem = false;

  if (singleProduct) {
    subtotal = singleProduct.product.price * Math.max(1, singleProduct.quantity);
    allProductsFreeShipping = singleProduct.product.freeShipping;
    hasMuseumItem = Boolean(singleProduct.product.isMuseum);
  } else if (items && items.length > 0) {
    subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    allProductsFreeShipping = items.every((item) => item.product.freeShipping);
    hasMuseumItem = items.some((item) => Boolean(item.product.isMuseum));
  }

  const qualifiesFreeShipping = allProductsFreeShipping || subtotal >= FREE_SHIPPING_THRESHOLD;
  const amountForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const resolution = resolveArgentinaZone(postalCode);
  if (!resolution.valid || !resolution.zone) {
    return {
      valid: false,
      normalizedCode: resolution.normalizedCode,
      error: resolution.error,
      qualifiesFreeShipping,
      amountForFreeShipping,
      options: [],
    };
  }

  const { zone } = resolution;

  const options: ShippingQuoteOption[] = [];

  if (zone.motoBaseCost !== undefined && !hasMuseumItem) {
    const motoCost = qualifiesFreeShipping
      ? Math.max(1900, zone.motoBaseCost - 1500)
      : zone.motoBaseCost;

    options.push({
      id: 'moto-express',
      title: 'Moto Mensajería Express',
      subtitle: zone.isLocalTigre
        ? 'Envío directo desde taller Tigre'
        : 'Envío prioritario puerta a puerta',
      eta: zone.motoEta || '24 hs hábiles',
      cost: motoCost,
      isFree: false,
      requiresAddress: true,
      recommended: zone.isLocalTigre && !qualifiesFreeShipping,
    });
  }

  options.push({
    id: 'correo-domicilio',
    title: hasMuseumItem
      ? 'Transporte Especializado a Domicilio'
      : 'Correo Argentino a Domicilio',
    subtitle: hasMuseumItem
      ? 'Embalaje reforzado con seguro total'
      : 'Entrega en tu dirección con seguimiento',
    eta: zone.domicilioEta,
    cost: qualifiesFreeShipping ? 0 : zone.domicilioBaseCost,
    isFree: qualifiesFreeShipping,
    requiresAddress: true,
    recommended: qualifiesFreeShipping || !zone.isLocalTigre,
  });

  if (!hasMuseumItem) {
    options.push({
      id: 'correo-sucursal',
      title: 'Correo Argentino — Sucursal',
      subtitle: 'Retirás en la sucursal más cercana a tu CP',
      eta: zone.sucursalEta,
      cost: qualifiesFreeShipping ? 0 : zone.sucursalBaseCost,
      isFree: qualifiesFreeShipping,
      requiresAddress: false,
    });
  }

  options.push({
    id: 'retiro-showroom',
    title: 'Retiro en Showroom Tigre',
    subtitle: 'Mercado del Delta · Tigre (CP 1648)',
    eta: hasMuseumItem ? 'Coordinar retiro (48 a 72 hs)' : 'Listo en 24 a 48 hs hábiles',
    cost: 0,
    isFree: true,
    requiresAddress: false,
  });

  return {
    valid: true,
    normalizedCode: resolution.normalizedCode,
    zone,
    qualifiesFreeShipping,
    amountForFreeShipping,
    options,
  };
}
