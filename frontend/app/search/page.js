import SearchContent from './SearchContent';

export const metadata = {
  title: 'Search Listings',
  description:
    'Search for services, jobs, real estate, and buy/sell items across Nepal. Filter by city, price, and category on Suwidh.',
  openGraph: {
    title: 'Search Listings | Suwidh',
    description:
      'Search for services, jobs, real estate, and buy/sell items across Nepal.',
    url: 'https://suwidh.com.np/search',
    type: 'website',
  },
  alternates: {
    canonical: '/search',
  },
};

export default function SearchPage() {
  return <SearchContent />;
}
