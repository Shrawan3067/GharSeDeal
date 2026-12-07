import SellerProfileContent from './SellerProfileContent';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

async function fetchSeller(id) {
  try {
    const res = await fetch(`${API_URL}/users/${id}`, { next: { revalidate: 300 } });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const seller = await fetchSeller(id);

  if (!seller) {
    return {
      title: 'Seller Not Found',
      description: 'The requested seller profile does not exist.',
    };
  }

  return {
    title: `${seller.name} | GharSeDeal Seller Profile`,
    description: `Check out listings from ${seller.name} on GharSeDeal. Rated seller since ${seller.memberSince}.`,
  };
}

export default async function SellerProfilePage({ params }) {
  const { id } = await params;
  return <SellerProfileContent id={id} />;
}
