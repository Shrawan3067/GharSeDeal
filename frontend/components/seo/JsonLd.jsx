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
 * Organization schema for GharSeDeal.
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GharSeDeal",
    url: "https://gharsedeal.com",
    logo: "https://gharsedeal.com/images/gharsedeal_logo.png",
    description: "India's #1 Service & Local Marketplace",
    sameAs: [
      "https://facebook.com/gharsedeal",
      "https://twitter.com/gharsedeal",
      "https://instagram.com/gharsedeal",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

/**
 * WebSite schema with SearchAction for sitelinks search box.
 */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "GharSeDeal",
    url: "https://gharsedeal.com",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate:
          "https://gharsedeal.com/search?search={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * Product/Listing schema for individual listings.
 */
export function listingSchema(listing) {
  if (!listing) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: listing.title,
    description: listing.description,
    image: listing.images?.[0],
    offers: {
      "@type": "Offer",
      price: listing.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Person",
        name: listing.seller?.name,
      },
    },
    ...(listing.seller?.rating && {
      aggregateRating: {
        "@type": "AggregateRating",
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
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `https://gharsedeal.com${item.href}`,
    })),
  };
}
