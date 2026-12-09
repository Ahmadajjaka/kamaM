import { resolveApkConfig } from '../utils/landingHelpers';

const apkConfig = resolveApkConfig({
  VITE_APK_DOWNLOAD_URL: import.meta.env.VITE_APK_DOWNLOAD_URL,
});

export const APP_RELEASE = {
  appNameAr: 'خردوات المامو',
  appNameEn: 'MAMO Accounting',
  storeNameAr: 'متجر خردوات المامو',
  storeNameEn: 'MAMO Hardware Store',
  storeManagerAr: 'إدارة أحمد نوار المامو',
  storeManagerEn: 'Managed by Ahmad Nawar Al-Mamo',
  storeAddressAr: 'حلب - الميسر - مقابل شارع السلطان',
  storeAddressEn: 'Aleppo - Al-Myassar - Opposite Al-Sultan St.',
  fileName: 'MAMO-Accounting.apk',
  versionName: '1.0',
  versionCode: 1,
  apkSizeLabel: '138 MB',
  minSdk: 24,
  targetSdk: 36,
  minAndroidVersion: 'Android 7.0+',
  targetAndroidVersion: 'Android 16 (API 36)',
  publishedOnGooglePlay: false,
  downloadUrl: apkConfig.downloadUrl,
  isCustomDownloadUrl: apkConfig.isCustomDownloadUrl,
  isDirectApkBinaryUrl: apkConfig.isDirectApkBinaryUrl,
} as const;
