import { CATEGORIES, CITIES } from '../lib/categories';
import { slugifyCity } from '../lib/urlHelpers';

const BASE_URL = 'https://gharsedeal.com';

export default function sitemap() {
  const now = new Date().toISOString();

  // Static pages
  const staticPages = [
    { url: BASE_URL, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/search`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${BASE_URL}/post`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/login`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE_URL}/signup`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
  ];

  // Category pages: /{category}/{city}
  const categoryPages = CATEGORIES.flatMap((category) =>
    CITIES.map((city) => ({
      url: `${BASE_URL}/${category.id}/${slugifyCity(city)}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    }))
  );

  // Subcategory pages: /{subcategory}/{city}
  const subcategoryPages = CATEGORIES.flatMap((category) =>
    (category.subcategories || []).flatMap((sub) =>
      CITIES.map((city) => ({
        url: `${BASE_URL}/${sub.id}/${slugifyCity(city)}`,
        lastModified: now,
        changeFrequency: 'daily',
        priority: 0.8,
      }))
    )
  );

  return [...staticPages, ...categoryPages, ...subcategoryPages];
}
