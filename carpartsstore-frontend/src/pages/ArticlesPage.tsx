import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowLeft, Layers, Wrench, Shield, Store, FileText } from 'lucide-react';
import SEO from '../components/SEO';
import { SEO_ARTICLES } from '../data/articlesData';
import { SITE_URL, generateBreadcrumbData } from '../utils/seoConfig';

const FILTER_TABS = [
  { key: 'all', label: 'همه مقالات', icon: BookOpen },
  { key: 'kharejat', label: 'خارجات خودرو', icon: Layers },
  { key: 'pich-mohre', label: 'پیچ و مهره', icon: Wrench },
  { key: 'arm', label: 'آرم و علائم', icon: Shield },
  { key: 'wholesale', label: 'بازار چراغ برق', icon: Store },
] as const;

const ArticlesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filtered = activeTab === 'all'
    ? SEO_ARTICLES
    : SEO_ARTICLES.filter((a) => a.categoryKey === activeTab);

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'دانشنامه و مقالات تخصصی پین‌پارت (خارجات، پیچ و مهره و آرم خودرو)',
    description:
      'مقالات تخصصی راهنمای خرید عمده خارجات خودرو، شناخت گریدهای پیچ و مهره خودرویی، راهنمای آرم‌های فابریک و نکات خرید از بازار چراغ برق تهران.',
    url: `${SITE_URL}/articles`,
    blogPost: SEO_ARTICLES.map((a) => ({
      '@type': 'BlogPosting',
      headline: a.title,
      description: a.metaDescription,
      url: `${SITE_URL}/articles/${a.slug}`,
      datePublished: a.publishedAt,
      dateModified: a.updatedAt,
      image: `${SITE_URL}${a.coverImage}`,
      author: {
        '@type': 'Organization',
        name: 'پین‌پارت (Pinparts)',
      },
    })),
  };

  const breadcrumb = generateBreadcrumbData([
    { name: 'صفحه اصلی', url: `${SITE_URL}/` },
    { name: 'مقالات و راهنمای تخصصی', url: `${SITE_URL}/articles` },
  ]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20" dir="rtl">
      <SEO
        title="مقالات تخصصی خارجات، پیچ و مهره و آرم خودرو | دانشنامه پین‌پارت"
        description="مرجع آموزشی و راهنمای خرید عمده خارجات خودرو، شناخت گریدهای پیچ و مهره (8.8 و 10.9)، آرم و علائم فابریک و نکات تخصصی بازار چراغ برق تهران."
        keywords="مقالات خارجات خودرو, راهنمای خرید پیچ و مهره خودرو, راهنمای آرم خودرو, گرید پیچ خودرو, بازار چراغ برق تهران, پین پارت"
        canonicalPath="/articles"
        structuredData={[blogSchema, breadcrumb]}
      />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/70 border border-red-800/70 text-red-400 text-xs font-bold mb-3">
                <BookOpen className="h-3.5 w-3.5" />
                <span>دانشنامه فنی و راهنمای همکاران لوازم یدکی</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                مقالات تخصصی <span className="text-red-500">خارجات، پیچ و مهره و آرم خودرو</span>
              </h1>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                راهنمای عملی تشخیص متریال فابریک، جداول فنی گریدهای پیچ و مهره، کدهای پرمصرف ایران‌خودرو و سایپا و نکات خرید دست‌اول از بازار چراغ برق تهران.
              </p>
            </div>

            <Link
              to="/catalogs"
              className="inline-flex items-center gap-2 px-5 py-3 bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-bold rounded-xl transition shrink-0"
            >
              <FileText className="h-4 w-4" />
              <span>مشاهده و دانلود کاتالوگ‌های PDF</span>
            </Link>
          </div>

          {/* Filter Tabs */}
          <div className="mt-8 flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition ${
                    isActive
                      ? 'bg-red-600 text-white border-red-500 shadow'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group bg-slate-900 border border-slate-800 hover:border-red-500/50 rounded-2xl overflow-hidden flex flex-col justify-between transition-all shadow-lg hover:-translate-y-1"
            >
              <div>
                <Link to={`/articles/${article.slug}`} className="block relative aspect-[16/9] bg-slate-950 overflow-hidden">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    width="1280"
                    height="720"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-slate-950/85 backdrop-blur-md text-white text-[11px] font-bold rounded-lg border border-slate-700/80 shadow">
                    {article.categoryLabel}
                  </span>
                  <span className="absolute bottom-2.5 left-3 px-2 py-0.5 bg-red-600/90 backdrop-blur-sm text-white text-[10px] font-bold rounded-md shadow">
                    ایران‌خودرو • سایپا • خارجی
                  </span>
                </Link>

                <div className="p-5">
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mb-2.5">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-red-400" />
                      {article.readTime}
                    </span>
                    <span>•</span>
                    <span>تیم فنی پین‌پارت</span>
                  </div>

                  <Link to={`/articles/${article.slug}`}>
                    <h2 className="text-base sm:text-lg font-extrabold text-white group-hover:text-red-400 transition-colors leading-snug">
                      {article.title}
                    </h2>
                  </Link>

                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <Link
                  to={article.categoryPath}
                  className="text-[11px] font-bold text-slate-400 hover:text-white transition"
                >
                  {article.categoryLabel}
                </Link>
                <Link
                  to={`/articles/${article.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-red-400 hover:text-red-300"
                >
                  <span>مطالعه مقاله</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArticlesPage;
