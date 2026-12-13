const fs = require('fs');
const path = require('path');
const { ROBOTICS_DIR, loadConfig, resolveSiteUrl } = require('./lib/content-paths');
const { resolveFeatures, disabledRoutes } = require('./lib/features');

const siteConfig = loadConfig();
const features = resolveFeatures(siteConfig);

/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.SITE_URL || resolveSiteUrl(siteConfig) || 'https://quentindelfosse.me',
    outDir: 'out',
    generateRobotsTxt: true,
    changefreq: 'weekly',
    priority: 0.7,
    exclude: [...new Set(['/linktree', '/linktree/*', ...disabledRoutes(features)])],
    transform: async (config, loc) => {
        const high = ['/', '/alignment', '/robotics', '/publications', '/contact'];
        const normalized = loc.replace(/\/$/, '') || '/';
        return {
            loc,
            changefreq: high.includes(normalized) ? 'weekly' : 'monthly',
            priority: normalized === '/' ? 1.0 : high.includes(normalized) ? 0.9 : 0.7,
            lastmod: new Date().toISOString(),
        };
    },
    additionalPaths: async () => {
        if (!features.robotics || !fs.existsSync(ROBOTICS_DIR)) return [];
        return fs.readdirSync(ROBOTICS_DIR)
            .filter((f) => f.endsWith('.md'))
            .map((f) => ({
                loc: `/robotics/${f.slice(0, -3)}/`,
                changefreq: 'monthly',
                priority: 0.8,
                lastmod: fs.statSync(path.join(ROBOTICS_DIR, f)).mtime.toISOString(),
            }));
    },
};
