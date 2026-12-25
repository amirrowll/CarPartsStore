using CarPartsStore.API.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security;
using System.Text;

namespace CarPartsStore.API.Controllers
{
    [Route("")]
    [ApiController]
    public class SitemapController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IConfiguration _configuration;

        public SitemapController(ApplicationDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        [HttpGet("sitemap.xml")]
        [ResponseCache(Duration = 3600)]
        public async Task<IActionResult> GetSitemap()
        {
            var siteUrl = (_configuration["SiteUrl"] ?? "https://pinparts.ir").TrimEnd('/');

            var products = await _context.Products
                .Where(p => p.IsActive)
                .OrderBy(p => p.Id)
                .Select(p => new { p.Id, p.UpdatedAt, p.CreatedAt, p.Name, p.ImageUrl, p.CategoryId })
                .ToListAsync();

            var categories = await _context.Categories
                .Where(c => c.IsActive)
                .OrderBy(c => c.DisplayOrder)
                .Select(c => new { c.Id, c.UpdatedAt, c.CreatedAt, c.Name })
                .ToListAsync();

            var sb = new StringBuilder();
            sb.AppendLine("<?xml version=\"1.0\" encoding=\"UTF-8\"?>");
            sb.AppendLine("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"");
            sb.AppendLine("        xmlns:image=\"http://www.google.com/schemas/sitemap-image/1.1\">");

            // Static & Editorial SEO pages
            var staticPages = new[]
            {
                new { Url = "/", Priority = "1.0", Freq = "daily" },
                new { Url = "/products", Priority = "0.9", Freq = "daily" },
                new { Url = "/catalogs", Priority = "0.9", Freq = "weekly" },
                new { Url = "/articles", Priority = "0.9", Freq = "weekly" },
                new { Url = "/articles/khar-va-kharejat-khodro-guide", Priority = "0.85", Freq = "monthly" },
                new { Url = "/articles/pich-va-mohre-khodro-grades", Priority = "0.85", Freq = "monthly" },
                new { Url = "/articles/arm-va-alaem-khodro-guide", Priority = "0.85", Freq = "monthly" },
                new { Url = "/articles/cheragh-bargh-wholesale-guide", Priority = "0.8", Freq = "monthly" },
                new { Url = "/articles/peugeot-pride-clips-chart", Priority = "0.8", Freq = "monthly" },
                new { Url = "/articles/chinese-cars-parts-clips-emblems-guide", Priority = "0.85", Freq = "monthly" },
                new { Url = "/articles/pich-charkh-sarsilander-jelobandi-guide", Priority = "0.85", Freq = "monthly" },
                new { Url = "/articles/arm-jalopanjereh-sandogh-dena-tara-shahin-guide", Priority = "0.85", Freq = "monthly" },
                new { Url = "/articles/khar-mohre-washer-bast-khodro-guide", Priority = "0.85", Freq = "monthly" },
                new { Url = "/articles/khar-todari-shalgir-separ-peugeot-pride-tiba-guide", Priority = "0.85", Freq = "monthly" },
                new { Url = "/irankhodro-parts", Priority = "0.85", Freq = "weekly" },
                new { Url = "/saipa-parts", Priority = "0.85", Freq = "weekly" },
                new { Url = "/chinese-parts", Priority = "0.85", Freq = "weekly" },
                new { Url = "/featured-products", Priority = "0.75", Freq = "weekly" },
                new { Url = "/advanced-search", Priority = "0.65", Freq = "monthly" },
                new { Url = "/contact-us", Priority = "0.65", Freq = "monthly" },
            };

            foreach (var page in staticPages)
            {
                sb.AppendLine("  <url>");
                sb.AppendLine($"    <loc>{SecurityElement.Escape($"{siteUrl}{page.Url}")}</loc>");
                sb.AppendLine($"    <changefreq>{page.Freq}</changefreq>");
                sb.AppendLine($"    <priority>{page.Priority}</priority>");
                sb.AppendLine($"    <lastmod>{DateTime.UtcNow:yyyy-MM-dd}</lastmod>");
                sb.AppendLine("  </url>");
            }

            // Category pages (with SEO-friendly Persian slug)
            foreach (var cat in categories)
            {
                var lastMod = cat.UpdatedAt ?? cat.CreatedAt;
                var slug = Uri.EscapeDataString(cat.Name.Trim().Replace(" ", "-"));
                sb.AppendLine("  <url>");
                sb.AppendLine($"    <loc>{SecurityElement.Escape($"{siteUrl}/category/{cat.Id}/{slug}")}</loc>");
                sb.AppendLine("    <changefreq>daily</changefreq>");
                sb.AppendLine("    <priority>0.95</priority>");
                sb.AppendLine($"    <lastmod>{lastMod:yyyy-MM-dd}</lastmod>");
                sb.AppendLine("  </url>");
            }

            // Product pages - مهمترین بخش برای ایندکس گوگل
            foreach (var product in products)
            {
                var lastMod = product.UpdatedAt ?? product.CreatedAt;
                sb.AppendLine("  <url>");
                sb.AppendLine($"    <loc>{SecurityElement.Escape($"{siteUrl}/products/{product.Id}")}</loc>");
                sb.AppendLine("    <changefreq>weekly</changefreq>");
                sb.AppendLine("    <priority>0.8</priority>");
                sb.AppendLine($"    <lastmod>{lastMod:yyyy-MM-dd}</lastmod>");

                if (!string.IsNullOrWhiteSpace(product.ImageUrl))
                {
                    var cleanImg = product.ImageUrl.Trim().Replace("\\", "/");
                    var imageUrl = cleanImg.StartsWith("http://") || cleanImg.StartsWith("https://")
                        ? cleanImg
                        : $"{siteUrl}{(cleanImg.StartsWith("/") ? cleanImg : "/" + cleanImg)}";
                    var escapedName = SecurityElement.Escape(product.Name);

                    sb.AppendLine("    <image:image>");
                    sb.AppendLine($"      <image:loc>{SecurityElement.Escape(imageUrl)}</image:loc>");
                    sb.AppendLine($"      <image:title>{escapedName}</image:title>");
                    sb.AppendLine($"      <image:caption>{escapedName} - پخش عمده پین‌پارت (Pinparts)</image:caption>");
                    sb.AppendLine("    </image:image>");
                }

                sb.AppendLine("  </url>");
            }

            sb.AppendLine("</urlset>");

            return Content(sb.ToString(), "application/xml", Encoding.UTF8);
        }

        [HttpGet("robots.txt")]
        public IActionResult GetRobots()
        {
            var siteUrl = (_configuration["SiteUrl"] ?? "https://pinparts.ir").TrimEnd('/');
            var content = $@"User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin/
Disallow: /login
Disallow: /register
Disallow: /search-test
Disallow: /test

# Sitemap داینامیک - هر محصول جدید خودکار اضافه می‌شود
Sitemap: {siteUrl}/sitemap.xml
";
            return Content(content, "text/plain", Encoding.UTF8);
        }
    }
}
