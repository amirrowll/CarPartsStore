import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Tag, Car, Shield, Phone, Package, CheckCircle, Truck, ShieldCheck, HelpCircle, BookOpen, ChevronLeft } from 'lucide-react';
import { WhatsApp, Telegram } from '@mui/icons-material';
import { productApi, categoryApi, completeImageUrl } from '../services/api';
import type { Product } from '../types';
import SEO from '../components/SEO';
import {
  SEO_CONFIG,
  SITE_URL,
  DEFAULT_IMAGE,
  getCategoryCanonicalPath,
  generateBreadcrumbData,
  generateFAQData,
} from '../utils/seoConfig';
import { SEO_ARTICLES } from '../data/articlesData';
import CallRequestModal from '../components/CallRequestModal';

const buildProductFaqs = (product: Product) => [
  {
    question: `آیا قطعه ${product.name} با کیفیت فابریک عرضه می‌شود؟`,
    answer: `بله، قطعه ${product.name} در پین‌پارت (Pinparts) با استاندارد خط تولید و ضمانت اصالت و سلامت فیزیکی به صورت عمده عرضه می‌شود.`,
  },
  {
    question: `نحوه استعلام قیمت و خرید عمده ${product.name} چگونه است؟`,
    answer: 'فروش پین‌پارت منحصراً عمده و همکاری است. برای دریافت قیمت روز بازار چراغ برق و پیش‌فاکتور می‌توانید فرم استعلام را ثبت کنید یا با ۰۹۱۹۶۴۰۸۸۰۵ تماس بگیرید.',
  },
  {
    question: `آیا قطعه ${product.name} برای خودروهای داخلی و چینی مناسب است؟`,
    answer: product.compatibleCars
      ? `این قطعه برای خودروهای ${product.compatibleCars} سازگار و مناسب می‌باشد.`
      : 'برای اطمینان از تطابق دقیق قطعه با مدل خودروی مدنظر، با کارشناسان فروش پین‌پارت تماس بگیرید.',
  },
];

