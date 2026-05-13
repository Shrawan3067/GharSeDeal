'use client';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { useListingContext } from '../context/ListingContext';
import { buildCategoryUrl } from '../lib/urlHelpers';

export default function SubcategoryPanel({ category, onClose }) {
  const { selectedCity } = useListingContext();
  if (!category) return null;

  return (
    <div className="absolute left-full top-0 z-50 w-64 bg-white rounded-r-2xl shadow-card-hover border border-border/50 border-l-0 overflow-hidden animate-fade-in" style={{ marginLeft: '1px' }}>
      {/* Header */}
      <div className="px-4 py-3 bg-primary-light border-b border-border/50">
        <p className="text-xs font-semibold text-primary uppercase tracking-wider">
          {category.icon} {category.name}
        </p>
      </div>

      {/* Subcategories */}
      <ul className="py-2 max-h-96 overflow-y-auto">
        {category.subcategories?.map((sub) => (
          <li key={sub.id}>
            <Link
              href={buildCategoryUrl(category.id, sub.id, selectedCity)}
              onClick={onClose}
              className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 group transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{sub.icon}</span>
                <span className="text-sm font-medium text-secondary group-hover:text-primary transition-colors">
                  {sub.name}
                </span>
              </div>
              <ChevronRight size={14} className="text-muted group-hover:text-accent transition-colors" />
            </Link>
          </li>
        ))}

        <li>
          <Link
            href={buildCategoryUrl(category.id, null, selectedCity)}
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-accent font-semibold hover:bg-gray-50 transition-colors border-t border-border/50 mt-1"
          >
            View all in {category.name}
            <ChevronRight size={14} />
          </Link>
        </li>
      </ul>
    </div>
  );
}
