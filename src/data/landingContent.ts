
import type { Locale, ScreenshotOrigin } from '../utils/landingHelpers';

export interface ScreenshotItem {
  id: string;
  imageSrc: string;
  origin: ScreenshotOrigin;
  screenCode: string;
  aspectHint: 'portrait' | 'document';
  title: Record<Locale, string>;
  originLabel: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

export interface FeatureItem {
  number: string;
  span: 'wide' | 'standard';
  iconKey:
    | 'currency'
    | 'profit'
    | 'pos'
    | 'print'
    | 'security'
    | 'ocr'
    | 'roles'
    | 'excel';
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  verifiedModule: string;
}

export interface WorkflowStep {
  stepNumber: string;
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
  screenId: string;
}

export interface FaqEntry {
  id: string;
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

export interface RemainingScreenEntry {
  screenName: string;
  label: Record<Locale, string>;
}

// مسارات متوافقة مع GitHub Pages والاستضافة المحلية
const asset = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const SCREENSHOT_GALLERY: ScreenshotItem[] = [
  {
    id: 'dashboard-dark',
    imageSrc: asset('assets/screenshots/01-dashboard-dark.jpg'),
    origin: 'device',
    screenCode: 'DashboardScreen.kt',
    aspectHint: 'portrait',
    title: {
      ar: 'الشاشة الرئيسية — ملخص اليوم (لقطة حقيقية)',
      en: 'Dashboard Screen — Daily Executive Summary (Real Capture)',
    },
    originLabel: {
      ar: 'لقطة جهاز أندرويد فعلية',
      en: 'Genuine Android Device Capture',
    },
    description: {
      ar: 'شاشة الدخول اليومية داخل التطبيق بالوضع الداكن التنفيذي: تعرض صافي مبيعات اليوم بالليرة السورية، اختصارات البيع والشراء وإضافة صنف والجرد، وتنبيهات أمان المخزون.',
      en: 'The live dark-mode home dashboard inside the Android app: shows daily net sales in SYP, instant shortcuts for New Sale, Purchase, Add Item, and Stocktake, plus inventory safety banners.',
    },
    highlights: {
      ar: [
        'ملخص المبيعات وعدد فواتير اليوم',
        'أزرار إجراءات سريعة بألوان مميزة',
        'شريط تنقل سفلي: الرئيسية · الفواتير · المخزون · الحسابات',
      ],
      en: [
        'Daily net sales and invoice counter',
        'High-contrast quick action buttons',
        'Bottom tabs: Home · Invoices · Inventory · Accounts',
      ],
    },
  },
  {
    id: 'quick-sale-dialog',
    imageSrc: asset('assets/screenshots/03-quick-sale-dialog.jpg'),
    origin: 'device',
    screenCode: 'QuickSaleDialog.kt',
    aspectHint: 'portrait',
    title: {
      ar: 'نافذة تسجيل المبيع المباشر (لقطة حقيقية)',
      en: 'Quick Direct Sale Dialog (Real Capture)',
    },
    originLabel: {
      ar: 'لقطة جهاز أندرويد فعلية',
      en: 'Genuine Android Device Capture',
    },
    description: {
      ar: 'لقطة جهاز حقيقية لنافذة البيع المباشر مع زر التحويل للسلة الكاملة، أيقونة مسح الباركود بالكاميرا، وزر إتمام وعرض الفاتورة أو توليد ملف PDF مباشرة.',
      en: 'Genuine device capture of Quick Sale modal featuring camera barcode scan, switch to full POS cart, instant PDF export, and one-tap invoice completion.',
    },
    highlights: {
      ar: [
        'دعم البحث بالاسم أو الباركود',
        'تحويل فوري إلى السلة الكاملة',
        'إصدار وعرض PDF من نفس النافذة',
      ],
      en: [
        'Search by item name or barcode scan',
        'One-tap transition to full POS cart',
        'Immediate PDF invoice preview option',
      ],
    },
  },
  {
    id: 'official-invoice-template',
    imageSrc: asset('assets/screenshots/07-official-invoice-template.png'),
    origin: 'concept',
    screenCode: 'MamoInvoiceArtRenderer.kt',
    aspectHint: 'document',
    title: {
      ar: 'القالب المرسوم الرسمي لفاتورة المامو',
      en: 'Official MAMO Rendered Invoice Artwork Template',
    },
    originLabel: {
      ar: 'قالب الفاتورة الرسمي داخل التطبيق',
      en: 'Built-in Official Invoice Artwork',
    },
    description: {
      ar: 'القالب المعتمد داخل التطبيق لتصدير الفواتير الرسمية ومشاركتها أو طباعتها بدقة عالية مع بيانات المشتري، جدول المواد، الخصومات، وصافي المبلغ كتابةً.',
      en: 'The high-resolution built-in invoice artwork used by MAMO to render crisp Arabic sales invoices with buyer info, line items, discounts, Tafqeet, and verified stamps.',
    },
    highlights: {
      ar: [
        'ترويسة متجر خردوات المامو — حلب، الميسر',
        'جدول تفصيلي بالوحدة والكمية والخصم',
        'تحديد نوع الفاتورة (نقدية / آجلة) والعملة',
      ],
      en: [
        'Store header for Aleppo Al-Myassar branch',
        'Structured unit, quantity, discount, and total rows',
        'Cash vs. credit & SYP vs. USD checkboxes',
      ],
    },
  },
  {
    id: 'dashboard-light-concept',
    imageSrc: asset('assets/screenshots/04-dashboard-light-concept.jpg'),
    origin: 'concept',
    screenCode: 'Dashboard Light Concept',
    aspectHint: 'portrait',
    title: {
      ar: 'تصور التصميم النهاري للوحة الرئيسية',
      en: 'Light Mode Dashboard UI Design Concept',
    },
    originLabel: {
      ar: 'تصميم واجهة مرجعي (Concept)',
      en: 'UI Design Reference Concept',
    },
    description: {
      ar: 'تصور الواجهة النهارية المعتمدة في نظام الألوان (#F3F6F5 مع الكحلي #1A334D والأخضر الزمردي #2E9E5B) وتنبيهات انخفاض المخزون.',
      en: 'Light theme design reference establishing MAMO surface contrast (#F3F6F5 canvas, #1A334D navy, #2E9E5B emerald) and low-stock warning pills.',
    },
    highlights: {
      ar: [
        'لوحة ألوان نهارية عالية الوضوح تحت إضاءة المتجر',
        'تمييز أصناف المخزون المنخفض تلقائياً',
        'متاح كنسخة تصميم مرجعية ضمن حزمة الموارد',
      ],
      en: [
        'High-visibility daylight palette for retail counters',
        'Automatic low-stock item highlight',
        'Bundled as visual UI design reference',
      ],
    },
  },
  {
    id: 'login-screen-concept',
    imageSrc: asset('assets/screenshots/05-login-screen-concept.jpg'),
    origin: 'concept',
    screenCode: 'AuthAndSplashScreens.kt',
    aspectHint: 'portrait',
    title: {
      ar: 'تصور واجهة الدخول والترحيب',
      en: 'Login & Store Welcome UI Concept',
    },
    originLabel: {
      ar: 'تصميم واجهة مرجعي (Concept)',
      en: 'UI Design Reference Concept',
    },
    description: {
      ar: 'تصور شاشة تسجيل الدخول بملف مصور لورشة الخردوات مع خيارات الدخول بكلمة المرور أو Google للوصول لحسابات المستخدم والنسخ السحابي الاختياري.',
      en: 'Workshop-themed sign-in design reference supporting local PIN/password credentials and optional Google sign-in for Drive backup access.',
    },
    highlights: {
      ar: [
        'واجهة ترحيب مخصصة لمتاجر العدد واللوازم',
        'دعم ربط حساب Google اختيارياً للنسخ الاحتياطي',
        'محمي على الجهاز بقفل PIN والبصمة الحيوية',
      ],
      en: [
        'Hardware workshop header identity',
        'Optional Google account binding for Drive backups',
        'Device-level PIN & biometric protection',
      ],
    },
  },
  {
    id: 'splash-screen-art',
    imageSrc: asset('assets/screenshots/06-splash-screen-art.jpg'),
    origin: 'concept',
    screenCode: 'MamoGlassSplashAndLogin.kt',
    aspectHint: 'portrait',
    title: {
      ar: 'العمل الفني لشاشة الإقلاع',
      en: 'Branded Splash Screen Workshop Artwork',
    },
    originLabel: {
      ar: 'أصل بصري داخل موارد التطبيق',
      en: 'Bundled App Visual Asset',
    },
    description: {
      ar: 'هوية الإقلاع البصرية المستوحاة من أدوات الخردوات والمحاسبة الدقيقة، والمستخدمة كخلفية ترحيبية داخل التطبيق.',
      en: 'Branded splash illustration combining precision hand-tools with MAMO store identity, bundled in the Android drawable resources.',
    },
    highlights: {
      ar: [
        'هوية متسقة مع أيقونة التطبيق الرسمية',
        'مضمّنة داخل app/src/main/res/drawable',
        'خلفية شاشات الدخول والترحيب',
      ],
      en: [
        'Cohesive with official MAMO launcher badge',
        'Included in Android drawable resources',
        'Used on glass splash & authentication views',
      ],
    },
  },
];

export const REMAINING_UNCAPTURED_SCREENS: RemainingScreenEntry[] = [
  {
    screenName: 'PosScreen.kt',
    label: {
      ar: 'شاشة نقطة البيع الكاملة (السلة، الخصومات، اختيار العميل)',
      en: 'Full POS Cart Screen (discounts, customer selection, checkout)',
    },
  },
  {
    screenName: 'InventoryScreen.kt',
    label: {
      ar: 'شاشة إدارة المستودع والبحث والفرز وتعديل الأصناف',
      en: 'Inventory & Stocktake Screen (search, filtering, item editor)',
    },
  },
  {
    screenName: 'InvoicesScreen.kt',
    label: {
      ar: 'أرشيف فواتير المبيعات والمشتريات والمرتجعات',
      en: 'Sales, Purchases & Returns Archive Screen',
    },
  },
  {
    screenName: 'ComprehensiveReportsScreen.kt',
    label: {
      ar: 'التقارير المالية الشاملة (11 تبويباً و14 مؤشر أداء)',
      en: 'Comprehensive Financial Reports (11 tabs & 14 KPIs)',
    },
  },
  {
    screenName: 'FinanceAndPartiesScreens.kt',
    label: {
      ar: 'إدارة الصندوق، المصاريف، العملاء والموردين وذمم الديون',
      en: 'Cashbox, Expenses, Customers, Suppliers & Debt Ledgers',
    },
  },
  {
    screenName: 'AdminAndSettingsScreens.kt',
    label: {
      ar: 'إعدادات المتجر وسعر الصرف وتخصيص ترويسة الفواتير والطابعة',
      en: 'Store Settings, Exchange Rate Controls & Printer Setup',
    },
  },
  {
    screenName: 'BackupAndRestoreScreen.kt',
    label: {
      ar: 'النسخ الاحتياطي المشفر، Google Drive، وتصدير JSON',
      en: 'Encrypted Backup, Google Drive Sync & JSON Restore',
    },
  },
  {
    screenName: 'BulkImportScreen.kt',
    label: {
      ar: 'الاستيراد والتصدير الجماعي عبر Excel وCSV',
      en: 'Bulk Catalog Import & Export via Excel / CSV',
    },
  },
];

export const VERIFIED_FEATURES: FeatureItem[] = [
  {
    number: '01',
    span: 'wide',
    iconKey: 'currency',
    title: {
      ar: 'محاسبة بعملتين (USD ⇄ SYP) وتجميد سعر الصرف التاريخي',
      en: 'Dual-Currency Accounting (USD ⇄ SYP) with Historical Rate Lock',
    },
    summary: {
      ar: 'سجّل المشتريات والمبيعات بالدولار أو الليرة السورية مع حفظ سعر الصرف لحظة كل فاتورة لمنع تشوّه حسابات الديون والأرباح السابقة عند تغيّر السوق.',
      en: 'Record purchases and invoices in USD or SYP while freezing the exact exchange rate at transaction time so past debts and profit margins never distort when market rates move.',
    },
    verifiedModule: 'CurrencyAndProfitEngine.kt',
  },
  {
    number: '02',
    span: 'standard',
    iconKey: 'profit',
    title: {
      ar: 'صافي الربح النقدي والتكلفة المرجحة (WAC)',
      en: 'Cash-Basis Profit & Weighted Average Cost (WAC)',
    },
    summary: {
      ar: '11 تبويباً للتقارير المالية الشاملة و14 مؤشراً لمتابعة التحصيل الفعلي، التدفقات النقدية، الذمم، وقيمة رأس المال.',
      en: '11 comprehensive financial report tabs and 14 executive KPIs tracking real cash profit, receivables, expenses, and inventory valuation.',
    },
    verifiedModule: 'CashBasisProfitEngine.kt · ComprehensiveFinancialEngine.kt',
  },
  {
    number: '03',
    span: 'standard',
    iconKey: 'pos',
    title: {
      ar: 'نقطة بيع سريعة وماسح باركود بالكاميرا (ML Kit)',
      en: 'Fast POS Checkout & Camera Barcode Scanner (ML Kit)',
    },
    summary: {
      ar: 'سجّل البيع المباشر أو استخدم السلة الكاملة مع مسح الباركود الفوري بالكاميرا، دعم الفواتير النقدية والآجلة، وإدارة المرتجعات.',
      en: 'Switch between one-tap Quick Sale and full POS cart with instant camera barcode scanning, cash or credit billing, and sales/purchase returns.',
    },
    verifiedModule: 'PosScreen.kt · QuickSaleDialog.kt · BarcodeScannerDialog.kt',
  },
  {
    number: '04',
    span: 'wide',
    iconKey: 'print',
    title: {
      ar: 'طباعة حرارية Bluetooth/Wi-Fi وفواتير PDF عربية مرسومة',
      en: '58/80mm Thermal Printing & Official Arabic PDF Invoices',
    },
    summary: {
      ar: 'أصدر فواتير A4 عالية الوضوح مع التفقيط العربي التلقائي والختم، أو اطبع إيصالات 58mm و80mm مباشرة على طابعات ESC/POS.',
      en: 'Generate formal Arabic A4 PDF invoices complete with number-to-words Tafqeet and stamps, or print 58mm/80mm receipts via Bluetooth and Wi-Fi ESC/POS.',
    },
    verifiedModule: 'PdfInvoiceGenerator.kt · EscPosPrinterManager.kt · ArabicNumberToWords.kt',
  },
  {
    number: '05',
    span: 'standard',
    iconKey: 'security',
    title: {
      ar: 'يعمل 100% دون إنترنت مع تشفير SQLCipher',
      en: '100% Offline-First Database Encrypted with SQLCipher',
    },
    summary: {
      ar: 'بيانات متجرك تبقى مشفّرة محلياً على هاتفك بقاعدة Room + SQLCipher مع خيار النسخ لـ Google Drive أو مجلد الهاتف أو JSON.',
      en: 'Store records remain encrypted locally on your Android device via Room + SQLCipher, with optional backup to Google Drive, device storage (SAF), or JSON.',
    },
    verifiedModule: 'MamoDatabase.kt · BackupManager.kt · GoogleDriveBackupClient.kt',
  },
  {
    number: '06',
    span: 'standard',
    iconKey: 'ocr',
    title: {
      ar: 'قراءة الفواتير ضوئياً (OCR) دون اتصال بالإنترنت',
      en: 'Offline Receipt & Invoice OCR Scanning',
    },
    summary: {
      ar: 'مسح ضوئي للفواتير والمستندات العربية والإنجليزية مباشرة على الجهاز عبر محرك Tesseract لاستخراج الأصناف والأسعار بسرعة دون إرسال بياناتك للخارج.',
      en: 'Scan Arabic and English paper invoices directly on your Android device via Tesseract OCR to extract line items and totals locally without external servers.',
    },
    verifiedModule: 'OfflineOcrEngine.kt · OcrDocumentParser.kt · OfflineOcrScannerDialog.kt',
  },
  {
    number: '07',
    span: 'standard',
    iconKey: 'roles',
    title: {
      ar: 'صلاحيات الموظفين والحماية بالبصمة ورمز PIN',
      en: 'Worker Role Permissions, Biometric & PIN Lock',
    },
    summary: {
      ar: 'افصل صلاحيات المالك عن حسابات الموظفين، واحمِ الوصول إلى التقارير الحساسة والنسخ الاحتياطي برمز PIN والبصمة الحيوية.',
      en: 'Separate store owner controls from staff permissions and safeguard sensitive reports or exports using encrypted PINs and Android Biometric auth.',
    },
    verifiedModule: 'AuthRepository.kt · PinAndCryptoUtils.kt',
  },
  {
    number: '08',
    span: 'standard',
    iconKey: 'excel',
    title: {
      ar: 'استيراد قوائم Excel/CSV وجرد المخزون الفوري',
      en: 'Bulk Excel/CSV Catalog Import & Stocktake Audits',
    },
    summary: {
      ar: 'ارفع قوائم المواد والأسعار دفعة واحدة من Excel أو CSV، ودمج الأصناف المكررة وتابع تنبيهات انخفاض الكمية.',
      en: 'Bulk-import product lists from Excel or CSV spreadsheets, merge duplicate SKUs, run warehouse stocktakes, and monitor low-stock alerts.',
    },
    verifiedModule: 'BulkImportScreen.kt · SpreadsheetEngine.kt · MergeProductsDialog.kt',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: '01',
    title: {
      ar: 'ثبّت التطبيق واضبط سعر الصرف وصلاحيات المتجر',
      en: 'Install APK, Lock Exchange Rate & Store Identity',
    },
    detail: {
      ar: 'أنشئ رمز الأمان المحلي (PIN)، أدخل بيانات متجرك وترويسة الفواتير، وحدد سعر الصرف الافتتاحي بين الدولار والليرة.',
      en: 'Set your local PIN/biometric lock, customize store header details for printed invoices, and enter your active USD/SYP exchange rate.',
    },
    screenId: 'login-screen-concept',
  },
  {
    stepNumber: '02',
    title: {
      ar: 'أضف أصناف الخردوات يدوياً أو استوردها من Excel',
      en: 'Build Your Catalog Manually or via Excel Import',
    },
    detail: {
      ar: 'أدخل الأصناف بأسعار التكلفة والبيع والباركود، أو استورد جدول المخزون بالكامل دفعة واحدة عبر شاشة الاستيراد الجماعي.',
      en: 'Add tools, fasteners, and electrical items with cost, unit, and barcode—or bulk-import an entire spreadsheet in seconds.',
    },
    screenId: 'dashboard-dark',
  },
  {
    stepNumber: '03',
    title: {
      ar: 'سجّل المبيعات المباشرة واطبع الفاتورة فوراً',
      en: 'Complete Quick Sales & Print Arabic Receipts',
    },
    detail: {
      ar: 'اختر المبيع المباشر أو السلة الكاملة مع مسح الباركود، ثم صدّر الفاتورة الرسمية PDF أو اطبعها حرارياً 58/80mm.',
      en: 'Scan barcodes inside Quick Sale or POS Cart, settle cash or customer credit, and immediately share a PDF invoice or print ESC/POS.',
    },
    screenId: 'quick-sale-dialog',
  },
  {
    stepNumber: '04',
    title: {
      ar: 'راقب الربح النقدي وانسخ قاعدة البيانات احتياطياً',
      en: 'Review Real Cash Profit & Encrypted Backups',
    },
    detail: {
      ar: 'راجع صافي الربح الحقيقي، الذمم المتبقية، وحركة الصندوق في التقارير الشاملة، مع حفظ نسخة احتياطية مشفّرة على الهاتف أو Drive.',
      en: 'Inspect actual collected cash profit, receivables, and expense categories across 11 report tabs while keeping encrypted backups on device or Drive.',
    },
    screenId: 'official-invoice-template',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'offline',
    question: {
      ar: 'هل يعمل تطبيق خردوات المامو بدون اتصال بالإنترنت؟',
      en: 'Does MAMO Accounting work completely offline without internet?',
    },
    answer: {
      ar: 'نعم، التطبيق مصمم بمعمارية Offline-First. جميع عمليات البيع، الشراء، الفواتير، الجرد، والطباعة تعمل محلياً على هاتفك دون حاجة للإنترنت. يُطلب الاتصال فقط عند اختيار النسخ الاحتياطي عبر Google Drive.',
      en: 'Yes. MAMO is built Offline-First: POS sales, purchases, inventory, invoicing, OCR, and thermal printing run locally with zero internet dependency. Connectivity is only used if you opt into Google Drive backup.',
    },
  },
  {
    id: 'currencies',
    question: {
      ar: 'كيف يتعامل التطبيق مع تغيّر سعر صرف الدولار والليرة السورية؟',
      en: 'How does the app handle USD and SYP exchange rate fluctuations?',
    },
    answer: {
      ar: 'يحفظ التطبيق سعر الصرف التاريخي داخل سجل كل فاتورة ومستند عند إنشائه. بهذه الطريقة، إذا تغيّر سعر الصرف لاحقاً لا تتبدل أرصدة الذمم التاريخية أو أرباح الفترات السابقة بشكل خاطئ.',
      en: 'Each invoice and ledger entry snapshots the exchange rate active at creation time. Changing today’s exchange rate never retroactively corrupts past debt balances or historical profit calculations.',
    },
  },
  {
    id: 'play-store',
    question: {
      ar: 'لماذا يتم التحميل بصيغة APK مباشرة وليس من متجر Google Play؟',
      en: 'Why is MAMO distributed via direct APK rather than Google Play?',
    },
    answer: {
      ar: 'يتم توزيع التطبيق مباشرة بصيغة APK من خلال هذا الموقع الرسمي لتسهيل التثبيت الفوري وتلقي التحديثات بسرعة دون وسطاء. لا يتوفر التطبيق حالياً على متجر Google Play.',
      en: 'MAMO Accounting is distributed directly as a signed Android APK from this official page for instant installation and fast updates. It is not published on Google Play.',
    },
  },
  {
    id: 'printers',
    question: {
      ar: 'ما الطابعات المدعومة للطباعة الحرارية والفواتير الكبيرة؟',
      en: 'Which printers are supported for receipts and A4 invoices?',
    },
    answer: {
      ar: 'يدعم التطبيق الطباعة الحرارية المباشرة بمقاسي 58mm و80mm عبر البلوتوث أو الشبكة المحلية Wi-Fi (بروتوكول ESC/POS)، بالإضافة إلى طباعة فواتير A4 عبر نظام الطباعة المدمج في أندرويد أو تصديرها كملفات PDF.',
      en: 'MAMO supports 58mm and 80mm thermal printers over Bluetooth and Wi-Fi TCP using ESC/POS, alongside standard A4 Android print preview and sharable PDF invoices.',
    },
  },
  {
    id: 'security',
    question: {
      ar: 'هل بياناتي المحاسبية محمية إذا ضاع الهاتف أو استخدمه موظف؟',
      en: 'How is my store ledger protected against unauthorized access?',
    },
    answer: {
      ar: 'تعتمد قاعدة البيانات المحلية على تشفير SQLCipher، كما يوفر التطبيق قفلاً برمز PIN وبصمة الإصبع، مع نظام صلاحيات يفصل بين المالك والموظفين لمنع حذف السجلات أو الوصول للتقارير الحساسة.',
      en: 'Local storage is protected with SQLCipher database encryption, app-level PIN and Android Biometric locking, and role-based permissions separating owner controls from staff access.',
    },
  },
  {
    id: 'compatibility',
    question: {
      ar: 'ما الحد الأدنى لنظام أندرويد المطلوب لتشغيل التطبيق؟',
      en: 'What Android version is required to run the APK?',
    },
    answer: {
      ar: 'بحسب إعدادات البناء الرسمية في المشروع، يعمل التطبيق على هواتف أندرويد من الإصدار Android 7.0 (API 24) وما فوق، ومتوافق ومستهدف حتى Android 16 (API 36).',
      en: 'Per the official Android Gradle configuration, the app supports Android 7.0 (API 24) and newer devices up through Android 16 (API 36).',
    },
  },
];

export const SITE_COPY = {
  brandName: {
    ar: 'خردوات المامو',
    en: 'MAMO Accounting',
  },
  nav: {
    screenshots: { ar: 'شاشات التطبيق', en: 'Screenshots' },
    scannerDemo: { ar: 'تجربة الماسح', en: 'Scanner Demo' },
    features: { ar: 'المزايا', en: 'Features' },
    workflow: { ar: 'آلية العمل', en: 'How It Works' },
    faq: { ar: 'الأسئلة الشائعة', en: 'FAQ' },
  },
  topCta: {
    ar: 'تحميل APK',
    en: 'Download APK',
  },
  utility: {
    storeBadge: {
      ar: 'متجر خردوات المامو · حلب، الميسر · نظام أندرويد Offline-First',
      en: 'MAMO Hardware Store · Aleppo, Al-Myassar · Offline-First Android App',
    },
    langSwitchLabel: {
      ar: 'English',
      en: 'العربية',
    },
    darkLabel: {
      ar: 'الوضع الداكن',
      en: 'Dark',
    },
    lightLabel: {
      ar: 'الوضع النهاري',
      en: 'Light',
    },
  },
  hero: {
    headline: {
      ar: 'نظام محاسبة متاجر الخردوات والمستودعات بالكامل من هاتفك دون إنترنت',
      en: 'Offline-first hardware store accounting, POS & inventory built for Android',
    },
    description: {
      ar: 'أدِر مبيعاتك بالليرة السورية والدولار، احسب صافي الربح النقدي الحقيقي بالتكلفة المرجحة، واطبع فواتير عربية رسمية وإيصالات حرارية مباشرة من جوالك بقاعدة بيانات مشفّرة.',
      en: 'Run dual-currency SYP/USD billing with historical rate locking, weighted average cost inventory, cash-basis profit analytics, and Bluetooth thermal or A4 Arabic PDF invoicing—completely offline.',
    },
    primaryCta: {
      ar: 'تحميل التطبيق مباشر (APK)',
      en: 'Direct Download (APK)',
    },
    secondaryCta: {
      ar: 'استعراض شاشات التطبيق',
      en: 'Explore Real Screens',
    },
    specsLine: {
      ar: 'الإصدار 1.0 · حجم 138 MB · Android 7.0+ (API 24–36) · يعمل دون إنترنت',
      en: 'Version 1.0 · 138 MB APK · Android 7.0+ (API 24–36) · Offline-First',
    },
  },
  proofStrip: [
    {
      value: 'Android 7.0+',
      label: { ar: 'API 24 حتى API 36', en: 'Supports API 24 to 36' },
    },
    {
      value: '11 / 14',
      label: { ar: '11 تبويباً و14 مؤشراً مالياً', en: '11 Report Tabs · 14 KPIs' },
    },
    {
      value: 'SQLCipher',
      label: { ar: 'تشفير محلي دون إنترنت', en: 'Encrypted Offline Storage' },
    },
    {
      value: '58/80mm + A4',
      label: { ar: 'طباعة ESC/POS وفواتير PDF', en: 'ESC/POS Thermal & A4 PDF' },
    },
  ],
  sections: {
    screenshotsKicker: {
      ar: '01. استعراض الشاشات الفعلية للتطبيق',
      en: '01. Verified Application Screens & Visuals',
    },
    screenshotsTitle: {
      ar: 'شاشات حقيقية من داخل تطبيق أندرويد دون أي تزييف',
      en: 'Real device captures separated transparently from UI concepts',
    },
    screenshotsNote: {
      ar: 'نعرض هنا اللقطتين الملتقطتين فعلياً من الهاتف أثناء تشغيل التطبيق، مع فصلهما بوضوح عن قوالب الفواتير وتصاميم الواجهة المرجعية المضمّنة في الحزمة.',
      en: 'We show the 2 genuine Android device captures taken directly inside the running app, distinctly categorized from the official invoice template and reference UI concept artwork.',
    },
    filters: {
      all: { ar: 'الكل (6)', en: 'All (6)' },
      device: { ar: 'لقطات جهاز حقيقية (2)', en: 'Real Device Captures (2)' },
      concept: { ar: 'قوالب وتصاميم واجهة (4)', en: 'Templates & UI Concepts (4)' },
    },
    scannerKicker: {
      ar: '02. تجربة تفاعلية لمسح الباركود وQR',
      en: '02. Interactive ZXing Barcode & QR Lookup Demo',
    },
    scannerTitle: {
      ar: 'جرّب مسح الباركود أو رمز QR للبحث الفوري في المخزون',
      en: 'Try instant inventory lookup via Barcode & QR scanning',
    },
    scannerDesc: {
      ar: 'هذه المحاكاة التفاعلية مبنية بمحرك ZXing على الويب لتوضيح آلية المسح والبحث الفوري في قاعدة البيانات (على أندرويد يعمل الحوار BarcodeScannerDialog عبر CameraX وML Kit مع الإدخال اليدوي وبفهرسة O(1) للباركود).',
      en: 'This interactive browser demo runs ZXing decoding to showcase instant catalog lookup—matching the APK’s BarcodeScannerDialog (powered by CameraX + ML Kit with O(1) indexed barcode search and manual entry fallback).',
    },
    remainingTitle: {
      ar: 'شاشات متوفرة برمجياً في الحزمة بانتظار التقاط صور من المحاكي:',
      en: 'Additional verified Compose screens in the APK awaiting emulator capture:',
    },
    featuresKicker: {
      ar: '03. المزايا الهندسية المتحققة في الكود',
      en: '03. Verified Core Capabilities',
    },
    featuresTitle: {
      ar: 'بُني لاحتياجات محلات الخردوات والبيع اليومي المعقّد',
      en: 'Engineered from the APK source for hardware retail reality',
    },
    workflowKicker: {
      ar: '04. آلية العمل خطوة بخطوة',
      en: '04. Store Operations Flow',
    },
    workflowTitle: {
      ar: 'من تثبيت التطبيق إلى طباعة الفاتورة وإغلاق اليومية',
      en: 'From initial APK setup to daily cashbox reconciliation',
    },
    showcaseKicker: {
      ar: '05. تجربة تنفيذية بالوضع الداكن والطباعة الرسمية',
      en: '05. Executive Dark Mode & Official Document Output',
    },
    showcaseTitle: {
      ar: 'لوحة تحكم ليلية هادئة مع فواتير عربية بختم وتفقيط تلقائي',
      en: 'Low-glare dark workspace paired with formal Arabic stamped PDFs',
    },
    showcaseDesc: {
      ar: 'يجمع التطبيق بين وضوح القراءة داخل المستودع وتوليد مستندات رسمية جاهزة للتسليم والطباعة، مع حفظ السعر التاريخي للعملة في كل سطر.',
      en: 'Built to keep warehouse stock checks fast on handheld Android devices while delivering clean stamped customer invoices and reliable cash-basis profit ledgers.',
    },
    downloadKicker: {
      ar: '06. التحميل المباشر لتطبيق أندرويد',
      en: '06. Direct Android APK Download',
    },
    downloadTitle: {
      ar: 'حمّل خردوات المامو مباشرة على هاتفك بصيغة APK',
      en: 'Download MAMO Accounting directly to your Android device',
    },
    downloadDesc: {
      ar: 'التحميل مباشر لتثبيت التطبيق على أندرويد فوراً دون الحاجة لمتجر Google Play أو الانتقال لصفحات خارجية.',
      en: 'Direct APK installer ready for your Android phone without Google Play or external repository pages.',
    },
    faqKicker: {
      ar: '07. أسئلة شائعة حول التطبيق والتثبيت',
      en: '07. Technical & Compatibility FAQ',
    },
    faqTitle: {
      ar: 'إجابات واضحة وموثّقة من مواصفات التطبيق الفعلية',
      en: 'Straight answers grounded in the Android codebase',
    },
  },
  legal: {
    privacyTitle: {
      ar: 'سياسة الخصوصية — خردوات المامو',
      en: 'Privacy Policy — MAMO Accounting',
    },
    termsTitle: {
      ar: 'شروط الاستخدام — خردوات المامو',
      en: 'Terms of Use — MAMO Accounting',
    },
    installGuideTitle: {
      ar: 'طريقة تثبيت تطبيق خردوات المامو على أندرويد',
      en: 'Android APK Installation Guide',
    },
  },
} as const;
 
