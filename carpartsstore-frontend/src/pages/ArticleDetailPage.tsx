import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Phone, ChevronLeft, HelpCircle } from 'lucide-react';
import SEO from '../components/SEO';
import { SEO_ARTICLES } from '../data/articlesData';
import { SITE_URL, generateBreadcrumbData, generateFAQData } from '../utils/seoConfig';

const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = SEO_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-[60vh] bg-slate-950 text-white flex flex-col items-center justify-center p-6" dir="rtl">
        <SEO title="مقاله مورد نظر یافت نشد | پین‌پارت" noindex />
        <h1 className="text-2xl font-black mb-3">مقاله مورد نظر یافت نشد</h1>
        <Link to="/articles" className="px-5 py-2.5 bg-red-600 hover:bg-red-500 rounded-xl text-sm font-bold">
          بازگشت به لیست مقالات
        </Link>
      </div>
    );
  }

  const relatedArticles = SEO_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    image: [`${SITE_URL}${article.coverImage}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: 'fa-IR',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/articles/${article.slug}`,
    },
    author: {
      '@type': 'Organization',
      name: 'پین‌پارت (Pinparts)',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'پین‌پارت (Pinparts)',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.jpg`,
      },
    },
  };

  const breadcrumbSchema = generateBreadcrumbData([
    { name: 'صفحه اصلی', url: `${SITE_URL}/` },
    { name: 'مقالات تخصصی', url: `${SITE_URL}/articles` },
    { name: article.title, url: `${SITE_URL}/articles/${article.slug}` },
  ]);

  const schemas: object[] = [articleSchema, breadcrumbSchema];
  if (article.faqs.length > 0) {
    schemas.push(generateFAQData(article.faqs));
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20" dir="rtl">
      <SEO
        title={article.metaTitle}
        description={article.metaDescription}
        keywords={article.keywords}
        image={article.coverImage}
        type="article"
        canonicalPath={`/articles/${article.slug}`}
        publishedTime={article.publishedAt}
        modifiedTime={article.updatedAt}
        structuredData={schemas}
      />

      {/* Top Breadcrumb & Title */}
      <div className="bg-slate-900 border-b border-slate-800 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">صفحه اصلی</Link>
            <span>/</span>
            <Link to="/articles" className="hover:text-white">مقالات تخصصی</Link>
            <span>/</span>
            <span className="text-red-400 font-bold">{article.categoryLabel}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-snug">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-red-400" />
              <span>{article.readTime}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-amber-400" />
              <span>نویسنده: واحد فنی پین‌پارت (بازار چراغ برق)</span>
            </span>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 mt-8 space-y-8">
        {/* Editorial Hero Cover Poster */}
        <figure className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900 aspect-[16/9]">
          <img
            src={article.coverImage}
            alt={article.title}
            width="1280"
            height="720"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
          <figcaption className="absolute bottom-3 right-3 left-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
            <span className="px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md text-slate-200 border border-slate-700/80">
              دانشنامه تخصصی پین‌پارت • {article.categoryLabel}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-red-600/90 text-white shadow">
              ایران‌خودرو • سایپا • خودروهای چینی و خارجی
            </span>
          </figcaption>
        </figure>

        {/* Table of Contents */}
        <nav className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs font-extrabold text-amber-400 mb-2.5">سرفصل‌های این راهنما:</div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
            {article.sections.map((sec, idx) => (
              <li key={idx}>
                <a href={`#section-${idx}`} className="hover:text-red-400 transition">
                  {idx + 1}. {sec.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sections */}
        {article.sections.map((sec, idx) => (
          <section
            key={idx}
            id={`section-${idx}`}
            className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
              {sec.heading}
            </h2>

            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-sm sm:text-base text-slate-300 leading-8 text-justify">
                {p}
              </p>
            ))}

            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="space-y-2.5 pt-2">
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-red-500 shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {sec.table && (
              <div className="overflow-x-auto pt-2">
                <table className="w-full text-right text-xs sm:text-sm border border-slate-800 rounded-xl overflow-hidden">
                  <thead className="bg-slate-950 text-amber-400 font-bold">
                    <tr>
                      {sec.table.headers.map((h, hIdx) => (
                        <th key={hIdx} className="py-3 px-4 border-b border-slate-800">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-900/80">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-800/40">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3 px-4 text-slate-200 ${cIdx === 0 ? 'font-bold text-white' : ''}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        {/* Article FAQs */}
        {article.faqs.length > 0 && (
          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-red-500" />
              <span>پرسش‌های متداول</span>
            </h2>
            <div className="space-y-4">
              {article.faqs.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <h3 className="font-bold text-sm sm:text-base text-white mb-1.5">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Wholesale CTA Banner */}
        <div className="rounded-2xl bg-gradient-to-l from-red-950/70 via-slate-900 to-slate-900 border border-red-800/50 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-white">نیاز به استعلام قیمت عمده دارید؟</h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              مستقیماً از بازار چراغ برق تهران سفارش دهید و همان روز تحویل باربری بگیرید.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to={article.ctaPath}
              className="inline-flex items-center gap-1.5 px-5 py-3 bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-bold rounded-xl transition"
            >
              <span>{article.ctaLabel}</span>
              <ChevronLeft className="h-4 w-4" />
            </Link>
            <a
              href="tel:09196408805"
              className="inline-flex items-center gap-1.5 px-4 py-3 bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold rounded-xl border border-slate-700 font-mono"
            >
              <Phone className="h-4 w-4 text-red-400" />
              <span>09196408805</span>
            </a>
          </div>
        </div>

        {/* Related Articles */}
        <div className="pt-6 border-t border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base sm:text-lg font-black text-white">مقالات مرتبط</h3>
            <Link to="/articles" className="text-xs font-bold text-red-400 hover:underline inline-flex items-center gap-1">
              <ArrowRight className="h-3.5 w-3.5" />
              <span>همه مقالات</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                to={`/articles/${rel.slug}`}
                className="group rounded-xl bg-slate-900 border border-slate-800 hover:border-red-500/50 transition flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
                    <img
                      src={rel.coverImage}
                      alt={rel.title}
                      width="1280"
                      height="720"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-slate-950/85 text-[10px] font-bold text-red-400">
                      {rel.categoryLabel}
                    </span>
                  </div>
                  <div className="p-3.5 pb-1">
                    <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                      {rel.title}
                    </h4>
                  </div>
                </div>
                <span className="text-[11px] text-slate-400 px-3.5 pb-3.5 pt-2">{rel.readTime}</span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

export default ArticleDetailPage;