const buildStructuredData = (product: Product, imageUrl: string) => {
  const productUrl = `${SITE_URL}/products/${product.id}`;
  const fullImage = imageUrl || DEFAULT_IMAGE;

  // Product Schema از SEO_CONFIG
  const productSchema = SEO_CONFIG.productDetail(product).structuredData(fullImage);

  // BreadcrumbList Schema
  const breadcrumbItems = [
    { name: 'خانه', url: `${SITE_URL}/` },
    { name: 'محصولات', url: `${SITE_URL}/products` },
  ];

  if (product.categoryName && product.categoryId) {
    breadcrumbItems.push({
      name: product.categoryName,
      url: `${SITE_URL}${getCategoryCanonicalPath(product.categoryId, product.categoryName)}`,
    });
  }

  breadcrumbItems.push({ name: product.name, url: productUrl });

  const breadcrumbSchema = generateBreadcrumbData(breadcrumbItems);

  // FAQ Schema (matched 1-to-1 with visible FAQ section on page)
  const faqSchema = generateFAQData(buildProductFaqs(product));

  return [productSchema, breadcrumbSchema, faqSchema];
};

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setImgError(false);
    productApi.getById(Number(id))
      .then((prod) => {
        setProduct(prod);
        if (prod?.categoryId) {
          categoryApi
            .getProducts(prod.categoryId, { pageSize: 12 })
            .then((res) => {
              const items: Product[] = res?.products || (Array.isArray(res) ? res : []);
              setRelatedProducts(items.filter((p) => p.id !== prod.id).slice(0, 4));
            })
            .catch(() => setRelatedProducts([]));
        } else {
          setRelatedProducts([]);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="animate-pulse rounded-[32px] bg-white p-8 shadow-xl">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="h-80 rounded-[32px] bg-slate-200" />
            <div className="space-y-4">
              <div className="h-8 bg-slate-200 rounded w-3/4" />
              <div className="h-4 bg-slate-200 rounded w-1/2" />
              <div className="h-24 bg-slate-200 rounded" />
              <div className="h-4 bg-slate-200 rounded w-2/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-10 text-center">
        <SEO title="محصول پیدا نشد" noindex />
        <h1 className="text-2xl font-bold text-gray-800 mb-4">محصول پیدا نشد</h1>
        <Link to="/products" className="text-blue-600 hover:underline">بازگشت به محصولات</Link>
      </div>
    );
  }

  const imageUrl = completeImageUrl(product.imageUrl);
  const structuredData = buildStructuredData(product, imageUrl);

  // استفاده از SEO_CONFIG برای title و description
  const seoConfig = SEO_CONFIG.productDetail(product);
  const seoTitle = seoConfig.title;
  const seoDesc = seoConfig.description;
  const seoKeywords = seoConfig.keywords;

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDesc}
        keywords={seoKeywords}
        image={imageUrl || undefined}
        type="product"
        canonicalPath={`/products/${product.id}`}
        structuredData={structuredData}
      />

      <div className="container mx-auto px-3.5 sm:px-4 py-8 overflow-x-clip">
        {/* Breadcrumb - مهم برای SEO */}
        <nav aria-label="breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
            <li><Link to="/" className="hover:text-blue-600 transition-colors">خانه</Link></li>
            <li>/</li>
            <li><Link to="/products" className="hover:text-blue-600 transition-colors">محصولات</Link></li>
            {product.categoryName && product.categoryId && (
              <>
                <li>/</li>
                <li>
                  <Link
                    to={getCategoryCanonicalPath(product.categoryId, product.categoryName)}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {product.categoryName}
                  </Link>
                </li>
              </>
            )}
            <li>/</li>
            <li className="text-gray-800 font-medium line-clamp-1">{product.name}</li>
          </ol>
        </nav>

        <div className="rounded-[24px] sm:rounded-[32px] bg-white p-4 sm:p-8 shadow-xl">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.2fr_0.8fr]">

            {/* تصویر محصول */}
            <div className="min-w-0 rounded-[24px] sm:rounded-[28px] bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden aspect-square max-h-[480px]">
              <img
                src={imgError || !imageUrl ? 'https://cdn-icons-png.flaticon.com/512/2972/2972264.png' : imageUrl}
                alt={`${product.name} - ${product.brand || 'قطعه یدکی'}`}
                title={product.name}
                className="w-full h-full object-contain p-4 sm:p-6"
                onError={() => setImgError(true)}
                loading="eager"
                fetchPriority="high"
                width="480"
                height="480"
              />
            </div>

            {/* اطلاعات محصول */}
            <div className="min-w-0 space-y-5">

              {/* دستهبندی و برند */}
              <div className="flex flex-wrap gap-2">
                {product.categoryName && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                    {product.categoryName}
                  </span>
                )}
                {product.brand && (
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                    {product.brand}
                  </span>
                )}
                {product.isFeatured && (
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                    ⭐ محصول ویژه
                  </span>
                )}
              </div>

              {/* عنوان - h1 مهم برای SEO */}
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                  {product.name}
                </h1>
                {product.partNumber && (
                  <p className="mt-1 text-sm text-gray-500">
                    کد قطعه: <span className="font-mono font-semibold text-gray-700">{product.partNumber}</span>
                  </p>
                )}
                <p className="mt-2.5 text-sm text-gray-600 leading-relaxed">
                  {product.description ||
                    `${product.name}${product.partNumber ? ` (کد کاتالوگ ${product.partNumber})` : ''}${product.categoryName ? ` از دسته ${product.categoryName}` : ''}؛ عرضه منحصراً عمده و همکاری با کیفیت فابریک در مرکز پخش پین‌پارت بازار چراغ برق تهران${product.compatibleCars ? `، مناسب ${product.compatibleCars}` : ''}.`}
                </p>
              </div>

              {/* مشخصات فنی - مهم برای SEO */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
                <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wide">مشخصات فنی</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.compatibleCars && (
                    <div className="flex items-start gap-3 text-sm text-gray-600">
                      <Car className="h-4 w-4 mt-0.5 text-blue-500 shrink-0" />
                      <div>
                        <span className="font-medium text-gray-700">سازگار با: </span>
                        <span className="text-gray-800">{product.compatibleCars}</span>
                      </div>
                    </div>
                  )}
                  
                  {product.warranty && (
                    <div className="flex items-start gap-3 text-sm text-gray-600">
                      <Shield className="h-4 w-4 mt-0.5 text-green-500 shrink-0" />
                      <div>
                        <span className="font-medium text-gray-700">گارانتی: </span>
                        <span className="text-gray-800">{product.warranty}</span>
                      </div>
                    </div>
                  )}
                  
                  {product.brand && (
                    <div className="flex items-start gap-3 text-sm text-gray-600">
                      <Tag className="h-4 w-4 mt-0.5 text-purple-500 shrink-0" />
                      <div>
                        <span className="font-medium text-gray-700">برند: </span>
                        <span className="text-gray-800">{product.brand}</span>
                      </div>
                    </div>
                  )}
                  
                  {product.partNumber && (
                    <div className="flex items-start gap-3 text-sm text-gray-600">
                      <Package className="h-4 w-4 mt-0.5 text-orange-500 shrink-0" />
                      <div>
                        <span className="font-medium text-gray-700">کد قطعه: </span>
                        <span className="text-gray-800 font-mono">{product.partNumber}</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 mt-0.5 text-green-500 shrink-0" />
                    <div>
                      <span className="font-medium text-gray-700">وضعیت: </span>
                      <span className="text-gray-800">موجود در انبار</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* تگها - مهم برای SEO */}
              {product.tags && product.tags.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-gray-700 mb-2">کلمات کلیدی مرتبط:</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {product.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full border border-blue-200 hover:bg-blue-100 transition-colors">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* خودروهای سازگار به صورت badge */}
              {product.compatibleCars && (
                <div>
                  <h3 className="text-sm font-bold text-gray-700 mb-2">مناسب برای خودروهای:</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {product.compatibleCars.split(',').map((car, i) => (
                      <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-50 text-green-700 text-xs rounded-full border border-green-200 hover:bg-green-100 transition-colors">
                        <Car className="h-3 w-3 text-green-600" />
                        <span>{car.trim()}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* باکس فروش عمده و دکمه‌های استعلام */}
              <div className="rounded-2xl border border-red-500/30 bg-red-950/20 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-red-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    فروش منحصراً عمده و همکاری
                  </span>
                  <span className="text-slate-400">تیراژ و کارتنی</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 px-6 py-3.5 text-sm font-bold text-white transition shadow-lg shadow-red-950/50"
                  >
                    <Package className="h-4 w-4" />
                    <span>ثبت استعلام قیمت و پیش‌فاکتور</span>
                  </button>
                  <a
                    href="tel:09196408805"
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 px-6 py-3.5 text-sm font-bold text-white transition shadow-md font-mono"
                  >
                    <Phone className="h-4 w-4 text-red-400" />
                    <span>تماس فوری: ۰۹۱۹۶۴۰۸۸۰۵</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-red-900/30 text-[11px] text-slate-600">
                  <a
                    href="https://chat.whatsapp.com/CGCLTGEoouVEfgybJMlWw8?mode=wwc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 hover:underline flex items-center gap-1 font-medium"
                  >
                    <WhatsApp className="text-sm" />
                    <span>عضویت در گروه عمده واتساپ پین‌پارت</span>
                  </a>
                  <a
                    href="https://t.me/Pinparts1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-600 hover:underline flex items-center gap-1 font-medium"
                  >
                    <Telegram className="text-sm" />
                    <span>کانال تلگرام @Pinparts1</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs text-slate-500 text-center">
                <span className="flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-amber-500" />
                  ارسال روزانه باربری به سراسر کشور
                </span>
                <span className="text-slate-300 hidden sm:inline">|</span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  کیفیت فابریک و استاندارد تضمینی
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Visible FAQ Section (Matched 1-to-1 with FAQPage JSON-LD for Google Rich Results) */}
        <section className="mt-8 rounded-[24px] bg-white p-5 sm:p-8 shadow-md border border-slate-100">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2 mb-4">
            <HelpCircle className="h-5 w-5 text-red-600 shrink-0" />
            <span>سوالات متداول درباره خرید عمده {product.name}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {buildProductFaqs(product).map((faq, idx) => (
              <div key={idx} className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
                <h3 className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">{faq.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products (Boosts Internal Linking & Crawl Depth across Catalog) */}
        {relatedProducts.length > 0 && (
          <section className="mt-8 rounded-[24px] bg-white p-5 sm:p-8 shadow-md border border-slate-100">
            <div className="flex items-center justify-between gap-3 mb-5">
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                سایر قطعات مرتبط در دسته {product.categoryName || 'مشابه'}
              </h2>
              {product.categoryId && product.categoryName && (
                <Link
                  to={getCategoryCanonicalPath(product.categoryId, product.categoryName)}
                  className="text-xs font-bold text-red-600 hover:underline inline-flex items-center gap-1 shrink-0"
                >
                  <span>مشاهده همه</span>
                  <ChevronLeft className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {relatedProducts.map((rel) => {
                const relImg = completeImageUrl(rel.imageUrl);
                return (
                  <Link
                    key={rel.id}
                    to={`/products/${rel.id}`}
                    className="group rounded-2xl border border-slate-200 hover:border-red-400 bg-slate-50/50 hover:bg-white p-3 transition shadow-sm hover:shadow-md flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-square rounded-xl bg-white border border-slate-100 p-2 flex items-center justify-center mb-3 overflow-hidden">
                        <img
                          src={relImg || 'https://cdn-icons-png.flaticon.com/512/2972/2972264.png'}
                          alt={rel.name}
                          loading="lazy"
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-red-600 transition-colors line-clamp-2 leading-snug">
                        {rel.name}
                      </h3>
                    </div>
                    {rel.partNumber && (
                      <span className="mt-2 inline-block text-[10px] font-mono text-slate-500">
                        کد #{rel.partNumber}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Related Technical Guides */}
        <section className="mt-8 rounded-[24px] bg-slate-900 text-slate-100 p-5 sm:p-7 border border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-red-400" />
              <span>راهنماهای تخصصی مرتبط با این قطعه</span>
            </h2>
            <Link to="/articles" className="text-xs font-bold text-red-400 hover:underline">
              مشاهده همه مقالات فنی
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {SEO_ARTICLES.filter((a) =>
              product.categoryId === 11
                ? a.categoryKey === 'pich-mohre'
                : product.categoryId === 12
                  ? a.categoryKey === 'arm'
                  : a.categoryKey === 'kharejat' || a.categoryKey === 'wholesale'
            )
              .slice(0, 3)
              .map((art) => (
                <Link
                  key={art.slug}
                  to={`/articles/${art.slug}`}
                  className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-red-500/50 transition text-xs font-bold text-slate-200 hover:text-red-400 leading-relaxed flex items-center justify-between gap-2"
                >
                  <span className="line-clamp-2">{art.title}</span>
                  <ChevronLeft className="h-4 w-4 shrink-0 text-slate-500" />
                </Link>
              ))}
          </div>
        </section>
      </div>

      <CallRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productName={product.name}
      />
    </>
  );
};

export default ProductDetailPage;