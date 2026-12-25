import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import {
  Phone,
  Search,
  RefreshCw,
  Calendar,
  User,
  PhoneCall,
  CheckCircle2,
  Clock,
  MessageSquare,
  Copy,
  Check,
  Eye,
  CircleDashed,
  Trash2,
  UserPlus,
  HelpCircle,
  Smartphone,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { WhatsApp, Telegram } from '@mui/icons-material';

interface CallRequest {
  id: number;
  phoneNumber: string;
  name?: string;
  category?: string;
  note?: string;
  email?: string;
  createdAt: string;
  isContacted: boolean;
  contactedAt?: string | null;
  contactMethod?: string | null;
  adminNote?: string | null;
}

type StatusFilter = 'all' | 'pending' | 'contacted' | 'catalog';

const WA_BUSINESS_PREF_KEY = 'pinpart_admin_prefer_wa_business_v1';

// Clean inline SVG marks for Iranian messaging apps
const EitaaIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.7 7.1-4.8 4.9c-.4.4-1.1.4-1.5 0l-1.9-1.9c-.4-.4-.4-1.1 0-1.5s1.1-.4 1.5 0l1.15 1.15 4.05-4.15c.4-.4 1.1-.4 1.5 0 .4.4.4 1.1 0 1.5z" />
  </svg>
);

const RubikaIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
    <path d="M12 2 3.5 6.8v10.4L12 22l8.5-4.8V6.8L12 2zm0 2.5 5.9 3.3-5.9 3.3-5.9-3.3L12 4.5zm-6.5 5.1 5.5 3.1v6.2l-5.5-3.1V9.6zm13 6.2-5.5 3.1v-6.2l5.5-3.1v6.2z" />
  </svg>
);

const BaleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.03 2 11c0 2.76 1.38 5.23 3.55 6.88L4.5 22l4.4-1.76c.99.27 2.03.41 3.1.41 5.52 0 10-4.03 10-9S17.52 2 12 2zm-2 12.2L6.8 11l1.4-1.4 1.8 1.8 4.8-4.8 1.4 1.4-6.2 6.2z" />
  </svg>
);

const toAsciiDigits = (raw: string): string =>
  raw
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));

const parseIranPhone = (rawPhone: string) => {
  const digits = toAsciiDigits(rawPhone || '').replace(/[^\d]/g, '');
  let national10 = digits;
  if (digits.startsWith('0098') && digits.length >= 14) {
    national10 = digits.slice(4, 14);
  } else if (digits.startsWith('98') && digits.length >= 12) {
    national10 = digits.slice(2, 12);
  } else if (digits.startsWith('0') && digits.length >= 11) {
    national10 = digits.slice(1, 11);
  } else if (digits.startsWith('0')) {
    national10 = digits.slice(1);
  }

  const local09 = national10.startsWith('9') && national10.length === 10 ? `0${national10}` : digits || rawPhone;
  const intl98 = `98${national10}`;
  const intlPlus98 = `+98${national10}`;

  return {
    national10,
    local09,
    intl98,
    intlPlus98,
  };
};

