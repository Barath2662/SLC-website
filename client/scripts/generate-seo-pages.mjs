import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientRoot = path.resolve(__dirname, '..');
const distDir = path.join(clientRoot, 'dist');
const srcDir = path.join(clientRoot, 'src');

const SITE_URL = (process.env.VITE_SITE_URL || 'https://sriilakshmicab.vercel.app').replace(/\/+$/, '');
const DEFAULT_OG_IMAGE = 'https://res.cloudinary.com/ddhtwszqg/image/upload/v1796318091/slc_logo_darktheme_jmv1ir.jpg';

const loadTsData = (relativePath) => {
  const fullPath = path.join(srcDir, relativePath);
  const source = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;

  const moduleObj = { exports: {} };
  const sandbox = {
    module: moduleObj,
    exports: moduleObj.exports,
    require: () => ({}),
  };
  vm.runInNewContext(transpiled, sandbox, { filename: fullPath });
  return moduleObj.exports;
};

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const { FLEET_DATA } = loadTsData('data/fleet.ts');
const { SERVICES_DATA } = loadTsData('data/services.ts');
const { DESTINATIONS_DATA } = loadTsData('data/destinations.ts');
const { PAGE_SEO_DATA } = loadTsData('data/seo.ts');

const routes = [
  {
    routePath: '/',
    title: `${PAGE_SEO_DATA.home.title} | Srii Lakshmi Cab`,
    description: PAGE_SEO_DATA.home.description,
    keywords: PAGE_SEO_DATA.home.keywords.join(', '),
    h1: 'Srii Lakshmi Cab — Coimbatore Cab, Taxi & South India Tour Service',
    priority: '1.0',
    changefreq: 'daily',
  },
  {
    routePath: '/about',
    title: `${PAGE_SEO_DATA.about.title} | Srii Lakshmi Cab`,
    description: PAGE_SEO_DATA.about.description,
    keywords: PAGE_SEO_DATA.about.keywords.join(', '),
    h1: 'About Srii Lakshmi Cab — Trusted Since 2007',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    routePath: '/fleet',
    title: `${PAGE_SEO_DATA.fleet.title} | Srii Lakshmi Cab`,
    description: PAGE_SEO_DATA.fleet.description,
    keywords: PAGE_SEO_DATA.fleet.keywords.join(', '),
    h1: 'Our Premium Fleet — Cars, Tempo Travellers (9/13/17), Force Urbania (13/16) & 55-Seater Buses',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    routePath: '/services',
    title: `${PAGE_SEO_DATA.services.title} | Srii Lakshmi Cab`,
    description: PAGE_SEO_DATA.services.description,
    keywords: PAGE_SEO_DATA.services.keywords.join(', '),
    h1: 'Travel Services — Airport Transfers, Intercity Cabs & South India Tours',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    routePath: '/destinations',
    title: `${PAGE_SEO_DATA.destinations.title} | Srii Lakshmi Cab`,
    description: PAGE_SEO_DATA.destinations.description,
    keywords: PAGE_SEO_DATA.destinations.keywords.join(', '),
    h1: 'South India Destinations & Intercity Cab Routes from Coimbatore',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    routePath: '/gallery',
    title: `${PAGE_SEO_DATA.gallery.title} | Srii Lakshmi Cab`,
    description: PAGE_SEO_DATA.gallery.description,
    keywords: PAGE_SEO_DATA.gallery.keywords.join(', '),
    h1: 'Srii Lakshmi Cab Photo Gallery',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    routePath: '/faq',
    title: `${PAGE_SEO_DATA.faq.title} | Srii Lakshmi Cab`,
    description: PAGE_SEO_DATA.faq.description,
    keywords: PAGE_SEO_DATA.faq.keywords.join(', '),
    h1: 'Frequently Asked Questions — Srii Lakshmi Cab',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    routePath: '/contact',
    title: `${PAGE_SEO_DATA.contact.title} | Srii Lakshmi Cab`,
    description: PAGE_SEO_DATA.contact.description,
    keywords: PAGE_SEO_DATA.contact.keywords.join(', '),
    h1: 'Contact Srii Lakshmi Cab — Singanallur, Coimbatore (+91 81482 51567)',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    routePath: '/request-quote',
    title: `${PAGE_SEO_DATA.requestQuote.title} | Srii Lakshmi Cab`,
    description: PAGE_SEO_DATA.requestQuote.description,
    keywords: PAGE_SEO_DATA.requestQuote.keywords.join(', '),
    h1: 'Request a Free Travel Quote — Srii Lakshmi Cab',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    routePath: '/privacy-policy',
    title: 'Privacy Policy | Srii Lakshmi Cab',
    description: 'Privacy Policy for Srii Lakshmi Cab, Coimbatore. Learn how we protect your enquiry details.',
    keywords: 'Srii Lakshmi Cab Privacy Policy',
    h1: 'Privacy Policy — Srii Lakshmi Cab',
    priority: '0.4',
    changefreq: 'yearly',
  },
  {
    routePath: '/terms',
    title: 'Terms & Conditions | Srii Lakshmi Cab',
    description: 'Terms and conditions for cab rentals, outstation tours, and group transport with Srii Lakshmi Cab, Coimbatore.',
    keywords: 'Srii Lakshmi Cab Terms and Conditions',
    h1: 'Terms & Conditions — Srii Lakshmi Cab',
    priority: '0.4',
    changefreq: 'yearly',
  },
];

