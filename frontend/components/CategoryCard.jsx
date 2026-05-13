'use client';
import Link from 'next/link';
import { useListingContext } from '../context/ListingContext';
import { buildCategoryUrl } from '../lib/urlHelpers';

const BG_COLORS = [
  'bg-blue-50 hover:bg-blue-100',
  'bg-emerald-50 hover:bg-emerald-100',
  'bg-purple-50 hover:bg-purple-100',
  'bg-orange-50 hover:bg-orange-100',
  'bg-rose-50 hover:bg-rose-100',
  'bg-teal-50 hover:bg-teal-100',
];

export default function CategoryCard({ category, index = 0 }) {
  const { selectedCity } = useListingContext();
  if (!category) return null;

  return (
    <Link href={buildCategoryUrl(category.id, null, selectedCity)} className="block group">
      <div className={`category-card flex flex-col items-center gap-1.5 sm:gap-2 p-2 sm:p-2.5 md:p-4 rounded-2xl border border-transparent hover:border-accent/20 hover:shadow-card transition-all cursor-pointer ${BG_COLORS[index % BG_COLORS.length]}`}>
        <span className="text-xl sm:text-2xl md:text-3xl group-hover:scale-110 transition-transform duration-200">
          {category.icon}
        </span>
        <span className="text-[9px] xs:text-[10px] sm:text-xs font-semibold text-secondary text-center leading-tight">
          {category.name}
        </span>
      </div>
    </Link>
  );
}

export function SmallCategoryPill({ label, icon, href, active }) {
  return (
    <Link href={href || '#'}>
      <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium cursor-pointer transition-all ${
        active
          ? 'bg-primary text-white shadow-sm'
          : 'bg-white border border-border text-secondary hover:border-accent/50 hover:bg-primary-light'
      }`}>
        <span className="text-base">{icon}</span>
        <span>{label}</span>
      </div>
    </Link>
  );
}
