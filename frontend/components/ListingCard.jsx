"use client";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Eye, Heart, Zap, MoreVertical, Share2, Flag } from "lucide-react";
import { useState, useRef, useEffect, useCallback, memo } from "react";
import { useSavedListings } from "../context/SavedListingsContext";
import ShareModal from "./ShareModal";

function formatPrice(price, type) {
  const formatted =
    price >= 100000
      ? `₹ ${(price / 100000).toFixed(1)}L`
      : price >= 1000
        ? `₹ ${(price / 1000).toFixed(0)}K`
        : `₹ ${price.toLocaleString()}`;

  const suffix =
    type === "per month"
      ? "/mo"
      : type === "per visit"
        ? "/visit"
        : type === "per day"
          ? "/day"
          : type === "per service"
            ? "/svc"
            : "";

  return { base: formatted, suffix };
}

function ListingCard({ listing, horizontal = false }) {
  const { toggleSaveListing, isListingSaved } = useSavedListings();
  const [imgError, setImgError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);

  const handleShare = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      setMenuOpen(false);
      setShareOpen(true);
    },
    [],
  );

  const handleReport = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      setMenuOpen(false);
      alert(`Reported: "${listing.title}". We'll review this ad shortly.`);
    },
    [listing],
  );

  if (!listing) return null;

  const wishlisted = isListingSaved(listing.id);

  const { base, suffix } = formatPrice(listing.price, listing.priceType);

  return (
  <>
    <Link href={`/listing/${listing.id}`} className="block group">
      <div
        className={[
          "listing-card bg-white rounded-xl overflow-hidden",
          // ✅ featured border is now 1.5px and uses a real accent color, not just 'border-1'
          listing.featured
            ? "border-[1.5px] border-primary shadow-md"
            : "border border-border/50 shadow-card",
          horizontal ? "flex h-28 sm:h-32 md:h-36" : "",
        ].join(" ")}
      >
        {/* Image */}
        <div
          className={`relative bg-gray-100 overflow-hidden ${
            horizontal
              ? "w-28 sm:w-32 md:w-36 lg:w-44 flex-shrink-0"
              : "aspect-[4/3]"
          }`}
        >
          {!imgError ? (
            <Image
              src={
                listing.images?.[0] ||
                "https://via.placeholder.com/400x300?text=No+Image"
              }
              alt={listing.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 260px"
              className="object-cover group-hover:scale-[1.04] transition-transform duration-400"
              onError={() => setImgError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400 text-3xl">
              📷
            </div>
          )}

          {/* Badges — ✅ solid brand colors instead of generic bg-* for contrast */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {listing.featured && (
              <span className="bg-primary text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md tracking-wide">
                ★ FEATURED
              </span>
            )}
            {listing.boosted && (
              <span className="bg-boost text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-1 tracking-wide">
                <Zap size={8} />
                BOOSTED
              </span>
            )}
          </div>

          {/* Wishlist — ✅ dark circle bg so heart is readable on any image */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleSaveListing(listing);
            }}
            aria-label={
              wishlisted
                ? `Remove ${listing.title} from saved`
                : `Save ${listing.title}`
            }
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/35 hover:bg-black/55 flex items-center justify-center transition-colors"
          >
            <Heart
              size={14}
              className={
                wishlisted
                  ? "fill-red-500 text-red-500"
                  : "fill-white/90 text-white/90"
              }
            />
          </button>
        </div>

        {/* Content */}
        <div
          className={`p-3 md:p-3.5 flex flex-col ${horizontal ? "flex-1 justify-center" : ""}`}
        >
          {/* ✅ Price is now the first thing seen, larger and separated from title */}
          <div className="mb-1.5 relative">
            <div>
              <span className="text-base md:text-lg font-bold text-gray-900 leading-none">
                {base}
              </span>
              {suffix && (
                <span className="text-xs font-medium text-gray-500 ml-0.5">
                  {suffix}
                </span>
              )}
            </div>

            {/* 3-dot menu moved to price row (top-right) */}
            <div ref={menuRef} className="absolute right-0 top-0">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setMenuOpen((prev) => !prev);
                }}
                aria-label="More options"
                aria-expanded={menuOpen}
                className="w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <MoreVertical size={18} className="text-black" />
              </button>

              {menuOpen && (
                <div
                  className="absolute right-0 mt-1 z-50 bg-white rounded-xl shadow-lg border border-border/60 overflow-hidden"
                  style={{ minWidth: "140px", animation: "dropIn 0.15s cubic-bezier(0.16,1,0.3,1)" }}
                >
                  <button
                    onClick={handleShare}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Share2 size={14} className="text-gray-400" />
                    Share ad
                  </button>
                  <div className="border-t border-border/40" />
                  <button
                    onClick={handleReport}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Flag size={14} className="text-red-400" />
                    Report ad
                  </button>
                </div>
              )}
            </div>
          </div>

          <h3 className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-2 leading-snug mb-2.5">
            {listing.title}
          </h3>

          {/* Meta row with 3-dot menu */}
          <div className="flex items-center gap-3 border-t border-border/40 pt-2">
            <span className="flex items-center gap-1 text-[11px] font-medium text-gray-500">
              <MapPin size={11} className="flex-shrink-0" />
              {listing.city}
            </span>
            <span className="flex items-center gap-1 text-[11px] font-medium text-gray-500">
              <Eye size={11} className="flex-shrink-0" />
              {listing.views}
            </span>

            
          </div>
        </div>
      </div>
    </Link>

    {/* Share modal — rendered outside the Link to avoid navigation conflicts */}
    <ShareModal
      isOpen={shareOpen}
      onClose={() => setShareOpen(false)}
      listing={listing}
    />
  </>
  );
}

export default memo(ListingCard);

export function ListingCardSkeleton({ horizontal = false, featured = false }) {
  return (
    <div
      className={[
        "bg-white rounded-2xl overflow-hidden",
        featured
          ? "border-[1.5px] border-primary shadow-md"
          : "border border-border/50 shadow-card",
        horizontal ? "flex h-28 sm:h-32 md:h-36" : "",
      ].join(" ")}
    >
      <div
        className={`shimmer bg-gray-200 ${horizontal ? "w-28 sm:w-32 md:w-36 lg:w-44 flex-shrink-0" : "aspect-[4/3]"}`}
      />
      <div className="p-3 md:p-3.5 flex-1 flex flex-col justify-center gap-2">
        <div className="shimmer h-4 w-20 rounded" />
        <div className="shimmer h-3 w-full rounded" />
        <div className="shimmer h-3 w-2/3 rounded" />
        <div className="shimmer h-2.5 w-1/2 rounded mt-1" />
      </div>
    </div>
  );
}
