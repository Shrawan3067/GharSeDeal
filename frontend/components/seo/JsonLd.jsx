// components/seo/JsonLd.jsx — Reusable JSON-LD structured data component

/**
 * Renders a <script type="application/ld+json"> tag.
 * Use in Server Components or page files.
 */
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Organization schema for ThuloMart.
 */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ThuloMart',
    url: 'https://thulomart.com.np',
    logo: 'https://thulomart.com.np/images/thulomart_logo.png',
    description: "Nepal's #1 Service & Local Marketplace",
    sameAs: [
      'https://facebook.com/thulomart',
      'https://twitter.com/thulomart',
      'https://instagram.com/thulomart',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['English', 'Nepali'],
    },
  };
}

/**
 * WebSite schema with SearchAction for sitelinks search box.
 */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ThuloMart',
    url: 'https://thulomart.com.np',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://thulomart.com.np/search?search={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Product/Listing schema for individual listings.
 */
export function listingSchema(listing) {
  if (!listing) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: listing.title,
    description: listing.description,
    image: listing.images?.[0],
    offers: {
      '@type': 'Offer',
      price: listing.price,
      priceCurrency: 'NPR',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Person',
        name: listing.seller?.name,
      },
    },
    ...(listing.seller?.rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: listing.seller.rating,
        reviewCount: listing.seller.reviews || 1,
      },
    }),
  };
}

/**
 * BreadcrumbList schema.
 * @param {Array<{name: string, href: string}>} items
 */
export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `https://thulomart.com.np${item.href}`,
    })),
  };
}
