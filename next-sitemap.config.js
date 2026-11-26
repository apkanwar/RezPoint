// Generates public/sitemap.xml and public/robots.txt after every build
// (see "postbuild" in package.json), so they're not kept in git.
// www.rezpoint.xyz is the canonical host: rezpoint.xyz redirects to it.
const SITE_URL = (process.env.SITE_URL || 'https://www.rezpoint.xyz').replace(/\/$/, '')

const PRIORITY = { '/': 1.0, '/projects': 0.9, '/pricing': 0.8, '/contact': 0.8 }

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: SITE_URL,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  sitemapSize: 50000,
  // Design demo pages stay crawlable so search engines see their noindex tag.
  exclude: ['/navbar', '/footer', '/inputs', '/sliders', '/404', '/500'],
  transform: async (config, path) => ({
    loc: path,
    changefreq: path.includes('privacy-policy') ? 'yearly' : 'monthly',
    priority: PRIORITY[path] ?? (path.includes('privacy-policy') ? 0.3 : 0.6),
    lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
  }),
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/' }],
  },
}
