import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots { return { rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }], sitemap: 'https://funngro-revamp.vercel.app/sitemap.xml', host: 'https://funngro-revamp.vercel.app' }; }
