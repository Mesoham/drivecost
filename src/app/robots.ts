import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/login', '/faq', '/help', '/contact-us', '/privacy', '/terms', '/cancellation-and-refund', '/shipping-and-exchange'],
        disallow: ['/api/', '/dashboard', '/vehicles', '/expenses', '/reminders', '/reports', '/documents', '/settings', '/checkout', '/onboarding']
      }
    ],
    sitemap: 'https://drivecost-nine.vercel.app/sitemap.xml'
  };
}
