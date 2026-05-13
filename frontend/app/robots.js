export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dashboard/', '/chat/', '/saved/', '/notifications/'],
      },
    ],
    sitemap: 'https://thulomart.com/sitemap.xml',
    host: 'https://thulomart.com',
  };
}
