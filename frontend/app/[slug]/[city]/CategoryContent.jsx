"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Search, SlidersHorizontal, X, ChevronRight } from "lucide-react";

import ListingCard, {
  ListingCardSkeleton,
} from "../../../components/ListingCard";
import { mockAPI } from "../../../lib/api";
import Image from "next/image";
import { CATEGORIES } from "../../../lib/categories";
import { SORT_OPTIONS } from "../../../lib/constants";
import JsonLd, { breadcrumbSchema } from "../../../components/seo/JsonLd";
import Footer from "../../../components/Footer";
import { useListingContext } from "../../../context/ListingContext";
import { buildCategoryUrl } from "../../../lib/urlHelpers";
import noListings from "../../../public/images/no-listings.png";

/* ─── tiny helpers ────────────────────────────────────────────────── */
const GridIcon = ({ active }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect
      width="6"
      height="6"
      rx="1.5"
      fill={active ? "#fff" : "currentColor"}
    />
    <rect
      x="8"
      width="6"
      height="6"
      rx="1.5"
      fill={active ? "#fff" : "currentColor"}
    />
    <rect
      y="8"
      width="6"
      height="6"
      rx="1.5"
      fill={active ? "#fff" : "currentColor"}
    />
    <rect
      x="8"
      y="8"
      width="6"
      height="6"
      rx="1.5"
      fill={active ? "#fff" : "currentColor"}
    />
  </svg>
);

const ListIcon = ({ active }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect
      y="1"
      width="14"
      height="2.5"
      rx="1"
      fill={active ? "#fff" : "currentColor"}
    />
    <rect
      y="5.75"
      width="14"
      height="2.5"
      rx="1"
      fill={active ? "#fff" : "currentColor"}
    />
    <rect
      y="10.5"
      width="14"
      height="2.5"
      rx="1"
      fill={active ? "#fff" : "currentColor"}
    />
  </svg>
);

