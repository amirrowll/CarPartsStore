import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Download,
  Eye,
  FileText,
  Phone,
  MapPin,
  Check,
  Copy,
  ZoomIn,
  X,
  ArrowUpLeft,
  Send,
  Layers,
  Wrench,
  Shield,
  BookOpen,
  ChevronDown,
  Lock,
  ShieldCheck,
  User,
  Sparkles,
} from 'lucide-react';
import { WhatsApp, Telegram, Instagram } from '@mui/icons-material';
import SEO from '../components/SEO';
import { SITE_URL, generateBreadcrumbData } from '../utils/seoConfig';
import api from '../services/api';

interface PreviewPage {
  label: string;
  shortLabel: string;
  range: string;
  src: string;
}

interface CatalogItem {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  fileUrl: string;
  downloadName: string;
  pagesCount: string;
  fileSize: string;
  updatedLabel: string;
  highlights: { label: string; detail: string }[];
  previews: PreviewPage[];
}

const CATALOGS: CatalogItem[] = [
  {
    number: '۰۱',
    id: 'visual-catalog',
    title: 'کاتالوگ مصور کامل پین‌پارت',
    subtitle: 'ایران‌خودرو (کد ۱۰۰۱ تا ۱۵۰۴) و سایپا (کد ۲۰۰۱ تا ۲۳۶۶)',
    badge: 'نسخه رسمی مصور • ۲۲ صفحه',
    fileUrl: '/catalog/pinpart-catalog.pdf',
    downloadName: 'Pinpart-Visual-Catalog.pdf',
    pagesCount: '۲۲ صفحه تمام‌رنگی',
    fileSize: '۵.۱ مگابایت',
    updatedLabel: 'به‌روزرسانی ۱۴۰۵',
    highlights: [
      { label: 'صفحات ۱ تا ۵', detail: 'خار تودری، سپر، شلگیر، بوش، اورینگ و واشر ایران‌خودرو (۱۰۰۱ تا ۱۲۱۰)' },
      { label: 'صفحه ۶', detail: 'انواع پیچ و مهره استاندارد، پیچ چرخ، سرسیلندر و کارتل ایران‌خودرو (۱۲۱۱ تا ۱۲۵۲)' },
      { label: 'صفحات ۷ تا ۱۱', detail: 'بست، فنر، خار فلزی، دستگیره، گردگیر، چراغ و آرم‌های ایران‌خودرو (۱۲۵۳ تا ۱۴۶۲)' },
      { label: 'صفحات ۱۳ تا ۲۱', detail: 'خارجات، بوش، پیچ و مهره، لاستیک‌جات و آرم‌های سایپا و پراید و تیبا (۲۰۰۱ تا ۲۳۶۶)' },
    ],
    previews: [
      { label: 'صفحه ۱ • خارهای ایران‌خودرو', shortLabel: 'ص ۱ • خار پژو', range: '۱۰۰۱ تا ۱۰۴۲', src: '/catalog/previews/visual-p1-01.jpg' },
      { label: 'صفحه ۶ • پیچ و مهره', shortLabel: 'ص ۶ • پیچ‌ومهره', range: '۱۲۱۱ تا ۱۲۵۲', src: '/catalog/previews/visual-p6-06.jpg' },
      { label: 'صفحه ۱۱ • آرم و علائم', shortLabel: 'ص ۱۱ • آرم‌ها', range: '۱۴۴۵ تا ۱۴۶۲', src: '/catalog/previews/visual-p11-11.jpg' },
      { label: 'صفحه ۱۳ • خارهای سایپا', shortLabel: 'ص ۱۳ • خار پراید', range: '۲۰۰۱ تا ۲۰۴۲', src: '/catalog/previews/visual-p13-13.jpg' },
    ],
  },
  {
    number: '۰۲',
    id: 'emblems-catalog',
    title: 'لیست جامع آرم‌ها و علائم شرکتی',
    subtitle: '۱۷۲ قلم آرم فابریک ایران‌خودرو، سایپا و خودروهای چینی',
    badge: 'لیست تخصصی آرم • ۵ صفحه',
    fileUrl: '/catalog/pinpart-emblems-list.pdf',
    downloadName: 'Pinpart-Emblems-List.pdf',
    pagesCount: '۵ صفحه دسته‌بندی‌شده',
    fileSize: '۱.۵ مگابایت',
    updatedLabel: 'به‌روزرسانی ۱۴۰۵',
    highlights: [
      { label: 'ردیف ۱ تا ۴۹', detail: 'آرم‌های شرکتی ایران‌خودرو: پارس، ۲۰۶، ۲۰۷، ۴۰۵، رانا، دنا، تارا، سمند، سورن، آریسان' },
      { label: 'ردیف ۵۰ تا ۱۳۰', detail: 'آرم‌های شرکتی سایپا: پراید، تیبا، ساینا، کوییک، شاهین، اطلس، سهند، چانگان، سیتروئن' },
      { label: 'ردیف ۱۳۱ تا ۱۷۳', detail: 'آرم‌های شرکتی چینی: دانگ‌فنگ، هایما، جک S3/S5/J4، برلیانس، لاماری، FMC، توکا، آرتا' },
    ],
    previews: [
      { label: 'صفحه ۱ • آرم‌های ایران‌خودرو', shortLabel: 'ص ۱ • ایران‌خودرو', range: 'ردیف ۱ تا ۳۹', src: '/catalog/previews/emblems-p1-1.jpg' },
      { label: 'صفحه ۴ • آرم‌های خودروهای چینی', shortLabel: 'ص ۴ • چینی', range: 'ردیف ۱۲۶ تا ۱۶۸', src: '/catalog/previews/emblems-p4-4.jpg' },
    ],
  },
];

