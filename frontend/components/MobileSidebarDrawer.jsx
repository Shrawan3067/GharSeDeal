'use client';
import { useEffect, useState } from 'react';
import { X, ChevronRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { CATEGORIES } from '../lib/categories';
import { useListingContext } from '../context/ListingContext';
import { buildCategoryUrl } from '../lib/urlHelpers';

export default function MobileSidebarDrawer({ isOpen, onClose }) {
  const [expandedCategories, setExpandedCategories] = useState(new Set());
  const { selectedCity } = useListingContext();

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const toggleCategory = (categoryId) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const CategoryItem = ({ category }) => {
    const isExpanded = expandedCategories.has(category.id);
    const hasSubcategories = category.subcategories && category.subcategories.length > 0;

    return (
      <div>
        <div
          onClick={() => hasSubcategories && toggleCategory(category.id)}
          className={`flex items-center justify-between px-4 sm:px-5 py-2.5 sm:py-3 hover:bg-gray-50 transition-colors border-b border-border/30 cursor-pointer ${
            hasSubcategories ? '' : 'cursor-pointer'
          }`}
        >
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="text-xl sm:text-2xl">{category.icon}</span>
            <span className="font-semibold text-secondary text-xs sm:text-sm">{category.name}</span>
          </div>
          <div className="flex items-center gap-2">
            {hasSubcategories && (
              <ChevronDown
                size={14}
                className={`text-muted transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              />
            )}
            {!hasSubcategories && (
              <ChevronRight size={14} className="text-muted" />
            )}
          </div>
        </div>

        {/* Expandable subcategories */}
        {isExpanded && hasSubcategories && (
          <div className="bg-gray-50 animate-fade-in">
            {category.subcategories?.map((sub) => (
              <Link
                key={sub.id}
                href={buildCategoryUrl(category.id, sub.id, selectedCity)}
                onClick={onClose}
                className="flex items-center gap-2.5 sm:gap-3 pl-12 sm:pl-14 pr-4 sm:pr-5 py-2 sm:py-2.5 hover:bg-gray-100 transition-colors border-b border-border/20"
              >
                <span className="text-base sm:text-lg">{sub.icon}</span>
                <span className="text-xs sm:text-sm text-secondary">{sub.name}</span>
              </Link>
            ))}
            
            {/* View all link */}
            <Link
              href={buildCategoryUrl(category.id, null, selectedCity)}
              onClick={onClose}
              className="flex items-center gap-2 pl-12 sm:pl-14 pr-4 sm:pr-5 py-2 sm:py-2.5 text-xs sm:text-sm text-accent font-semibold hover:bg-gray-100 transition-colors border-t border-border/50"
            >
              View all in {category.name}
              <ChevronRight size={12} />
            </Link>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 overlay lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[260px] sm:w-[280px] md:w-[300px] bg-white shadow-2xl flex flex-col lg:hidden sidebar-drawer font-poppins ${
          isOpen ? 'open' : 'closed'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 bg-primary text-white">
          <div>
            <span className="text-lg sm:text-xl font-black tracking-tight">gharsedeal</span>
            <span className="text-accent">.</span>
            <p className="text-[10px] sm:text-xs text-white/60 mt-0.5">India's Service Marketplace</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 hover:bg-white/10 rounded-xl transition-colors"
          >
            <X size={18} className="sm:hidden" />
            <X size={20} className="hidden sm:block" />
          </button>
        </div>

        {/* Categories */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-3.5 sm:px-4 pt-3.5 sm:pt-4 pb-2">
            <p className="text-[9px] sm:text-[10px] font-bold text-muted uppercase tracking-widest mb-2.5 sm:mb-3 text-center">Browse Categories</p>
          </div>

          {CATEGORIES.map((cat) => (
            <CategoryItem key={cat.id} category={cat} />
          ))}
        </div>

        {/* Footer */}
        <div className="p-3.5 sm:p-4 border-t border-border bg-background">
          <Link
            href="/post"
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full py-2.5 sm:py-3 bg-boost text-white rounded-xl font-bold text-xs sm:text-sm hover:bg-orange-600 transition-colors"
          >
            <span className="text-sm sm:text-base">🚀</span>
            <span className="text-xs sm:text-sm">Post a Listing Free</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
