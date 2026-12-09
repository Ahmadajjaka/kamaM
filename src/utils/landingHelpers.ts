export type Locale = 'ar' | 'en';
export type ScreenshotOrigin = 'device' | 'concept';
export type ScreenshotFilter = 'all' | ScreenshotOrigin;

export interface ScreenshotFilterable {
  id: string;
  origin: ScreenshotOrigin;
}

export interface ApkEnvLike {
  VITE_APK_DOWNLOAD_URL?: string;
}

export interface ResolvedApkConfig {
  downloadUrl: string;
  isCustomDownloadUrl: boolean;
  isDirectApkBinaryUrl: boolean;
}

export const DEFAULT_APK_DOWNLOAD_URL =
  'https://github.com/Ahmadajjaka/Mmwm/releases/latest/download/MAMO-Accounting.apk';

export function resolveApkConfig(env: ApkEnvLike = {}): ResolvedApkConfig {
  const rawDownload = env.VITE_APK_DOWNLOAD_URL?.trim();

  const downloadUrl =
    rawDownload && rawDownload.length > 0
      ? rawDownload
      : DEFAULT_APK_DOWNLOAD_URL;

  return {
    downloadUrl,
    isCustomDownloadUrl: Boolean(
      rawDownload && rawDownload !== DEFAULT_APK_DOWNLOAD_URL,
    ),
    isDirectApkBinaryUrl: /\.apk(\?.*)?$/i.test(downloadUrl),
  };
}

export function filterScreenshots<T extends ScreenshotFilterable>(
  items: readonly T[],
  filter: ScreenshotFilter,
): T[] {
  if (filter === 'all') {
    return [...items];
  }
  return items.filter((item) => item.origin === filter);
}

export function stepWrappedIndex(
  currentIndex: number,
  delta: number,
  total: number,
): number {
  if (total <= 0) {
    return 0;
  }
  return (((currentIndex + delta) % total) + total) % total;
}

export function getLocaleDirection(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}
