import { MOCK_LISTINGS } from '../../../lib/mockListings';
import ListingDetailContent from './ListingDetailContent';

const BASE_URL = 'https://gharsedeal.com';

export async function generateMetadata({ params }) {
  const { id } = params;
  const listing = MOCK_LISTINGS.find((l) => l.id === id);

  if (!listing) {
    return {
      title: 'Listing Not Found',
      description: 'This listing may have been removed or expired.',
    };
  }

  const title = listing.title;
  const description = listing.description?.slice(0, 155) || `${listing.title} — available on GharSeDeal.`;
  const categoryName = listing.category?.replace(/-/g, ' ');

  return {
    title,
    description,
    openGraph: {
      title: `${title} | GharSeDeal`,
      description,
      url: `${BASE_URL}/listing/${id}`,
      type: 'website',
      images: listing.images?.[0]
        ? [{ url: listing.images[0], width: 1200, height: 630, alt: title }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: listing.images?.[0] ? [listing.images[0]] : undefined,
    },
    alternates: {
      canonical: `/listing/${id}`,
    },
    keywords: [
      listing.title,
      categoryName,
      listing.city,
      'India marketplace',
      'GharSeDeal',
      ...(listing.tags || []),
    ].filter(Boolean),
  };
}

export default function ListingDetailPage({ params }) {
  return <ListingDetailContent id={params.id} />;
}
