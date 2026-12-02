import type { MetadataRoute } from 'next';

const BASE_URL = 'https://drivecost-nine.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/login',
    '/faq',
    '/help',
    '/contact-us',
    '/privacy',
    '/terms',
    '/cancellation-and-refund',
    '/shipping-and-exchange'
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/login' ? 'weekly' : 'monthly',
    priority: route === '' || route === '/login' ? 1.0 : 0.6
  }));
}
