// SEO Configuration for Pinparts (پین‌پارت)
export const SITE_URL = 'https://pinparts.ir';
export const SITE_NAME = 'پین‌پارت (Pinparts)';
export const DEFAULT_IMAGE = `${SITE_URL}/logo.jpg`;

export const slugifyCategory = (name: string): string =>
  encodeURIComponent(name.trim().replace(/\s+/g, '-'));

export const getCategoryCanonicalPath = (id: number | string, name?: string): string => {
  if (!name) return `/products/category/${id}`;
  return `/category/${id}/${slugifyCategory(name)}`;
};

const toAbsolutePublicImage = (url?: string | null): string => {
  if (!url) return DEFAULT_IMAGE;
  const clean = url.trim().replace(/\\/g, '/');
  if (clean.includes('127.0.0.1') || clean.includes('localhost')) {
    const idx = clean.indexOf('/uploads/');
    if (idx !== -1) return `${SITE_URL}${clean.slice(idx)}`;
    return DEFAULT_IMAGE;
  }
  if (clean.startsWith('http://') || clean.startsWith('https://')) return clean;
  return `${SITE_URL}${clean.startsWith('/') ? clean : `/${clean}`}`;
};

const buildItemList = (products: any[] = [], name: string) => ({
  '@type': 'ItemList',
  name,
  numberOfItems: Math.min(products.length, 24),
  itemListElement: products.slice(0, 24).map((product, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    url: `${SITE_URL}/products/${product.id}`,
    name: product.name,
    image: toAbsolutePublicImage(product.imageUrl),
  })),
});

