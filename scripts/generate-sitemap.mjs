import { writeFileSync } from "node:fs";

const domain = "https://getinksights.co.uk";

const lastmodByRoute = {
  "/press": "2026-10-21",
  "/industry": "2026-12-30",
  "/research/greater-london-tattoo-pricing-2026": "2026-10-21",
  "/offers/primary-constraint-programme": "2026-10-20",
  "/offers": "2026-10-20",
  "/studio-growth-check": "2026-10-20",
  "/solutions": "2026-10-20",
  "/about": "2026-10-20",
  "/case-studies": "2026-10-20",
  "/contact": "2026-10-20",
  "/research-methodology": "2026-10-20",
  "/": "2026-10-20",
  "/resources": "2026-10-21",
  "/tattoo-studio-growth": "2026-10-20",
  "/tattoo-studio-marketing": "2026-10-20",
  "/tattoo-studio-management": "2026-10-20",
  "/tattoo-studio-seo": "2026-10-20",
  "/tattoo-studio-revenue": "2026-10-20",
  "/tattoo-studio-booking": "2026-10-20",
  "/tattoo-studio-client-retention": "2026-10-20",
  "/tattoo-studio-software": "2026-10-19",
  "/offers/studio-intelligence-audit": "2026-10-20",
  "/offers/72-hour-visibility-fix": "2026-10-20",
  "/offers/visibility-watch": "2026-10-20",
  "/offers/revenue-audit": "2026-10-20",
  "/offers/booking-retention-engine": "2026-10-20",
  "/offers/founding-studio-pilot": "2026-10-20",
  "/studio-visibility-report": "2026-10-19",
};

const routes = [
  "/",
  "/solutions",
  "/tattoo-studio-growth",
  "/tattoo-studio-marketing",
  "/tattoo-studio-management",
  "/tattoo-studio-seo",
  "/tattoo-studio-revenue",
  "/tattoo-studio-booking",
  "/tattoo-studio-client-retention",
  "/offers",
  "/offers/studio-intelligence-audit",
  "/offers/primary-constraint-programme",
  "/offers/72-hour-visibility-fix",
  "/offers/visibility-watch",
  "/offers/revenue-audit",
  "/offers/booking-retention-engine",
  "/offers/founding-studio-pilot",
  "/studio-growth-check",
  "/studio-visibility-report",
  "/resources",
  "/research/greater-london-tattoo-pricing-2026",
  "/tattoo-studio-visibility-scorecard",
  "/tattoo-studio-software",
  "/growth-model",
  "/pricing-benchmark",
  "/case-studies",
  "/about",
  "/press",
  "/industry",
  "/research-methodology",
  "/support",
  "/contact",
  "/privacy",
  "/cookies",
  "/terms",
  "/accessibility",
];

const body = routes
  .map((path) => {
    const lastmod = lastmodByRoute[path];
    const lastmodTag = lastmod ? `<lastmod>${lastmod}</lastmod>` : "";
    return `  <url><loc>${domain}${path}</loc>${lastmodTag}</url>`;
  })
  .join("\n");

writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
);
console.log(`Generated sitemap with ${routes.length} public URLs.`);
