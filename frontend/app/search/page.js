import SearchContent from './SearchContent';

export const metadata = {
  title: 'Search Listings',
  description:
    'Search for services, jobs, real estate, and buy/sell items across India. Filter by city, price, and category on GharSeDeal.',
  openGraph: {
    title: 'Search Listings | GharSeDeal',
    description:
      'Search for services, jobs, real estate, and buy/sell items across India.',
    url: 'https://gharsedeal/search',
    type: 'website',
  },
  alternates: {
    canonical: '/search',
  },
};

export default function SearchPage() {
  return <SearchContent />;
}
