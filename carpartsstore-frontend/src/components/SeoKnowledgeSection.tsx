import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Wrench,
  Shield,
  Tag,
  CheckCircle2,
  ChevronLeft,
  BookOpen,
  Store,
  FileText,
  Clock,
} from 'lucide-react';
import { SEO_ARTICLES } from '../data/articlesData';

const KEYWORD_TAGS = [
  { label: 'خارجات ماشین', path: '/category/10/خارجات' },
  { label: 'خرید عمده خارجات خودرو', path: '/category/10/خارجات' },
  { label: 'انواع خار و بست ماشین', path: '/category/10/خارجات' },
  { label: 'خار تودری ۲۰۶ فوم‌دار و ۴۰۵', path: '/articles/khar-todari-shalgir-separ-peugeot-pride-tiba-guide' },
  { label: 'خار آمپولی و فشاری', path: '/category/10/خارجات' },
  { label: 'خار شلگیر و خار سپر', path: '/articles/khar-todari-shalgir-separ-peugeot-pride-tiba-guide' },
  { label: 'خار زه درب و آبگیر شیشه', path: '/category/10/خارجات' },
  { label: 'پیچ و مهره خودرو', path: '/category/11/پیچ-و-مهره' },
  { label: 'خرید عمده پیچ و مهره ماشین', path: '/category/11/پیچ-و-مهره' },
  { label: 'پیچ سرسیلندر و پیچ چرخ', path: '/articles/pich-charkh-sarsilander-jelobandi-guide' },
  { label: 'پیچ طبق، جلوبندی و کارتل', path: '/articles/pich-charkh-sarsilander-jelobandi-guide' },
  { label: 'خار مهره فلزی و مهره قفلی', path: '/articles/khar-mohre-washer-bast-khodro-guide' },
  { label: 'واشر فنری، مسی و اشپیل', path: '/articles/khar-mohre-washer-bast-khodro-guide' },
  { label: 'آرم و علائم خودرو', path: '/category/12/آرم-و-علائم' },
  { label: 'آرم جلوپنجره و صندوق عقب', path: '/articles/arm-jalopanjereh-sandogh-dena-tara-shahin-guide' },
  { label: 'آرم دنا پلاس، تارا و شاهین', path: '/articles/arm-jalopanjereh-sandogh-dena-tara-shahin-guide' },
  { label: 'آرم اطلس، سهند و کوییک', path: '/saipa-parts' },
  { label: 'لوازم یدکی ایران خودرو', path: '/irankhodro-parts' },
  { label: 'خارجات پژو ۲۰۶ و ۴۰۵ و پارس', path: '/irankhodro-parts' },
  { label: 'لوازم یدکی سایپا', path: '/saipa-parts' },
  { label: 'خار و پیچ پراید، تیبا و کوییک', path: '/saipa-parts' },
  { label: 'آرم و خارجات خودروهای چینی', path: '/chinese-parts' },
  { label: 'آرم جک S5، هایما و لاماری', path: '/articles/chinese-cars-parts-clips-emblems-guide' },
  { label: 'دانلود کاتالوگ PDF پین‌پارت', path: '/catalogs' },
  { label: 'بورس پیچ و مهره چراغ برق تهران', path: '/contact-us' },
];

