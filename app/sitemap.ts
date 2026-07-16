import type { MetadataRoute } from 'next';
const baseUrl = 'https://funngro-revamp.vercel.app';
const routes = ['', '/teen', '/company', '/download', '/about', '/contact', '/privacy', '/terms', '/careers', '/blog'];
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date('2026-07-16'), changeFrequency: 'weekly', priority: path === '' ? 1 : path === '/download' ? 0.95 : 0.8 }));
}
