import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowLeft, ChevronLeft, FileText } from 'lucide-react';
import { SEO_ARTICLES } from '../data/articlesData';

const HomeArticlesSection: React.FC = () => {
  const featuredArticles = SEO_ARTICLES.slice(0, 6);

  return (
    <section
      id="articles-section"
      className="py-16 sm:py-20 bg-slate-900 text-slate-100 border-t border-slate-800"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 pb-5 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/70 border border-amber-700/60 text-amber-400 text-xs font-bold mb-3">
              <BookOpen className="h-3.5 w-3.5" />
              <span>مجله فنی و راهنمای خرید عمده</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              مقالات تخصصی <span className="text-red-500">خارجات، پیچ و مهره و آرم خودرو</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed">
              راهنمای کاربردی تشخیص متریال فابریک، جدول گریدهای پیچ و مهره خودرویی، تطابق کد خارها و نکات خرید دست‌اول در بازار چراغ برق تهران
            </p>
          </div>

          <Link
            to="/articles"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-bold rounded-xl transition shadow-md shrink-0"
          >
            <FileText className="h-4 w-4" />
            <span>مشاهده همه مقالات ({SEO_ARTICLES.length})</span>
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </div>

        {/* Featured Article Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredArticles.map((article) => (
            <article
              key={article.slug}
              className="group bg-slate-950 border border-slate-800 hover:border-red-500/60 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-lg"
            >
              <div>
                <Link
                  to={`/articles/${article.slug}`}
                  className="block relative aspect-[16/9] bg-slate-950 overflow-hidden"
                >
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    width="1280"
                    height="720"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent pointer-events-none" />
                  <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 bg-slate-950/85 backdrop-blur-md text-white text-[10px] font-bold rounded-md border border-slate-700/80 shadow">
                    {article.categoryLabel}
                  </span>
                  <span className="absolute bottom-2 left-2.5 px-2 py-0.5 bg-red-600/90 text-white text-[9px] font-bold rounded shadow">
                    داخلی و خارجی
                  </span>
                </Link>

                <div className="p-4">
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-2">
                    <Clock className="h-3.5 w-3.5 text-red-400" />
                    <span>{article.readTime}</span>
                  </div>

                  <Link to={`/articles/${article.slug}`}>
                    <h3 className="text-sm font-extrabold text-white group-hover:text-red-400 transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-slate-400 mt-2 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <Link
                  to={article.categoryPath}
                  className="text-[11px] text-slate-500 hover:text-slate-300 transition"
                >
                  {article.categoryLabel}
                </Link>
                <Link
                  to={`/articles/${article.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-red-400 hover:text-red-300"
                >
                  <span>ادامه مطلب</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeArticlesSection;
