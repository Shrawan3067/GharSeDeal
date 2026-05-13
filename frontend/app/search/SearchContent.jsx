"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  X,
  ChevronRight,
} from "lucide-react";
import ListingCard, { ListingCardSkeleton } from "../../components/ListingCard";
import { MOCK_LISTINGS } from "../../lib/mockListings";
import { useListingContext } from "../../context/ListingContext";
import { SORT_OPTIONS } from "../../lib/constants";
import Footer from "../../components/Footer";
import Image from "next/image";
import noListings from "../../public/images/no-listings.png";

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
    <span className="filter-pill">
      {label}
      <button
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="pill-x"
      >
        <X size={10} strokeWidth={2.5} />
      </button>
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
function SearchResults() {
  const searchParams = useSearchParams();
  const { selectedCity } = useListingContext();

  const [view, setView] = useState("grid");
  const [filterOpen, setFilterOpen] = useState(false);
  const [sort, setSort] = useState("relevance");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [quality, setQuality] = useState("");
  const [negotiable, setNegotiable] = useState("");
  const [distance, setDistance] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [verifiedSellers, setVerifiedSellers] = useState(false);
  const [localSearch, setLocalSearch] = useState("");

  const searchQuery = searchParams.get("search") || "";
  const cityParam = searchParams.get("city") || selectedCity || "";

  const activeFilterCount = [
    priceMin,
    priceMax,
    quality,
    negotiable,
    distance,
    featuredOnly && "f",
    verifiedSellers && "v",
  ].filter(Boolean).length;

  const resetFilters = () => {
    setPriceMin("");
    setPriceMax("");
    setQuality("");
    setNegotiable("");
    setDistance("");
    setFeaturedOnly(false);
    setVerifiedSellers(false);
  };

  const filteredAndSorted = useMemo(() => {
    let listings = [...MOCK_LISTINGS];

    // keyword from URL
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      listings = listings.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.description?.toLowerCase().includes(q) ||
          l.tags?.some((t) => t.toLowerCase().includes(q)) ||
          l.category?.toLowerCase().includes(q) ||
          l.subcategory?.toLowerCase().includes(q),
      );
    }

    // inline search refinement
    if (localSearch) {
      const q = localSearch.toLowerCase();
      listings = listings.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.description?.toLowerCase().includes(q),
      );
    }

    if (cityParam) listings = listings.filter((l) => l.city === cityParam);
    if (priceMin)
      listings = listings.filter((l) => l.price >= Number(priceMin));
    if (priceMax)
      listings = listings.filter((l) => l.price <= Number(priceMax));
    if (quality) listings = listings.filter((l) => l.quality === quality);
    if (negotiable)
      listings = listings.filter((l) => l.negotiable === negotiable);
    if (distance)
      listings = listings.filter((l) => l.distance <= Number(distance));
    if (featuredOnly) listings = listings.filter((l) => l.featured);
    if (verifiedSellers) listings = listings.filter((l) => l.verified);

    switch (sort) {
      case "newest":
        listings.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
        break;
      case "price-low":
        listings.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        listings.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        listings.sort((a, b) => b.views - a.views);
        break;
      default:
        break;
    }

    return listings;
  }, [
    searchQuery,
    localSearch,
    cityParam,
    sort,
    priceMin,
    priceMax,
    quality,
    negotiable,
    distance,
    featuredOnly,
    verifiedSellers,
  ]);

  const stats = useMemo(
    () => ({
      total: filteredAndSorted.length,
      featured: filteredAndSorted.filter((l) => l.featured).length,
      categories: [...new Set(filteredAndSorted.map((l) => l.category))].length,
    }),
    [filteredAndSorted],
  );

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Search", href: "/search" },
    ...(searchQuery ? [{ name: `"${searchQuery}"`, href: "#" }] : []),
  ];

  const SORT_OPTS = SORT_OPTIONS ?? [
    { value: "relevance", label: "Relevance" },
    { value: "newest", label: "Newest first" },
    { value: "price-low", label: "Price: low → high" },
    { value: "price-high", label: "Price: high → low" },
    { value: "popular", label: "Most popular" },
  ];

  /* ── render ─────────────────────────────────────────────────────── */
  return (
    <>
      <style>{`
        /* ── design tokens (mirror CategoryContent) ── */
        :root {
          --cat-surface:   #ffffff;
          --cat-bg:        #f7f6f3;
          --cat-border:    #e8e5de;
          --cat-border-md: #d4cfc5;
          --cat-ink:       #1a1815;
          --cat-ink-2:     #4a4740;
          --cat-ink-3:     #8c897f;
          --cat-accent:    var(--color-primary, #2563eb);
          --cat-accent-bg: color-mix(in srgb, var(--cat-accent) 8%, transparent);
          --cat-radius-sm: 8px;
          --cat-radius:    12px;
          --cat-radius-lg: 16px;
          --cat-shadow:    0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);
          --cat-shadow-lg: 0 8px 24px rgba(0,0,0,.10), 0 2px 8px rgba(0,0,0,.06);
          --cat-font:      'DM Sans', system-ui, sans-serif;
        }

        /* ── breadcrumb ── */
        .cat-breadcrumb { display:flex; align-items:center; gap:4px; font-size:12px; color:var(--cat-ink-3); margin-bottom:6px; }
        .cat-breadcrumb a { color:var(--cat-ink-3); text-decoration:none; transition:color .15s; }
        .cat-breadcrumb a:hover { color:var(--cat-ink); }
        .cat-breadcrumb .sep { color:var(--cat-border-md); }
        .cat-breadcrumb .current { color:var(--cat-ink-2); font-weight:500; }

        /* ── heading row ── */
        .cat-heading-row { display:flex; align-items:baseline; justify-content:space-between; gap:8px; margin-bottom:4px; }
        .cat-title { font-size:22px; font-weight:700; color:var(--cat-ink); letter-spacing:-.4px; font-family:var(--cat-font); }
        .cat-count { font-size:12px; color:var(--cat-ink-3); font-family:var(--cat-font); white-space:nowrap; }

        /* ── stat chips ── */
        .cat-stat-chips { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:2px; }
        .cat-stat-chip {
          display:inline-flex; align-items:center; gap:5px;
          font-size:11px; font-weight:500;
          padding:3px 10px; border-radius:99px;
          background:var(--cat-bg); border:1px solid var(--cat-border);
          color:var(--cat-ink-2); font-family:var(--cat-font);
        }
        .cat-stat-chip svg { color:var(--cat-ink-3); }

        /* ── toolbar ── */
        .cat-toolbar {
          display:flex; flex-wrap:wrap; align-items:center; gap:8px;
          background:var(--cat-surface);
          border:1px solid var(--cat-border);
          border-radius:var(--cat-radius);
          padding:8px 10px;
          box-shadow:var(--cat-shadow);
        }

        /* search */
        .cat-search {
          display:flex; align-items:center; gap:8px;
          flex:1; min-width:160px;
          background:var(--cat-bg);
          border:1px solid var(--cat-border);
          border-radius:var(--cat-radius-sm);
          padding:0 12px; height:36px;
          transition:border-color .15s, box-shadow .15s;
        }
        .cat-search:focus-within {
          border-color:var(--cat-accent);
          box-shadow:0 0 0 3px var(--cat-accent-bg);
          background:var(--cat-surface);
        }
        .cat-search svg { color:var(--cat-ink-3); flex-shrink:0; }
        .cat-search input {
          border:none; background:transparent; outline:none;
          font-size:13px; color:var(--cat-ink); flex:1; min-width:0;
          font-family:var(--cat-font);
        }
        .cat-search input::placeholder { color:var(--cat-ink-3); }

        /* select */
        .cat-select-wrap { position:relative; height:36px; }
        .cat-select-wrap select {
          appearance:none; -webkit-appearance:none;
          background:var(--cat-bg);
          border:1px solid var(--cat-border);
          border-radius:var(--cat-radius-sm);
          padding:0 30px 0 11px; height:36px;
          font-size:13px; color:var(--cat-ink); cursor:pointer; outline:none;
          font-family:var(--cat-font); transition:border-color .15s;
          min-width:148px;
        }
        .cat-select-wrap select:hover, .cat-select-wrap select:focus { border-color:var(--cat-border-md); }
        .cat-select-chevron {
          position:absolute; right:9px; top:50%; transform:translateY(-50%);
          pointer-events:none; color:var(--cat-ink-3); line-height:0;
        }

        /* divider */
        .cat-divider { width:1px; height:18px; background:var(--cat-border); flex-shrink:0; margin:0 2px; }

        /* filter btn */
        .cat-filter-btn {
          display:inline-flex; align-items:center; gap:6px;
          height:36px; padding:0 12px;
          border-radius:var(--cat-radius-sm);
          font-size:13px; font-weight:500; cursor:pointer;
          transition:all .15s; font-family:var(--cat-font);
          background:var(--cat-bg); border:1px solid var(--cat-border);
          color:var(--cat-ink-2); white-space:nowrap;
        }
        .cat-filter-btn:hover { border-color:var(--cat-border-md); background:var(--cat-surface); }
        .cat-filter-btn.is-open {
          background:var(--cat-accent); border-color:var(--cat-accent);
          color:#fff; box-shadow:0 2px 8px color-mix(in srgb, var(--cat-accent) 35%, transparent);
        }
        .cat-filter-badge {
          display:inline-flex; align-items:center; justify-content:center;
          min-width:17px; height:17px; padding:0 4px;
          border-radius:9px; font-size:10px; font-weight:600;
          background:rgba(255,255,255,.25); color:#fff;
        }
        .cat-filter-btn:not(.is-open) .cat-filter-badge { background:var(--cat-accent); color:#fff; }

        /* view toggle */
        .cat-view-toggle {
          display:flex; align-items:center; gap:2px;
          background:var(--cat-bg); border:1px solid var(--cat-border);
          border-radius:var(--cat-radius-sm); padding:3px; margin-left:auto;
        }
        .cat-view-btn {
          display:flex; align-items:center; justify-content:center;
          width:28px; height:28px; border-radius:6px; cursor:pointer;
          border:none; background:transparent; color:var(--cat-ink-3); transition:all .15s;
        }
        .cat-view-btn:hover { color:var(--cat-ink-2); }
        .cat-view-btn.is-active {
          background:var(--cat-accent); color:#fff;
          box-shadow:0 1px 3px color-mix(in srgb, var(--cat-accent) 40%, transparent);
        }

        /* ── active filter pills ── */
        .cat-pills { display:flex; flex-wrap:wrap; gap:6px; }
        .filter-pill {
          display:inline-flex; align-items:center; gap:5px;
          background:var(--cat-accent-bg);
          border:1px solid color-mix(in srgb, var(--cat-accent) 25%, transparent);
          color:var(--cat-accent); font-size:12px; font-weight:500;
          padding:3px 10px; border-radius:99px; font-family:var(--cat-font);
        }
        .pill-x {
          display:inline-flex; align-items:center; justify-content:center;
          width:14px; height:14px; border-radius:50%;
          border:none; background:color-mix(in srgb, var(--cat-accent) 15%, transparent);
          color:var(--cat-accent); cursor:pointer; padding:0; transition:background .15s;
        }
        .pill-x:hover { background:color-mix(in srgb, var(--cat-accent) 25%, transparent); }

        /* ── active query chip ── */
        .cat-query-chip {
          display:inline-flex; align-items:center; gap:6px;
          background:var(--cat-ink); color:#fff;
          font-size:12px; font-weight:500; font-family:var(--cat-font);
          padding:4px 12px; border-radius:99px;
        }
        .cat-query-chip a {
          display:flex; align-items:center; color:rgba(255,255,255,.6);
          transition:color .15s; line-height:0;
        }
        .cat-query-chip a:hover { color:#fff; }
        .cat-city-chip {
          display:inline-flex; align-items:center; gap:6px;
          background:var(--cat-bg); border:1px solid var(--cat-border);
          color:var(--cat-ink-2); font-size:12px; font-weight:500;
          font-family:var(--cat-font); padding:4px 12px; border-radius:99px;
        }
        .cat-city-chip a {
          display:flex; align-items:center; color:var(--cat-ink-3);
          transition:color .15s; line-height:0;
        }
        .cat-city-chip a:hover { color:var(--cat-ink); }

        /* ── filter modal ── */
        .cat-modal-backdrop {
          position:fixed; inset:0; z-index:50;
          background:rgba(15,14,12,.35); backdrop-filter:blur(2px);
          display:flex; align-items:center; justify-content:center; padding:16px;
          animation:cat-fade-in .15s ease;
        }
        .cat-modal {
          background:var(--cat-surface); border-radius:var(--cat-radius-lg);
          border:1px solid var(--cat-border); width:100%; max-width:360px;
          box-shadow:var(--cat-shadow-lg);
          display:flex; flex-direction:column;
          max-height:calc(100vh - 80px);
          animation:cat-slide-up .2s cubic-bezier(.22,1,.36,1);
          overflow:hidden;
        }
        @keyframes cat-fade-in  { from{opacity:0} to{opacity:1} }
        @keyframes cat-slide-up { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none} }

        .cat-modal-header {
          display:flex; align-items:center; justify-content:space-between;
          padding:16px 18px 14px; border-bottom:1px solid var(--cat-border); flex-shrink:0;
        }
        .cat-modal-title { font-size:15px; font-weight:600; color:var(--cat-ink); font-family:var(--cat-font); }
        .cat-modal-close {
          display:flex; align-items:center; justify-content:center;
          width:28px; height:28px; border-radius:7px; border:none;
          background:var(--cat-bg); color:var(--cat-ink-2); cursor:pointer; transition:background .15s;
        }
        .cat-modal-close:hover { background:var(--cat-border); }

        .cat-modal-body { padding:16px 18px; overflow-y:auto; flex:1; }
        .cat-modal-body .section { margin-bottom:18px; }
        .cat-modal-body .section:last-child { margin-bottom:0; }
        .cat-section-label {
          font-size:11px; font-weight:600; letter-spacing:.06em; text-transform:uppercase;
          color:var(--cat-ink-3); margin-bottom:8px; font-family:var(--cat-font);
        }

        .cat-input {
          width:100%; font-size:13px;
          border:1px solid var(--cat-border); border-radius:var(--cat-radius-sm);
          padding:0 10px; height:34px; background:var(--cat-bg);
          outline:none; color:var(--cat-ink); font-family:var(--cat-font);
          transition:border-color .15s, box-shadow .15s;
        }
        .cat-input:focus { border-color:var(--cat-accent); box-shadow:0 0 0 3px var(--cat-accent-bg); background:var(--cat-surface); }
        .cat-input::placeholder { color:var(--cat-ink-3); }

        .cat-select-modal {
          appearance:none; -webkit-appearance:none;
          width:100%; font-size:13px;
          border:1px solid var(--cat-border); border-radius:var(--cat-radius-sm);
          padding:0 28px 0 10px; height:34px; background:var(--cat-bg);
          outline:none; color:var(--cat-ink); cursor:pointer;
          font-family:var(--cat-font); transition:border-color .15s;
        }
        .cat-select-modal:focus { border-color:var(--cat-accent); }
        .cat-select-modal-wrap { position:relative; }
        .cat-select-modal-wrap::after {
          content:''; position:absolute; right:10px; top:50%; transform:translateY(-50%);
          width:0; height:0; border-left:4px solid transparent; border-right:4px solid transparent;
          border-top:5px solid var(--cat-ink-3); pointer-events:none;
        }

        .cat-seg-group { display:flex; gap:4px; }
        .cat-seg {
          flex:1; height:32px; font-size:12px; font-weight:500;
          border:1px solid var(--cat-border); border-radius:var(--cat-radius-sm);
          background:var(--cat-bg); color:var(--cat-ink-2);
          cursor:pointer; transition:all .15s; font-family:var(--cat-font);
        }
        .cat-seg.is-active { background:var(--cat-accent); border-color:var(--cat-accent); color:#fff; }
        .cat-seg:hover:not(.is-active) { border-color:var(--cat-border-md); background:var(--cat-surface); }

        .cat-checkbox-row { display:flex; align-items:center; gap:9px; cursor:pointer; }
        .cat-checkbox-row + .cat-checkbox-row { margin-top:10px; }
        .cat-checkbox-row input[type=checkbox] { width:15px; height:15px; border-radius:4px; cursor:pointer; accent-color:var(--cat-accent); }
        .cat-checkbox-row span { font-size:13px; color:var(--cat-ink-2); font-family:var(--cat-font); }

        .cat-modal-footer {
          display:flex; gap:8px;
          padding:12px 18px; border-top:1px solid var(--cat-border);
          flex-shrink:0; background:var(--cat-surface);
        }
        .cat-btn-reset {
          flex:1; height:36px; border:1px solid var(--cat-border);
          border-radius:var(--cat-radius-sm); font-size:13px; font-weight:500;
          background:var(--cat-bg); color:var(--cat-ink-2); cursor:pointer;
          transition:all .15s; font-family:var(--cat-font);
        }
        .cat-btn-reset:hover { border-color:var(--cat-border-md); background:var(--cat-surface); }
        .cat-btn-apply {
          flex:1; height:36px; border:none;
          border-radius:var(--cat-radius-sm); font-size:13px; font-weight:600;
          background:var(--cat-accent); color:#fff; cursor:pointer;
          transition:opacity .15s; font-family:var(--cat-font);
          box-shadow:0 2px 8px color-mix(in srgb, var(--cat-accent) 35%, transparent);
        }
        .cat-btn-apply:hover { opacity:.9; }

        /* price row */
        .cat-price-row { display:flex; align-items:center; gap:8px; }
        .cat-price-sep { font-size:12px; color:var(--cat-ink-3); flex-shrink:0; }

        /* listings border */
        .cat-listings-border { border-top:1px solid var(--cat-border); }

        /* ── empty state ── */
        .cat-empty { text-align:center; padding:56px 16px; display:flex; flex-direction:column; align-items:center; }
        .cat-empty-icon { font-size:48px; margin-bottom:16px; line-height:1; }
        .cat-empty h3 { font-size:18px; font-weight:700; color:var(--cat-ink); margin:0 0 6px; font-family:var(--cat-font); }
        .cat-empty p  { font-size:14px; color:var(--cat-ink-3); margin-bottom:24px; font-family:var(--cat-font); }
        .cat-empty-actions { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; }
        .cat-empty-btn {
          padding:10px 24px; background:var(--cat-accent); color:#fff; border:none;
          border-radius:var(--cat-radius-sm); font-size:14px; font-weight:600;
          cursor:pointer; font-family:var(--cat-font); transition:opacity .15s; text-decoration:none;
          box-shadow:0 2px 8px color-mix(in srgb, var(--cat-accent) 35%, transparent);
        }
        .cat-empty-btn:hover { opacity:.9; }
        .cat-empty-btn-outline {
          padding:10px 24px; background:transparent; color:var(--cat-ink-2);
          border:1px solid var(--cat-border-md);
          border-radius:var(--cat-radius-sm); font-size:14px; font-weight:600;
          cursor:pointer; font-family:var(--cat-font); transition:all .15s; text-decoration:none;
        }
        .cat-empty-btn-outline:hover { border-color:var(--cat-accent); color:var(--cat-accent); }

        /* ── load more ── */
        .cat-load-more {
          display:block; margin:28px auto 12px; padding:10px 28px;
          border:1.5px solid var(--cat-border-md); border-radius:var(--cat-radius-sm);
          font-size:13px; font-weight:600; color:var(--cat-ink-2);
          background:var(--cat-surface); cursor:pointer; font-family:var(--cat-font);
          transition:all .15s;
        }
        .cat-load-more:hover { border-color:var(--cat-accent); color:var(--cat-accent); }
      `}</style>

      <div className="flex flex-col h-[calc(100vh-108px)] overflow-hidden min-w-0">
        {/* ── pinned header ─────────────────────────────────────── */}
        <div className="flex-shrink-0 space-y-3 pb-2 overflow-x-hidden">
          {/* breadcrumb + heading */}
          <div>
            <nav className="cat-breadcrumb" aria-label="Breadcrumb">
              {breadcrumbs.map((crumb, i) => (
                <span key={crumb.href} className="flex items-center gap-1">
                  {i > 0 && (
                    <ChevronRight
                      size={11}
                      className="sep"
                      aria-hidden="true"
                    />
                  )}
                  {i < breadcrumbs.length - 1 ? (
                    <a href={crumb.href}>{crumb.name}</a>
                  ) : (
                    <span className="current">{crumb.name}</span>
                  )}
                </span>
              ))}
            </nav>

            <div className="cat-heading-row">
              <h1 className="cat-title">
                {searchQuery ? `Results for "${searchQuery}"` : "All Listings"}
                {cityParam ? ` in ${cityParam}` : ""}
              </h1>
              <p className="cat-count">
                {`${stats.total} listing${stats.total !== 1 ? "s" : ""}`}
              </p>
            </div>

            {/* stat chips */}
            {(stats.featured > 0 || stats.categories > 0) && (
              <div className="cat-stat-chips">
                {stats.featured > 0 && (
                  <span className="cat-stat-chip">
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    {stats.featured} featured
                  </span>
                )}
                {stats.categories > 0 && (
                  <span className="cat-stat-chip">
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                    {stats.categories}{" "}
                    {stats.categories === 1 ? "category" : "categories"}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* ── toolbar ─────────────────────────────────────────── */}
          <div className="cat-toolbar">
            {/* inline search */}
            <div className="cat-search">
              <Search size={14} />
              <input
                type="text"
                placeholder={
                  searchQuery ? `Refine "${searchQuery}"…` : "Search listings…"
                }
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                aria-label="Refine search"
              />
              {localSearch && (
                <button
                  onClick={() => setLocalSearch("")}
                  aria-label="Clear search"
                  style={{
                    lineHeight: 0,
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                    color: "var(--cat-ink-3)",
                  }}
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {/* sort */}
            <div className="cat-select-wrap">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort listings"
              >
                {SORT_OPTS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <span className="cat-select-chevron">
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

            <div className="cat-divider" role="separator" />

            {/* filter */}
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className={`cat-filter-btn${filterOpen ? " is-open" : ""}`}
              aria-expanded={filterOpen}
              aria-label="Toggle advanced filters"
            >
              <SlidersHorizontal size={14} />
              Filters
              {activeFilterCount > 0 && (
                <span className="cat-filter-badge">{activeFilterCount}</span>
              )}
            </button>

            {/* view toggle */}
            <div
              className="cat-view-toggle"
              role="group"
              aria-label="View mode"
            >
              <button
                onClick={() => setView("grid")}
                className={`cat-view-btn${view === "grid" ? " is-active" : ""}`}
                aria-label="Grid view"
                aria-pressed={view === "grid"}
              >
                <GridIcon active={view === "grid"} />
              </button>
              <button
                onClick={() => setView("list")}
                className={`cat-view-btn${view === "list" ? " is-active" : ""}`}
                aria-label="List view"
                aria-pressed={view === "list"}
              >
                <ListIcon active={view === "list"} />
              </button>
            </div>
          </div>

          {/* ── filter modal ────────────────────────────────────── */}
          {filterOpen && (
            <div
              className="cat-modal-backdrop"
              onClick={(e) =>
                e.target === e.currentTarget && setFilterOpen(false)
              }
            >
              <div
                className="cat-modal"
                role="dialog"
                aria-modal="true"
                aria-label="Advanced filters"
              >
                <div className="cat-modal-header">
                  <span className="cat-modal-title">Filters</span>
                  <button
                    onClick={() => setFilterOpen(false)}
                    className="cat-modal-close"
                    aria-label="Close filters"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div className="cat-modal-body">
                  {/* price */}
                  <div className="section">
                    <p className="cat-section-label">Price range</p>
                    <div className="cat-price-row">
                        <input
                          className="cat-input"
                          type="number"
                          placeholder="Min (₹)"
                          value={priceMin}
                          onChange={(e) => setPriceMin(e.target.value)}
                          aria-label="Minimum price"
                        />
                      <span className="cat-price-sep">—</span>
                        <input
                          className="cat-input"
                          type="number"
                          placeholder="Max (₹)"
                          value={priceMax}
                          onChange={(e) => setPriceMax(e.target.value)}
                          aria-label="Maximum price"
                        />
                    </div>
                  </div>

                  {/* quality */}
                  <div className="section">
                    <p className="cat-section-label">Quality</p>
                    <div className="cat-select-modal-wrap">
                      <select
                        className="cat-select-modal"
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
                    </div>
                  </div>

                  {/* distance */}
                  <div className="section">
                    <p className="cat-section-label">Distance</p>
                    <div className="cat-select-modal-wrap">
                      <select
                        className="cat-select-modal"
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
                    </div>
                  </div>

                  {/* negotiable */}
                  <div className="section">
                    <p className="cat-section-label">Price type</p>
                    <div className="cat-seg-group">
                      {[
                        ["negotiable", "Negotiable"],
                        ["fixed", "Fixed"],
                        ["any", "Any"],
                      ].map(([val, lbl]) => (
                        <button
                          key={val}
                          className={`cat-seg${negotiable === val ? " is-active" : ""}`}
                          onClick={() =>
                            setNegotiable(negotiable === val ? "" : val)
                          }
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* options */}
                  <div className="section">
                    <p className="cat-section-label">Options</p>
                    <label className="cat-checkbox-row">
                      <input
                        type="checkbox"
                        checked={featuredOnly}
                        onChange={(e) => setFeaturedOnly(e.target.checked)}
                      />
                      <span>Featured listings only</span>
                    </label>
                    <label className="cat-checkbox-row">
                      <input
                        type="checkbox"
                        checked={verifiedSellers}
                        onChange={(e) => setVerifiedSellers(e.target.checked)}
                      />
                      <span>Verified sellers only</span>
                    </label>
                  </div>
                </div>

                <div className="cat-modal-footer">
                  <button className="cat-btn-reset" onClick={resetFilters}>
                    Reset all
                  </button>
                  <button
                    className="cat-btn-apply"
                    onClick={() => setFilterOpen(false)}
                  >
                    Apply filters
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── active chips + filter pills ─────────────────────── */}
          {(searchQuery || cityParam || activeFilterCount > 0) && (
            <div className="cat-pills">
              {searchQuery && (
                <span className="cat-query-chip">
                  <Search size={11} />
                  {searchQuery}
                  <Link href="/search" aria-label="Clear search query">
                    <X size={12} />
                  </Link>
                </span>
              )}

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

        {/* ── scrollable listings ──────────────────────────────── */}
        <div className="flex-1 overflow-y-auto min-h-0 pt-3 pb-1 sidebar-scrollbar flex flex-col cat-listings-border">
          {filteredAndSorted.length === 0 ? (
            <div className="cat-empty">
                          
                          <Image
                              src={noListings}
                              alt="No listings found"
                              className="w-full max-w-[200px] h-auto object-contain"
                              priority
                            />
              <p>
                {searchQuery && cityParam
                  ? `No results for "${searchQuery}" in ${cityParam}`
                  : searchQuery
                    ? `No results for "${searchQuery}"`
                    : cityParam
                      ? `No listings in ${cityParam}`
                      : "Try adjusting your filters"}
              </p>
              <div className="cat-empty-actions">
                <button
                  className="cat-empty-btn"
                  onClick={() => {
                    setLocalSearch("");
                    resetFilters();
                  }}
                >
                  Clear all filters
                </button>
                <Link href="/" className="cat-empty-btn-outline">
                  Browse all listings
                </Link>
                <Link href="/post" className="cat-empty-btn-outline">
                  Post a listing
                </Link>
              </div>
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

          {filteredAndSorted.length > 0 && (
            <button className="cat-load-more">Load more listings</button>
          )}

          <div className="mt-auto pt-4">
                    <Footer />
                  </div>
        </div>
      </div>
    </>
  );
}

/* ── loading skeleton ─────────────────────────────────────────────── */
function SearchFallback() {
  return (
    <div className="flex-1 min-w-0 space-y-6">
      <div className="space-y-3">
        <div className="shimmer h-7 w-56 rounded" />
        <div className="shimmer h-4 w-32 rounded" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <ListingCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

/* ── default export ───────────────────────────────────────────────── */
export default function SearchContent() {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchResults />
    </Suspense>
  );
}