const CallRequests: React.FC = () => {
  const [requests, setRequests] = useState<CallRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showWaBusinessGuide, setShowWaBusinessGuide] = useState(false);

  const [preferWaBusiness, setPreferWaBusiness] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(WA_BUSINESS_PREF_KEY);
      return saved === 'true';
    } catch {
      return false;
    }
  });

  const isAndroid = typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent);
  const isIOS = typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent);

  const toggleWaBusinessPref = () => {
    setPreferWaBusiness((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(WA_BUSINESS_PREF_KEY, String(next));
      } catch {
        // Ignore storage error
      }
      showToast(
        next
          ? 'حالت اختصاصی واتساپ بیزینس فقط روی همین گوشی فعال شد (در صورت نبود بیزینس خودکار با واتساپ معمولی باز می‌شود).'
          : 'حالت استاندارد (wa.me) فعال شد: واتساپ پیش‌فرض گوشی شما باز می‌شود.'
      );
      return next;
    });
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg((curr) => (curr === msg ? null : curr)), 4000);
  };

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await api.get('/contact/call-requests');
      setRequests(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Error fetching call requests:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const buildDefaultMessage = (req: CallRequest) =>
    `سلام${req.name ? ` ${req.name} عزیز` : ''}، از واحد فروش عمده پین‌پارت در رابطه با استعلام ثبت‌شده شما (${
      req.note || req.category || 'ملزومات خودرویی'
    }) پیام می‌دهم.`;

  const buildDirectLinks = (req: CallRequest) => {
    const { local09, intl98, intlPlus98 } = parseIranPhone(req.phoneNumber);
    const msgText = buildDefaultMessage(req);
    const encodedText = encodeURIComponent(msgText);

    // 1. WhatsApp / WhatsApp Business (Direct chat with pre-filled message)
    const waWebUrl = `https://wa.me/${intl98}?text=${encodedText}`;
    const waBusinessAndroidIntent = `intent://send?phone=${intl98}&text=${encodedText}#Intent;scheme=whatsapp;package=com.whatsapp.w4b;S.browser_fallback_url=${encodeURIComponent(
      waWebUrl
    )};end`;
    const waHref = preferWaBusiness && isAndroid ? waBusinessAndroidIntent : waWebUrl;
    const waIsSameTabIntent = preferWaBusiness && isAndroid;

    // 2. Telegram (Direct chat by phone number + pre-filled text)
    const telegramWebUrl = `https://t.me/${intlPlus98}?text=${encodedText}`;
    const telegramHref = isAndroid
      ? `intent://resolve?phone=${intl98}&text=${encodedText}#Intent;scheme=tg;package=org.telegram.messenger;S.browser_fallback_url=${encodeURIComponent(
          telegramWebUrl
        )};end`
      : telegramWebUrl;

    // 3. Bale (Direct chat link via ble.ir/98xxxxxxxxxx - routes to customer's PV in Bale app/web)
    const baleWebUrl = `https://ble.ir/${intl98}`;
    const baleHref = baleWebUrl;

    // 4. Eitaa (Direct resolve via et://resolve?phone=98... on Android, fallback to eitaa.com/+98...)
    const eitaaWebUrl = `https://eitaa.com/${intlPlus98}`;
    const eitaaHref = isAndroid
      ? `intent://resolve?phone=${intl98}#Intent;scheme=et;package=ir.eitaa.messenger;S.browser_fallback_url=${encodeURIComponent(
          eitaaWebUrl
        )};end`
      : eitaaWebUrl;

    // 5. Rubika (Direct profile/chat phone route on rubika.ir/+98...)
    const rubikaHref = `https://rubika.ir/${intlPlus98}`;

    // 6. SMS (cross-platform Android & iOS pre-filled SMS body)
    const smsHref = isIOS
      ? `sms:${local09}&body=${encodedText}`
      : `sms:${local09}?body=${encodedText}`;

    // 7. Direct Phone Call
    const telHref = `tel:${local09}`;

    return {
      local09,
      intl98,
      intlPlus98,
      msgText,
      waHref,
      waIsSameTabIntent,
      telegramHref,
      telegramIsSameTabIntent: isAndroid,
      baleHref,
      eitaaHref,
      eitaaIsSameTabIntent: isAndroid,
      rubikaHref,
      smsHref,
      telHref,
    };
  };

  const updateContactStatus = async (req: CallRequest, isContacted: boolean, contactMethod?: string) => {
    setUpdatingId(req.id);
    try {
      const res = await api.patch(`/contact/call-requests/${req.id}/status`, {
        isContacted,
        contactMethod: contactMethod || (isContacted ? 'بررسی دستی' : undefined),
      });
      setRequests((prev) => prev.map((item) => (item.id === req.id ? { ...item, ...res.data } : item)));
      showToast(
        isContacted
          ? `شماره ${req.phoneNumber} به عنوان «تماس/پیام داده شد (${contactMethod || 'مشاهده شد'})» ثبت شد.`
          : `وضعیت شماره ${req.phoneNumber} به «در انتظار پیگیری» برگردانده شد.`
      );
    } catch (err) {
      console.error('Error updating call request status:', err);
      showToast('خطا در ذخیره وضعیت تماس');
    } finally {
      setUpdatingId(null);
    }
  };

  // Non-blocking handler attached to real <a> links so mobile browsers never block intent:// or deep links
  const handleDirectLinkClick = (req: CallRequest, method: string, copyMessageOnly = false) => {
    if (copyMessageOnly) {
      const msg = buildDefaultMessage(req);
      navigator.clipboard
        ?.writeText(msg)
        .then(() => {
          showToast(`چت مستقیم ${req.phoneNumber} در ${method} باز شد و متن پیام آماده پیست کپی گردید.`);
        })
        .catch(() => {
          // Ignore clipboard denial
        });
    }

    if (!req.isContacted || req.contactMethod !== method) {
      void updateContactStatus(req, true, method);
    }
  };

  // 1-Tap Save Contact (.vcf) — guarantees instant visibility in Bale, Eitaa, Rubika, Telegram & WhatsApp Business
  const handleSaveContactVCard = (req: CallRequest) => {
    const { local09, intlPlus98 } = parseIranPhone(req.phoneNumber);
    const displayName = req.name?.trim()
      ? `${req.name.trim()} (مشتری پین‌پارت)`
      : `مشتری پین‌پارت ${local09}`;
    const noteLines = [req.category, req.note].filter(Boolean).join(' - ').replace(/\r?\n/g, ' ');

    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN;CHARSET=UTF-8:${displayName}`,
      `N;CHARSET=UTF-8:${displayName};;;;`,
      `TEL;TYPE=CELL:${intlPlus98}`,
      `TEL;TYPE=WORK:${local09}`,
      noteLines ? `NOTE;CHARSET=UTF-8:${noteLines}` : '',
      'END:VCARD',
    ]
      .filter(Boolean)
      .join('\r\n');

    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pinpart-${local09}.vcf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    showToast(`فایل مخاطب ${local09} آماده ذخیره در گوشی شد (برای نمایش فوری در بله، ایتا و روبیکا).`);
  };

  const handleCopyPhone = async (req: CallRequest) => {
    const { local09 } = parseIranPhone(req.phoneNumber);
    try {
      await navigator.clipboard.writeText(local09);
      setCopiedId(req.id);
      showToast(`شماره ${local09} کپی شد.`);
      setTimeout(() => setCopiedId((curr) => (curr === req.id ? null : curr)), 2000);
    } catch {
      // Ignore
    }
  };

  const handleDelete = async (req: CallRequest) => {
    if (!window.confirm(`آیا از حذف درخواست شماره ${req.phoneNumber} مطمئن هستید؟`)) return;
    try {
      await api.delete(`/contact/call-requests/${req.id}`);
      setRequests((prev) => prev.filter((item) => item.id !== req.id));
      showToast('درخواست حذف شد.');
    } catch (err) {
      console.error('Error deleting call request:', err);
    }
  };

  const isCatalogLead = (r: CallRequest) =>
    (r.category || '').includes('کاتالوگ') || (r.note || '').includes('کاتالوگ');

  const pendingCount = requests.filter((r) => !r.isContacted).length;
  const contactedCount = requests.filter((r) => r.isContacted).length;
  const catalogLeadCount = requests.filter(isCatalogLead).length;

  const filteredRequests = requests.filter((r) => {
    if (statusFilter === 'pending' && r.isContacted) return false;
    if (statusFilter === 'contacted' && !r.isContacted) return false;
    if (statusFilter === 'catalog' && !isCatalogLead(r)) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      r.phoneNumber.toLowerCase().includes(q) ||
      (r.name || '').toLowerCase().includes(q) ||
      (r.category || '').toLowerCase().includes(q) ||
      (r.note || '').toLowerCase().includes(q) ||
      (r.contactMethod || '').toLowerCase().includes(q)
    );
  });

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleString('fa-IR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6 w-full max-w-full" dir="rtl">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-4 inset-x-3 sm:inset-x-auto sm:left-5 z-50 sm:max-w-md bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span className="leading-relaxed">{toastMsg}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 p-4 sm:p-8 text-white shadow-xl border border-slate-700/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/30 border border-red-500/40 text-red-300 text-xs font-bold mb-2">
            <PhoneCall className="h-3.5 w-3.5 shrink-0" />
            <span>مدیریت لیدها، پیام‌رسان‌ها و وضعیت پیگیری</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-black tracking-tight">
            درخواست‌های تماس و استعلام قیمت همکاران
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            با کلیک روی هر پیام‌رسان، مستقیماً چت همان مشتری باز می‌شود و وضعیت ردیف خودکار به «تماس گرفته شد» تغییر می‌کند.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={fetchRequests}
            disabled={loading}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 border border-slate-600 shadow"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span>بروزرسانی لیست</span>
          </button>
        </div>
      </div>

      {/* WhatsApp Business Mode Control & Mobile Default App Guide */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 sm:p-4 shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#075E54] text-white flex items-center justify-center shrink-0 shadow-sm relative">
              <WhatsApp className="!w-5 !h-5" />
              <span className="absolute -bottom-1 -left-1 bg-emerald-400 text-slate-950 text-[9px] font-black px-1 rounded">
                B
              </span>
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs sm:text-sm font-black text-emerald-950">
                  باز کردن با واتساپ بیزینس (اختیاری • مخصوص همین گوشی)
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    preferWaBusiness
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {preferWaBusiness ? 'فعال روی همین دستگاه' : 'حالت عادی (واتساپ پیش‌فرض گوشی)'}
                </span>
              </div>
              <p className="text-[11px] text-emerald-800 mt-0.5 leading-relaxed">
                به‌صورت پیش‌فرض لینک استاندارد <code dir="ltr" className="bg-emerald-100 px-1 rounded">wa.me</code> باز می‌شود (هم برای واتساپ معمولی و هم بیزینس). اگر روی گوشی خودتان هر دو واتساپ را دارید، می‌توانید فقط روی همین گوشی گزینه زیر را روشن کنید یا طبق راهنما، بیزینس را پیش‌فرض گوشی بگذارید.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleWaBusinessPref}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                preferWaBusiness
                  ? 'bg-[#075E54] hover:bg-[#064c44] text-white border-[#075E54]'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>{preferWaBusiness ? 'اجبار واتساپ بیزینس: روشن' : 'تنظیم برای واتساپ بیزینس'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowWaBusinessGuide((v) => !v)}
              className="px-3 py-2 rounded-xl text-xs font-bold bg-white hover:bg-emerald-100/70 text-emerald-900 border border-emerald-300 transition flex items-center gap-1.5"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>راهنمای تنظیم گوشی</span>
              {showWaBusinessGuide ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {showWaBusinessGuide && (
          <div className="bg-white rounded-xl border border-emerald-200 p-4 text-xs text-slate-700 space-y-2.5 leading-relaxed">
            <div className="font-black text-slate-900 text-xs sm:text-sm">
              چطور روی گوشی اندروید (سامسونگ / شیائومی) کاری کنیم همیشه فقط واتساپ بیزینس باز شود؟
            </div>
            <ol className="list-decimal pr-5 space-y-1.5">
              <li>
                وارد <strong>تنظیمات گوشی (Settings)</strong> &larr; بخش <strong>برنامه‌ها (Apps)</strong> شوید.
              </li>
              <li>
                ابتدا روی <strong>WhatsApp (معمولی)</strong> بزنید &larr; وارد گزینه <strong>تنظیم به‌عنوان پیش‌فرض (Set as default / Open by default)</strong> شوید &larr; گزینه <strong>باز کردن لینک‌های پشتیبانی‌شده (Open supported links)</strong> را <strong>خاموش</strong> کرده و دکمه <strong>پاک کردن پیش‌فرض‌ها (Clear defaults)</strong> را بزنید.
              </li>
              <li>
                حالا به لیست برنامه‌ها برگردید و روی <strong>WhatsApp Business</strong> بزنید &larr; وارد <strong>تنظیم به‌عنوان پیش‌فرض (Open by default)</strong> شوید &larr; گزینه <strong>باز کردن لینک‌های پشتیبانی‌شده</strong> را <strong>روشن</strong> کنید و در بخش <strong>نشانی‌های وب پشتیبانی‌شده (Supported web addresses)</strong> تیک دامنه‌های <code dir="ltr" className="bg-slate-100 px-1 rounded">wa.me</code> و <code dir="ltr" className="bg-slate-100 px-1 rounded">api.whatsapp.com</code> را فعال کنید.
              </li>
              <li>
                برای <strong>بله، ایتا و روبیکا</strong>: با کلیک روی آیکون آن‌ها لینک مستقیم همان شماره باز و متن پیام کپی می‌شود؛ اگر مشتری در تنظیمات حریم خصوصی پیام‌رسان پیدا کردن با شماره را بسته باشد، کافی است یک‌بار دکمه <strong>«ذخیره مخاطب»</strong> کنار شماره را بزنید تا در ۱ ثانیه در گوشی ذخیره و بلافاصله داخل بله، ایتا و روبیکا نمایش داده شود.
              </li>
            </ol>
          </div>
        )}
      </div>

      {/* Search, Filter Tabs & Live Counters */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-slate-200 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5">
        <div className="relative w-full lg:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجوی شماره موبایل، نام، قطعه یا روش تماس..."
            className="w-full pr-10 pl-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-red-500 transition"
          />
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        </div>

        {/* Status Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-2 rounded-xl border transition flex items-center gap-1.5 ${
              statusFilter === 'all'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span>همه درخواست‌ها</span>
            <span className="font-mono px-1.5 py-0.5 rounded bg-black/15 text-[11px]">{requests.length}</span>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter('pending')}
            className={`px-3 py-2 rounded-xl border transition flex items-center gap-1.5 ${
              statusFilter === 'pending'
                ? 'bg-amber-600 text-white border-amber-600'
                : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>در انتظار تماس</span>
            <span className="font-mono px-1.5 py-0.5 rounded bg-black/10 text-[11px]">{pendingCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter('contacted')}
            className={`px-3 py-2 rounded-xl border transition flex items-center gap-1.5 ${
              statusFilter === 'contacted'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>تماس / پیام داده شد</span>
            <span className="font-mono px-1.5 py-0.5 rounded bg-black/10 text-[11px]">{contactedCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter('catalog')}
            className={`px-3 py-2 rounded-xl border transition flex items-center gap-1.5 ${
              statusFilter === 'catalog'
                ? 'bg-red-600 text-white border-red-600'
                : 'bg-red-50 text-red-800 border-red-200 hover:bg-red-100'
            }`}
          >
            <span>ورودی کاتالوگ</span>
            <span className="font-mono px-1.5 py-0.5 rounded bg-black/10 text-[11px]">{catalogLeadCount}</span>
          </button>
        </div>
      </div>

      {/* Requests Content */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 text-center">
            <div className="w-10 h-10 border-4 border-red-500/20 border-t-red-600 rounded-full animate-spin mx-auto mb-3"></div>
            <p className="text-xs text-slate-500">در حال دریافت لیست درخواست‌های مشتریان...</p>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="py-16 text-center text-slate-500 px-4">
            <Phone className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700 mb-1">درخواستی یافت نشد</h3>
            <p className="text-xs text-slate-400">
              هنوز شماره‌ای ثبت نشده است یا با فیلتر انتخابی همخوانی ندارد.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile & Tablet Card View (< lg) — Zero horizontal overflow & large thumb-friendly buttons */}
            <div className="lg:hidden divide-y divide-slate-200">
              {filteredRequests.map((req) => {
                const links = buildDirectLinks(req);
                const isBusy = updatingId === req.id;

                return (
                  <div
                    key={req.id}
                    className={`p-4 space-y-3 ${
                      req.isContacted ? 'bg-emerald-50/40' : 'bg-white'
                    }`}
                  >
                    {/* Top row: Phone + Status + Delete */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                              req.isContacted ? 'bg-emerald-500' : 'bg-red-500 animate-pulse'
                            }`}
                          />
                          <a
                            href={links.telHref}
                            onClick={() => handleDirectLinkClick(req, 'تماس تلفنی')}
                            dir="ltr"
                            className="font-mono font-black text-base text-slate-900 hover:text-red-600"
                          >
                            {links.local09}
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopyPhone(req)}
                            className="p-1 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900"
                            title="کپی شماره"
                          >
                            {copiedId === req.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                          {req.name && (
                            <span className="inline-flex items-center gap-1 text-slate-800 font-bold">
                              <User className="h-3 w-3 text-slate-400" />
                              {req.name}
                            </span>
                          )}
                          {req.category && (
                            <span
                              className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${
                                req.category.includes('کاتالوگ')
                                  ? 'bg-red-50 text-red-700 border-red-200'
                                  : 'bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                            >
                              {req.category}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(req.createdAt)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleSaveContactVCard(req)}
                          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                          title="ذخیره در مخاطبین گوشی (vCard)"
                        >
                          <UserPlus className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(req)}
                          className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50"
                          title="حذف درخواست"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Note */}
                    {req.note && (
                      <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 leading-relaxed">
                        {req.note}
                      </p>
                    )}

                    {/* Status Toggle */}
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => updateContactStatus(req, !req.isContacted, 'مشاهده شد')}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-bold transition ${
                        req.isContacted
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-amber-100 text-amber-900 border-amber-300'
                      } disabled:opacity-50`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {req.isContacted ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            <span>مشاهده / تماس گرفته شد</span>
                          </>
                        ) : (
                          <>
                            <CircleDashed className="h-4 w-4 text-amber-700 animate-spin" />
                            <span>در انتظار تماس و پیگیری</span>
                          </>
                        )}
                      </span>
                      {req.isContacted && req.contactMethod && (
                        <span className="text-[10px] font-medium opacity-85">{req.contactMethod}</span>
                      )}
                    </button>

                    {/* Direct Customer Chat Action Grid */}
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 pt-1">
                      <a
                        href={links.telHref}
                        onClick={() => handleDirectLinkClick(req, 'تماس تلفنی')}
                        className="py-2.5 px-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0" />
                        <span>تماس</span>
                      </a>

                      <a
                        href={links.waHref}
                        target={links.waIsSameTabIntent ? undefined : '_blank'}
                        rel={links.waIsSameTabIntent ? undefined : 'noopener noreferrer'}
                        onClick={() =>
                          handleDirectLinkClick(
                            req,
                            preferWaBusiness ? 'واتساپ بیزینس' : 'واتساپ'
                          )
                        }
                        className={`py-2.5 px-2 rounded-xl ${
                          preferWaBusiness
                            ? 'bg-[#075E54] hover:bg-[#064c44]'
                            : 'bg-[#25D366] hover:bg-[#1EB858]'
                        } text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm`}
                      >
                        <WhatsApp className="!w-4 !h-4 shrink-0" />
                        <span className="truncate">{preferWaBusiness ? 'واتساپ B' : 'واتساپ'}</span>
                      </a>

                      <a
                        href={links.telegramHref}
                        target={links.telegramIsSameTabIntent ? undefined : '_blank'}
                        rel={links.telegramIsSameTabIntent ? undefined : 'noopener noreferrer'}
                        onClick={() => handleDirectLinkClick(req, 'تلگرام', true)}
                        className="py-2.5 px-2 rounded-xl bg-[#229ED9] hover:bg-[#1B8BC2] text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm"
                      >
                        <Telegram className="!w-4 !h-4 shrink-0" />
                        <span>تلگرام</span>
                      </a>

                      <a
                        href={links.baleHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleDirectLinkClick(req, 'بله', true)}
                        className="py-2.5 px-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm"
                      >
                        <BaleIcon />
                        <span>بله</span>
                      </a>

                      <a
                        href={links.eitaaHref}
                        target={links.eitaaIsSameTabIntent ? undefined : '_blank'}
                        rel={links.eitaaIsSameTabIntent ? undefined : 'noopener noreferrer'}
                        onClick={() => handleDirectLinkClick(req, 'ایتا', true)}
                        className="py-2.5 px-2 rounded-xl bg-[#EF7F1A] hover:bg-[#D96E0F] text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm"
                      >
                        <EitaaIcon />
                        <span>ایتا</span>
                      </a>

                      <a
                        href={links.rubikaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleDirectLinkClick(req, 'روبیکا', true)}
                        className="py-2.5 px-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm"
                      >
                        <RubikaIcon />
                        <span>روبیکا</span>
                      </a>

                      <a
                        href={links.smsHref}
                        onClick={() => handleDirectLinkClick(req, 'پیامک')}
                        className="py-2.5 px-2 rounded-xl bg-slate-700 hover:bg-slate-800 text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm"
                      >
                        <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                        <span>پیامک</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleSaveContactVCard(req)}
                        className="py-2.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-[11px] font-bold flex items-center justify-center gap-1"
                      >
                        <UserPlus className="h-3.5 w-3.5 shrink-0" />
                        <span>ذخیره</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Table View (lg+) */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-3">وضعیت پیگیری</th>
                    <th className="py-3.5 px-3">شماره تماس مشتری</th>
                    <th className="py-3.5 px-3">نام / فروشگاه</th>
                    <th className="py-3.5 px-3">دسته‌بندی</th>
                    <th className="py-3.5 px-3">توضیحات و اقلام</th>
                    <th className="py-3.5 px-3">زمان ثبت</th>
                    <th className="py-3.5 px-3 text-center">ورود مستقیم به چت مشتری و تماس</th>
                    <th className="py-3.5 px-2 text-center">حذف</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRequests.map((req) => {
                    const links = buildDirectLinks(req);
                    const isBusy = updatingId === req.id;

                    return (
                      <tr
                        key={req.id}
                        className={`transition-colors ${
                          req.isContacted
                            ? 'bg-emerald-50/40 hover:bg-emerald-50/70'
                            : 'bg-white hover:bg-amber-50/40'
                        }`}
                      >
                        {/* Contacted / Viewed Toggle Column */}
                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => updateContactStatus(req, !req.isContacted, 'مشاهده شد')}
                            className={`inline-flex flex-col items-start gap-0.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition ${
                              req.isContacted
                                ? 'bg-emerald-100 text-emerald-800 border-emerald-300 hover:bg-emerald-200'
                                : 'bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-200'
                            } disabled:opacity-50`}
                            title={
                              req.isContacted
                                ? 'برای تغییر به «در انتظار پیگیری» کلیک کنید'
                                : 'برای علامت‌گذاری به عنوان «مشاهده / تماس گرفته شد» کلیک کنید'
                            }
                          >
                            <span className="inline-flex items-center gap-1.5">
                              {req.isContacted ? (
                                <>
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                                  <span>مشاهده / تماس شد</span>
                                </>
                              ) : (
                                <>
                                  <CircleDashed className="h-3.5 w-3.5 text-amber-700 animate-spin" />
                                  <span>در انتظار تماس</span>
                                </>
                              )}
                            </span>
                            {req.isContacted && (req.contactMethod || req.contactedAt) && (
                              <span className="text-[10px] font-medium text-emerald-700/90 flex items-center gap-1">
                                <Eye className="h-2.5 w-2.5" />
                                <span>{req.contactMethod || 'مشاهده شد'}</span>
                                {req.contactedAt && <span>• {formatDate(req.contactedAt)}</span>}
                              </span>
                            )}
                          </button>
                        </td>

                        {/* Phone Number */}
                        <td className="py-3.5 px-3 font-bold text-slate-900 font-mono text-sm whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                req.isContacted ? 'bg-emerald-500' : 'bg-red-500 animate-pulse'
                              }`}
                            ></span>
                            <span dir="ltr">{links.local09}</span>
                            <button
                              type="button"
                              onClick={() => handleCopyPhone(req)}
                              className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                              title="کپی شماره"
                            >
                              {copiedId === req.id ? (
                                <Check className="h-3.5 w-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSaveContactVCard(req)}
                              className="p-1 rounded-md text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 transition"
                              title="ذخیره سریع مخاطب (.vcf) برای پیام‌رسان‌های داخلی"
                            >
                              <UserPlus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>

                        {/* Customer Name */}
                        <td className="py-3.5 px-3 font-medium text-slate-800 whitespace-nowrap">
                          {req.name ? (
                            <div className="flex items-center gap-1.5">
                              <User className="h-3.5 w-3.5 text-slate-400" />
                              <span>{req.name}</span>
                            </div>
                          ) : (
                            <span className="text-slate-400 italic">نامشخص</span>
                          )}
                        </td>

                        {/* Category */}
                        <td className="py-3.5 px-3 whitespace-nowrap">
                          {req.category ? (
                            <span
                              className={`px-2.5 py-1 rounded-lg font-medium border ${
                                req.category.includes('کاتالوگ')
                                  ? 'bg-red-50 text-red-700 border-red-200 font-bold'
                                  : 'bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                            >
                              {req.category}
                            </span>
                          ) : (
                            <span className="text-slate-400 italic">عمومی</span>
                          )}
                        </td>

                        {/* Note */}
                        <td className="py-3.5 px-3 max-w-xs text-slate-600 leading-relaxed">
                          {req.note ? (
                            <div className="line-clamp-2" title={req.note}>
                              {req.note}
                            </div>
                          ) : (
                            <span className="text-slate-400 italic">بدون یادداشت</span>
                          )}
                        </td>

                        {/* CreatedAt */}
                        <td className="py-3.5 px-3 text-slate-500 whitespace-nowrap font-medium">
                          <div className="flex items-center gap-1 text-[11px]">
                            <Calendar className="h-3 w-3 text-slate-400" />
                            <span>{formatDate(req.createdAt)}</span>
                          </div>
                        </td>

                        {/* Multi-App Direct Person Chat & Call Links */}
                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <div className="flex items-center justify-center gap-1.5">
                            {/* Direct Phone Call */}
                            <a
                              href={links.telHref}
                              onClick={() => handleDirectLinkClick(req, 'تماس تلفنی')}
                              className="w-8 h-8 rounded-lg bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-sm transition"
                              title={`تماس تلفنی مستقیم با ${links.local09}`}
                            >
                              <Phone className="h-4 w-4" />
                            </a>

                            {/* WhatsApp / WhatsApp Business */}
                            <a
                              href={links.waHref}
                              target={links.waIsSameTabIntent ? undefined : '_blank'}
                              rel={links.waIsSameTabIntent ? undefined : 'noopener noreferrer'}
                              onClick={() =>
                                handleDirectLinkClick(
                                  req,
                                  preferWaBusiness ? 'واتساپ بیزینس' : 'واتساپ'
                                )
                              }
                              className={`relative w-8 h-8 rounded-lg ${
                                preferWaBusiness
                                  ? 'bg-[#075E54] hover:bg-[#064c44]'
                                  : 'bg-[#25D366] hover:bg-[#1EB858]'
                              } text-white flex items-center justify-center shadow-sm transition`}
                              title={
                                preferWaBusiness
                                  ? `باز کردن مستقیم چت ${links.local09} در واتساپ بیزینس`
                                  : `باز کردن مستقیم چت ${links.local09} در واتساپ`
                              }
                            >
                              <WhatsApp className="!w-4 !h-4" />
                              {preferWaBusiness && (
                                <span className="absolute -top-1 -left-1 bg-emerald-400 text-slate-950 text-[8px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center shadow">
                                  B
                                </span>
                              )}
                            </a>

                            {/* Telegram Direct Chat */}
                            <a
                              href={links.telegramHref}
                              target={links.telegramIsSameTabIntent ? undefined : '_blank'}
                              rel={links.telegramIsSameTabIntent ? undefined : 'noopener noreferrer'}
                              onClick={() => handleDirectLinkClick(req, 'تلگرام', true)}
                              className="w-8 h-8 rounded-lg bg-[#229ED9] hover:bg-[#1B8BC2] text-white flex items-center justify-center shadow-sm transition"
                              title={`ورود مستقیم به چت ${links.local09} در تلگرام با متن آماده`}
                            >
                              <Telegram className="!w-4 !h-4" />
                            </a>

                            {/* Bale Direct Chat */}
                            <a
                              href={links.baleHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => handleDirectLinkClick(req, 'بله', true)}
                              className="w-8 h-8 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white flex items-center justify-center shadow-sm transition"
                              title={`ورود مستقیم به چت ${links.local09} در بله (ble.ir/${links.intl98}) + کپی متن پیام`}
                            >
                              <BaleIcon />
                            </a>

                            {/* Eitaa Direct Chat */}
                            <a
                              href={links.eitaaHref}
                              target={links.eitaaIsSameTabIntent ? undefined : '_blank'}
                              rel={links.eitaaIsSameTabIntent ? undefined : 'noopener noreferrer'}
                              onClick={() => handleDirectLinkClick(req, 'ایتا', true)}
                              className="w-8 h-8 rounded-lg bg-[#EF7F1A] hover:bg-[#D96E0F] text-white flex items-center justify-center shadow-sm transition"
                              title={`ورود مستقیم به چت ${links.local09} در ایتا + کپی متن پیام`}
                            >
                              <EitaaIcon />
                            </a>

                            {/* Rubika Direct Chat */}
                            <a
                              href={links.rubikaHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => handleDirectLinkClick(req, 'روبیکا', true)}
                              className="w-8 h-8 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white flex items-center justify-center shadow-sm transition"
                              title={`ورود مستقیم به چت ${links.local09} در روبیکا + کپی متن پیام`}
                            >
                              <RubikaIcon />
                            </a>

                            {/* SMS */}
                            <a
                              href={links.smsHref}
                              onClick={() => handleDirectLinkClick(req, 'پیامک')}
                              className="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-800 text-white flex items-center justify-center shadow-sm transition"
                              title={`ارسال پیامک (SMS) مستقیم به ${links.local09}`}
                            >
                              <MessageSquare className="h-4 w-4" />
                            </a>
                          </div>
                        </td>

                        {/* Delete */}
                        <td className="py-3.5 px-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleDelete(req)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                            title="حذف درخواست"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CallRequests;
