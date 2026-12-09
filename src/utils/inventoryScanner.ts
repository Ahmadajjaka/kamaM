import type { Locale } from './landingHelpers';

export type StockStatus = 'AVAILABLE' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export interface DemoInventoryItem {
  id: string;
  barcode: string;
  qrPayload: string;
  name: Record<Locale, string>;
  category: Record<Locale, string>;
  retailUnit: Record<Locale, string>;
  wholesaleUnit: Record<Locale, string>;
  unitsPerWholesale: number;
  retailPriceUsd: number;
  wholesalePriceUsd: number;
  costUsd: number;
  quantity: number;
  minAlertQuantity: number;
}

export interface LookupResult {
  matchType: 'exact_barcode' | 'partial' | 'not_found';
  normalizedQuery: string;
  item: DemoInventoryItem | null;
  suggestions: DemoInventoryItem[];
}

export const HARDWARE_DEMO_CATALOG: readonly DemoInventoryItem[] = [
  {
    id: 'item-1',
    barcode: '6291000010014',
    qrPayload: 'MAMO:SKU=6291000010014;NAME=Screwdriver-Large',
    name: {
      ar: 'مفك براغي كبير مقبض عازل',
      en: 'Heavy-Duty Insulated Screwdriver',
    },
    category: { ar: 'عدد يدوية', en: 'Hand Tools' },
    retailUnit: { ar: 'قطعة', en: 'Piece' },
    wholesaleUnit: { ar: 'دزينة', en: 'Dozen' },
    unitsPerWholesale: 12,
    retailPriceUsd: 5.0,
    wholesalePriceUsd: 4.25,
    costUsd: 3.4,
    quantity: 38,
    minAlertQuantity: 10,
  },
  {
    id: 'item-2',
    barcode: '6291000020020',
    qrPayload: 'MAMO:SKU=6291000020020;NAME=Measuring-Tape-5M',
    name: {
      ar: 'شريط قياس فولاذي 5 متر',
      en: '5m Steel Measuring Tape',
    },
    category: { ar: 'أدوات قياس', en: 'Measuring Tools' },
    retailUnit: { ar: 'قطعة', en: 'Piece' },
    wholesaleUnit: { ar: 'علبة', en: 'Box' },
    unitsPerWholesale: 10,
    retailPriceUsd: 7.0,
    wholesalePriceUsd: 6.1,
    costUsd: 4.9,
    quantity: 22,
    minAlertQuantity: 8,
  },
  {
    id: 'item-3',
    barcode: '6291000030036',
    qrPayload: 'MAMO:SKU=6291000030036;NAME=Adjustable-Wrench',
    name: {
      ar: 'مفتاح إنجليزي كروم 10 إنش',
      en: '10-Inch Chrome Adjustable Wrench',
    },
    category: { ar: 'عدد يدوية', en: 'Hand Tools' },
    retailUnit: { ar: 'قطعة', en: 'Piece' },
    wholesaleUnit: { ar: 'علبة', en: 'Box' },
    unitsPerWholesale: 6,
    retailPriceUsd: 10.0,
    wholesalePriceUsd: 8.8,
    costUsd: 7.2,
    quantity: 14,
    minAlertQuantity: 5,
  },
  {
    id: 'item-4',
    barcode: '6291000040042',
    qrPayload: 'MAMO:SKU=6291000040042;NAME=Common-Nails-Carton',
    name: {
      ar: 'مسمار عادي 6 سم (كرتون)',
      en: '6cm Common Iron Nails (Carton)',
    },
    category: { ar: 'مسامير وبراغي', en: 'Fasteners & Nails' },
    retailUnit: { ar: 'كغ', en: 'Kg' },
    wholesaleUnit: { ar: 'كرتون', en: 'Carton' },
    unitsPerWholesale: 20,
    retailPriceUsd: 1.5,
    wholesalePriceUsd: 1.25,
    costUsd: 0.95,
    quantity: 4,
    minAlertQuantity: 6,
  },
  {
    id: 'item-5',
    barcode: '6291000050058',
    qrPayload: 'MAMO:SKU=6291000050058;NAME=Industrial-Adhesive',
    name: {
      ar: 'لاصق صناعي قوي سريع الجفاف',
      en: 'High-Strength Fast Industrial Adhesive',
    },
    category: { ar: 'لواصق ومواد تثبيت', en: 'Adhesives & Sealants' },
    retailUnit: { ar: 'قطعة', en: 'Piece' },
    wholesaleUnit: { ar: 'شدّة', en: 'Pack' },
    unitsPerWholesale: 24,
    retailPriceUsd: 3.0,
    wholesalePriceUsd: 2.5,
    costUsd: 1.85,
    quantity: 0,
    minAlertQuantity: 10,
  },
];

