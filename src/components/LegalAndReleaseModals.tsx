import React, { useEffect } from 'react';
import { ArrowDownToLine, Smartphone, X } from 'lucide-react';
import { APP_RELEASE } from '../config/appRelease';
import { SITE_COPY } from '../data/landingContent';
import type { Locale } from '../utils/landingHelpers';

export type ActiveModalType = 'privacy' | 'terms' | 'install' | null;

interface LegalAndReleaseModalsProps {
  activeModal: ActiveModalType;
  locale: Locale;
  onClose: () => void;
}

export const LegalAndReleaseModals: React.FC<LegalAndReleaseModalsProps> = ({
  activeModal,
  locale,
  onClose,
}) => {
  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) {
    return null;
  }

  const title =
    activeModal === 'privacy'
      ? SITE_COPY.legal.privacyTitle[locale]
      : activeModal === 'terms'
        ? SITE_COPY.legal.termsTitle[locale]
        : SITE_COPY.legal.installGuideTitle[locale];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="mamo-modal-title"
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-[#111927] dark:text-slate-100 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <h2 id="mamo-modal-title" className="font-display text-xl font-bold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === 'ar' ? 'إغلاق النافذة' : 'Close modal'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E9E5B] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {activeModal === 'privacy' && (
          <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <p>
              {locale === 'ar'
                ? 'صُمّم تطبيق خردوات المامو (MAMO Accounting) بمعمارية محلية كاملة (Offline-First) لحفظ خصوصية البيانات المحاسبية لمتجرك.'
                : 'MAMO Accounting is built Offline-First so your retail accounting ledger remains strictly under your control.'}
            </p>
            <ul className="list-disc space-y-2 ps-5">
              <li>
                {locale === 'ar'
                  ? 'التخزين المحلي المشفّر: تُخزَّن المنتجات، الفواتير، المبيعات، الديون، والمصاريف داخل قاعدة SQLite مشفّرة بـ SQLCipher على جهازك فقط.'
                  : 'Local Encrypted Storage: Products, invoices, cashbox flows, receivables, and expenses are stored inside a local SQLCipher-encrypted database on your device.'}
              </li>
              <li>
                {locale === 'ar'
                  ? 'المسح الضوئي (OCR) دون اتصال: قراءة الفواتير والمستندات عبر Tesseract تتم كلياً داخل الجهاز دون إرسال دفاترك لأي خادم خارجي.'
                  : 'On-Device OCR Processing: Tesseract receipt scanning and document parsing run entirely offline without sending store data to external servers.'}
              </li>
              <li>
                {locale === 'ar'
                  ? 'النسخ الاحتياطي الاختياري عبر Google Drive: لا يتصل التطبيق بـ Google Drive إلا إذا قمت يدوياً بتسجيل الدخول وتفعيل النسخ الاحتياطي لحفظ نسخة مشفرة على حسابك الشخصي.'
                  : 'Optional Google Drive Sync: Drive integration runs only when you explicitly sign in and trigger backup or restore to your own Google account.'}
              </li>
            </ul>
            <p className="border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {locale === 'ar'
                ? `${APP_RELEASE.storeNameAr} — ${APP_RELEASE.storeAddressAr}`
                : `${APP_RELEASE.storeNameEn} — ${APP_RELEASE.storeAddressEn}`}
            </p>
          </div>
        )}

        {activeModal === 'terms' && (
          <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <p>
              {locale === 'ar'
                ? 'باستخدامك لتطبيق خردوات المامو أو تحميل ملف التثبيت (APK)، فإنك توافق على الشروط الأساسية التالية:'
                : 'By installing or using the MAMO Accounting Android APK, you agree to the following terms:'}
            </p>
            <ul className="list-disc space-y-2 ps-5">
              <li>
                {locale === 'ar'
                  ? 'مسؤولية النسخ الاحتياطي: نظراً لعمل التطبيق دون خوادم سحابية إجبارية، يتحمل مدير المتجر مسؤولية حفظ نسخ احتياطية دورية (عبر SAF أو JSON أو Google Drive).'
                  : 'Backup Responsibility: Because MAMO stores your financial ledger locally offline, store operators are responsible for maintaining regular local or Drive backups.'}
              </li>
              <li>
                {locale === 'ar'
                  ? 'التحقق المحاسبي: يوفر التطبيق محركات حساب الربح النقدي والتكلفة المرجحة وتثبيت سعر الصرف كأداة إدارة تشغيلية، ويُنصح بالمراجعة الدورية لإعدادات الضرائب أو العملات.'
                  : 'Accounting Verification: Cash-basis profit, WAC costing, and exchange-rate locking act as operational bookkeeping engines; verify fiscal configurations before formal filings.'}
              </li>
              <li>
                {locale === 'ar'
                  ? 'مصدر الحزمة: تُوزَّع الحزمة الرسمية MAMO-Accounting.apk مباشرة من هذا الموقع الرسمي لمتجر خردوات المامو.'
                  : 'Official Distribution: Only install the official MAMO-Accounting.apk package downloaded directly from this site.'}
              </li>
            </ul>
          </div>
        )}

        {activeModal === 'install' && (
          <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-2 flex items-center gap-2 font-semibold text-[#1A334D] dark:text-[#D4AF37]">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === 'ar'
                    ? 'معلومات ملف التثبيت المباشر'
                    : 'Direct Installer Package Info'}
                </span>
              </div>
              <dl className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">
                    {locale === 'ar' ? 'اسم الملف' : 'File Name'}
                  </dt>
                  <dd className="font-mono font-medium">
                    {APP_RELEASE.fileName}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">
                    {locale === 'ar' ? 'الإصدار والحجم' : 'Version & Size'}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums">
                    v{APP_RELEASE.versionName} · {APP_RELEASE.apkSizeLabel}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-slate-500 dark:text-slate-400">
                    {locale === 'ar' ? 'نظام أندرويد المدعوم' : 'Supported Android'}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums">
                    {APP_RELEASE.minAndroidVersion} · API {APP_RELEASE.minSdk}–
                    {APP_RELEASE.targetSdk}
                  </dd>
                </div>
              </dl>
            </div>

            <ol className="list-decimal space-y-2 ps-5">
              <li>
                {locale === 'ar'
                  ? 'اضغط زر "تحميل MAMO-Accounting.apk" ليبدأ تنزيل الحزمة مباشرة على جهازك.'
                  : 'Tap "Download MAMO-Accounting.apk" to download the Android installer directly to your phone.'}
              </li>
              <li>
                {locale === 'ar'
                  ? 'عند فتح الملف لأول مرة على أندرويد، فعّل خيار السماح بالتثبيت من هذا المصدر (المتصفح أو مدير الملفات).'
                  : 'When prompted by Android, allow installation from this source in your browser or file manager settings.'}
              </li>
              <li>
                {locale === 'ar'
                  ? 'أكمل التثبيت ثم افتح تطبيق خردوات المامو وأنشئ رمز الحماية PIN الخاص بمتجرك.'
                  : 'Complete the installation, launch MAMO Accounting, and create your store PIN lock.'}
              </li>
            </ol>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={APP_RELEASE.downloadUrl}
                download="MAMO-Accounting.apk"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2E9E5B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#25844b] whitespace-nowrap shrink-0"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === 'ar'
                    ? 'تحميل MAMO-Accounting.apk مباشرة'
                    : 'Download MAMO-Accounting.apk'}
                </span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
