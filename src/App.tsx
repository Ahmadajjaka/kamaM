
import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Info,
  Languages,
  MapPin,
  Menu,
  Moon,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { APP_RELEASE } from './config/appRelease';
import {
  FAQ_ENTRIES,
  REMAINING_UNCAPTURED_SCREENS,
  SCREENSHOT_GALLERY,
  SITE_COPY,
  VERIFIED_FEATURES,
  WORKFLOW_STEPS,
} from './data/landingContent';
import {
  filterScreenshots,
  getLocaleDirection,
  stepWrappedIndex,
  type Locale,
  type ScreenshotFilter,
} from './utils/landingHelpers';
import { BarcodeScannerDemo } from './components/BarcodeScannerDemo';
import { FeatureIcon } from './components/FeatureIcon';
import {
  LegalAndReleaseModals,
  type ActiveModalType,
} from './components/LegalAndReleaseModals';
import { PhoneFrame } from './components/PhoneFrame';

// ============================================================
// GitHub Pages compatible asset paths
// Works locally and when deployed under /kamaM/
// ============================================================

const asset = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export function App() {
  const [locale, setLocale] = useState<Locale>('ar');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [screenshotFilter, setScreenshotFilter] =
    useState<ScreenshotFilter>('all');

  const [activeScreenshotId, setActiveScreenshotId] = useState<string>(
    SCREENSHOT_GALLERY[0].id,
  );

  const [showUncapturedList, setShowUncapturedList] = useState(false);
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    FAQ_ENTRIES[0].id,
  );

  const [copiedUrl, setCopiedUrl] = useState(false);
  const [activeModal, setActiveModal] =
    useState<ActiveModalType>(null);

  const dir = getLocaleDirection(locale);
  const isRtl = dir === 'rtl';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      theme === 'dark',
    );
  }, [theme]);

  const filteredScreenshots = useMemo(
    () => filterScreenshots(SCREENSHOT_GALLERY, screenshotFilter),
    [screenshotFilter],
  );

  const activeScreenIndex = useMemo(() => {
    const idx = filteredScreenshots.findIndex(
      (item) => item.id === activeScreenshotId,
    );

    return idx >= 0 ? idx : 0;
  }, [filteredScreenshots, activeScreenshotId]);

  const activeScreen =
    filteredScreenshots[activeScreenIndex] ??
    SCREENSHOT_GALLERY[0];

  const activeWorkflowStep =
    WORKFLOW_STEPS[activeWorkflowIndex];

  const workflowPreviewScreen =
    SCREENSHOT_GALLERY.find(
      (screen) => screen.id === activeWorkflowStep.screenId,
    ) ?? SCREENSHOT_GALLERY[0];

  const handleFilterChange = (
    nextFilter: ScreenshotFilter,
  ) => {
    setScreenshotFilter(nextFilter);

    const nextList = filterScreenshots(
      SCREENSHOT_GALLERY,
      nextFilter,
    );

    if (
      nextList.length > 0 &&
      !nextList.some(
        (screen) => screen.id === activeScreenshotId,
      )
    ) {
      setActiveScreenshotId(nextList[0].id);
    }
  };

  const handleStepScreenshot = (delta: number) => {
    if (filteredScreenshots.length === 0) return;

    const nextIdx = stepWrappedIndex(
      activeScreenIndex,
      delta,
      filteredScreenshots.length,
    );

    setActiveScreenshotId(
      filteredScreenshots[nextIdx].id,
    );
  };

  const handleCopyDownloadUrl = async () => {
    try {
      await navigator.clipboard.writeText(
        APP_RELEASE.downloadUrl,
      );

      setCopiedUrl(true);

      window.setTimeout(
        () => setCopiedUrl(false),
        2400,
      );
    } catch {
      setCopiedUrl(false);
    }
  };

  const toggleLocale = () => {
    setLocale((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const toggleTheme = () => {
    setTheme((prev) =>
      prev === 'light' ? 'dark' : 'light',
    );
  };

  const navItems = [
    {
      href: '#screenshots',
      label: SITE_COPY.nav.screenshots[locale],
    },
    {
      href: '#scanner-demo',
      label: SITE_COPY.nav.scannerDemo[locale],
    },
    {
      href: '#features',
      label: SITE_COPY.nav.features[locale],
    },
    {
      href: '#workflow',
      label: SITE_COPY.nav.workflow[locale],
    },
    {
      href: '#faq',
      label: SITE_COPY.nav.faq[locale],
    },
  ];

  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="min-h-screen bg-[#F3F6F5] text-[#142433] transition-colors duration-200 dark:bg-[#0B1120] dark:text-[#F1F5F9]"
      >
        {/* HEADER */}
        <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-[#F3F6F5]/95 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0B1120]/95">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">

            {/* Brand */}
            <a
              href="#top"
              className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#1A334D] dark:text-white"
            >
              {SITE_COPY.brandName[locale]}
            </a>

            {/* Desktop Navigation */}
            <nav
              aria-label={
                locale === 'ar'
                  ? 'التنقل الرئيسي'
                  : 'Primary navigation'
              }
              className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="shrink-0 whitespace-nowrap transition-colors hover:text-[#1A334D] hover:underline hover:underline-offset-4 dark:hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Header Actions */}
            <div className="flex shrink-0 items-center gap-2">
              <a
                href="#download"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#2E9E5B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#25844b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A334D] dark:focus-visible:outline-[#82C341]"
              >
                <ArrowDownToLine
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>{SITE_COPY.topCta[locale]}</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  setMobileMenuOpen((open) => !open)
                }
                aria-expanded={mobileMenuOpen}
                aria-label={
                  locale === 'ar'
                    ? 'فتح القائمة'
                    : 'Toggle menu'
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-200/60 md:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {mobileMenuOpen ? (
                  <X
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                ) : (
                  <Menu
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav
              aria-label={
                locale === 'ar'
                  ? 'قائمة الهاتف'
                  : 'Mobile navigation'
              }
              className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#111927]"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>
          )}
        </header>

        <main>
          {/* HERO UTILITY BAR */}
          <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 text-xs text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
              <p className="font-medium text-slate-700 dark:text-slate-300">
                {SITE_COPY.utility.storeBadge[locale]}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleLocale}
                  aria-label={
                    locale === 'ar'
                      ? 'التبديل إلى اللغة الإنجليزية'
                      : 'Switch to Arabic'
                  }
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Languages
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>
                    {SITE_COPY.utility.langSwitchLabel[locale]}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={
                    theme === 'light'
                      ? SITE_COPY.utility.darkLabel[locale]
                      : SITE_COPY.utility.lightLabel[locale]
                  }
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {theme === 'light' ? (
                    <>
                      <Moon
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>
                        {SITE_COPY.utility.darkLabel[locale]}
                      </span>
                    </>
                  ) : (
                    <>
                      <Sun
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>
                        {SITE_COPY.utility.lightLabel[locale]}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* 1. HERO SECTION */}
          <section className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pb-12 lg:pt-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="lg:col-span-7"
              >
                {/* Brand Lockup */}
                <div className="mb-5 flex items-center gap-4">
                  <img
                    src={asset('assets/logo/mamo-icon.jpg')}
                    alt={
                      locale === 'ar'
                        ? APP_RELEASE.appNameAr
                        : APP_RELEASE.appNameEn
                    }
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-2xl border border-slate-200 object-cover shadow-sm dark:border-slate-700"
                  />

                  <div>
                    <p className="font-display text-lg font-bold text-[#1A334D] dark:text-white">
                      {locale === 'ar'
                        ? APP_RELEASE.appNameAr
                        : APP_RELEASE.appNameEn}
                    </p>

                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {locale === 'ar'
                        ? `${APP_RELEASE.appNameEn} · ${APP_RELEASE.storeManagerAr}`
                        : `${APP_RELEASE.appNameAr} · ${APP_RELEASE.storeManagerEn}`}
                    </p>
                  </div>
                </div>

                <h1
                  className="font-display max-w-2xl font-bold leading-[1.2] tracking-tight text-[#142433] dark:text-white"
                  style={{
                    fontSize: 'clamp(2.1rem, 3.8vw, 3.3rem)',
                    textWrap: 'balance',
                  }}
                >
                  {SITE_COPY.hero.headline[locale]}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                  {SITE_COPY.hero.description[locale]}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={APP_RELEASE.downloadUrl}
                    download="MAMO-Accounting.apk"
                    className="inline-flex h-12 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-[#2E9E5B] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#25844b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A334D]"
                  >
                    <ArrowDownToLine
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                    <span>
                      {SITE_COPY.hero.primaryCta[locale]}
                    </span>
                  </a>

                  <a
                    href="#screenshots"
                    className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-[#1A334D] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <span>
                      {SITE_COPY.hero.secondaryCta[locale]}
                    </span>
                    <ForwardIcon
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {locale === 'ar' ? (
                    <>
                      <span>
                        الإصدار {APP_RELEASE.versionName}
                      </span>

                      <span aria-hidden="true">·</span>

                      <span dir="ltr" className="inline-block">
                        {APP_RELEASE.apkSizeLabel}
                      </span>

                      <span aria-hidden="true">·</span>

                      <span dir="ltr" className="inline-block">
                        {APP_RELEASE.minAndroidVersion} (API{' '}
                        {APP_RELEASE.minSdk}–
                        {APP_RELEASE.targetSdk})
                      </span>

                      <span aria-hidden="true">·</span>

                      <span>يعمل دون إنترنت</span>
                    </>
                  ) : (
                    <span>
                      {SITE_COPY.hero.specsLine.en}
                    </span>
                  )}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="lg:col-span-5"
              >
                <div className="relative flex flex-col items-center">
                  <PhoneFrame
                    src={asset(
                      'assets/screenshots/01-dashboard-dark.jpg',
                    )}
                    alt={SCREENSHOT_GALLERY[0].title[locale]}
                    size="hero"
                  />

                  <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">
                    {SCREENSHOT_GALLERY[0].originLabel[locale]} · DashboardScreen
                  </p>
                </div>
              </motion.div>
            </div>

            {/* VERIFIED ARCHITECTURE PROOF STRIP */}
            <div className="mt-8 grid grid-cols-2 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse dark:divide-slate-800 dark:border-slate-800 dark:bg-[#111927]">
              {SITE_COPY.proofStrip.map((metric) => (
                <div
                  key={metric.value}
                  className="p-4 sm:p-5"
                >
                  <div
                    dir="ltr"
                    className="font-display inline-block text-lg font-bold text-[#1A334D] tabular-nums sm:text-xl dark:text-white"
                  >
                    {metric.value}
                  </div>

                  <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {metric.label[locale]}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. REAL APP SCREENSHOTS SHOWCASE */}
          <section
            id="screenshots"
            className="border-t border-slate-200 bg-white py-16 lg:py-24 dark:border-slate-800 dark:bg-[#0E1626]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-[#2E9E5B] dark:text-[#82C341]">
                    {SITE_COPY.sections.screenshotsKicker[locale]}
                  </p>

                  <h2
                    className="font-display mt-2 text-2xl font-bold tracking-tight text-[#142433] sm:text-3xl dark:text-white"
                    style={{ textWrap: 'balance' }}
                  >
                    {SITE_COPY.sections.screenshotsTitle[locale]}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {SITE_COPY.sections.screenshotsNote[locale]}
                  </p>
                </div>

                {/* SCREENSHOT FILTERS */}
                <div
                  role="tablist"
                  aria-label={
                    locale === 'ar'
                      ? 'تصنيف لقطات الشاشة'
                      : 'Screenshot filter'
                  }
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-[#F3F6F5] p-1 dark:border-slate-800 dark:bg-[#0B1120]"
                >
                  {(
                    ['all', 'device', 'concept'] as const
                  ).map((filterKey) => {
                    const isActive =
                      screenshotFilter === filterKey;

                    return (
                      <button
                        key={filterKey}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() =>
                          handleFilterChange(filterKey)
                        }
                        className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#1A334D] text-white dark:bg-[#2E9E5B] dark:text-white'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                        }`}
                      >
                        {
                          SITE_COPY.sections.filters[
                            filterKey
                          ][locale]
                        }
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ACTIVE SCREEN */}
              <div className="mt-10 grid grid-cols-1 items-center gap-10 rounded-2xl border border-slate-200 bg-[#F3F6F5]/70 p-6 sm:p-10 lg:grid-cols-12 dark:border-slate-800 dark:bg-[#111927]">
                <div className="lg:col-span-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScreen.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <PhoneFrame
                        src={activeScreen.imageSrc}
                        alt={activeScreen.title[locale]}
                        aspectHint={activeScreen.aspectHint}
                        size="showcase"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span
                      className={
                        activeScreen.origin === 'device'
                          ? 'font-semibold text-[#2E9E5B] dark:text-[#82C341]'
                          : 'font-semibold text-[#B45309] dark:text-[#D4AF37]'
                      }
                    >
                      {activeScreen.originLabel[locale]}
                    </span>

                    <span aria-hidden="true">·</span>

                    <span className="font-mono">
                      {activeScreen.screenCode}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-xl font-bold text-[#142433] sm:text-2xl dark:text-white">
                    {activeScreen.title[locale]}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {activeScreen.description[locale]}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    {activeScreen.highlights[locale].map(
                      (point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2E9E5B] dark:text-[#82C341]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ),
                    )}
                  </ul>

                  {/* CAROUSEL NAVIGATION */}
                  <div className="mt-8 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleStepScreenshot(-1)
                        }
                        aria-label={
                          locale === 'ar'
                            ? 'الشاشة السابقة'
                            : 'Previous screen'
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        {isRtl ? (
                          <ChevronRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronLeft
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleStepScreenshot(1)
                        }
                        aria-label={
                          locale === 'ar'
                            ? 'الشاشة التالية'
                            : 'Next screen'
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        {isRtl ? (
                          <ChevronLeft
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </div>

                    <span
                      dir="ltr"
                      className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400"
                    >
                      {activeScreenIndex + 1} /{' '}
                      {filteredScreenshots.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* THUMBNAILS */}
              <div className="mt-6 flex gap-4 overflow-x-auto pb-2">
                {filteredScreenshots.map((screen) => {
                  const selected =
                    screen.id === activeScreen.id;

                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() =>
                        setActiveScreenshotId(screen.id)
                      }
                      className={`group flex w-56 shrink-0 flex-col rounded-xl border p-3 text-start transition-colors ${
                        selected
                          ? 'border-[#2E9E5B] bg-[#2E9E5B]/5 dark:border-[#82C341] dark:bg-[#82C341]/10'
                          : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#111927] dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-900">
                        <img
                          src={screen.imageSrc}
                          alt={screen.title[locale]}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>

                      <span className="mt-2.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {screen.origin === 'device'
                          ? locale === 'ar'
                            ? 'لقطة جهاز'
                            : 'Device capture'
                          : locale === 'ar'
                            ? 'تصميم / قالب'
                            : 'Concept / template'}
                      </span>

                      <span className="mt-0.5 line-clamp-1 text-xs font-semibold text-[#142433] dark:text-white">
                        {screen.title[locale]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* REMAINING SCREENS */}
              <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F3F6F5]/80 p-5 dark:border-slate-800 dark:bg-[#111927]">
                <button
                  type="button"
                  aria-expanded={showUncapturedList}
                  onClick={() =>
                    setShowUncapturedList((prev) => !prev)
                  }
                  className="flex w-full items-center justify-between gap-4 text-start"
                >
                  <div className="flex items-center gap-3">
                    <Info
                      className="h-5 w-5 shrink-0 text-[#1A334D] dark:text-[#D4AF37]"
                      aria-hidden="true"
                    />

                    <span className="text-sm font-semibold text-[#142433] dark:text-white">
                      {SITE_COPY.sections.remainingTitle[locale]} (
                      {REMAINING_UNCAPTURED_SCREENS.length})
                    </span>
                  </div>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                      showUncapturedList
                        ? 'rotate-180'
                        : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {showUncapturedList && (
                  <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2 dark:border-slate-800">
                    {REMAINING_UNCAPTURED_SCREENS.map(
                      (item) => (
                        <div
                          key={item.screenName}
                          className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs dark:border-slate-800 dark:bg-[#0B1120]"
                        >
                          <div className="font-mono font-semibold text-[#1A334D] dark:text-[#82C341]">
                            {item.screenName}
                          </div>

                          <div className="mt-1 text-slate-600 dark:text-slate-300">
                            {item.label[locale]}
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* BARCODE AND QR SCANNER DEMO */}
          <BarcodeScannerDemo locale={locale} />

          {/* 3. FEATURES */}
          <section
            id="features"
            className="border-t border-slate-200 bg-[#F3F6F5] py-16 lg:py-24 dark:border-slate-800 dark:bg-[#0B1120]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#2E9E5B] dark:text-[#82C341]">
                  {SITE_COPY.sections.featuresKicker[locale]}
                </p>

                <h2
                  className="font-display mt-2 text-2xl font-bold tracking-tight text-[#142433] sm:text-3xl dark:text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {SITE_COPY.sections.featuresTitle[locale]}
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {VERIFIED_FEATURES.map(
                  (feature, index) => (
                    <motion.article
                      key={feature.number}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{
                        once: true,
                        amount: 0.15,
                      }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(
                          index * 0.04,
                          0.2,
                        ),
                      }}
                      className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#111927] dark:hover:border-slate-700 ${
                        feature.span === 'wide'
                          ? 'lg:col-span-2'
                          : 'lg:col-span-1'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-display text-sm font-bold text-[#1A334D] tabular-nums dark:text-[#D4AF37]">
                            {feature.number}.
                          </span>

                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-[#F3F6F5] text-[#1A334D] dark:border-slate-700 dark:bg-[#0B1120] dark:text-[#82C341]">
                            <FeatureIcon
                              iconKey={feature.iconKey}
                            />
                          </div>
                        </div>

                        <h3 className="font-display mt-5 text-lg font-bold text-[#142433] dark:text-white">
                          {feature.title[locale]}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {feature.summary[locale]}
                        </p>
                      </div>

                      <p className="mt-6 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        {feature.verifiedModule}
                      </p>
                    </motion.article>
                  ),
                )}
              </div>
            </div>
          </section>

          {/* 4. WORKFLOW */}
          <section
            id="workflow"
            className="border-t border-slate-200 bg-white py-16 lg:py-24 dark:border-slate-800 dark:bg-[#0E1626]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#2E9E5B] dark:text-[#82C341]">
                  {SITE_COPY.sections.workflowKicker[locale]}
                </p>

                <h2
                  className="font-display mt-2 text-2xl font-bold tracking-tight text-[#142433] sm:text-3xl dark:text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {SITE_COPY.sections.workflowTitle[locale]}
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-7">
                  {WORKFLOW_STEPS.map(
                    (step, index) => {
                      const isSelected =
                        index === activeWorkflowIndex;

                      return (
                        <button
                          key={step.stepNumber}
                          type="button"
                          onClick={() =>
                            setActiveWorkflowIndex(index)
                          }
                          className={`w-full rounded-2xl border p-5 text-start transition-colors ${
                            isSelected
                              ? 'border-[#1A334D] bg-[#1A334D] text-white dark:border-[#2E9E5B] dark:bg-[#17283D]'
                              : 'border-slate-200 bg-[#F3F6F5]/60 text-[#142433] hover:border-slate-300 dark:border-slate-800 dark:bg-[#111927] dark:text-slate-100 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-baseline gap-3">
                            <span
                              className={`font-display text-sm font-bold tabular-nums ${
                                isSelected
                                  ? 'text-[#82C341]'
                                  : 'text-[#2E9E5B] dark:text-[#82C341]'
                              }`}
                            >
                              {step.stepNumber}.
                            </span>

                            <h3 className="font-display text-base font-bold">
                              {step.title[locale]}
                            </h3>
                          </div>

                          <p
                            className={`mt-2 text-sm leading-relaxed ${
                              isSelected
                                ? 'text-slate-200'
                                : 'text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {step.detail[locale]}
                          </p>
                        </button>
                      );
                    },
                  )}
                </div>

                <div className="lg:col-span-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={workflowPreviewScreen.id}
                      initial={{
                        opacity: 0,
                        scale: 0.98,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.98,
                      }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col items-center"
                    >
                      <PhoneFrame
                        src={workflowPreviewScreen.imageSrc}
                        alt={
                          workflowPreviewScreen.title[locale]
                        }
                        aspectHint={
                          workflowPreviewScreen.aspectHint
                        }
                        size="compact"
                      />

                      <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
                        {workflowPreviewScreen.title[locale]}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>

          {/* 5. PREMIUM VISUAL SHOWCASE */}
          <section className="relative overflow-hidden bg-gradient-to-br from-[#0D0F14] via-[#132234] to-[#1A334D] py-20 text-white lg:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 18,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{ duration: 0.45 }}
                  className="lg:col-span-5"
                >
                  <p className="text-xs font-semibold text-[#D4AF37]">
                    {SITE_COPY.sections.showcaseKicker[locale]}
                  </p>

                  <h2
                    className="font-display mt-3 text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl"
                    style={{ textWrap: 'balance' }}
                  >
                    {SITE_COPY.sections.showcaseTitle[locale]}
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {SITE_COPY.sections.showcaseDesc[locale]}
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 text-xs">
                    <div>
                      <div className="font-display font-bold text-[#82C341]">
                        EscPosPrinterManager
                      </div>

                      <p className="mt-1 text-slate-300">
                        {locale === 'ar'
                          ? 'بلوتوث وWi-Fi (58mm / 80mm)'
                          : 'Bluetooth & Wi-Fi TCP (58/80mm)'}
                      </p>
                    </div>

                    <div>
                      <div className="font-display font-bold text-[#D4AF37]">
                        ArabicNumberToWords
                      </div>

                      <p className="mt-1 text-slate-300">
                        {locale === 'ar'
                          ? 'تفقيط عربي تلقائي للفواتير'
                          : 'Automatic Arabic Tafqeet words'}
                      </p>
                    </div>
                  </div>
                </motion.div>

                <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-2 lg:col-span-7">
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 24,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.2,
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <PhoneFrame
                      src={asset(
                        'assets/screenshots/01-dashboard-dark.jpg',
                      )}
                      alt={SCREENSHOT_GALLERY[0].title[locale]}
                      size="compact"
                    />
                  </motion.div>

                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 36,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.2,
                    }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1,
                    }}
                    className="sm:mt-10"
                  >
                    <PhoneFrame
                      src={asset(
                        'assets/screenshots/07-official-invoice-template.png',
                      )}
                      alt={SCREENSHOT_GALLERY[3].title[locale]}
                      aspectHint="document"
                      size="compact"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. DOWNLOAD APK */}
          <section
            id="download"
            className="border-t border-slate-200 bg-[#F3F6F5] py-16 lg:py-24 dark:border-slate-800 dark:bg-[#0B1120]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12 dark:border-slate-800 dark:bg-[#111927]">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold text-[#2E9E5B] dark:text-[#82C341]">
                      {SITE_COPY.sections.downloadKicker[locale]}
                    </p>

                    <h2
                      className="font-display mt-2 text-2xl font-bold tracking-tight text-[#142433] sm:text-3xl dark:text-white"
                      style={{ textWrap: 'balance' }}
                    >
                      {SITE_COPY.sections.downloadTitle[locale]}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                      {SITE_COPY.sections.downloadDesc[locale]}
                    </p>

                    {/* RELEASE METADATA */}
                    <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 border-y border-slate-200 py-5 text-xs sm:grid-cols-2 dark:border-slate-800">
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400">
                          {locale === 'ar'
                            ? 'الإصدار الرسمي'
                            : 'Release Version'}
                        </dt>

                        <dd
                          dir="ltr"
                          className="mt-1 inline-block font-mono font-semibold text-[#142433] tabular-nums dark:text-white"
                        >
                          v{APP_RELEASE.versionName} (Build{' '}
                          {APP_RELEASE.versionCode}) ·{' '}
                          {APP_RELEASE.apkSizeLabel}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-slate-500 dark:text-slate-400">
                          {locale === 'ar'
                            ? 'التوافق'
                            : 'Compatibility'}
                        </dt>

                        <dd
                          dir="ltr"
                          className="mt-1 inline-block font-mono font-semibold text-[#142433] tabular-nums dark:text-white"
                        >
                          {APP_RELEASE.minAndroidVersion} · API{' '}
                          {APP_RELEASE.minSdk}–
                          {APP_RELEASE.targetSdk}
                        </dd>
                      </div>

                      <div className="sm:col-span-2">
                        <dt className="text-slate-500 dark:text-slate-400">
                          {locale === 'ar'
                            ? 'ملف التثبيت المباشر'
                            : 'Direct Installer File'}
                        </dt>

                        <dd
                          dir="ltr"
                          className="mt-1 inline-block font-mono font-semibold text-[#142433] dark:text-white"
                        >
                          {APP_RELEASE.fileName}
                        </dd>
                      </div>
                    </dl>

                    {/* DOWNLOAD ACTIONS */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={APP_RELEASE.downloadUrl}
                        download="MAMO-Accounting.apk"
                        className="inline-flex h-12 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-[#2E9E5B] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#25844b]"
                      >
                        <ArrowDownToLine
                          className="h-4 w-4"
                          aria-hidden="true"
                        />

                        <span>
                          {locale === 'ar'
                            ? 'تحميل MAMO-Accounting.apk'
                            : 'Download MAMO-Accounting.apk'}
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyDownloadUrl}
                        className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        {copiedUrl ? (
                          <>
                            <Check
                              className="h-4 w-4 text-[#2E9E5B]"
                              aria-hidden="true"
                            />

                            <span>
                              {locale === 'ar'
                                ? 'تم نسخ الرابط'
                                : 'Link copied'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy
                              className="h-4 w-4"
                              aria-hidden="true"
                            />

                            <span>
                              {locale === 'ar'
                                ? 'نسخ رابط APK'
                                : 'Copy APK URL'}
                            </span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setActiveModal('install')
                        }
                        className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2 text-xs font-semibold text-[#1A334D] underline underline-offset-4 hover:text-[#2E9E5B] dark:text-[#82C341]"
                      >
                        <Smartphone
                          className="h-4 w-4"
                          aria-hidden="true"
                        />

                        <span>
                          {locale === 'ar'
                            ? 'طريقة التثبيت على أندرويد'
                            : 'Android install guide'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* QR CODE */}
                  <div className="lg:col-span-5">
                    <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-[#F3F6F5] p-6 text-center dark:border-slate-800 dark:bg-[#0B1120]">
                      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                        <QRCodeSVG
                          value={APP_RELEASE.downloadUrl}
                          size={168}
                          level="M"
                          bgColor="#FFFFFF"
                          fgColor="#1A334D"
                          title={
                            locale === 'ar'
                              ? 'رمز QR لتحميل تطبيق خردوات المامو'
                              : 'QR code to download MAMO Accounting APK'
                          }
                        />
                      </div>

                      <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#142433] dark:text-white">
                        <Smartphone
                          className="h-4 w-4 text-[#2E9E5B]"
                          aria-hidden="true"
                        />

                        <span>
                          {locale === 'ar'
                            ? 'امسح بكاميرا هاتفك للتحميل الفوري'
                            : 'Scan with your Android phone to download'}
                        </span>
                      </div>

                      <ol className="mt-4 w-full space-y-2 border-t border-slate-200 pt-4 text-start text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                        <li>
                          1.{' '}
                          {locale === 'ar'
                            ? 'افتح ملف MAMO-Accounting.apk بعد اكتمال التحميل.'
                            : 'Open MAMO-Accounting.apk once download completes.'}
                        </li>

                        <li>
                          2.{' '}
                          {locale === 'ar'
                            ? 'فعّل خيار التثبيت من مصادر غير معروفة للمتصفح عند الطلب.'
                            : 'Allow "Install unknown apps" for your browser when prompted.'}
                        </li>

                        <li>
                          3.{' '}
                          {locale === 'ar'
                            ? 'أكمل التثبيت وأنشئ رمز الحماية PIN الخاص بمتجرك.'
                            : 'Finish installation and set your initial store PIN lock.'}
                        </li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 7. FAQ */}
          <section
            id="faq"
            className="border-t border-slate-200 bg-white py-16 lg:py-24 dark:border-slate-800 dark:bg-[#0E1626]"
          >
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <p className="text-xs font-semibold text-[#2E9E5B] dark:text-[#82C341]">
                  {SITE_COPY.sections.faqKicker[locale]}
                </p>

                <h2
                  className="font-display mt-2 text-2xl font-bold tracking-tight text-[#142433] sm:text-3xl dark:text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {SITE_COPY.sections.faqTitle[locale]}
                </h2>
              </div>

              <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#F3F6F5]/50 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#111927]">
                {FAQ_ENTRIES.map((faq) => {
                  const isOpen = openFaqId === faq.id;

                  return (
                    <div
                      key={faq.id}
                      className="px-6 py-5"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaqId((prev) =>
                            prev === faq.id
                              ? null
                              : faq.id,
                          )
                        }
                        className="flex w-full items-center justify-between gap-4 text-start"
                      >
                        <span className="font-display text-sm font-bold text-[#142433] sm:text-base dark:text-white">
                          {faq.question[locale]}
                        </span>

                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                            isOpen
                              ? 'rotate-180 text-[#2E9E5B]'
                              : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {faq.answer[locale]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>

        {/* 8. FOOTER */}
        <footer className="border-t border-slate-200 bg-[#F3F6F5] py-12 dark:border-slate-800 dark:bg-[#0B1120]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="flex items-center gap-3">
                  <img
                    src={asset('assets/logo/mamo-icon.jpg')}
                    alt={APP_RELEASE.appNameAr}
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 rounded-xl border border-slate-200 object-cover dark:border-slate-700"
                  />

                  <div>
                    <p className="font-display text-base font-bold text-[#1A334D] dark:text-white">
                      {locale === 'ar'
                        ? APP_RELEASE.storeNameAr
                        : APP_RELEASE.storeNameEn}
                    </p>

                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {locale === 'ar'
                        ? `${APP_RELEASE.appNameEn} · ${APP_RELEASE.storeManagerAr}`
                        : `${APP_RELEASE.appNameAr} · ${APP_RELEASE.storeManagerEn}`}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  <p className="flex items-center gap-2">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />

                    <span>
                      {locale === 'ar'
                        ? APP_RELEASE.storeAddressAr
                        : APP_RELEASE.storeAddressEn}
                    </span>
                  </p>
                </div>
              </div>

              <div className="md:col-span-3">
                <h3 className="font-display text-xs font-bold text-slate-900 dark:text-white">
                  {locale === 'ar'
                    ? 'روابط سريعة'
                    : 'Navigation'}
                </h3>

                <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="hover:text-[#1A334D] hover:underline dark:hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-xs font-bold text-slate-900 dark:text-white">
                  {locale === 'ar'
                    ? 'القانونية والتثبيت'
                    : 'Legal & Install'}
                </h3>

                <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveModal('privacy')
                      }
                      className="inline-flex items-center gap-1.5 hover:text-[#1A334D] hover:underline dark:hover:text-white"
                    >
                      <FileText
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />

                      <span>
                        {locale === 'ar'
                          ? 'سياسة الخصوصية'
                          : 'Privacy Policy'}
                      </span>
                    </button>
                  </li>

                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveModal('terms')
                      }
                      className="inline-flex items-center gap-1.5 hover:text-[#1A334D] hover:underline dark:hover:text-white"
                    >
                      <FileText
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />

                      <span>
                        {locale === 'ar'
                          ? 'شروط الاستخدام'
                          : 'Terms of Use'}
                      </span>
                    </button>
                  </li>

                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveModal('install')
                      }
                      className="inline-flex items-center gap-1.5 hover:text-[#1A334D] hover:underline dark:hover:text-white"
                    >
                      <Smartphone
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />

                      <span>
                        {locale === 'ar'
                          ? 'طريقة التثبيت على أندرويد'
                          : 'Android Install Guide'}
                      </span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {/* COPYRIGHT */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <p>
                © {new Date().getFullYear()}{' '}
                {APP_RELEASE.storeNameAr} (
                {APP_RELEASE.appNameEn})
              </p>

              <p
                dir="ltr"
                className="font-mono tabular-nums"
              >
                {APP_RELEASE.fileName} · v
                {APP_RELEASE.versionName} ·{' '}
                {APP_RELEASE.minAndroidVersion}
              </p>
            </div>
          </div>
        </footer>

        {/* MODALS */}
        <LegalAndReleaseModals
          activeModal={activeModal}
          locale={locale}
          onClose={() => setActiveModal(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
 