const ARABIC_INDIC_MAP: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
  '۰': '0',
  '۱': '1',
  '۲': '2',
  '۳': '3',
  '۴': '4',
  '۵': '5',
  '۶': '6',
  '۷': '7',
  '۸': '8',
  '۹': '9',
};

export function normalizeScannerInput(raw: string): string {
  return raw
    .trim()
    .split('')
    .map((ch) => ARABIC_INDIC_MAP[ch] ?? ch)
    .join('');
}

export function extractBarcodeFromPayload(raw: string): string {
  const normalized = normalizeScannerInput(raw);
  const skuMatch = /SKU=([A-Za-z0-9_-]+)/i.exec(normalized);
  if (skuMatch?.[1]) {
    return skuMatch[1];
  }
  return normalized;
}

export function lookupProductByBarcodeOrQuery(
  catalog: readonly DemoInventoryItem[],
  rawInput: string,
): LookupResult {
  const normalizedQuery = extractBarcodeFromPayload(rawInput);
  if (!normalizedQuery) {
    return {
      matchType: 'not_found',
      normalizedQuery: '',
      item: null,
      suggestions: [],
    };
  }

  const exactMatch = catalog.find(
    (entry) =>
      entry.barcode.toLowerCase() === normalizedQuery.toLowerCase() ||
      entry.qrPayload.toLowerCase() === normalizeScannerInput(rawInput).toLowerCase(),
  );

  if (exactMatch) {
    return {
      matchType: 'exact_barcode',
      normalizedQuery,
      item: exactMatch,
      suggestions: [],
    };
  }

  const lower = normalizedQuery.toLowerCase();
  const partialMatches = catalog.filter(
    (entry) =>
      entry.barcode.toLowerCase().includes(lower) ||
      entry.name.ar.toLowerCase().includes(lower) ||
      entry.name.en.toLowerCase().includes(lower) ||
      entry.category.ar.toLowerCase().includes(lower) ||
      entry.category.en.toLowerCase().includes(lower),
  );

  if (partialMatches.length > 0) {
    return {
      matchType: 'partial',
      normalizedQuery,
      item: partialMatches[0],
      suggestions: partialMatches.slice(0, 4),
    };
  }

  return {
    matchType: 'not_found',
    normalizedQuery,
    item: null,
    suggestions: [],
  };
}

export function computeStockStatus(
  quantity: number,
  minAlertQuantity: number,
): StockStatus {
  if (quantity <= 0) {
    return 'OUT_OF_STOCK';
  }
  if (quantity <= minAlertQuantity) {
    return 'LOW_STOCK';
  }
  return 'AVAILABLE';
}

export function convertUsdToSyp(usdAmount: number, exchangeRate: number): number {
  if (!Number.isFinite(usdAmount) || !Number.isFinite(exchangeRate) || exchangeRate <= 0) {
    return 0;
  }
  return Math.round(usdAmount * exchangeRate);
}

/**
 * Generates deterministic 1D barcode bar widths (1-3 units) for pure SVG preview.
 */
export function generateBarcodeBars(code: string): number[] {
  const clean = normalizeScannerInput(code) || '6291000010014';
  const bars: number[] = [1, 1, 1]; // start guard
  for (let i = 0; i < clean.length; i++) {
    const charCode = clean.charCodeAt(i);
    bars.push(((charCode >> 0) & 1) + 1);
    bars.push(((charCode >> 1) & 1) + 1);
    bars.push(((charCode >> 2) & 1) + 1);
    bars.push(((charCode >> 3) & 1) + 1);
  }
  bars.push(1, 1, 1); // end guard
  return bars;
}
