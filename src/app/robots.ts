import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/documind', '/documind/dashboard', '/documind/pricing', '/contact'],
        disallow: ['/api/', '/documind/login', '/documind/signup'],
      },
    ],
    sitemap: 'https://moh-ai-tech.com/sitemap.xml',
  };
}