/* ─── active filter pill ──────────────────────────────────────────── */
function FilterPill({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-600 text-xs font-medium px-2.5 py-1 rounded-full">
      {label}
      <button
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border-none bg-blue-100 text-blue-600 cursor-pointer p-0 hover:bg-blue-200 transition-colors"
      >
        <X size={10} strokeWidth={2.5} />
      </button>
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
export default function CategoryContent({
  category,
  subcategory,
  cityFromUrl,
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("grid");
  const [filterOpen, setFilterOpen] = useState(false);
  const [sort, setSort] = useState("newest");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [search, setSearch] = useState("");
  const [quality, setQuality] = useState("");
  const [negotiable, setNegotiable] = useState("");
  const [distance, setDistance] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [verifiedSellers, setVerifiedSellers] = useState(false);
  const { selectedCity, setSelectedCity } = useListingContext();

  const effectiveCategory = subcategory || category;
  const catInfo = CATEGORIES.find(
    (c) =>
      c.id === category ||
      c.subcategories?.find((s) => s.id === effectiveCategory),
  );
  const subInfo = CATEGORIES.flatMap((c) => c.subcategories).find(
    (s) => s.id === effectiveCategory,
  );
  const displayName =
    subInfo?.name || catInfo?.name || effectiveCategory?.replace(/-/g, " ");
  const cityDisplay = selectedCity || "India";

  const activeFilterCount = [
    priceMin,
    priceMax,
    quality,
    negotiable,
    distance,
    featuredOnly && "f",
    verifiedSellers && "v",
  ].filter(Boolean).length;

  /* ── effects ──────────────────────────────────────────────────── */
  useEffect(() => {
    if (cityFromUrl && cityFromUrl !== selectedCity)
      setSelectedCity(cityFromUrl);
  }, []); // eslint-disable-line

  useEffect(() => {
    if (!selectedCity) return;
    const newUrl = buildCategoryUrl(category, subcategory, selectedCity);
    if (pathname !== newUrl) router.replace(newUrl, { scroll: false });
  }, [selectedCity]); // eslint-disable-line

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      mockAPI
        .getListings({
          category: effectiveCategory,
          city: selectedCity || undefined,
          search: search || undefined,
          minPrice: priceMin || undefined,
          maxPrice: priceMax || undefined,
          condition: quality || undefined,
          negotiable:
            negotiable === "negotiable"
              ? true
              : negotiable === "fixed"
                ? false
                : undefined,
          radius: distance || undefined,
          featured: featuredOnly || undefined,
          verified: verifiedSellers || undefined,
          sortBy: sort,
          limit: 60,
        })
        .then(({ data }) => {
          setListings(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [
    effectiveCategory,
    selectedCity,
    search,
    priceMin,
    priceMax,
    quality,
    negotiable,
    distance,
    featuredOnly,
    verifiedSellers,
    sort,
  ]);

  /* ── filtering / sorting is done server-side ──────────────────── */
  const filteredAndSorted = listings;

  const breadcrumbs = [
    { name: "Home", href: "/" },
    ...(catInfo && subInfo
      ? [
          {
            name: catInfo.name,
            href: buildCategoryUrl(catInfo.id, null, selectedCity),
          },
        ]
      : []),
    {
      name: displayName,
      href: buildCategoryUrl(category, subcategory, selectedCity),
    },
  ];

  const resetFilters = () => {
    setPriceMin("");
    setPriceMax("");
    setQuality("");
    setNegotiable("");
    setDistance("");
    setFeaturedOnly(false);
    setVerifiedSellers(false);
  };

  /* ── shared input/select classes ──────────────────────────────── */
  const inputCls =
    "w-full text-[13px] border border-[#e8e5de] rounded-lg px-2.5 h-[34px] bg-[#f7f6f3] outline-none text-[#1a1815] transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:bg-white placeholder:text-[#8c897f]";
  const selectCls =
    "appearance-none w-full text-[13px] border border-[#e8e5de] rounded-lg pl-2.5 pr-7 h-[34px] bg-[#f7f6f3] outline-none text-[#1a1815] cursor-pointer transition-colors focus:border-blue-500";

  /* ── render ───────────────────────────────────────────────────── */
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <div className="flex flex-col h-[calc(100vh-var(--navbar-h-full))] overflow-hidden min-w-0">
        {/* ── pinned header ──────────────────────────────────────── */}
        <div className="flex-shrink-0 space-y-3 pb-2 overflow-x-hidden">
          {/* breadcrumb + heading */}
          <div>
            <nav
              className="flex items-center gap-1 text-[12px] text-[#8c897f] mb-1.5"
              aria-label="Breadcrumb"
            >
              {breadcrumbs.map((crumb, i) => (
                <span key={crumb.href} className="flex items-center gap-1">
                  {i > 0 && (
                    <ChevronRight
                      size={11}
                      className="text-[#d4cfc5]"
                      aria-hidden="true"
                    />
                  )}
                  {i < breadcrumbs.length - 1 ? (
                    <a
                      href={crumb.href}
                      className="text-[#8c897f] no-underline hover:text-[#1a1815] transition-colors"
                    >
                      {crumb.name}
                    </a>
                  ) : (
                    <span className="text-[#4a4740] font-medium">
                      {crumb.name}
                    </span>
                  )}
                </span>
              ))}
            </nav>

            <div className="flex items-baseline justify-between gap-2 mb-1">
              <h1 className="text-[22px] font-bold text-[#1a1815] tracking-tight capitalize">
                {displayName} in {cityDisplay}
              </h1>
              <p className="text-[12px] text-[#8c897f] whitespace-nowrap">
                {loading ? "—" : `${filteredAndSorted.length} listings`}
              </p>
            </div>
          </div>

          {/* ── toolbar ───────────────────────────────────────────── */}
          <div className="flex flex-wrap items-center gap-2 bg-white border border-[#e8e5de] rounded-xl px-2.5 py-2 shadow-sm">
            {/* search */}
            <div className="flex items-center gap-2 flex-1 min-w-[160px] bg-[#f7f6f3] border border-[#e8e5de] rounded-lg px-3 h-9 transition-all focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 focus-within:bg-white">
              <Search size={14} className="text-[#8c897f] flex-shrink-0" />
              <input
                type="text"
                placeholder={`Search in ${displayName}…`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border-none bg-transparent outline-none text-[13px] text-[#1a1815] flex-1 min-w-0 placeholder:text-[#8c897f]"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="leading-none border-none bg-none cursor-pointer text-[#8c897f] p-0"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {/* sort */}
            <div className="relative h-9">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort listings"
                className="appearance-none bg-[#f7f6f3] border border-[#e8e5de] rounded-lg pl-[11px] pr-[30px] h-9 text-[13px] text-[#1a1815] cursor-pointer outline-none min-w-[136px] hover:border-[#d4cfc5] focus:border-[#d4cfc5] transition-colors"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#8c897f] leading-none">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </div>

            {/* divider */}
            <div
              className="w-px h-[18px] bg-[#e8e5de] flex-shrink-0 mx-0.5"
              role="separator"
            />

            {/* filter btn */}
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              aria-expanded={filterOpen}
              aria-label="Toggle advanced filters"
              className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-[13px] font-medium cursor-pointer transition-all whitespace-nowrap border ${
                filterOpen
                  ? "bg-blue-600 border-blue-600 text-white shadow-md"
                  : "bg-[#f7f6f3] border-[#e8e5de] text-[#4a4740] hover:border-[#d4cfc5] hover:bg-white"
              }`}
            >
              <SlidersHorizontal size={14} />
              Filters
              {activeFilterCount > 0 && (
                <span
                  className={`inline-flex items-center justify-center min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-semibold text-white ${filterOpen ? "bg-white/25" : "bg-blue-600"}`}
                >
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* view toggle */}
            <div
              className="flex items-center gap-0.5 bg-[#f7f6f3] border border-[#e8e5de] rounded-lg p-0.5 ml-auto"
              role="group"
              aria-label="View mode"
            >
              <button
                onClick={() => setView("grid")}
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                className={`flex items-center justify-center w-7 h-7 rounded-md border-none cursor-pointer transition-all ${
                  view === "grid"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-transparent text-[#8c897f] hover:text-[#4a4740]"
                }`}
              >
                <GridIcon active={view === "grid"} />
              </button>
              <button
                onClick={() => setView("list")}
                aria-label="List view"
                aria-pressed={view === "list"}
                className={`flex items-center justify-center w-7 h-7 rounded-md border-none cursor-pointer transition-all ${
                  view === "list"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-transparent text-[#8c897f] hover:text-[#4a4740]"
                }`}
              >
                <ListIcon active={view === "list"} />
              </button>
            </div>
          </div>

          {/* ── filter modal ───────────────────────────────────────── */}
          {filterOpen && (
            <div
              className="fixed inset-0 z-50 bg-black/35 backdrop-blur-sm flex items-center justify-center p-4 animate-[fadeIn_.15s_ease]"
              onClick={(e) =>
                e.target === e.currentTarget && setFilterOpen(false)
              }
            >
              <div
                className="bg-white rounded-2xl border border-[#e8e5de] w-full max-w-[360px] shadow-2xl flex flex-col max-h-[calc(100vh-80px)] overflow-hidden animate-[slideUp_.2s_cubic-bezier(.22,1,.36,1)]"
                role="dialog"
                aria-modal="true"
                aria-label="Advanced filters"
              >
                {/* modal header */}
                <div className="flex items-center justify-between px-[18px] pt-4 pb-3.5 border-b border-[#e8e5de] flex-shrink-0">
                  <span className="text-[15px] font-semibold text-[#1a1815]">
                    Filters
                  </span>
                  <button
                    onClick={() => setFilterOpen(false)}
                    aria-label="Close filters"
                    className="flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-[#f7f6f3] text-[#4a4740] cursor-pointer hover:bg-[#e8e5de] transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* modal body */}
                <div className="px-[18px] py-4 overflow-y-auto flex-1 space-y-[18px]">
                  {/* price range */}
                  <div>
                    <p className="text-[11px] font-semibold tracking-widest uppercase text-[#8c897f] mb-2">
                      Price range
                    </p>
                    <div className="flex items-center gap-2">
                      <input
                        className={inputCls}
                        type="number"
                        placeholder="Min (₹)"
                        value={priceMin}
                        onChange={(e) => setPriceMin(e.target.value)}
                        aria-label="Minimum price"
                      />
                      <span className="text-[12px] text-[#8c897f] flex-shrink-0">
                        —
                      </span>
                      <input
                        className={inputCls}
                        type="number"
                        placeholder="Max (₹)"
                        value={priceMax}
                        onChange={(e) => setPriceMax(e.target.value)}
                        aria-label="Maximum price"
                      />
                    </div>
                  </div>

                  {/* quality */}
                  <div>
                    <p className="text-[11px] font-semibold tracking-widest uppercase text-[#8c897f] mb-2">
                      Quality
                    </p>
                    <div className="relative">
                      <select
                        className={selectCls}
                        value={quality}
                        onChange={(e) => setQuality(e.target.value)}
                        aria-label="Quality filter"
                      >
                        <option value="">All conditions</option>
                        <option value="brand-new">Brand New</option>
                        <option value="like-new">Like New</option>
                        <option value="used">Used</option>
                        <option value="not-working">Not Working</option>
                      </select>
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg width="0" height="0" viewBox="0 0 0 0" />
                        {/* chevron via CSS below */}
                        <span className="block w-0 h-0 border-l-4 border-r-4 border-t-[5px] border-l-transparent border-r-transparent border-t-[#8c897f]" />
                      </span>
                    </div>
                  </div>

                  {/* distance */}
                  <div>
                    <p className="text-[11px] font-semibold tracking-widest uppercase text-[#8c897f] mb-2">
                      Distance
                    </p>
                    <div className="relative">
                      <select
                        className={selectCls}
                        value={distance}
                        onChange={(e) => setDistance(e.target.value)}
                        aria-label="Distance filter"
                      >
                        <option value="">Any distance</option>
                        <option value="1">Within 1 km</option>
                        <option value="5">Within 5 km</option>
                        <option value="10">Within 10 km</option>
                        <option value="25">Within 25 km</option>
                        <option value="50">Within 50 km</option>
                      </select>
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <span className="block w-0 h-0 border-l-4 border-r-4 border-t-[5px] border-l-transparent border-r-transparent border-t-[#8c897f]" />
                      </span>
                    </div>
                  </div>

                  {/* negotiable */}
                  <div>
                    <p className="text-[11px] font-semibold tracking-widest uppercase text-[#8c897f] mb-2">
                      Price type
                    </p>
                    <div className="flex gap-1">
                      {[
                        ["negotiable", "Negotiable"],
                        ["fixed", "Fixed"],
                        ["any", "Any"],
                      ].map(([val, lbl]) => (
                        <button
                          key={val}
                          onClick={() =>
                            setNegotiable(negotiable === val ? "" : val)
                          }
                          className={`flex-1 h-8 text-[12px] font-medium border rounded-lg cursor-pointer transition-all ${
                            negotiable === val
                              ? "bg-blue-600 border-blue-600 text-white"
                              : "bg-[#f7f6f3] border-[#e8e5de] text-[#4a4740] hover:border-[#d4cfc5] hover:bg-white"
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* options */}
                  <div>
                    <p className="text-[11px] font-semibold tracking-widest uppercase text-[#8c897f] mb-2">
                      Options
                    </p>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={featuredOnly}
                        onChange={(e) => setFeaturedOnly(e.target.checked)}
                        className="w-[15px] h-[15px] rounded cursor-pointer accent-blue-600"
                      />
                      <span className="text-[13px] text-[#4a4740]">
                        Featured listings only
                      </span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer mt-2.5">
                      <input
                        type="checkbox"
                        checked={verifiedSellers}
                        onChange={(e) => setVerifiedSellers(e.target.checked)}
                        className="w-[15px] h-[15px] rounded cursor-pointer accent-blue-600"
                      />
                      <span className="text-[13px] text-[#4a4740]">
                        Verified sellers only
                      </span>
                    </label>
                  </div>
                </div>

                {/* modal footer */}
                <div className="flex gap-2 px-[18px] py-3 border-t border-[#e8e5de] flex-shrink-0 bg-white">
                  <button
                    onClick={resetFilters}
                    className="flex-1 h-9 border border-[#e8e5de] rounded-lg text-[13px] font-medium bg-[#f7f6f3] text-[#4a4740] cursor-pointer hover:border-[#d4cfc5] hover:bg-white transition-all"
                  >
                    Reset all
                  </button>
                  <button
                    onClick={() => setFilterOpen(false)}
                    className="flex-1 h-9 border-none rounded-lg text-[13px] font-semibold bg-blue-600 text-white cursor-pointer hover:opacity-90 transition-opacity shadow-md"
                  >
                    Apply filters
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── active filter pills ────────────────────────────────── */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {priceMin && (
                <FilterPill
                  label={`Min ₹ ${priceMin}`}
                  onRemove={() => setPriceMin("")}
                />
              )}
              {priceMax && (
                <FilterPill
                  label={`Max ₹ ${priceMax}`}
                  onRemove={() => setPriceMax("")}
                />
              )}
              {quality && (
                <FilterPill
                  label={quality.replace(/-/g, " ")}
                  onRemove={() => setQuality("")}
                />
              )}
              {negotiable && (
                <FilterPill
                  label={
                    negotiable === "negotiable"
                      ? "Negotiable"
                      : negotiable === "fixed"
                        ? "Fixed"
                        : "Any"
                  }
                  onRemove={() => setNegotiable("")}
                />
              )}
              {distance && (
                <FilterPill
                  label={`Within ${distance} km`}
                  onRemove={() => setDistance("")}
                />
              )}
              {featuredOnly && (
                <FilterPill
                  label="Featured"
                  onRemove={() => setFeaturedOnly(false)}
                />
              )}
              {verifiedSellers && (
                <FilterPill
                  label="Verified"
                  onRemove={() => setVerifiedSellers(false)}
                />
              )}
            </div>
          )}
        </div>

        {/* ── scrollable listings ────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto min-h-0 pt-3 pb-1 flex flex-col border-t border-[#e8e5de]">
          {loading ? (
            <div
              className={
                view === "grid"
                  ? "grid grid-cols-2 pb-8 sm:grid-cols-3 xl:grid-cols-4 gap-4"
                  : "space-y-3"
              }
            >
              {[...Array(6)].map((_, i) => (
                <ListingCardSkeleton key={i} horizontal={view === "list"} />
              ))}
            </div>
          ) : filteredAndSorted.length === 0 ? (
            <div className="text-center py-14 px-4 flex flex-col items-center">
              <Image
                src={noListings}
                alt="No listings found"
                className="w-full max-w-[200px] h-auto object-contain"
                priority
              />
              <h3 className="text-[18px] font-bold text-[#1a1815] mt-4 mb-1.5">
                No listings found
              </h3>
              <p className="text-[14px] text-[#8c897f] mb-6">
                Try adjusting your filters or search terms
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  resetFilters();
                }}
                className="px-6 py-2.5 bg-blue-600 text-white border-none rounded-lg text-[14px] font-semibold cursor-pointer hover:opacity-90 transition-opacity shadow-md"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div
              className={
                view === "grid"
                  ? "grid grid-cols-2 pt-1 sm:grid-cols-3 xl:grid-cols-4 gap-4 listings-grid"
                  : "space-y-3"
              }
            >
              {filteredAndSorted.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  horizontal={view === "list"}
                />
              ))}
            </div>
          )}

          {!loading && filteredAndSorted.length > 0 && (
            <button className="block mx-auto mt-7 mb-3 px-7 py-2.5 bg-blue-600 text-white border-none rounded-lg text-[14px] font-semibold cursor-pointer hover:opacity-90 transition-opacity shadow-md">
              Load more listings
            </button>
          )}
          <div className="mt-auto pt-4">
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
}