const SeoKnowledgeSection: React.FC = () => {
  return (
    <section className="bg-slate-950 py-16 sm:py-20 border-t border-slate-800/80 text-slate-100" dir="rtl">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Top Header Badge */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/70 border border-red-700/60 text-red-400 text-xs sm:text-sm font-bold mb-4 shadow-lg">
            <BookOpen className="h-4 w-4" />
            <span>دانشنامه و راهنمای تخصصی بازار قطعات</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-snug">
            مرجع تخصصی خارجات خودرو، پیچ و مهره ماشین و آرم و علائم فابریک
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-300 mt-3 leading-relaxed">
            تأمین دست‌اول انواع خار و بست پلیمری و فلزی، پیچ و مهره استاندارد گرید 8.8 و 10.9 و آرم‌های شرکتی ایران‌خودرو، سایپا و چینی در بازار چراغ برق تهران (امیرکبیر)
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {/* Card 1: خارجات ماشین */}
          <article className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-red-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-400">
                  <Layers className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    خارجات خودرو چیست و چه قطعاتی را شامل می‌شود؟
                  </h3>
                  <span className="text-xs text-red-400 font-medium">اتصالات پلیمری PA66 و POM بدنه و تریم</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                اصطلاح <strong className="text-white">خارجات خودرو</strong> در بازار چراغ برق و صنعت خودروسازی به کلیه خارها، بست‌ها، پین‌ها، بوش‌ها، اورینگ‌ها و اتصالات ریز اطلاق می‌شود که برای مهار و نصب قطعات تریم داخلی، سپر، شلگیر و بدنه خودرو کاربرد دارند.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>خار تودری و رودری:</strong> پژو ۴۰۵ (سبز، سفید، زرد، مشکی)، ۲۰۶ فوم‌دار، سمند، تندر ۹۰ و پراید</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>خار آمپولی، شلگیر و سپر:</strong> خارهای قارچی و فشاری مقاوم در برابر رطوبت و ضربه سنگ‌ریزه</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>خار میل کاپوت، سقف و ستون:</strong> تولید شده از مواد نو نشکن با فیتینگ دقیق کارخانه‌ای</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">مناسب ایران‌خودرو، سایپا و خودروهای چینی</span>
              <Link to="/category/10/خارجات" className="inline-flex items-center gap-1 text-xs font-bold text-red-400 hover:text-red-300">
                <span>مشاهده کاتالوگ خارجات</span>
                <ChevronLeft className="h-4 w-4" />
              </Link>
            </div>
          </article>

          {/* Card 2: پیچ و مهره خودرویی */}
          <article className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-amber-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-600/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Wrench className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    پیچ و مهره خودرو، خار مهره و واشرجات استاندارد
                  </h3>
                  <span className="text-xs text-amber-400 font-medium">گرید خشکه 8.8، 10.9 و 12.9 با گام رزوه دقیق</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                <strong className="text-white">پیچ و مهره خودرویی</strong> شامل پیچ سرسیلندر، پیچ چرخ، پیچ طبق، پیچ کالیپر ترمز، پیچ کارتل، مهره قفلی و خار مهره فلزی باید از فولاد سخت‌کاری‌شده با آبکاری ضدزنگ گالوانیزه یا داکرومات تولید شود تا در برابر لرزش موتور و گشتاور بالا هرز یا بریده نشود.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>پیچ‌های حساس موتوری و چرخ:</strong> سرسیلندر تمام‌رزوه و نیم‌رزوه، پیچ چرخ پژو، سمند، پراید و تیبا</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>پیچ‌های جلوبندی و بدنه:</strong> پیچ طبق، کمک‌فنر، سپر، شلگیر، سینی فن و خار مهره فلزی</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">آبکاری داکرومات، گالوانیزه و فسفاته</span>
              <Link to="/category/11/پیچ-و-مهره" className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300">
                <span>مشاهده پیچ و مهره خودرو</span>
                <ChevronLeft className="h-4 w-4" />
              </Link>
            </div>
          </article>

          {/* Card 3: آرم و علائم فابریک شرکتی */}
          <article className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-blue-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    آرم و علائم فابریک شرکتی خودرو (داخلی و چینی)
                  </h3>
                  <span className="text-xs text-blue-400 font-medium">بیش از ۱۷۰ قلم آرم جلوپنجره، صندوق و قالپاق</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                پین‌پارت یکی از کامل‌ترین کلکسیون‌های <strong className="text-white">آرم و علائم خودرو</strong> را با آبکاری کروم سه‌لایه مقاوم در برابر آفتاب و کارواش و چسب فوم صنعتی دوطرفه برای تمامی محصولات ایران‌خودرو، سایپا و خودروهای چینی تأمین می‌کند.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                  <span><strong>آرم ایران‌خودرو و سایپا:</strong> پژو ۴۰۵، پارس، ۲۰۶، ۲۰۷، دنا، تارا، رانا، پراید، تیبا، ساینا، کوییک، شاهین، اطلس و سهند</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                  <span><strong>آرم خودروهای چینی:</strong> جک S3/S5/J4، هایما، چانگان، دانگ‌فنگ، برلیانس، لاماری و FMC</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">در دو مدل پایه‌دار جلوپنجره و چسبی صندوق</span>
              <Link to="/category/12/آرم-و-علائم" className="inline-flex items-center gap-1 text-xs font-bold text-blue-400 hover:text-blue-300">
                <span>مشاهده آرم و علائم خودرو</span>
                <ChevronLeft className="h-4 w-4" />
              </Link>
            </div>
          </article>

          {/* Card 4: پخش عمده بازار چراغ برق */}
          <article className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-emerald-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-600/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Store className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    پخش عمده لوازم یدکی در بازار چراغ برق تهران
                  </h3>
                  <span className="text-xs text-emerald-400 font-medium">ارسال روزانه باربری شوش به سراسر کشور</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                بازار خیابان امیرکبیر و ملت تهران قطب اصلی توزیع ملزومات و قطعات یدکی ریز در ایران است. پین‌پارت (پاساژ کوشانپور، طبقه دوم، پلاک ۶۹) با حذف واسطه‌ها، سفارش‌های عمده فروشگاه‌های سراسر کشور را با قیمت دست‌اول و بسته‌بندی بارکددار ارسال می‌کند.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>سفارش سریع از روی کاتالوگ PDF:</strong> دریافت پیش‌فاکتور همکاری در کمتر از ۲۰ دقیقه</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>فروش ۱۰۰٪ انحصاری عمده:</strong> ویژه فروشگاه‌های لوازم یدکی، صافکاری، تودوزی و پخش‌های استانی</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">تحویل همان‌روز به باربری</span>
              <Link to="/catalogs" className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 hover:text-emerald-300">
                <span>مشاهده و دانلود کاتالوگ‌ها</span>
                <ChevronLeft className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </div>

        {/* Technical Articles Showcase Strip */}
        <div className="mb-12 bg-slate-900/70 border border-slate-800 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 mb-1">
                <FileText className="h-4 w-4" />
                <span>مقالات و راهنمای خرید تخصصی</span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-white">
                آخرین راهنماهای فنی خارجات، پیچ و مهره و آرم خودرو
              </h3>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-1 text-xs font-bold text-red-400 hover:text-red-300 shrink-0"
            >
              <span>مشاهده همه مقالات</span>
              <ChevronLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SEO_ARTICLES.slice(0, 3).map((art) => (
              <Link
                key={art.slug}
                to={`/articles/${art.slug}`}
                className="group rounded-xl bg-slate-950/80 border border-slate-800 hover:border-red-500/50 transition flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative aspect-[16/9] bg-slate-900 overflow-hidden">
                    <img
                      src={art.coverImage}
                      alt={art.title}
                      width="1280"
                      height="720"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-slate-950/85 text-red-400 text-[10px] font-bold border border-slate-700/80">
                      {art.categoryLabel}
                    </span>
                  </div>
                  <div className="p-4 pb-2">
                    <div className="flex items-center justify-end text-[11px] mb-1.5">
                      <span className="text-slate-500 inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {art.readTime}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors leading-snug line-clamp-2">
                      {art.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">{art.excerpt}</p>
                  </div>
                </div>
                <div className="mx-4 mb-4 mt-2 pt-2.5 border-t border-slate-800/80 text-[11px] font-bold text-slate-300 group-hover:text-white inline-flex items-center gap-1">
                  <span>مطالعه راهنما</span>
                  <ChevronLeft className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Keyword Navigation Chips (High SEO Impact Internal Links) */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4 text-slate-200">
            <Tag className="h-4 w-4 text-red-500" />
            <h4 className="text-sm sm:text-base font-bold text-white">
              دسترسی سریع به دسته‌بندی‌ها و کلمات پرتکرار بازار چراغ برق:
            </h4>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            {KEYWORD_TAGS.map((tag, idx) => (
              <Link
                key={idx}
                to={tag.path}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-red-600/20 border border-slate-700/80 hover:border-red-500/50 text-slate-300 hover:text-white text-xs sm:text-sm transition-all duration-200"
              >
                <span>#</span>
                <span>{tag.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeoKnowledgeSection;
