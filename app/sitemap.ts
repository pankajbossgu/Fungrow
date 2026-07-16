import type { MetadataRoute } from 'next';
const baseUrl = 'https://funngro-revamp.vercel.app';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/teen', '/company'].map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date(), changeFrequency: 'weekly', priority: path === '' ? 1 : 0.9 }));
}