// Page-specific SEO configurations
export const SEO_CONFIG = {
  home: {
    title: 'پین‌پارت | پخش عمده خارجات، پیچ و مهره و آرم خودرو در بازار چراغ برق تهران',
    description:
      'پین‌پارت (Pinparts) مرکز تخصصی تولید و پخش منحصراً عمده خارجات خودرو (انواع خار تودری، شلگیر، سپر، آمپولی و بست)، پیچ و مهره استاندارد گرید 8.8 و 10.9 (پیچ چرخ، سرسیلندر، طبق، خار مهره، واشر) و بیش از ۱۷۰ قلم آرم و علائم فابریک ایران‌خودرو، سایپا و چینی در بازار چراغ برق تهران.',
    keywords:
      'پین پارت, Pinparts, خارجات خودرو, خارجات ماشین, خرید عمده خار خودرو, خار تودری, خار شلگیر, خار سپر, خار آمپولی, پیچ و مهره خودرو, خرید عمده پیچ و مهره خودرویی, پیچ سرسیلندر, پیچ چرخ, پیچ طبق, پیچ کارتل, خار مهره, مهره قفلی, واشر خودرویی, آرم خودرو, آرم و علائم خودرو, آرم جلوپنجره, آرم صندوق عقب, آرم دنا, آرم تارا, آرم شاهین, آرم اطلس, آرم خودرو چینی, بورس پیچ و مهره چراغ برق تهران, پخش عمده لوازم یدکی',
    structuredData: () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'صفحه اصلی پین‌پارت',
          item: `${SITE_URL}/`,
        },
      ],
    }),
  },

  products: {
    title: 'کاتالوگ عمده خارجات، پیچ و مهره خودرویی و آرم و علائم فابریک | پین‌پارت',
    description:
      'لیست و کاتالوگ کامل بیش از ۹۵۰ قلم خارجات خودرو، انواع خار و بست پلیمری و فلزی، پیچ و مهره استاندارد گرید 8.8 و 10.9 (پیچ سرسیلندر، چرخ، طبق، کارتل، خار مهره) و آرم و علائم فابریک ایران‌خودرو، سایپا و چینی با قیمت عمده چراغ برق.',
    keywords:
      'خارجات ماشین, خارجات خودرو, کاتالوگ خارجات خودرو, پیچ و مهره خودرو, خرید عمده پیچ و مهره ماشین, آرم و علائم خودرو, آرم جلوپنجره, آرم صندوق عقب, خار پژو, خار پراید, خار سمند, خار تودری, خار مهره, پین پارت',
    structuredData: (products: any[] = []) => ({
      '@context': 'https://schema.org',
      ...buildItemList(products, 'کاتالوگ جامع قطعات عمده پین‌پارت'),
    }),
  },

  productDetail: (product: any) => {
    const codeSuffix = product.partNumber ? ` (کد ${product.partNumber})` : '';
    const carSuffix = product.compatibleCars ? ` مناسب ${product.compatibleCars}` : '';
    return {
      title: `${product.name}${codeSuffix} | خرید عمده از پین‌پارت چراغ برق`,
      description: product.description
        ? `${product.name}${codeSuffix} - ${product.description.slice(0, 135)} - پخش منحصراً عمده و استعلام همکاری از پین‌پارت بازار چراغ برق تهران.`
        : `خرید عمده ${product.name}${codeSuffix}${carSuffix} با کیفیت فابریک و قیمت دست‌اول بازار چراغ برق تهران و ارسال روزانه باربری سراسری از پین‌پارت.`,
      keywords: [
        product.name,
        `خرید عمده ${product.name}`,
        `قیمت عمده ${product.name}`,
        'خارجات خودرو',
        'پیچ و مهره خودرو',
        'آرم و علائم خودرو',
        'خرید عمده قطعات خودرو چراغ برق',
        product.brand,
        product.partNumber,
        product.categoryName,
        product.compatibleCars,
        ...(product.tags || []),
        'پین پارت',
        'Pinparts',
      ]
        .filter(Boolean)
        .join(', '),
      structuredData: (imageUrl: string) => {
        const productUrl = `${SITE_URL}/products/${product.id}`;
        const fullImage = toAbsolutePublicImage(imageUrl);
        const additionalProperties: Array<{ '@type': string; name: string; value: string }> = [];
        if (product.partNumber) {
          additionalProperties.push({ '@type': 'PropertyValue', name: 'کد فنی کاتالوگ', value: String(product.partNumber) });
        }
        if (product.categoryName) {
          additionalProperties.push({ '@type': 'PropertyValue', name: 'دسته‌بندی', value: product.categoryName });
        }
        if (product.compatibleCars) {
          additionalProperties.push({ '@type': 'PropertyValue', name: 'خودروهای سازگار', value: product.compatibleCars });
        }
        if (product.material) {
          additionalProperties.push({ '@type': 'PropertyValue', name: 'جنس و متریال', value: product.material });
        }
        additionalProperties.push({ '@type': 'PropertyValue', name: 'نوع فروش', value: 'منحصراً عمده (بسته‌ای و کارتنی)' });

        return {
          '@context': 'https://schema.org',
          '@type': 'Product',
          '@id': `${productUrl}#product`,
          name: product.name,
          description:
            product.description ||
            `${product.name}${codeSuffix} - قطعه فابریک با کیفیت درجه‌یک جهت فروش عمده همکاری در مرکز پخش پین‌پارت بازار چراغ برق تهران${carSuffix}.`,
          image: [fullImage],
          sku: product.partNumber || String(product.id),
          mpn: product.partNumber || String(product.id),
          url: productUrl,
          brand: {
            '@type': 'Brand',
            name: product.brand || 'پین‌پارت',
          },
          manufacturer: {
            '@id': `${SITE_URL}/#organization`,
          },
          category: product.categoryName || 'قطعات یدکی و خارجات خودرو',
          offers: {
            '@type': 'Offer',
            url: productUrl,
            availability: 'https://schema.org/InStock',
            itemCondition: 'https://schema.org/NewCondition',
            businessFunction: 'http://purl.org/goodrelations/v1#Sell',
            eligibleCustomerType: 'http://purl.org/goodrelations/v1#Business',
            areaServed: {
              '@type': 'Country',
              name: 'Iran',
            },
            seller: {
              '@id': `${SITE_URL}/#organization`,
            },
          },
          ...(product.compatibleCars && {
            isCompatibleWith: product.compatibleCars.split(/[،,]/).map((car: string) => ({
              '@type': 'Car',
              name: car.trim(),
            })),
          }),
          ...(product.material && { material: product.material }),
          ...(product.tags && product.tags.length > 0 && {
            keywords: product.tags.join(', '),
          }),
          additionalProperty: additionalProperties,
        };
      },
    };
  },

  category: (category: any) => {
    const canonicalPath = getCategoryCanonicalPath(category.id, category.name);
    const fullUrl = `${SITE_URL}${canonicalPath}`;
    return {
      title: `خرید عمده ${category.name} خودرو | پخش دست‌اول بازار چراغ برق | پین‌پارت`,
      description: `مرکز تأمین و پخش منحصراً عمده ${category.name} خودرو با کیفیت فابریک و قیمت دست‌اول بازار چراغ برق تهران (پاساژ کوشانپور) و ارسال روزانه باربری به سراسر کشور.`,
      keywords: `${category.name}, خرید عمده ${category.name}, پخش عمده ${category.name} چراغ برق, لوازم یدکی خودرو, پین پارت`,
      structuredData: (products: any[] = []) => ({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': fullUrl,
        name: `${category.name} خودرو`,
        description: category.description || `مجموعه تخصصی ${category.name} خودرو با تضمین کیفیت فابریک`,
        url: fullUrl,
        inLanguage: 'fa-IR',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: buildItemList(products, `محصولات دسته ${category.name}`),
      }),
    };
  },

  chineseParts: {
    title: 'خرید عمده خارجات، پیچ و مهره و آرم خودروهای چینی (جک، هایما، لاماری، چانگان، ام‌وی‌ام) | پین‌پارت',
    description:
      'تأمین دست‌اول و پخش منحصراً عمده انواع خار سپر و تودری، پیچ و مهره مخصوص و بیش از ۴۰ قلم آرم جلوپنجره، صندوق و قالپاق خودروهای چینی (جک S3/S5/J4، هایما S5/S7، لاماری ایما، چانگان، ام‌وی‌ام، چری، دانگ‌فنگ و برلیانس) در بازار چراغ برق تهران.',
    keywords:
      'خارجات خودروهای چینی, خار ماشین چینی, پیچ و مهره خودرو چینی, آرم خودروهای چینی, آرم جک S5, آرم جک S3, آرم هایما S7, آرم لاماری ایما, آرم چانگان, آرم دانگ فنگ H30, آرم برلیانس, آرم ام وی ام MVM, لوازم یدکی چینی چراغ برق, پین پارت',
    structuredData: (products: any[] = []) => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/chinese-parts`,
      name: 'خارجات، پیچ و مهره و آرم خودروهای چینی',
      description: 'مجموعه تخصصی خارجات، پیچ و مهره و آرم شرکتی خودروهای چینی با قیمت عمده بازار چراغ برق',
      url: `${SITE_URL}/chinese-parts`,
      inLanguage: 'fa-IR',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      ...(products.length > 0 && {
        mainEntity: buildItemList(products, 'قطعات و آرم خودروهای چینی پین‌پارت'),
      }),
    }),
  },

  saipaParts: {
    title: 'خرید عمده خارجات، پیچ و مهره و آرم سایپا (پراید، تیبا، کوییک، ساینا، شاهین، اطلس، سهند) | پین‌پارت',
    description:
      'تولید و پخش منحصراً عمده خارجات خودرو (خار تودری، شلگیر، سپر، زه درب)، پیچ و مهره استاندارد (پیچ چرخ، سرسیلندر، طبق، کارتل، خار مهره) و آرم و علائم فابریک پراید، تیبا، ساینا، کوییک، شاهین، اطلس، سهند و وانت نیسان در چراغ برق تهران.',
    keywords:
      'خارجات سایپا, خرید عمده خار پراید, خار تودری پراید, خار شلگیر تیبا, خار کوییک و ساینا, پیچ و مهره پراید, پیچ چرخ پراید, پیچ چرخ تیبا, پیچ سرسیلندر پراید, پیچ طبق پراید, آرم جلوپنجره شاهین, آرم اطلس سایپا, آرم سهند, آرم کوییک و ساینا, لوازم یدکی سایپا چراغ برق, پین پارت',
    structuredData: (products: any[] = []) => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/saipa-parts`,
      name: 'خارجات، پیچ و مهره و آرم محصولات سایپا',
      description: 'مجموعه تخصصی خارجات، پیچ و مهره و آرم شرکتی سایپا با قیمت عمده بازار چراغ برق',
      url: `${SITE_URL}/saipa-parts`,
      inLanguage: 'fa-IR',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      ...(products.length > 0 && {
        mainEntity: buildItemList(products, 'قطعات، خار، پیچ و آرم محصولات سایپا'),
      }),
    }),
  },

  irankhodroParts: {
    title: 'خرید عمده خارجات، پیچ و مهره و آرم ایران‌خودرو (پژو ۲۰۶، ۲۰۷، ۴۰۵، پارس، سمند، دنا، تارا) | پین‌پارت',
    description:
      'مرکز پخش منحصراً عمده خارجات ماشین (خار تودری ۴۰۵ و ۲۰۶ فوم‌دار، خار شلگیر، خار میل کاپوت)، پیچ و مهره خشکه گرید 8.8 و 10.9 (پیچ سرسیلندر، پیچ چرخ، پیچ طبق، خار مهره) و آرم جلوپنجره و صندوق پژو، سمند، دنا پلاس، تارا و رانا در بازار چراغ برق تهران.',
    keywords:
      'خارجات ایران خودرو, خار تودری پژو 206, خار تودری پژو 405, خار تودری سمند, خار شلگیر پژو, پیچ سرسیلندر 405, پیچ سرسیلندر 206 TU5, پیچ چرخ پژو 405 و سمند, پیچ طبق 206, آرم جلوپنجره پژو, آرم دنا پلاس, آرم تارا, آرم اسب تارا, آرم سمند و رانا, لوازم یدکی ایران خودرو چراغ برق, پین پارت',
    structuredData: (products: any[] = []) => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/irankhodro-parts`,
      name: 'خارجات، پیچ و مهره و آرم محصولات ایران‌خودرو',
      description: 'مجموعه تخصصی خارجات، پیچ و مهره و آرم شرکتی ایران‌خودرو با قیمت عمده بازار چراغ برق',
      url: `${SITE_URL}/irankhodro-parts`,
      inLanguage: 'fa-IR',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      ...(products.length > 0 && {
        mainEntity: buildItemList(products, 'قطعات، خار، پیچ و آرم محصولات ایران‌خودرو'),
      }),
    }),
  },

  featuredProducts: {
    title: 'محصولات ویژه و پرفروش عمده پین‌پارت | خارجات، پیچ و مهره و آرم خودرو',
    description:
      'منتخب پرفروش‌ترین خارجات خودرو، خار تودری و شلگیر، پیچ و مهره استاندارد گرید 10.9 و آرم‌های فابریک بازار چراغ برق تهران با قیمت عمده دست‌اول در پین‌پارت.',
    keywords:
      'محصولات ویژه پین پارت, پرفروش ترین خارجات خودرو, خرید عمده خار خودرو, پیچ و مهره پرفروش چراغ برق, آرم پرفروش خودرو, پین پارت',
    structuredData: (products: any[] = []) => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'محصولات ویژه و پرفروش پین‌پارت',
      url: `${SITE_URL}/featured-products`,
      inLanguage: 'fa-IR',
      mainEntity: buildItemList(products, 'محصولات ویژه پین‌پارت'),
    }),
  },

  advancedSearch: {
    title: 'جستجوی پیشرفته قطعات، خار، پیچ و مهره و آرم خودرو | پین‌پارت',
    description:
      'جستجوی سریع و تخصصی در میان بیش از ۹۵۰ قلم خارجات خودرو، پیچ و مهره استاندارد و آرم و علائم فابریک ایران‌خودرو، سایپا و چینی بر اساس کد فنی، گرید و مدل خودرو.',
    keywords:
      'جستجوی قطعات خودرو, جستجوی کد فنی خار خودرو, جستجوی پیچ و مهره ماشین, جستجوی آرم خودرو, کد فنی پین پارت',
    structuredData: () => ({
      '@context': 'https://schema.org',
      '@type': 'SearchResultsPage',
      name: 'جستجوی پیشرفته قطعات پین‌پارت',
      url: `${SITE_URL}/advanced-search`,
      inLanguage: 'fa-IR',
    }),
  },

  contact: {
    title: 'تماس با پین‌پارت و استعلام قیمت عمده | بازار چراغ برق تهران (پاساژ کوشانپور)',
    description:
      'ارتباط مستقیم با دفتر پخش عمده پین‌پارت در بازار چراغ برق تهران (خیابان امیرکبیر، نرسیده به ملت، پاساژ کوشانپور، طبقه دوم، پلاک ۶۹) جهت استعلام قیمت همکاری، دریافت کاتالوگ و صدور پیش‌فاکتور.',
    keywords:
      'تماس با پین پارت, آدرس پین پارت چراغ برق, پاساژ کوشانپور پلاک 69, تلفن پخش عمده خارجات خودرو, استعلام قیمت پیچ و مهره خودرو, بورس آرم خودرو چراغ برق',
    structuredData: () => ({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'تماس با پین‌پارت و استعلام قیمت عمده',
      description: 'راه‌های ارتباطی، آدرس دفتر بازار چراغ برق و فرم ثبت استعلام قیمت همکاری پین‌پارت',
      url: `${SITE_URL}/contact-us`,
      inLanguage: 'fa-IR',
      mainEntity: {
        '@id': `${SITE_URL}/#organization`,
      },
    }),
  },
};

// Helper function to generate breadcrumb structured data
export const generateBreadcrumbData = (items: Array<{ name: string; url: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

// Helper function to generate FAQ structured data
export const generateFAQData = (questions: Array<{ question: string; answer: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: q.answer,
    },
  })),
});
