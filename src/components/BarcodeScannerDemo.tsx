import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BrowserMultiFormatReader } from '@zxing/library';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  PackageCheck,
  QrCode,
  RotateCcw,
  ScanBarcode,
  Search,
  ShoppingCart,
  Upload,
  XCircle,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { SITE_COPY } from '../data/landingContent';
import {
  HARDWARE_DEMO_CATALOG,
  computeStockStatus,
  convertUsdToSyp,
  generateBarcodeBars,
  lookupProductByBarcodeOrQuery,
  type DemoInventoryItem,
} from '../utils/inventoryScanner';
import type { Locale } from '../utils/landingHelpers';

interface BarcodeScannerDemoProps {
  locale: Locale;
}

type ScanSymbology = 'barcode1d' | 'qrcode2d';

export const BarcodeScannerDemo: React.FC<BarcodeScannerDemoProps> = ({
  locale,
}) => {
  const [symbology, setSymbology] = useState<ScanSymbology>('barcode1d');
  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    HARDWARE_DEMO_CATALOG[0].id,
  );
  const [queryInput, setQueryInput] = useState<string>(
    HARDWARE_DEMO_CATALOG[0].barcode,
  );
  const [exchangeRate, setExchangeRate] = useState<number>(13000);
  const [isScanningBeam, setIsScanningBeam] = useState<boolean>(false);
  const [decodeFeedback, setDecodeFeedback] = useState<{
    source: 'scan' | 'image' | 'camera';
    format: string;
    value: string;
  } | null>(null);
  const [decodeErrorKey, setDecodeErrorKey] = useState<
    'image_failed' | 'camera_unavailable' | 'camera_denied' | null
  >(null);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [demoCartCounts, setDemoCartCounts] = useState<Record<string, number>>(
    {},
  );

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const readerRef = useRef<BrowserMultiFormatReader | null>(null);

  const activeSampleItem =
    HARDWARE_DEMO_CATALOG.find((item) => item.id === selectedSampleId) ??
    HARDWARE_DEMO_CATALOG[0];

  const lookupResult = useMemo(
    () => lookupProductByBarcodeOrQuery(HARDWARE_DEMO_CATALOG, queryInput),
    [queryInput],
  );

  const bars = useMemo(
    () => generateBarcodeBars(activeSampleItem.barcode),
    [activeSampleItem.barcode],
  );

  const stopCamera = () => {
    if (readerRef.current) {
      readerRef.current.reset();
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      if (readerRef.current) {
        readerRef.current.reset();
      }
    };
  }, []);

  const triggerScanPreview = (item: DemoInventoryItem) => {
    setDecodeErrorKey(null);
    setSelectedSampleId(item.id);
    setIsScanningBeam(true);
    const scannedValue =
      symbology === 'qrcode2d' ? item.qrPayload : item.barcode;
    setQueryInput(scannedValue);
    setDecodeFeedback({
      source: 'scan',
      format: symbology === 'qrcode2d' ? 'QR' : 'EAN-13',
      value: item.barcode,
    });
    window.setTimeout(() => setIsScanningBeam(false), 320);
  };

  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setDecodeErrorKey(null);
    setDecodeFeedback(null);
    const objectUrl = URL.createObjectURL(file);

    try {
      const reader = readerRef.current ?? new BrowserMultiFormatReader();
      readerRef.current = reader;
      const result = await reader.decodeFromImageUrl(objectUrl);
      const rawText = result.getText();
      setQueryInput(rawText);
      setDecodeFeedback({
        source: 'image',
        format: String(result.getBarcodeFormat()),
        value: rawText,
      });
    } catch {
      setDecodeErrorKey('image_failed');
    } finally {
      URL.revokeObjectURL(objectUrl);
      event.target.value = '';
    }
  };

  const handleToggleCamera = async () => {
    if (cameraActive) {
      stopCamera();
      return;
    }

    setDecodeErrorKey(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setDecodeErrorKey('camera_unavailable');
      return;
    }

    try {
      const reader = readerRef.current ?? new BrowserMultiFormatReader();
      readerRef.current = reader;
      setCameraActive(true);
      await reader.decodeFromVideoDevice(
        null,
        videoRef.current,
        (result) => {
          if (result) {
            const text = result.getText();
            setQueryInput(text);
            setDecodeFeedback({
              source: 'camera',
              format: String(result.getBarcodeFormat()),
              value: text,
            });
            stopCamera();
          }
        },
      );
    } catch {
      stopCamera();
      setDecodeErrorKey('camera_denied');
    }
  };

  const handleAddSampleToDemoSale = (itemId: string) => {
    setDemoCartCounts((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] ?? 0) + 1,
    }));
  };

  const totalDemoCartItems = Object.values(demoCartCounts).reduce(
    (sum, qty) => sum + qty,
    0,
  );

  const matchedItem = lookupResult.item;
  const matchedStatus = matchedItem
    ? computeStockStatus(matchedItem.quantity, matchedItem.minAlertQuantity)
    : null;

  return (
    <section
      id="scanner-demo"
      className="border-t border-slate-200 bg-[#F3F6F5] py-16 lg:py-24 dark:border-slate-800 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#2E9E5B] dark:text-[#82C341]">
              {SITE_COPY.sections.scannerKicker[locale]}
            </p>
            <h2
              className="font-display mt-2 text-2xl font-bold tracking-tight text-[#142433] sm:text-3xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {SITE_COPY.sections.scannerTitle[locale]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {SITE_COPY.sections.scannerDesc[locale]}
            </p>
          </div>

          {/* Symbology Switch */}
          <div
            role="tablist"
            aria-label={
              locale === 'ar' ? 'نوع الرمز للمسح' : 'Scanner symbology mode'
            }
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#111927]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={symbology === 'barcode1d'}
              onClick={() => setSymbology('barcode1d')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                symbology === 'barcode1d'
                  ? 'bg-[#1A334D] text-white dark:bg-[#2E9E5B]'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <ScanBarcode className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === 'ar' ? 'باركود 1D' : '1D Barcode'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={symbology === 'qrcode2d'}
              onClick={() => setSymbology('qrcode2d')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                symbology === 'qrcode2d'
                  ? 'bg-[#1A334D] text-white dark:bg-[#2E9E5B]'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === 'ar' ? 'رمز QR' : '2D QR Code'}</span>
            </button>
          </div>
        </div>

        {/* Two-Column Interactive Workspace */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Column 1: Viewfinder + Sample Shelf Cards */}
          <div className="space-y-5 lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-[#0D0F14] p-5 text-white dark:border-slate-800">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 text-xs text-slate-300">
                <span className="font-mono">
                  ZXing MultiFormat · BarcodeScannerDialog
                </span>
                <span dir="ltr" className="font-mono text-[#82C341]">
                  {symbology === 'qrcode2d' ? 'QR_CODE' : 'EAN_13'}
                </span>
              </div>

              {/* Camera / Simulated Viewfinder Box */}
              <div className="relative mt-4 flex min-h-[220px] flex-col items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#121923] p-5">
                {/* Corner Reticles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute start-4 top-4 h-5 w-5 border-s-2 border-t-2 border-[#82C341]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute end-4 top-4 h-5 w-5 border-e-2 border-t-2 border-[#82C341]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 start-4 h-5 w-5 border-b-2 border-s-2 border-[#82C341]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 end-4 h-5 w-5 border-b-2 border-e-2 border-[#82C341]"
                />

                {/* Scan Sweep Line */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-8 top-1/2 h-0.5 bg-[#2E9E5B] transition-transform duration-300 ${
                    isScanningBeam ? 'scale-x-100 opacity-100' : 'scale-x-75 opacity-60'
                  }`}
                />

                {cameraActive ? (
                  <video
                    ref={videoRef}
                    muted
                    playsInline
                    className="h-44 w-full rounded-lg object-cover"
                  />
                ) : (
                  <div className="relative z-10 flex flex-col items-center rounded-xl bg-white px-5 py-4 text-slate-900 shadow-lg">
                    {symbology === 'barcode1d' ? (
                      <>
                        <svg
                          viewBox={`0 0 ${bars.reduce((s, w) => s + w + 1, 0)} 44`}
                          className="h-14 w-52"
                          role="img"
                          aria-label={`${activeSampleItem.name[locale]} ${activeSampleItem.barcode}`}
                        >
                          {(() => {
                            let x = 0;
                            return bars.map((width, idx) => {
                              const posX = x;
                              x += width + 1;
                              return (
                                <rect
                                  key={`${idx}-${posX}`}
                                  x={posX}
                                  y={2}
                                  width={width}
                                  height={40}
                                  fill="#0D0F14"
                                />
                              );
                            });
                          })()}
                        </svg>
                        <span
                          dir="ltr"
                          className="mt-1.5 font-mono text-xs font-bold tracking-[0.18em] text-[#142433] tabular-nums"
                        >
                          {activeSampleItem.barcode}
                        </span>
                      </>
                    ) : (
                      <>
                        <QRCodeSVG
                          value={activeSampleItem.qrPayload}
                          size={108}
                          level="M"
                          bgColor="#FFFFFF"
                          fgColor="#0D0F14"
                          title={activeSampleItem.qrPayload}
                        />
                        <span
                          dir="ltr"
                          className="mt-2 font-mono text-[11px] font-semibold text-[#142433]"
                        >
                          {activeSampleItem.barcode}
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Viewfinder Controls */}
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => triggerScanPreview(activeSampleItem)}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#2E9E5B] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#25844b] whitespace-nowrap shrink-0"
                >
                  <ScanBarcode className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === 'ar'
                      ? 'مسح هذا الرمز الآن'
                      : 'Scan Selected Code'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleCamera}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-3.5 text-xs font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {cameraActive
                      ? locale === 'ar'
                        ? 'إيقاف الكاميرا'
                        : 'Stop Camera'
                      : locale === 'ar'
                        ? 'تشغيل الكاميرا'
                        : 'Live Camera'}
                  </span>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  aria-label={
                    locale === 'ar'
                      ? 'رفع صورة باركود لقراءتها عبر ZXing'
                      : 'Upload barcode or QR image to decode'
                  }
                  className="sr-only"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-3.5 text-xs font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === 'ar' ? 'فحص صورة (ZXing)' : 'Decode Image'}
                  </span>
                </button>
              </div>

              {decodeFeedback && (
                <p className="mt-3 text-xs text-[#82C341]">
                  {decodeFeedback.source === 'scan'
                    ? locale === 'ar'
                      ? `تم فك الرمز بنجاح (${decodeFeedback.format}): ${decodeFeedback.value}`
                      : `Decoded via ZXing (${decodeFeedback.format}): ${decodeFeedback.value}`
                    : decodeFeedback.source === 'image'
                      ? locale === 'ar'
                        ? `تمت قراءة الصورة عبر ZXing: ${decodeFeedback.value}`
                        : `ZXing decoded uploaded image: ${decodeFeedback.value}`
                      : locale === 'ar'
                        ? `التقطت الكاميرا الرمز: ${decodeFeedback.value}`
                        : `Camera captured code: ${decodeFeedback.value}`}
                </p>
              )}
              {decodeErrorKey && (
                <p className="mt-3 text-xs text-amber-300">
                  {decodeErrorKey === 'image_failed'
                    ? locale === 'ar'
                      ? 'لم يتم العثور على باركود أو رمز QR واضح داخل الصورة المرفوعة.'
                      : 'No readable barcode or QR code was found in the uploaded image.'
                    : decodeErrorKey === 'camera_unavailable'
                      ? locale === 'ar'
                        ? 'الكاميرا غير متاحة في هذا المتصفح؛ استخدم عينات الباركود الجاهزة أو ارفع صورة.'
                        : 'Camera API is unavailable in this browser; use sample codes or image upload.'
                      : locale === 'ar'
                        ? 'تعذّر فتح الكاميرا أو رُفض الإذن. يمكنك التجربة مباشرة بالبطاقات الجاهزة أو برفع صورة.'
                        : 'Camera permission was denied or no camera device was found. Test with sample cards or image upload.'}
                </p>
              )}
            </div>

            {/* Quick Clickable Hardware Catalog Cards */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111927]">
              <h3 className="font-display text-sm font-bold text-[#142433] dark:text-white">
                {locale === 'ar'
                  ? 'اختر صنفاً من رفّ الخردوات لمسحه فوراً:'
                  : 'Pick a sample hardware SKU to scan instantly:'}
              </h3>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {HARDWARE_DEMO_CATALOG.map((item) => {
                  const isSelected = item.id === activeSampleItem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => triggerScanPreview(item)}
                      className={`flex flex-col rounded-xl border p-3 text-start transition-colors ${
                        isSelected
                          ? 'border-[#2E9E5B] bg-[#2E9E5B]/5 dark:border-[#82C341] dark:bg-[#82C341]/10'
                          : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                      }`}
                    >
                      <span className="text-xs font-bold text-[#142433] dark:text-white">
                        {item.name[locale]}
                      </span>
                      <span
                        dir="ltr"
                        className="mt-1 font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400"
                      >
                        {item.barcode} · ${item.retailPriceUsd.toFixed(2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 2: Instant Inventory Lookup Result + Dual-Currency Control */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111927] lg:col-span-6">
            <div>
              {/* Manual Search & Active Exchange Rate Controls */}
              <div className="grid grid-cols-1 gap-4 border-b border-slate-200 pb-5 sm:grid-cols-12 dark:border-slate-800">
                <div className="sm:col-span-8">
                  <label
                    htmlFor="scanner-manual-input"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {locale === 'ar'
                      ? 'الإدخال اليدوي أو البحث بالباركود / اسم المادة'
                      : 'Manual barcode / SKU or item search'}
                  </label>
                  <div className="relative mt-1.5 flex items-center gap-2">
                    <div className="relative w-full">
                      <Search
                        className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                      <input
                        id="scanner-manual-input"
                        type="text"
                        value={queryInput}
                        onChange={(e) => {
                          setQueryInput(e.target.value);
                          setDecodeErrorKey(null);
                        }}
                        placeholder={
                          locale === 'ar'
                            ? 'مثال: 6291000010014 أو مفك'
                            : 'e.g. 6291000010014 or Screwdriver'
                        }
                        className="h-11 w-full rounded-xl border border-slate-300 bg-[#F3F6F5] pe-3 ps-9 text-sm text-[#142433] placeholder:text-slate-400 focus:border-[#2E9E5B] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setQueryInput('');
                        setDecodeFeedback(null);
                        setDecodeErrorKey(null);
                      }}
                      aria-label={
                        locale === 'ar' ? 'مسح حقل البحث' : 'Clear search input'
                      }
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-300 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="scanner-exchange-rate"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {locale === 'ar' ? 'سعر الصرف (ل.س/$)' : 'Rate (SYP/$)'}
                  </label>
                  <input
                    id="scanner-exchange-rate"
                    type="number"
                    min={1000}
                    step={500}
                    value={exchangeRate}
                    onChange={(e) =>
                      setExchangeRate(Math.max(1, Number(e.target.value) || 0))
                    }
                    dir="ltr"
                    className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-[#F3F6F5] px-3 font-mono text-sm font-semibold text-[#142433] tabular-nums focus:border-[#2E9E5B] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white"
                  />
                </div>
              </div>

              {/* Lookup Result Display */}
              <div aria-live="polite" className="mt-6">
                {matchedItem && matchedStatus ? (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {matchedItem.category[locale]} ·{' '}
                          <span dir="ltr" className="font-mono">
                            {matchedItem.barcode}
                          </span>
                        </p>
                        <h3 className="font-display mt-1 text-xl font-bold text-[#142433] dark:text-white">
                          {matchedItem.name[locale]}
                        </h3>
                      </div>

                      {/* Accessible Status (Text + Icon, never hue alone) */}
                      <div className="flex items-center gap-1.5 text-xs font-semibold">
                        {matchedStatus === 'AVAILABLE' && (
                          <span className="inline-flex items-center gap-1.5 text-[#2E9E5B] dark:text-[#82C341]">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {locale === 'ar' ? 'متوفر بالمخزون' : 'In Stock'}
                            </span>
                          </span>
                        )}
                        {matchedStatus === 'LOW_STOCK' && (
                          <span className="inline-flex items-center gap-1.5 text-[#B45309] dark:text-[#D4AF37]">
                            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {locale === 'ar'
                                ? 'مخزون منخفض (قرب الحد)'
                                : 'Low Stock Alert'}
                            </span>
                          </span>
                        )}
                        {matchedStatus === 'OUT_OF_STOCK' && (
                          <span className="inline-flex items-center gap-1.5 text-red-600 dark:text-red-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {locale === 'ar' ? 'نفد المخزون' : 'Out of Stock'}
                            </span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Inventory Metrics */}
                    <dl className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-[#F3F6F5]/80 p-4 text-xs sm:grid-cols-3 dark:border-slate-800 dark:bg-[#0B1120]">
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400">
                          {locale === 'ar' ? 'سعر المفرق' : 'Retail Price'}
                        </dt>
                        <dd className="mt-1 font-mono text-sm font-bold text-[#1A334D] tabular-nums dark:text-white">
                          <span dir="ltr" className="inline-block">
                            ${matchedItem.retailPriceUsd.toFixed(2)}
                          </span>
                        </dd>
                        <dd className="font-mono text-[11px] text-slate-600 tabular-nums dark:text-slate-300">
                          {convertUsdToSyp(
                            matchedItem.retailPriceUsd,
                            exchangeRate,
                          ).toLocaleString('en-US')}{' '}
                          {locale === 'ar' ? 'ل.س' : 'SYP'}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-slate-500 dark:text-slate-400">
                          {locale === 'ar' ? 'سعر الجملة' : 'Wholesale Price'}
                        </dt>
                        <dd className="mt-1 font-mono text-sm font-bold text-[#1A334D] tabular-nums dark:text-white">
                          <span dir="ltr" className="inline-block">
                            ${matchedItem.wholesalePriceUsd.toFixed(2)}
                          </span>
                        </dd>
                        <dd className="font-mono text-[11px] text-slate-600 tabular-nums dark:text-slate-300">
                          {convertUsdToSyp(
                            matchedItem.wholesalePriceUsd,
                            exchangeRate,
                          ).toLocaleString('en-US')}{' '}
                          {locale === 'ar' ? 'ل.س' : 'SYP'}
                        </dd>
                      </div>

                      <div className="col-span-2 sm:col-span-1">
                        <dt className="text-slate-500 dark:text-slate-400">
                          {locale === 'ar' ? 'الرصيد المتوفر' : 'Stock On Hand'}
                        </dt>
                        <dd className="mt-1 font-mono text-sm font-bold text-[#142433] tabular-nums dark:text-white">
                          {matchedItem.quantity} {matchedItem.retailUnit[locale]}
                        </dd>
                        <dd className="text-[11px] text-slate-500 dark:text-slate-400">
                          {locale === 'ar'
                            ? `1 ${matchedItem.wholesaleUnit.ar} = ${matchedItem.unitsPerWholesale} ${matchedItem.retailUnit.ar}`
                            : `1 ${matchedItem.wholesaleUnit.en} = ${matchedItem.unitsPerWholesale} ${matchedItem.retailUnit.en}`}
                        </dd>
                      </div>
                    </dl>

                    {/* Margin & Alert Threshold Breakdown (from DomainModels.kt) */}
                    <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 p-4 text-xs sm:grid-cols-2 dark:border-slate-800">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500 dark:text-slate-400">
                          {locale === 'ar'
                            ? 'تكلفة الشراء المرجحة (WAC):'
                            : 'Weighted Cost (WAC):'}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono font-semibold text-[#142433] tabular-nums dark:text-white"
                        >
                          ${matchedItem.costUsd.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500 dark:text-slate-400">
                          {locale === 'ar'
                            ? 'هامش المفرق المتوقع:'
                            : 'Est. Retail Margin:'}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono font-semibold text-[#2E9E5B] tabular-nums dark:text-[#82C341]"
                        >
                          +$
                          {(
                            matchedItem.retailPriceUsd - matchedItem.costUsd
                          ).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 sm:col-span-2">
                        <span className="text-slate-500 dark:text-slate-400">
                          {locale === 'ar'
                            ? 'حد تنبيه المخزون المنخفض (minAlertQuantity):'
                            : 'Low-stock alert threshold:'}
                        </span>
                        <span className="font-mono font-semibold text-[#142433] tabular-nums dark:text-white">
                          {matchedItem.minAlertQuantity}{' '}
                          {matchedItem.retailUnit[locale]}
                        </span>
                      </div>
                    </div>

                    {totalDemoCartItems > 0 && (
                      <div className="rounded-xl border border-slate-200 bg-[#F3F6F5]/60 p-3.5 text-xs dark:border-slate-800 dark:bg-[#0B1120]">
                        <p className="font-semibold text-[#142433] dark:text-white">
                          {locale === 'ar'
                            ? 'ملخص الأصناف الممسوحة في السلة التجريبية:'
                            : 'Scanned items in demo queue:'}
                        </p>
                        <ul className="mt-2 space-y-1 text-slate-600 dark:text-slate-300">
                          {Object.entries(demoCartCounts).map(([id, qty]) => {
                            const entry = HARDWARE_DEMO_CATALOG.find(
                              (c) => c.id === id,
                            );
                            if (!entry) return null;
                            return (
                              <li
                                key={id}
                                className="flex items-center justify-between gap-2"
                              >
                                <span>{entry.name[locale]}</span>
                                <span
                                  dir="ltr"
                                  className="font-mono font-semibold tabular-nums"
                                >
                                  x{qty} · ${(entry.retailPriceUsd * qty).toFixed(2)}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}

                    {lookupResult.suggestions.length > 1 && (
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        <span>
                          {locale === 'ar'
                            ? 'نتائج مشابهة: '
                            : 'Other matches: '}
                        </span>
                        {lookupResult.suggestions.slice(1).map((alt, i) => (
                          <button
                            key={alt.id}
                            type="button"
                            onClick={() => triggerScanPreview(alt)}
                            className="me-2 font-medium text-[#1A334D] underline dark:text-[#82C341]"
                          >
                            {i > 0 ? '· ' : ''}
                            {alt.name[locale]}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="rounded-xl border border-slate-200 bg-[#F3F6F5]/70 p-6 text-center dark:border-slate-800 dark:bg-[#0B1120]">
                    <PackageCheck
                      className="mx-auto h-8 w-8 text-slate-400"
                      aria-hidden="true"
                    />
                    <p className="mt-3 text-sm font-semibold text-[#142433] dark:text-white">
                      {locale === 'ar'
                        ? 'لم يتم العثور على صنف مطابق في المخزون التجريبي'
                        : 'No matching SKU found in the demo catalog'}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {locale === 'ar'
                        ? 'اختر أحد الأصناف الجاهزة أو أدخل باركود مثل 6291000010014.'
                        : 'Select a sample hardware card or type 6291000010014 to test lookup.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => triggerScanPreview(HARDWARE_DEMO_CATALOG[0])}
                      className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#1A334D] hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                    >
                      {locale === 'ar'
                        ? 'استعادة الصنف الافتراضي'
                        : 'Load Default Sample SKU'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Simulated POS Queue Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <ShoppingCart
                  className="h-4 w-4 text-[#2E9E5B]"
                  aria-hidden="true"
                />
                <span>
                  {locale === 'ar'
                    ? 'عناصر السلة التجريبية:'
                    : 'Demo scan queue:'}{' '}
                  <strong className="font-mono tabular-nums">
                    {totalDemoCartItems}
                  </strong>
                </span>
              </div>

              {matchedItem && (
                <button
                  type="button"
                  disabled={matchedStatus === 'OUT_OF_STOCK'}
                  onClick={() => handleAddSampleToDemoSale(matchedItem.id)}
                  className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    matchedStatus === 'OUT_OF_STOCK'
                      ? 'cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-600'
                      : 'bg-[#1A334D] text-white hover:bg-[#244465] dark:bg-[#2E9E5B] dark:hover:bg-[#25844b]'
                  }`}
                >
                  <span>
                    {matchedStatus === 'OUT_OF_STOCK'
                      ? locale === 'ar'
                        ? 'نفدت الكمية'
                        : 'Out of Stock'
                      : locale === 'ar'
                        ? 'إضافة لسلة البيع التجريبية'
                        : 'Add to Demo POS Cart'}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
