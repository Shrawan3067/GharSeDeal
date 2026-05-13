import { HomeSkeleton } from '../../components/ui/Skeleton';

export default function Loading() {
  return (
    <div className="flex-1 min-w-0">
      <HomeSkeleton />
    </div>
  );
}
