import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://pinparts.ir';
const SITE_NAME = 'پین‌پارت (Pinparts)';
const DEFAULT_IMAGE = `${SITE_URL}/logo.jpg`;
const DEFAULT_TITLE = 'پین‌پارت | پخش عمده خارجات خودرو، پیچ و مهره ماشین و آرم و علائم فابریک چراغ برق';
const DEFAULT_DESC = 'مرکز تخصصی تولید و پخش منحصراً عمده خارجات خودرو (انواع خار تودری، شلگیر، سپر و آمپولی)، پیچ و مهره استاندارد گرید 8.8 و 10.9 (پیچ چرخ، سرسیلندر، طبق، خار مهره) و آرم و علائم فابریک ایران‌خودرو، سایپا و چینی در بازار چراغ برق تهران.';
const DEFAULT_KEYWORDS = 'خارجات خودرو, خارجات ماشین, خرید عمده خار خودرو, خار تودری پژو, خار تودری پراید, خار شلگیر, خار سپر, خار آمپولی, پیچ و مهره خودرو, خرید عمده پیچ و مهره خودرویی, پیچ سرسیلندر, پیچ چرخ, پیچ طبق, پیچ کارتل, خار مهره, مهره قفلی, واشر خودرویی, آرم خودرو, آرم و علائم خودرو, آرم جلوپنجره, آرم صندوق عقب, آرم دنا, آرم تارا, آرم شاهین, آرم اطلس, آرم خودرو چینی, بورس پیچ و مهره چراغ برق تهران, پین پارت, Pinparts';
const DEFAULT_AUTHOR = 'پین‌پارت | Pinparts';
const DEFAULT_LOCALE = 'fa_IR';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: 'website' | 'product' | 'article';
  structuredData?: object | object[];
  noindex?: boolean;
  canonicalPath?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

const setMeta = (selector: string, value: string, attrName = 'content') => {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    const match = selector.match(/\[(.*?)="(.*?)"\]/);
    if (match) {
      el.setAttribute(match[1], match[2]);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attrName, value);
};

const removeMeta = (selector: string) => {
  document.querySelector(selector)?.remove();
};

const setLink = (rel: string, href: string) => {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.href = href;
};

const normalizePath = (rawPath: string): string => {
  if (!rawPath || rawPath === '/') return '/';
  const clean = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  return clean.replace(/\/+$/, '');
};

const inferImageMimeType = (url: string): string => {
  const lower = url.toLowerCase().split('?')[0];
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  return 'image/jpeg';
};