const CATALOG_UNLOCK_STORAGE_KEY = 'pinpart_catalog_unlocked_phone_v1';

const normalizeIranMobile = (raw: string): string => {
  const persianToEnglish = raw
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
  const digits = persianToEnglish.replace(/[^\d]/g, '');
  if (digits.startsWith('0098') && digits.length >= 14) return `0${digits.slice(4, 14)}`;
  if (digits.startsWith('98') && digits.length >= 12) return `0${digits.slice(2, 12)}`;
  if (digits.startsWith('9') && digits.length === 10) return `0${digits}`;
  return digits;
};

const isValidIranMobile = (phone: string): boolean => {
  return /^09\d{9}$/.test(phone) && phone !== '09000000000';
};

const CatalogsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [unlockedPhone, setUnlockedPhone] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(CATALOG_UNLOCK_STORAGE_KEY) || '';
      return isValidIranMobile(saved) ? saved : '';
    } catch {
      return '';
    }
  });
  const isUnlocked = Boolean(unlockedPhone);

  // Mandatory lead-capture gate modal state
  const [gatePhone, setGatePhone] = useState('');
  const [gateName, setGateName] = useState('');
  const [gateSubmitting, setGateSubmitting] = useState(false);
  const [gateError, setGateError] = useState('');

  const [activePreview, setActivePreview] = useState<Record<string, number>>({
    'visual-catalog': 0,
    'emblems-catalog': 0,
  });
  const [openToc, setOpenToc] = useState<Record<string, boolean>>({
    'visual-catalog': false,
    'emblems-catalog': false,
  });
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Quick wholesale order by catalog code
  const [codesInput, setCodesInput] = useState('');
  const [phoneInput, setPhoneInput] = useState(unlockedPhone);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  // Lock page scroll while mandatory registration modal is open
  useEffect(() => {
    if (!isUnlocked) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isUnlocked]);

  const detectTrafficSource = (): string => {
    const utmSource = searchParams.get('utm_source') || searchParams.get('src') || searchParams.get('ref');
    if (utmSource) return `منبع: ${utmSource}`;
    const ref = typeof document !== 'undefined' ? document.referrer.toLowerCase() : '';
    if (ref.includes('instagram')) return 'منبع: اینستاگرام';
    if (ref.includes('t.me') || ref.includes('telegram')) return 'منبع: تلگرام';
    if (ref.includes('whatsapp') || ref.includes('wa.me')) return 'منبع: واتساپ';
    if (ref.includes('google')) return 'منبع: گوگل';
    return 'لینک مستقیم / بیو و دایرکت اینستاگرام';
  };

  const handleGateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGateError('');
    const normalizedPhone = normalizeIranMobile(gatePhone);

    if (!isValidIranMobile(normalizedPhone)) {
      setGateError('لطفاً شماره موبایل معتبر ۱۱ رقمی وارد کنید (مثال: 09123456789)');
      return;
    }

    setGateSubmitting(true);
    try {
      const sourceLabel = detectTrafficSource();
      await api.post('/contact/call-request', {
        phoneNumber: normalizedPhone,
        name: gateName.trim() || undefined,
        category: 'ورود به کاتالوگ',
        note: `ثبت شماره جهت مشاهده و دانلود کاتالوگ‌های PDF پین‌پارت (${sourceLabel})`,
      });

      try {
        localStorage.setItem(CATALOG_UNLOCK_STORAGE_KEY, normalizedPhone);
      } catch {
        // Ignore storage errors in restricted webviews
      }
      setUnlockedPhone(normalizedPhone);
      setPhoneInput(normalizedPhone);
    } catch {
      setGateError('خطا در ثبت شماره در سرور؛ لطفاً اتصال اینترنت را بررسی کرده و دوباره تلاش کنید.');
    } finally {
      setGateSubmitting(false);
    }
  };

  const handleCopyPageLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const handleWhatsAppCodes = () => {
    const text = codesInput.trim()
      ? `سلام وقت بخیر، از صفحه کاتالوگ پین‌پارت پیام می‌دهم.\nکدهای درخواستی برای استعلام عمده:\n${codesInput.trim()}`
      : 'سلام وقت بخیر، از صفحه کاتالوگ پین‌پارت جهت دریافت لیست قیمت عمده پیام می‌دهم.';
    window.open(`https://wa.me/989196408805?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleQuickCallback = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const cleanPhone = normalizeIranMobile(phoneInput);
    if (!isValidIranMobile(cleanPhone)) {
      setFormError('شماره موبایل ۱۱ رقمی معتبر وارد کنید (مثلاً 09123456789)');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/contact/call-request', {
        phoneNumber: cleanPhone,
        category: 'استعلام از صفحه کاتالوگ',
        note: codesInput.trim()
          ? `کدهای انتخابی از کاتالوگ: ${codesInput.trim()}`
          : 'درخواست لیست قیمت کاتالوگ (ورودی از لینک کاتالوگ / اینستاگرام)',
      });
      setSubmitted(true);
      setPhoneInput(cleanPhone);
      setCodesInput('');
    } catch {
      setFormError('خطا در ثبت درخواست؛ لطفاً مستقیماً تماس بگیرید یا در واتساپ پیام دهید.');
    } finally {
      setSubmitting(false);
    }
  };

  const catalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'کاتالوگ محصولات و لیست آرم‌های شرکتی پین‌پارت (PDF)',
    description:
      'دانلود مستقیم کاتالوگ مصور خارجات، پیچ و مهره و لیست کامل آرم‌های شرکتی ایران‌خودرو، سایپا و خودروهای چینی پین‌پارت در بازار چراغ برق تهران.',
    url: 'https://pinparts.ir/catalogs',
    inLanguage: 'fa-IR',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    hasPart: CATALOGS.map((cat) => ({
      '@type': 'DigitalDocument',
      name: cat.title,
      description: cat.subtitle,
      encodingFormat: 'application/pdf',
      url: `${SITE_URL}${cat.fileUrl}`,
      inLanguage: 'fa-IR',
    })),
  };

  const catalogBreadcrumb = generateBreadcrumbData([
    { name: 'صفحه اصلی', url: `${SITE_URL}/` },
    { name: 'کاتالوگ‌های رسمی (PDF)', url: `${SITE_URL}/catalogs` },
  ]);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#F4F2EC] text-[#141518] pb-24 md:pb-12" dir="rtl">
      <SEO
        title="کاتالوگ رسمی پین‌پارت | دانلود PDF خارجات، پیچ و مهره و لیست آرم‌های خودرو"
        description="صفحه رسمی دانلود کاتالوگ مصور محصولات پین‌پارت (ایران‌خودرو و سایپا) و لیست ۱۷۲ قلم آرم شرکتی خودروهای داخلی و چینی. پخش منحصراً عمده در بازار چراغ برق تهران."
        keywords="کاتالوگ پین پارت, دانلود کاتالوگ خارجات خودرو, کاتالوگ خار ماشین PDF, لیست آرم های خودرو, کاتالوگ پیچ و مهره خودرو, پین پارت چراغ برق"
        canonicalPath="/catalogs"
        structuredData={[catalogSchema, catalogBreadcrumb]}
      />

      {/* Editorial Compact Top Strip — Optimized for Mobile & Desktop */}
      <div className="bg-[#141518] text-[#F4F2EC] border-b border-[#2A2C31]">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="bg-white rounded-lg p-1 w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center shrink-0">
              <img src="/logo.webp" alt="لوگوی پین‌پارت" width="44" height="44" className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-black text-sm sm:text-lg tracking-tight truncate">پین‌پارت | کاتالوگ رسمی</span>
                <span className="text-[10px] sm:text-[11px] font-bold bg-[#C81E1E] text-white px-1.5 sm:px-2 py-0.5 rounded shrink-0">
                  عمده
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#A3A6AE] mt-0.5 truncate">
                چراغ برق تهران • پاساژ کوشانپور، طبقه ۲، پلاک ۶۹
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={handleCopyPageLink}
              className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-bold bg-[#23252A] hover:bg-[#2F3238] text-[#F4F2EC] rounded-lg border border-[#383B42] transition"
              title="کپی لینک صفحه برای ارسال یا استوری"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copiedLink ? 'لینک کپی شد' : 'کپی لینک'}</span>
            </button>

            <a
              href="tel:09196408805"
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 text-xs font-bold bg-[#C81E1E] hover:bg-[#A61717] text-white rounded-lg transition font-mono"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden xs:inline sm:inline">09196408805</span>
              <span className="sm:hidden">تماس</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Container (blurred & locked until phone number is registered) */}
      <div
        className={`max-w-6xl mx-auto px-3.5 sm:px-6 py-5 sm:py-10 transition-all duration-300 ${
          !isUnlocked ? 'blur-md select-none pointer-events-none opacity-60' : ''
        }`}
        aria-hidden={!isUnlocked}
      >
        {/* Crisp Print-Style Header */}
        <div className="border-b-2 border-[#141518] pb-5 mb-6 sm:mb-9 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold text-[#C81E1E] tracking-wide mb-1.5">
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>PINPART OFFICIAL CATALOGS • ۱۴۰۵</span>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#141518] leading-tight tracking-tight">
              کاتالوگ‌های رسمی پین‌پارت
            </h1>
            <p className="text-xs sm:text-base text-[#4A4D55] mt-2 sm:mt-3 leading-relaxed">
              فایل کامل کاتالوگ مصور خارجات و پیچ‌ومهره و لیست ۱۷۲ قلم آرم شرکتی، آماده دانلود و مشاهده روی گوشی.
              کد قطعه را بردارید و مستقیم در واتساپ یا تلگرام استعلام قیمت همکاری بگیرید.
            </p>
          </div>

          {/* Fast 3-Column Social Strip — Full-Width Grid on Mobile */}
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-1.5 sm:gap-2 shrink-0 w-full sm:w-auto">
            <a
              href="https://wa.me/989196408805"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3.5 py-2.5 bg-[#15803D] hover:bg-[#166534] text-white text-[11px] sm:text-xs font-bold rounded-xl sm:rounded-lg transition min-w-0"
            >
              <WhatsApp className="!w-4 !h-4 shrink-0" />
              <span className="truncate">واتساپ</span>
            </a>
            <a
              href="https://t.me/Pinparts1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3.5 py-2.5 bg-[#0284C7] hover:bg-[#0369A1] text-white text-[11px] sm:text-xs font-bold rounded-xl sm:rounded-lg transition min-w-0"
            >
              <Telegram className="!w-4 !h-4 shrink-0" />
              <span className="truncate">تلگرام</span>
            </a>
            <a
              href="https://instagram.com/pinparts"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3.5 py-2.5 bg-white hover:bg-[#EAE7DF] text-[#141518] border border-[#C9C4B8] text-[11px] sm:text-xs font-bold rounded-xl sm:rounded-lg transition min-w-0"
            >
              <Instagram className="!w-4 !h-4 text-[#C81E1E] shrink-0" />
              <span className="truncate">@pinparts</span>
            </a>
          </div>
        </div>

        {/* Catalog Dossiers */}
        <div className="space-y-6 sm:space-y-10">
          {CATALOGS.map((cat) => {
            const currentIdx = activePreview[cat.id] ?? 0;
            const currentPreview = cat.previews[currentIdx] || cat.previews[0];
            const isTocOpen = openToc[cat.id] ?? false;

            return (
              <section
                key={cat.id}
                className="bg-white border border-[#D4CFC3] rounded-2xl overflow-hidden shadow-[0_2px_0_0_#D4CFC3]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Right Column: Editorial Details & Primary Mobile-First Download Actions */}
                  <div className="lg:col-span-7 min-w-0 p-4 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-l border-[#E5E1D8]">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xl sm:text-3xl font-black text-[#C81E1E] leading-none">
                            {cat.number}
                          </span>
                          <span className="h-4 sm:h-5 w-px bg-[#D4CFC3]"></span>
                          <span className="text-[11px] sm:text-xs font-bold text-[#3E4149] bg-[#F4F2EC] border border-[#DFDBD0] px-2 sm:px-2.5 py-1 rounded">
                            {cat.badge}
                          </span>
                        </div>
                        <span className="text-[11px] sm:text-xs font-medium text-[#686C76]">{cat.updatedLabel}</span>
                      </div>

                      <h2 className="text-xl sm:text-3xl font-black text-[#141518] tracking-tight leading-snug">
                        {cat.title}
                      </h2>
                      <p className="text-xs sm:text-sm font-medium text-[#525660] mt-1">{cat.subtitle}</p>

                      {/* Technical Metadata Row */}
                      <div className="grid grid-cols-2 gap-2 sm:gap-3 my-4 py-3 border-y border-[#ECE8DF] text-[11px] sm:text-xs">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C81E1E] shrink-0" />
                          <span className="text-[#686C76]">حجم:</span>
                          <strong className="text-[#141518]">{cat.fileSize}</strong>
                        </div>
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#141518] shrink-0" />
                          <span className="text-[#686C76]">صفحات:</span>
                          <strong className="text-[#141518]">{cat.pagesCount}</strong>
                        </div>
                      </div>

                      {/* Primary Download & View Actions — Placed high for instant mobile tap! */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4 lg:hidden">
                        <a
                          href={isUnlocked ? cat.fileUrl : undefined}
                          download={isUnlocked ? cat.downloadName : undefined}
                          onClick={(e) => {
                            if (!isUnlocked) e.preventDefault();
                          }}
                          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#C81E1E] active:bg-[#A61717] text-white font-extrabold text-sm rounded-xl transition shadow-sm"
                        >
                          <Download className="w-4 h-4" />
                          <span>دانلود مستقیم PDF</span>
                        </a>
                        <a
                          href={isUnlocked ? cat.fileUrl : undefined}
                          target={isUnlocked ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            if (!isUnlocked) e.preventDefault();
                          }}
                          className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#141518] active:bg-[#272A30] text-white font-bold text-sm rounded-xl transition"
                        >
                          <Eye className="w-4 h-4" />
                          <span>مشاهده آنلاین در گوشی</span>
                        </a>
                      </div>

                      {/* Mobile Collapsible / Desktop Always-Visible Table of Contents */}
                      <div className="mb-2 sm:mb-6">
                        <button
                          type="button"
                          onClick={() => setOpenToc((prev) => ({ ...prev, [cat.id]: !isTocOpen }))}
                          className="w-full flex items-center justify-between py-2 text-xs font-extrabold text-[#141518] lg:cursor-default"
                        >
                          <span>فهرست بخش‌های این کاتالوگ</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#686C76] transition-transform lg:hidden ${
                              isTocOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <div
                          className={`${
                            isTocOpen ? 'block' : 'hidden'
                          } lg:block divide-y divide-[#F0EDE6] border border-[#E5E1D8] rounded-xl overflow-hidden bg-[#FAF9F6] mt-1`}
                        >
                          {cat.highlights.map((h, i) => (
                            <div
                              key={i}
                              className="px-3 sm:px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-xs"
                            >
                              <span className="font-extrabold text-[#C81E1E] shrink-0 sm:w-28">{h.label}</span>
                              <span className="text-[#3E4149] leading-relaxed">{h.detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Desktop Primary Download & View Actions */}
                    <div className="hidden lg:flex flex-row gap-3 pt-2">
                      <a
                        href={isUnlocked ? cat.fileUrl : undefined}
                        download={isUnlocked ? cat.downloadName : undefined}
                        onClick={(e) => {
                          if (!isUnlocked) e.preventDefault();
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#C81E1E] hover:bg-[#A61717] text-white font-extrabold text-sm rounded-xl transition shadow-sm"
                      >
                        <Download className="w-4 h-4" />
                        <span>دانلود مستقیم فایل PDF</span>
                      </a>
                      <a
                        href={isUnlocked ? cat.fileUrl : undefined}
                        target={isUnlocked ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (!isUnlocked) e.preventDefault();
                        }}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#141518] hover:bg-[#272A30] text-white font-bold text-sm rounded-xl transition"
                      >
                        <Eye className="w-4 h-4" />
                        <span>مشاهده آنلاین</span>
                      </a>
                    </div>
                  </div>

                  {/* Left Column: Authentic Rendered Page Preview Flipper */}
                  <div className="lg:col-span-5 min-w-0 bg-[#EBE8DF] p-4 sm:p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2.5 sm:mb-3">
                        <span className="text-xs font-extrabold text-[#2A2C31]">
                          پیش‌نمایش واقعی صفحات
                        </span>
                        <span className="text-[11px] font-mono font-bold text-[#525660] bg-white px-2 py-0.5 rounded border border-[#D4CFC3]">
                          {currentPreview.range}
                        </span>
                      </div>

                      {/* Responsive Sheet Frame */}
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxImage({
                            src: currentPreview.src,
                            caption: `${cat.title} — ${currentPreview.label}`,
                          })
                        }
                        className="group relative w-full bg-white border border-[#CCC6B8] rounded-xl overflow-hidden shadow-md block text-right focus:outline-none focus:ring-2 focus:ring-[#C81E1E]"
                        title="برای بزرگ‌نمایی لمس یا کلیک کنید"
                      >
                        <img
                          src={currentPreview.src}
                          alt={`${cat.title} - ${currentPreview.label}`}
                          loading="lazy"
                          className="w-full h-[290px] sm:h-[380px] object-contain bg-white transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#141518]/90 text-white text-[11px] font-bold rounded-lg shadow">
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>بزرگ‌نمایی</span>
                        </div>
                      </button>
                    </div>

                    {/* Horizontal Scrollable Page Switcher Pills on Mobile */}
                    <div className="mt-3 sm:mt-4">
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap">
                        {cat.previews.map((pv, idx) => {
                          const isActive = idx === currentIdx;
                          return (
                            <button
                              key={pv.src}
                              type="button"
                              onClick={() =>
                                setActivePreview((prev) => ({
                                  ...prev,
                                  [cat.id]: idx,
                                }))
                              }
                              className={`px-3 py-2 sm:px-2.5 sm:py-1.5 rounded-lg text-[11px] font-bold transition border shrink-0 ${
                                isActive
                                  ? 'bg-[#141518] text-white border-[#141518]'
                                  : 'bg-white text-[#3E4149] border-[#D4CFC3] hover:border-[#141518]'
                              }`}
                            >
                              <span className="sm:hidden">{pv.shortLabel}</span>
                              <span className="hidden sm:inline">{pv.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Practical Quick Inquiry Box by Catalog Codes */}
        <section className="mt-8 sm:mt-10 bg-[#141518] text-[#F4F2EC] rounded-2xl p-4 sm:p-8 border border-[#2C2F36] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-5 min-w-0 space-y-2.5 sm:space-y-3">
              <div className="inline-block text-[11px] font-bold text-[#F59E0B] bg-[#26231C] border border-[#4B3D20] px-2.5 py-1 rounded">
                سفارش سریع از روی کد کاتالوگ
              </div>
              <h3 className="text-lg sm:text-2xl font-black leading-snug">
                کدها را یادداشت کردید؟ همین‌جا استعلام بگیرید
              </h3>
              <p className="text-xs sm:text-sm text-[#B2B5BD] leading-relaxed">
                کد قطعات مورد نظرتان را وارد کنید (مثلاً: ۱۰۰۵، ۱۲۱۱، ۱۴۴۵)؛ مستقیم به واتساپ بفرستید یا شماره بگذارید تا زیر ۲۰ دقیقه تماس بگیریم.
              </p>
              <div className="pt-1 space-y-2 text-xs text-[#C6C9D0]">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#EF4444] shrink-0" />
                  <span>علی حسینی (فروش عمده):</span>
                  <a href="tel:09196408805" className="font-mono font-bold text-white hover:underline">
                    09196408805
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
                  <span>تهران، بازار چراغ برق، خیابان امیرکبیر، پاساژ کوشانپور، طبقه دوم، پلاک ۶۹</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0">
              {submitted ? (
                <div className="p-5 bg-[#132A1E] border border-[#1E5236] rounded-xl text-emerald-300 text-sm space-y-2">
                  <div className="font-black text-base flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    <span>درخواست شما با موفقیت در پنل فروش ثبت شد</span>
                  </div>
                  <p className="text-xs text-emerald-200/90">
                    واحد فروش پین‌پارت در کوتاه‌ترین زمان با شما تماس می‌گیرد و پیش‌فاکتور همکاری ارسال می‌کند.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-xs font-bold underline text-white"
                  >
                    ثبت یک درخواست جدید
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickCallback} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-[#D5D7DD] mb-1.5">
                      کدهای کاتالوگ یا نام قطعات (اختیاری):
                    </label>
                    <textarea
                      rows={2}
                      value={codesInput}
                      onChange={(e) => setCodesInput(e.target.value)}
                      placeholder="مثال: کد ۱۰۰۵ (۵ بسته)، کد ۱۲۱۱ (۲ کارتن)، آرم دنا و تارا..."
                      className="w-full bg-[#1E2025] border border-[#343841] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[#787C87] focus:outline-none focus:border-[#C81E1E]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3">
                    <div className="sm:col-span-6">
                      <input
                        type="tel"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        placeholder="شماره موبایل شما (09123456789)"
                        dir="ltr"
                        className="w-full min-h-[46px] bg-[#1E2025] border border-[#343841] rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-[#787C87] font-mono text-right focus:outline-none focus:border-[#C81E1E]"
                      />
                    </div>
                    <div className="sm:col-span-6 grid grid-cols-2 gap-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-3 py-3 bg-[#C81E1E] hover:bg-[#A61717] text-white text-xs sm:text-sm font-extrabold rounded-xl transition disabled:opacity-50"
                      >
                        <Send className="w-4 h-4" />
                        <span>{submitting ? 'در حال ثبت...' : 'ثبت تماس'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleWhatsAppCodes}
                        className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-3 py-3 bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-bold rounded-xl transition"
                        title="ارسال مستقیم کدها در واتساپ"
                      >
                        <WhatsApp className="!w-4 !h-4" />
                        <span>واتساپ</span>
                      </button>
                    </div>
                  </div>

                  {formError && <p className="text-xs text-red-400 font-medium">{formError}</p>}
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Online Store Navigation Cards */}
        <section className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#D4CFC3]">
          <div className="flex items-center justify-between mb-3.5 sm:mb-4">
            <h3 className="text-sm sm:text-lg font-black text-[#141518]">
              مشاهده آنلاین محصولات در سایت
            </h3>
            <Link
              to="/products"
              className="text-xs font-bold text-[#C81E1E] hover:underline inline-flex items-center gap-1"
            >
              <span>همه محصولات</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <Link
              to="/category/10/خارجات"
              className="group bg-white border border-[#D4CFC3] hover:border-[#141518] rounded-xl p-3.5 sm:p-4 flex items-center justify-between transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FDF2F2] text-[#C81E1E] flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-extrabold text-sm text-[#141518]">خارجات خودرو</div>
                  <div className="text-[11px] text-[#686C76]">خار تودری، آمپولی، شلگیر، بست</div>
                </div>
              </div>
              <ArrowUpLeft className="w-4 h-4 text-[#8C909A] group-hover:text-[#C81E1E] transition" />
            </Link>

            <Link
              to="/category/11/پیچ-و-مهره"
              className="group bg-white border border-[#D4CFC3] hover:border-[#141518] rounded-xl p-3.5 sm:p-4 flex items-center justify-between transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FEF7EC] text-[#B45309] flex items-center justify-center shrink-0">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-extrabold text-sm text-[#141518]">پیچ و مهره خودرو</div>
                  <div className="text-[11px] text-[#686C76]">پیچ سرسیلندر، چرخ، کارتل، مهره</div>
                </div>
              </div>
              <ArrowUpLeft className="w-4 h-4 text-[#8C909A] group-hover:text-[#B45309] transition" />
            </Link>

            <Link
              to="/category/12/آرم-و-علائم"
              className="group bg-white border border-[#D4CFC3] hover:border-[#141518] rounded-xl p-3.5 sm:p-4 flex items-center justify-between transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-extrabold text-sm text-[#141518]">آرم و علائم فابریک</div>
                  <div className="text-[11px] text-[#686C76]">ایران‌خودرو، سایپا و خودروهای چینی</div>
                </div>
              </div>
              <ArrowUpLeft className="w-4 h-4 text-[#8C909A] group-hover:text-[#1D4ED8] transition" />
            </Link>
          </div>
        </section>
      </div>

      {/* Sticky Mobile Bottom Quick-Action Bar (Only visible after unlocking catalogs) */}
      {isUnlocked && (
        <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#141518]/95 backdrop-blur-md border-t border-[#2E3138] px-3 py-2.5 shadow-2xl">
          <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
            <a
              href="/catalog/pinpart-catalog.pdf"
              download="Pinpart-Visual-Catalog.pdf"
              className="min-h-[42px] inline-flex items-center justify-center gap-1 bg-[#C81E1E] text-white text-xs font-extrabold rounded-xl"
            >
              <Download className="w-3.5 h-3.5" />
              <span>دانلود کاتالوگ</span>
            </a>
            <a
              href="https://wa.me/989196408805"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] inline-flex items-center justify-center gap-1 bg-[#15803D] text-white text-xs font-bold rounded-xl"
            >
              <WhatsApp className="!w-4 !h-4" />
              <span>واتساپ</span>
            </a>
            <a
              href="tel:09196408805"
              className="min-h-[42px] inline-flex items-center justify-center gap-1 bg-[#262930] text-white text-xs font-bold rounded-xl border border-[#3C404A]"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>تماس فوری</span>
            </a>
          </div>
        </div>
      )}

      {/* Mandatory Phone Registration Gate Modal (Cannot be closed without submitting valid phone) */}
      {!isUnlocked && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalog-gate-title"
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          dir="rtl"
        >
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-auto">
            {/* Top Accent Strip */}
            <div className="bg-gradient-to-l from-red-700 via-red-600 to-rose-700 px-5 py-4 text-white">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 bg-white rounded-xl p-1 flex items-center justify-center shadow shrink-0">
                    <img src="/logo.webp" alt="لوگوی پین‌پارت" width="40" height="40" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <div className="text-sm font-black tracking-tight">پین‌پارت | کاتالوگ رسمی عمده</div>
                    <div className="text-[11px] text-red-100 font-medium">بازار چراغ برق تهران • پاساژ کوشانپور</div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/25 border border-white/20 text-[11px] font-bold shrink-0">
                  <Lock className="w-3 h-3" />
                  <span>ویژه همکاران</span>
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 text-slate-100 space-y-4">
              <div className="space-y-1.5 text-center sm:text-right">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2.5 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>دسترسی فوری به ۲ کاتالوگ کامل PDF</span>
                </div>
                <h2 id="catalog-gate-title" className="text-lg sm:text-xl font-black text-white leading-snug">
                  برای مشاهده و دانلود کاتالوگ‌ها شماره تماس خود را ثبت کنید
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  کاتالوگ مصور ۲۲ صفحه‌ای خارجات و پیچ‌ومهره (کد ۱۰۰۱ تا ۲۳۶۶) و لیست ۱۷۲ قلم آرم شرکتی بلافاصله پس از ثبت شماره برای شما باز می‌شود.
                </p>
              </div>

              <form onSubmit={handleGateSubmit} className="space-y-3.5">
                <div>
                  <label htmlFor="catalog-gate-phone" className="block text-xs font-bold text-slate-200 mb-1.5">
                    شماره موبایل (الزامی) <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="catalog-gate-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      autoFocus
                      value={gatePhone}
                      onChange={(e) => {
                        setGatePhone(e.target.value);
                        if (gateError) setGateError('');
                      }}
                      placeholder="09123456789"
                      dir="ltr"
                      className="w-full min-h-[50px] bg-slate-950 border-2 border-slate-700 focus:border-red-500 rounded-xl pr-11 pl-4 py-3 text-base font-mono font-bold text-white placeholder-slate-500 text-right focus:outline-none transition"
                    />
                    <Phone className="w-4 h-4 text-red-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label htmlFor="catalog-gate-name" className="block text-xs font-bold text-slate-300 mb-1.5">
                    نام یا نام فروشگاه / شهر <span className="text-slate-500 font-normal">(اختیاری)</span>
                  </label>
                  <div className="relative">
                    <input
                      id="catalog-gate-name"
                      type="text"
                      autoComplete="name"
                      value={gateName}
                      onChange={(e) => setGateName(e.target.value)}
                      placeholder="مثال: فروشگاه یدکی محمدی - اصفهان"
                      className="w-full min-h-[46px] bg-slate-950 border border-slate-700 focus:border-red-500 rounded-xl pr-11 pl-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none transition"
                    />
                    <User className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {gateError && (
                  <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-700/80 text-rose-200 text-xs font-medium leading-relaxed">
                    {gateError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={gateSubmitting}
                  className="w-full min-h-[50px] py-3.5 px-5 bg-gradient-to-l from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 active:scale-[0.99] text-white font-black text-sm rounded-xl shadow-lg shadow-red-950/60 transition flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {gateSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>در حال ثبت و باز کردن کاتالوگ‌ها...</span>
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-4 h-4" />
                      <span>ثبت شماره و مشاهده کاتالوگ‌ها</span>
                    </>
                  )}
                </button>
              </form>

              <div className="pt-3 border-t border-slate-800 flex flex-col gap-2 text-[11px] text-slate-400">
                <div className="flex items-center justify-center gap-1.5 text-emerald-400 font-medium">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>بدون نیاز به کد تایید • دسترسی آنی به فایل‌های PDF</span>
                </div>
                <div className="text-center">
                  <Link to="/" className="text-slate-400 hover:text-white underline transition">
                    بازگشت به صفحه اصلی سایت
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Zooming Real Catalog Pages */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#141518] text-white">
              <span className="text-xs sm:text-sm font-bold truncate pl-2">{lightboxImage.caption}</span>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 transition shrink-0"
                aria-label="بستن"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-[#F4F2EC] p-2 sm:p-4 flex justify-center">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.caption}
                className="max-w-full h-auto rounded-lg shadow"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CatalogsPage;
