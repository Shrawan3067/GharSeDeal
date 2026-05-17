import { MOCK_USERS } from '../../../lib/mockListings';
import SellerProfileContent from './SellerProfileContent';

export async function generateMetadata({ params }) {
  const { id } = params;
  const seller = MOCK_USERS.find((u) => u.id === id);

  if (!seller) {
    return {
      title: 'Seller Not Found',
      description: 'The requested seller profile does not exist.',
    };
  }

  return {
    title: `${seller.name} | GharSeDeal Seller Profile`,
    description: `Check out listings from ${seller.name} on GharSeDeal. ${seller.rating} star rated seller since ${seller.memberSince}.`,
  };
}

export default function SellerProfilePage({ params }) {
  return <SellerProfileContent id={params.id} />;
}
