import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[65vh] bg-slate-950 text-slate-100 flex flex-col items-center justify-center px-4 py-20 text-center" dir="rtl">
      <SEO
        title="صفحه پیدا نشد (404) | پین‌پارت"
        description="صفحه مورد نظر شما در وب‌سایت پین‌پارت یافت نشد."
        noindex
      />
      <div className="text-6xl font-black text-red-500 mb-3 font-mono">404</div>
      <h1 className="text-2xl sm:text-3xl font-black text-white">صفحه مورد نظر پیدا نشد</h1>
      <p className="mt-3 text-sm text-slate-400 max-w-md leading-relaxed">
        ممکن است آدرس صفحه تغییر کرده یا حذف شده باشد. از لینک‌های زیر می‌توانید وارد کاتالوگ محصولات پین‌پارت شوید.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white text-sm font-bold rounded-xl transition"
        >
          بازگشت به صفحه اصلی
        </Link>
        <Link
          to="/products"
          className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold rounded-xl border border-slate-700 transition"
        >
          مشاهده همه محصولات
        </Link>
        <Link
          to="/catalogs"
          className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 text-sm font-bold rounded-xl border border-slate-800 transition"
        >
          کاتالوگ‌های PDF
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
