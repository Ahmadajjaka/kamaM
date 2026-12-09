import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HARDWARE_DEMO_CATALOG,
  computeStockStatus,
  convertUsdToSyp,
  extractBarcodeFromPayload,
  generateBarcodeBars,
  lookupProductByBarcodeOrQuery,
  normalizeScannerInput,
} from './inventoryScanner';

test('normalizeScannerInput converts Arabic-Indic digits to ASCII digits', () => {
  assert.equal(normalizeScannerInput(' ٦٢٩١٠٠٠٠١٠٠١٤ '), '6291000010014');
});

test('extractBarcodeFromPayload parses structured MAMO QR payload', () => {
  assert.equal(
    extractBarcodeFromPayload('MAMO:SKU=6291000020020;NAME=Measuring-Tape-5M'),
    '6291000020020',
  );
});

test('lookupProductByBarcodeOrQuery resolves exact EAN-13 and Arabic-Indic codes', () => {
  const res = lookupProductByBarcodeOrQuery(
    HARDWARE_DEMO_CATALOG,
    '٦٢٩١٠٠٠٠١٠٠١٤',
  );
  assert.equal(res.matchType, 'exact_barcode');
  assert.equal(res.item?.id, 'item-1');
});

test('lookupProductByBarcodeOrQuery supports partial Arabic product names and not_found', () => {
  const partial = lookupProductByBarcodeOrQuery(HARDWARE_DEMO_CATALOG, 'مسمار');
  assert.equal(partial.matchType, 'partial');
  assert.equal(partial.item?.id, 'item-4');

  const missing = lookupProductByBarcodeOrQuery(
    HARDWARE_DEMO_CATALOG,
    '9999999999999',
  );
  assert.equal(missing.matchType, 'not_found');
  assert.equal(missing.item, null);
});

test('computeStockStatus distinguishes available, low stock, and out of stock', () => {
  assert.equal(computeStockStatus(38, 10), 'AVAILABLE');
  assert.equal(computeStockStatus(4, 6), 'LOW_STOCK');
  assert.equal(computeStockStatus(0, 10), 'OUT_OF_STOCK');
});

test('convertUsdToSyp computes rounded SYP totals safely', () => {
  assert.equal(convertUsdToSyp(5.0, 13000), 65000);
  assert.equal(convertUsdToSyp(5.0, 0), 0);
});

test('generateBarcodeBars returns guard + encoded bar widths', () => {
  const bars = generateBarcodeBars('6291000010014');
  assert.ok(bars.length > 10);
  assert.ok(bars.every((w) => w >= 1 && w <= 2));
});

test('all demo catalog items maintain positive margin and valid unit pricing', () => {
  for (const item of HARDWARE_DEMO_CATALOG) {
    assert.ok(item.costUsd > 0, `${item.id} costUsd must be positive`);
    assert.ok(
      item.wholesalePriceUsd > item.costUsd,
      `${item.id} wholesalePriceUsd must exceed costUsd`,
    );
    assert.ok(
      item.retailPriceUsd >= item.wholesalePriceUsd,
      `${item.id} retailPriceUsd must be >= wholesalePriceUsd`,
    );
  }
});