const resolveAbsoluteImage = (image?: string): string => {
  if (!image) return DEFAULT_IMAGE;
  if (image.includes('127.0.0.1') || image.includes('localhost')) {
    const idx = image.indexOf('/uploads/');
    if (idx !== -1) return `${SITE_URL}${image.slice(idx)}`;
    return DEFAULT_IMAGE;
  }
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`;
};

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords,
  image = DEFAULT_IMAGE,
  type = 'website',
  structuredData,
  noindex = false,
  canonicalPath,
  publishedTime,
  modifiedTime,
}) => {
  const location = useLocation();
  const resolvedPath = normalizePath(canonicalPath ?? location.pathname);
  const canonicalUrl = `${SITE_URL}${resolvedPath}`;
  const fullTitle = title
    ? (title.includes('پین پارت') || title.includes('پین‌ پارت') || title.includes('پین‌پارت') || title.includes('Pinparts')
        ? title
        : `${title} | ${SITE_NAME}`)
    : DEFAULT_TITLE;
  const desc = description || DEFAULT_DESC;
  const kw = keywords || DEFAULT_KEYWORDS;
  const img = resolveAbsoluteImage(image);
  const imgMime = inferImageMimeType(img);
  const sdSignature = structuredData ? JSON.stringify(structuredData) : '';

  useEffect(() => {
    // Title
    document.title = fullTitle;

    // Basic meta tags
    const robotsDirective = noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    const botDirective = noindex ? 'noindex, nofollow' : 'index, follow';

    setMeta('meta[name="description"]', desc);
    setMeta('meta[name="keywords"]', kw);
    setMeta('meta[name="author"]', DEFAULT_AUTHOR);
    setMeta('meta[name="robots"]', robotsDirective);
    setMeta('meta[name="googlebot"]', botDirective);
    setMeta('meta[name="bingbot"]', botDirective);
    setLink('canonical', canonicalUrl);

    // Hreflang attributes
    const setHreflang = (lang: string, href: string) => {
      let el = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', 'alternate');
        el.setAttribute('hreflang', lang);
        document.head.appendChild(el);
      }
      el.href = href;
    };

    setHreflang('fa', canonicalUrl);
    setHreflang('fa-ir', canonicalUrl);
    setHreflang('x-default', canonicalUrl);

    // Open Graph
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[property="og:image"]', img);
    setMeta('meta[property="og:image:secure_url"]', img);
    setMeta('meta[property="og:image:alt"]', fullTitle);
    setMeta('meta[property="og:image:type"]', imgMime);
    if (img === DEFAULT_IMAGE) {
      setMeta('meta[property="og:image:width"]', '1024');
      setMeta('meta[property="og:image:height"]', '1024');
    } else {
      removeMeta('meta[property="og:image:width"]');
      removeMeta('meta[property="og:image:height"]');
    }
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[property="og:type"]', type);
    setMeta('meta[property="og:locale"]', DEFAULT_LOCALE);
    setMeta('meta[property="og:locale:alternate"]', 'en_US');
    setMeta('meta[property="og:site_name"]', SITE_NAME);

    if (type === 'article' && publishedTime) {
      setMeta('meta[property="article:published_time"]', publishedTime);
    } else {
      removeMeta('meta[property="article:published_time"]');
    }
    if (type === 'article' && modifiedTime) {
      setMeta('meta[property="article:modified_time"]', modifiedTime);
    } else {
      removeMeta('meta[property="article:modified_time"]');
    }

    // Ensure invalid zero-price OG tags never appear on B2B inquiry pages
    removeMeta('meta[property="og:price:amount"]');
    removeMeta('meta[property="og:price:currency"]');

    // Twitter Card
    setMeta('meta[name="twitter:card"]', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', fullTitle);
    setMeta('meta[name="twitter:description"]', desc);
    setMeta('meta[name="twitter:image"]', img);
    setMeta('meta[name="twitter:image:alt"]', fullTitle);
    setMeta('meta[name="twitter:site"]', '@pinparts');
    setMeta('meta[name="twitter:creator"]', '@pinparts');

    // Structured Data: clear previous dynamic scripts & static homepage breadcrumb to prevent duplicates
    document.querySelectorAll('script[data-seo-sd="true"]').forEach((el) => el.remove());
    document.getElementById('sd-main')?.remove();
    document.getElementById('sd-extra')?.remove();
    document.getElementById('sd-breadcrumb')?.remove();
    document.getElementById('sd-breadcrumb-static')?.remove();

    if (structuredData) {
      const items = (Array.isArray(structuredData) ? structuredData : [structuredData]).filter(Boolean);
      items.forEach((sd, i) => {
        const script = document.createElement('script');
        script.id = `sd-page-${i}`;
        script.setAttribute('data-seo-sd', 'true');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(sd);
        document.head.appendChild(script);
      });
    } else if (!noindex) {
      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'خانه',
            item: `${SITE_URL}/`,
          },
        ],
      };

      const script = document.createElement('script');
      script.id = 'sd-page-breadcrumb';
      script.setAttribute('data-seo-sd', 'true');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(breadcrumbSchema);
      document.head.appendChild(script);
    }
  }, [fullTitle, desc, kw, img, imgMime, type, canonicalUrl, noindex, sdSignature, publishedTime, modifiedTime]);

  return null;
};

export default SEO;
