"use client";
import { memo } from "react";
import Link from "next/link";
import { ChevronRight, ChevronDown, ChevronUp } from "lucide-react";
import { useListingContext } from "../context/ListingContext";
import { buildCategoryUrl } from "../lib/urlHelpers";

const CategoryItem = memo(function CategoryItem({
  category,
  active,
  expanded,
  activeSubcategory,
  onToggleExpand,
}) {
  const { selectedCity } = useListingContext();

  return (
    <li className="relative bg-gray-50 border-b border-border" style={{ fontFamily: 'var(--font-poppins), Poppins, system-ui, sans-serif' }}>
      <Link
        href={expanded ? "#" : buildCategoryUrl(category.id, null, selectedCity)}
        scroll={false}
        className={`flex items-center justify-between w-full px-3 sm:px-4 py-2.5 sm:py-3 transition-all group ${
          active
            ? "bg-primary-light border-l-[3px] border-primary text-primary"
            : "hover:bg-gray-100 border-l-[3px] border-transparent text-secondary"
        }`}
        onClick={(e) => {
          if (expanded) {
            e.preventDefault();
            onToggleExpand?.(category.id);
          } else {
            onToggleExpand?.(category.id);
          }
        }}
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-lg sm:text-xl">{category.icon}</span>
          <span className="text-[14px] sm:text-sm font-medium group-hover:text-primary transition-colors">
            {category.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {category.subcategories?.length > 0 && (
            <>
              {expanded ? (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onToggleExpand?.(category.id);
                  }}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                  aria-label={`Collapse ${category.name}`}
                >
                  <ChevronUp size={20} className="text-muted transition-transform" />
                </button>
              ) : (
                <ChevronRight size={22} className="text-muted" />
              )}
            </>
          )}
          {(!category.subcategories || category.subcategories.length === 0) && (
            <ChevronRight size={22} className="text-muted" />
          )}
        </div>
      </Link>

      {expanded && category.subcategories?.length > 0 && (
        <div className="bg-gray-50 overflow-hidden ml-3 sm:ml-4">
          <ul>
            {category.subcategories.map((sub) => (
              <li key={sub.id}>
                <Link
                  href={buildCategoryUrl(category.id, sub.id, selectedCity)}
                  scroll={false}
                  className={`flex border-t items-center justify-between px-3 sm:px-4 py-1.5 sm:py-2 transition-colors ${
                    activeSubcategory === sub.id
                      ? "bg-primary-light border-l-[3px] border-gray-200 text-primary"
                      : "hover:bg-gray-100 group"
                  }`}
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-base sm:text-lg">{sub.icon}</span>
                    <span
                      className={`text-xs sm:text-sm font-medium ${
                        activeSubcategory === sub.id
                          ? "text-primary"
                          : "text-secondary group-hover:text-primary"
                      } transition-colors`}
                    >
                      {sub.name}
                    </span>
                  </div>
                  <ChevronRight
                    size={22}
                    className={`${
                      activeSubcategory === sub.id
                        ? "text-[#0481ff]"
                        : "text-muted"
                    } transition-colors`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
});

export default CategoryItem;
