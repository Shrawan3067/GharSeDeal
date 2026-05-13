import { DetailSkeleton } from '../../../components/ui/Skeleton';

export default function ListingLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <DetailSkeleton />
    </div>
  );
}
