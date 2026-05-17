export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dashboard/', '/chat/', '/saved/', '/notifications/'],
      },
    ],
    sitemap: 'https://gharsedeal.com/sitemap.xml',
    host: 'https://gharsedeal.com',
  };
}
