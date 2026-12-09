import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_APK_DOWNLOAD_URL,
  filterScreenshots,
  getLocaleDirection,
  resolveApkConfig,
  stepWrappedIndex,
} from './landingHelpers';

test('resolveApkConfig falls back to direct APK download URL when env is empty', () => {
  const resolved = resolveApkConfig({});
  assert.equal(resolved.downloadUrl, DEFAULT_APK_DOWNLOAD_URL);
  assert.equal(resolved.isCustomDownloadUrl, false);
  assert.equal(resolved.isDirectApkBinaryUrl, true);
});

test('resolveApkConfig uses custom hosted APK URL when VITE_APK_DOWNLOAD_URL is set', () => {
  const resolved = resolveApkConfig({
    VITE_APK_DOWNLOAD_URL: '  https://cdn.example.com/assets/MAMO-Accounting.apk?v=1  ',
  });
  assert.equal(
    resolved.downloadUrl,
    'https://cdn.example.com/assets/MAMO-Accounting.apk?v=1',
  );
  assert.equal(resolved.isCustomDownloadUrl, true);
  assert.equal(resolved.isDirectApkBinaryUrl, true);
});

test('filterScreenshots separates real device captures from UI concepts', () => {
  const sample = [
    { id: '1', origin: 'device' as const },
    { id: '2', origin: 'concept' as const },
    { id: '3', origin: 'device' as const },
  ];

  assert.equal(filterScreenshots(sample, 'all').length, 3);
  assert.deepEqual(
    filterScreenshots(sample, 'device').map((item) => item.id),
    ['1', '3'],
  );
  assert.deepEqual(
    filterScreenshots(sample, 'concept').map((item) => item.id),
    ['2'],
  );
});

test('stepWrappedIndex wraps cleanly forward and backward', () => {
  assert.equal(stepWrappedIndex(0, -1, 5), 4);
  assert.equal(stepWrappedIndex(4, 1, 5), 0);
  assert.equal(stepWrappedIndex(2, 2, 5), 4);
  assert.equal(stepWrappedIndex(0, 1, 0), 0);
});

test('getLocaleDirection maps Arabic to rtl and English to ltr', () => {
  assert.equal(getLocaleDirection('ar'), 'rtl');
  assert.equal(getLocaleDirection('en'), 'ltr');
});
