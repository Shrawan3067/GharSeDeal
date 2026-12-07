import ListingDetailContent from './ListingDetailContent';
import { normalizeListing } from '../../../lib/api';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gharsedeal.com';
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';
const API_ORIGIN = API_URL.replace(/\/api\/v1\/?$/, '');
const absUrl = (u) => (u && u.startsWith('/') ? `${API_ORIGIN}${u}` : u);

async function fetchListing(id) {
  try {
    const res = await fetch(`${API_URL}/listings/${id}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return normalizeListing(json.data);
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const listing = await fetchListing(id);

  if (!listing) {
    return {
      title: 'Listing Not Found',
      description: 'This listing may have been removed or expired.',
    };
  }

  const title = listing.title;
  const description = listing.description?.slice(0, 155) || `${listing.title} — available on GharSeDeal.`;
  const categoryName = listing.categoryName || String(listing.category || '').replace(/-/g, ' ');

  return {
    title,
    description,
    openGraph: {
      title: `${title} | GharSeDeal`,
      description,
      url: `${BASE_URL}/listing/${id}`,
      type: 'website',
      images: listing.images?.[0]
        ? [{ url: absUrl(listing.images[0]), width: 1200, height: 630, alt: title }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: listing.images?.[0] ? [absUrl(listing.images[0])] : undefined,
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

export default async function ListingDetailPage({ params }) {
  const { id } = await params;
  return <ListingDetailContent id={id} />;
}