for (const v of FLEET_DATA) {
  routes.push({
    routePath: `/fleet/${v.slug}`,
    title: `${v.name} Taxi & Rental Service in Coimbatore | Srii Lakshmi Cab`,
    description: `Rent ${v.name} in Coimbatore for outstation trips, airport drops, and family tours. ${v.passengerCapacity} Seater AC. ${v.tagline}.`,
    keywords: `${v.name} rental Coimbatore, ${v.name} cab Coimbatore, ${v.name} outstation Tamil Nadu Kerala Karnataka, Srii Lakshmi Cab`,
    image: v.imageUrl,
    h1: `${v.name} Rental in Coimbatore`,
    bodyText: v.overview,
    priority: '0.8',
    changefreq: 'weekly',
  });
}

for (const s of SERVICES_DATA) {
  routes.push({
    routePath: `/services/${s.slug}`,
    title: `${s.title} in Coimbatore | Srii Lakshmi Cab`,
    description: `${s.fullDescription.slice(0, 155)}...`,
    keywords: `${s.title} Coimbatore, South India tour packages, Tamil Nadu Kerala Karnataka Andhra tour, Srii Lakshmi Cab`,
    image: s.imageUrl,
    h1: `${s.title} — Srii Lakshmi Cab Coimbatore`,
    bodyText: s.fullDescription,
    priority: '0.85',
    changefreq: 'weekly',
  });
}

for (const d of DESTINATIONS_DATA) {
  const headline = d.routeLabel ? `${d.routeLabel} Cab Service` : `Coimbatore to ${d.name} Cab Service`;
  routes.push({
    routePath: `/destinations/${d.slug}`,
    title: `${headline} | Srii Lakshmi Cab`,
    description: `Book comfortable cab rentals for ${d.routeLabel || `Coimbatore to ${d.name}`}. Distance: ${d.distanceFromCoimbatore}. ${d.overview.slice(0, 140)}...`,
    keywords: `${headline}, Coimbatore to ${d.name} cab, ${d.name} to Coimbatore cab, ${d.name} tour package, South India tour packages, Srii Lakshmi Cab`,
    image: d.heroImage,
    h1: headline,
    bodyText: d.overview,
    priority: '0.9',
    changefreq: 'weekly',
  });
}

const baseHtmlPath = path.join(distDir, 'index.html');
const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

const replaceTag = (html, pattern, replacement) =>
  pattern.test(html) ? html.replace(pattern, replacement) : html;

for (const entry of routes) {
  const canonicalUrl = entry.routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${entry.routePath}`;
  const ogImage = entry.image || DEFAULT_OG_IMAGE;

  let pageHtml = baseHtml;
  pageHtml = replaceTag(pageHtml, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(entry.title)}</title>`);
  pageHtml = replaceTag(
    pageHtml,
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtml(entry.description)}" />`
  );
  pageHtml = replaceTag(
    pageHtml,
    /<meta\s+name="keywords"[\s\S]*?\/>/i,
    `<meta name="keywords" content="${escapeHtml(entry.keywords)}" />`
  );
  pageHtml = replaceTag(
    pageHtml,
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  pageHtml = replaceTag(
    pageHtml,
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtml(entry.title)}" />`
  );
  pageHtml = replaceTag(
    pageHtml,
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtml(entry.description)}" />`
  );
  pageHtml = replaceTag(
    pageHtml,
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  pageHtml = replaceTag(
    pageHtml,
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
  );
  pageHtml = replaceTag(
    pageHtml,
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(entry.title)}" />`
  );
  pageHtml = replaceTag(
    pageHtml,
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtml(entry.description)}" />`
  );
  pageHtml = replaceTag(
    pageHtml,
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
  );

  const fallbackBody = entry.bodyText || entry.description;
  const fallbackMain = `<div id="root">
      <main style="max-width:72rem;margin:0 auto;padding:4rem 1.5rem;font-family:Inter,system-ui,sans-serif;color:#141E2B;">
        <h1>${escapeHtml(entry.h1)}</h1>
        <p>${escapeHtml(fallbackBody)}</p>
        <p>Call Srii Lakshmi Cab 24x7: +91 81482 51567 / +91 94439 14314 | Singanallur, Coimbatore.</p>
        <nav aria-label="Site Directory">
          <a href="/">Home</a> |
          <a href="/about">About Us</a> |
          <a href="/fleet">Our Fleet</a> |
          <a href="/services">Travel Services</a> |
          <a href="/destinations">Destinations</a> |
          <a href="/gallery">Gallery</a> |
          <a href="/faq">FAQ</a> |
          <a href="/contact">Contact</a> |
          <a href="/request-quote">Request Quote</a>
        </nav>
      </main>
    </div>`;

  pageHtml = replaceTag(pageHtml, /<div id="root">[\s\S]*?<\/div>/i, fallbackMain);

  const outPath =
    entry.routePath === '/'
      ? baseHtmlPath
      : path.join(distDir, entry.routePath.replace(/^\/+/, ''), 'index.html');

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, pageHtml, 'utf8');
}

// Also keep dist/sitemap.xml & dist/robots.txt synced with SITE_URL
const today = new Date().toISOString().slice(0, 10);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${escapeHtml(r.routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.routePath}`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

const robotsTxt = `# Robots.txt for Srii Lakshmi Cab (${SITE_URL})
User-agent: *
Allow: /

# Disallow API and temporary query paths
Disallow: /api/
Disallow: /*?*

# Sitemap Location
Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(`[SEO Generator] Generated ${routes.length} static SEO HTML pages + synced sitemap.xml & robots.txt for ${SITE_URL}`);
