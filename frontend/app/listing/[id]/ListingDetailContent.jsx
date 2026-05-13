"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { useSavedListings } from "../../../context/SavedListingsContext";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Eye,
  Heart,
  Share2,
  Flag,
  Phone,
  MessageCircle,
  Zap,
  Shield,
  Star,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  ArrowUpRight,
  Bookmark,
  AlertTriangle,
  TrendingUp,
  Users,
  Calendar,
  Tag,
  ThumbsUp,
  Award,
  Verified,
  X,
  Maximize2,
  ChevronDown,
  Info,
  BarChart2,
  Sparkles,
} from "lucide-react";
import { mockAPI } from "../../../lib/api";
import { MOCK_LISTINGS } from "../../../lib/mockListings";
import ListingCard from "../../../components/ListingCard";
import Button from "../../../components/Button";
import Modal from "../../../components/Modal";
import GoogleAdCard from "../../../components/GoogleAdCard";
import Footer from "../../../components/Footer";
import JsonLd, {
  listingSchema,
  breadcrumbSchema,
} from "../../../components/seo/JsonLd";
import { formatPriceFull } from "../../../lib/utils/formatPrice";

/* ── Image Carousel ── */
function ImageCarousel({ images, title }) {
  const [current, setCurrent] = useState(0);
  const [imgError, setImgError] = useState({});
  const [fullscreen, setFullscreen] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [transitioning, setTransitioning] = useState(false);

  if (!images?.length) return null;

  const goTo = (idx) => {
    if (transitioning) return;
    setTransitioning(true);
    setCurrent(idx);
    setTimeout(() => setTransitioning(false), 300);
  };

  const prev = () => goTo((current - 1 + images.length) % images.length);
  const next = () => goTo((current + 1) % images.length);

  const handleTouchStart = (e) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
    }
    setTouchStart(null);
  };

  return (
    <>
      <div
        className="relative bg-gray-900 rounded-2xl overflow-hidden group"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="aspect-[16/10] sm:aspect-[16/9] relative">
          {!imgError[current] ? (
            <Image
              src={images[current]}
              alt={`${title || "Listing"} — Image ${current + 1} of ${images.length}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"
              className={`object-cover transition-opacity duration-300 ${
                transitioning ? "opacity-80" : "opacity-100"
              }`}
              priority={current === 0}
              onError={() =>
                setImgError((prev) => ({ ...prev, [current]: true }))
              }
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gray-800 text-gray-400 gap-2">
              <span className="text-5xl">📷</span>
              <span className="text-sm">Image unavailable</span>
            </div>
          )}

          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
        </div>

        {images.length > 1 && (
          <>
            {/* Navigation arrows */}
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/15 hover:bg-white/30 backdrop-blur-md rounded-xl flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100 active:scale-95"
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/15 hover:bg-white/30 backdrop-blur-md rounded-xl flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100 active:scale-95"
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>

            {/* Progress bar */}
            <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
              <div className="flex gap-1 justify-center">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={`Go to image ${i + 1}`}
                    className="h-1 w-10 rounded-full overflow-hidden bg-white/30 transition-all"
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        i === current ? "bg-white w-full" : "bg-transparent w-0"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Counter badge */}
            <div className="absolute top-3 right-3 bg-black/40 text-white text-xs font-semibold px-3 py-1.5 rounded-lg backdrop-blur-md flex items-center gap-1.5">
              <Eye size={12} />
              {current + 1} / {images.length}
            </div>
          </>
        )}

        {/* Fullscreen button */}
        <button
          onClick={() => setFullscreen(true)}
          className="absolute top-3 left-3 w-9 h-9 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-lg flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100"
          aria-label="View fullscreen"
        >
          <Maximize2 size={14} />
        </button>

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div className="absolute bottom-20 left-4 right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {images.slice(0, 6).map((img, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                  i === current
                    ? "border-white shadow-lg scale-105"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt=""
                  width={56}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
            {images.length > 6 && (
              <div className="w-14 h-10 rounded-lg bg-black/50 backdrop-blur-sm flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                +{images.length - 6}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Fullscreen modal */}
      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
          onClick={() => setFullscreen(false)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white z-10"
            onClick={() => setFullscreen(false)}
          >
            <X size={20} />
          </button>
          <div
            className="relative w-full h-full max-w-5xl mx-auto p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[current]}
              alt={title || "Listing"}
              fill
              className="object-contain"
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={next}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-sm">
              {current + 1} of {images.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ── Skeleton ── */
function SkeletonDetail() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex gap-6 flex-col lg:flex-row">
        <div className="flex-1 min-w-0 space-y-4">
          <div className="shimmer h-[320px] sm:h-[400px] rounded-2xl animate-pulse" />
          <div className="bg-white rounded-2xl p-5 space-y-3">
            <div className="shimmer h-4 w-1/4 rounded animate-pulse" />
            <div className="shimmer h-7 w-3/4 rounded animate-pulse" />
            <div className="shimmer h-9 w-1/3 rounded animate-pulse" />
            <div className="flex gap-3 pt-3">
              <div className="shimmer h-4 w-24 rounded animate-pulse" />
              <div className="shimmer h-4 w-24 rounded animate-pulse" />
              <div className="shimmer h-4 w-24 rounded animate-pulse" />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 space-y-3">
            <div className="shimmer h-5 w-1/4 rounded animate-pulse" />
            <div className="shimmer h-4 w-full rounded animate-pulse" />
            <div className="shimmer h-4 w-full rounded animate-pulse" />
            <div className="shimmer h-4 w-2/3 rounded animate-pulse" />
          </div>
        </div>
        <div className="lg:w-80 flex-shrink-0 space-y-3">
          <div className="bg-white rounded-2xl p-5 space-y-3">
            <div className="shimmer h-5 w-1/2 rounded animate-pulse" />
            <div className="flex gap-3">
              <div className="shimmer w-14 h-14 rounded-2xl animate-pulse" />
              <div className="space-y-2 flex-1">
                <div className="shimmer h-4 w-2/3 rounded animate-pulse" />
                <div className="shimmer h-3 w-1/2 rounded animate-pulse" />
              </div>
            </div>
            <div className="shimmer h-12 w-full rounded-xl animate-pulse" />
            <div className="shimmer h-12 w-full rounded-xl animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Share Sheet ── */
function ShareSheet({ listing, isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const url =
    typeof window !== "undefined"
      ? `${window.location.origin}/listing/${listing?.id}`
      : "";

  const copyLink = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareNative = () => {
    if (navigator.share) {
      navigator.share({ title: listing.title, url });
    }
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      <div className="text-center mb-5">
        <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
          <Share2 size={24} className="text-blue-600" />
        </div>
        <h3 className="text-lg font-black text-primary">Share Listing</h3>
        <p className="text-xs text-muted mt-1 line-clamp-1">{listing?.title}</p>
      </div>

      {/* Link copy */}
      <div className="flex items-center gap-2 bg-gray-50 border-2 border-border rounded-xl p-2.5 mb-4">
        <div className="flex-1 text-xs text-muted truncate px-1">{url}</div>
        <button
          onClick={copyLink}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
            copied
              ? "bg-success text-white"
              : "bg-primary text-white hover:bg-primary/90"
          }`}
        >
          {copied ? (
            <>
              <Check size={12} /> Copied!
            </>
          ) : (
            <>
              <Copy size={12} /> Copy
            </>
          )}
        </button>
      </div>

      {/* Share buttons */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        {[
          {
            name: "WhatsApp",
            icon: "💬",
            color: "bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366]",
            href: `https://wa.me/?text=${encodeURIComponent(`${listing?.title} — ${url}`)}`,
          },
          {
            name: "Facebook",
            icon: "📘",
            color: "bg-blue-100 hover:bg-blue-200 text-blue-600",
            href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
          },
          {
            name: "Twitter",
            icon: "🐦",
            color: "bg-sky-100 hover:bg-sky-200 text-sky-600",
            href: `https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(listing?.title || "")}`,
          },
          {
            name: "Email",
            icon: "📧",
            color: "bg-gray-100 hover:bg-gray-200 text-gray-600",
            href: `mailto:?subject=${encodeURIComponent(listing?.title || "")}&body=${url}`,
          },
        ].map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${s.color}`}
          >
            <span className="text-xl">{s.icon}</span>
            <span className="text-[10px] font-semibold">{s.name}</span>
          </a>
        ))}
      </div>

      {typeof navigator !== "undefined" && navigator.share && (
        <button
          onClick={shareNative}
          className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl text-sm font-bold hover:bg-primary/90 transition-all"
        >
          <Share2 size={15} />
          More share options...
        </button>
      )}
    </Modal>
  );
}

/* ── Main Component ── */
export default function ListingDetailContent({ id }) {
  const { toggleSaveListing, isListingSaved } = useSavedListings();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [boostOpen, setBoostOpen] = useState(false);
  const [phoneVisible, setPhoneVisible] = useState(false);
  const [selectedBoost, setSelectedBoost] = useState(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    mockAPI
      .getListing(id)
      .then((data) => {
        setListing(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const related = MOCK_LISTINGS.filter(
    (l) => l.id !== id && l.category === listing?.category,
  ).slice(0, 4);

  const wishlisted = listing ? isListingSaved(listing.id) : false;

  const BOOST_PLANS = [
    {
      id: "basic",
      name: "Starter",
      price: 299,
      duration: "3 days",
      reach: "500+",
      color: "from-blue-500 to-cyan-500",
      iconBg: "bg-blue-100 text-blue-600",
    },
    {
      id: "pro",
      name: "Pro",
      price: 599,
      duration: "7 days",
      reach: "1,500+",
      color: "from-boost to-orange-400",
      iconBg: "bg-orange-100 text-orange-600",
      popular: true,
    },
    {
      id: "premium",
      name: "Premium",
      price: 999,
      duration: "15 days",
      reach: "5,000+",
      color: "from-purple-500 to-pink-500",
      iconBg: "bg-purple-100 text-purple-600",
    },
  ];

  if (loading) return <SkeletonDetail />;

  if (!listing) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-5 rotate-3">
            <span className="text-4xl">😕</span>
          </div>
          <h1 className="text-2xl font-black text-primary mb-2">
            Listing Not Found
          </h1>
          <p className="text-sm text-muted mb-6 leading-relaxed">
            This listing may have been removed, expired, or the link might be
            incorrect.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-primary/90 transition-all"
          >
            <ChevronLeft size={16} /> Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const breadcrumbs = [
    { name: "Home", href: "/" },
    {
      name: listing.category?.replace(/-/g, " "),
      href: `/services/${listing.category}`,
    },
    { name: listing.title, href: `/listing/${listing.id}` },
  ];

  const descriptionTruncated =
    listing.description?.length > 300 && !showFullDesc
      ? listing.description.slice(0, 300) + "..."
      : listing.description;

  return (
    <>
      <JsonLd data={listingSchema(listing)} />
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <div className="max-w-7xl mx-auto px-4 py-2 sm:py-1">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-muted mb-5 overflow-x-auto no-scrollbar"
        >
          <Link
            href="/"
            className="hover:text-primary transition-colors flex-shrink-0 font-medium"
          >
            Home
          </Link>
          <ChevronRight size={12} className="text-gray-300 flex-shrink-0" />
          <Link
            href={`/services/${listing.category}`}
            className="hover:text-primary capitalize transition-colors flex-shrink-0 font-medium"
          >
            {listing.category?.replace(/-/g, " ")}
          </Link>
          <ChevronRight size={12} className="text-gray-300 flex-shrink-0" />
          <span className="text-primary font-semibold truncate">
            {listing.title}
          </span>
        </nav>

        <div className="flex gap-6 flex-col lg:flex-row">
          {/* ── Left column ── */}
          <div className="flex-1 min-w-0 space-y-4">
            {/* Image carousel */}
            <ImageCarousel images={listing.images} title={listing.title} />

            {/* Title & Price card */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-border/50">
              {/* Badges row */}
              <div className="flex items-center flex-wrap gap-2 mb-3">
                {listing.featured && (
                  <span className="text-[10px] font-bold bg-gradient-to-r from-yellow-400 to-amber-500 text-white px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                    <Star size={10} className="fill-white" /> Featured
                  </span>
                )}
                {listing.boosted && (
                  <span className="text-[10px] font-bold bg-boost text-white px-2.5 py-1 rounded-lg flex items-center gap-1">
                    <Zap size={10} /> Boosted
                  </span>
                )}
                <span className="text-[11px] text-muted capitalize bg-gray-100 px-2.5 py-1 rounded-lg font-medium">
                  {listing.subcategory?.replace(/-/g, " ")}
                </span>
                {listing.seller?.verified && (
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg flex items-center gap-1 border border-emerald-100">
                    <CheckCircle2 size={10} /> Verified
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-xl sm:text-2xl lg:text-[26px] font-black text-primary leading-tight mb-3">
                {listing.title}
              </h1>

              {/* Price */}
              <div className="flex items-end gap-3 mb-5">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-black text-primary tracking-tight">
                    {formatPriceFull(listing.price, listing.priceType)}
                  </span>
                </div>
                {listing.priceType === "negotiable" && (
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 mb-1">
                    Negotiable
                  </span>
                )}
              </div>

              {/* Meta pills */}
              <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-border/50">
                <span className="flex items-center gap-1.5 text-xs text-muted bg-gray-50 px-3 py-1.5 rounded-lg">
                  <MapPin size={12} className="text-rose-400" />
                  {listing.location?.area}, {listing.city}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted bg-gray-50 px-3 py-1.5 rounded-lg">
                  <Clock size={12} className="text-blue-400" />
                  {listing.postedAt}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted bg-gray-50 px-3 py-1.5 rounded-lg">
                  <Eye size={12} className="text-purple-400" />
                  {listing.views} views
                </span>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2 mt-4">
                <button
                  onClick={() => toggleSaveListing(listing)}
                  aria-label={wishlisted ? "Remove from saved" : "Save listing"}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all active:scale-[0.97] ${
                    wishlisted
                      ? "border-rose-200 bg-rose-50 text-rose-500"
                      : "border-border text-muted hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <Heart
                    size={15}
                    className={wishlisted ? "fill-rose-500 text-rose-500" : ""}
                  />
                  {wishlisted ? "Saved" : "Save"}
                </button>
                <button
                  onClick={() => setShareOpen(true)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 border-border text-sm font-semibold text-muted hover:border-gray-300 hover:bg-gray-50 transition-all active:scale-[0.97]"
                  aria-label="Share listing"
                >
                  <Share2 size={15} /> Share
                </button>
                <button
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl border-2 border-border text-sm font-medium text-muted hover:border-red-200 hover:text-red-400 hover:bg-red-50 transition-all ml-auto"
                  aria-label="Report listing"
                >
                  <Flag size={14} />
                  <span className="hidden sm:inline">Report</span>
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-border/50">
              <h2 className="text-base font-bold text-primary mb-3 flex items-center gap-2">
                <Info size={16} className="text-accent" />
                Description
              </h2>
              <p className="text-sm text-secondary leading-relaxed whitespace-pre-line">
                {descriptionTruncated}
              </p>
              {listing.description?.length > 300 && (
                <button
                  onClick={() => setShowFullDesc(!showFullDesc)}
                  className="mt-3 text-xs font-bold text-accent hover:text-primary flex items-center gap-1 transition-colors"
                >
                  {showFullDesc ? "Show less" : "Read more"}
                  <ChevronDown
                    size={13}
                    className={`transition-transform ${showFullDesc ? "rotate-180" : ""}`}
                  />
                </button>
              )}

              {listing.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-border/50">
                  <Tag size={13} className="text-muted mt-0.5" />
                  {listing.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/search?search=${encodeURIComponent(tag)}`}
                      className="text-xs bg-accent/5 text-primary px-3 py-1.5 rounded-lg font-medium border border-accent/15 hover:bg-accent/10 hover:border-accent/25 transition-all"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Key details / features */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-border/50">
              <h2 className="text-base font-bold text-primary mb-4 flex items-center gap-2">
                <BarChart2 size={16} className="text-accent" />
                Listing Details
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  {
                    label: "Category",
                    value: listing.category?.replace(/-/g, " "),
                    icon: Tag,
                  },
                  { label: "Location", value: listing.city, icon: MapPin },
                  { label: "Posted", value: listing.postedAt, icon: Calendar },
                  {
                    label: "Views",
                    value: listing.views?.toLocaleString(),
                    icon: Eye,
                  },
                  {
                    label: "Contacts",
                    value: listing.contacts?.toLocaleString(),
                    icon: Phone,
                  },
                  {
                    label: "Status",
                    value: "Active",
                    icon: CheckCircle2,
                  },
                ].map((detail) => (
                  <div
                    key={detail.label}
                    className="bg-gray-50 rounded-xl p-3 flex items-start gap-2.5"
                  >
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                      <detail.icon size={14} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-[10px] text-muted font-semibold uppercase tracking-wider">
                        {detail.label}
                      </p>
                      <p className="text-xs font-bold text-primary capitalize mt-0.5">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety tips */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/60 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield size={18} className="text-amber-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-amber-800 mb-2">
                    Safety Tips
                  </h3>
                  <ul className="text-xs text-amber-700 space-y-2">
                    {[
                      "Meet in a safe, public location",
                      "Verify the seller's identity before making payment",
                      "Never transfer money in advance without verification",
                      "Inspect the item/service before finalizing the deal",
                    ].map((tip, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2
                          size={12}
                          className="text-amber-500 flex-shrink-0 mt-0.5"
                        />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Related listings */}
            {related.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold text-primary flex items-center gap-2">
                    <Sparkles size={16} className="text-accent" />
                    Similar Listings
                  </h2>
                  <Link
                    href={`/services/${listing.category}`}
                    className="text-xs font-semibold text-accent hover:text-primary flex items-center gap-1 transition-colors"
                  >
                    View all <ArrowUpRight size={12} />
                  </Link>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {related.map((r) => (
                    <ListingCard key={r.id} listing={r} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Right column: Seller sidebar ── */}
          <div className="lg:w-[340px] flex-shrink-0">
            <div className="sticky top-[80px] space-y-4">
              {/* Seller info card */}
              <div className="bg-white rounded-2xl shadow-card border border-border/50 overflow-hidden">
                {/* Card header */}
                <div className="bg-gradient-to-r from-gray-50 to-white px-5 py-3.5 border-b border-border/30">
                  <h3 className="text-xs font-bold text-muted uppercase tracking-widest flex items-center gap-1.5">
                    <Users size={12} className="text-accent" />
                    Seller Information
                  </h3>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="relative">
                      <Image
                        src={
                          listing.seller?.avatar ||
                          "https://via.placeholder.com/56"
                        }
                        alt={listing.seller?.name || "Seller"}
                        width={56}
                        height={56}
                        className="w-14 h-14 rounded-2xl object-cover ring-2 ring-accent/15 ring-offset-1"
                      />
                      {listing.seller?.verified && (
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-accent to-emerald-400 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                          <CheckCircle2 size={12} className="text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-primary text-sm truncate">
                        {listing.seller?.name}
                      </p>
                      {listing.seller?.verified && (
                        <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                          <Shield size={10} /> Verified Seller
                        </p>
                      )}
                      <div className="flex items-center gap-1 mt-1.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={
                              i < Math.floor(listing.seller?.rating || 0)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-200"
                            }
                          />
                        ))}
                        <span className="text-[11px] text-muted ml-1.5 font-medium">
                          {listing.seller?.rating} ({listing.seller?.reviews}{" "}
                          reviews)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Seller stats */}
                  <div className="grid grid-cols-3 gap-2 mb-4 py-3 border-y border-border/40">
                    {[
                      {
                        label: "Member",
                        value: listing.seller?.memberSince || "2024",
                        icon: Calendar,
                      },
                      { label: "Listings", value: "12", icon: Tag },
                      { label: "Response", value: "< 1h", icon: Clock },
                    ].map((stat) => (
                      <div key={stat.label} className="text-center">
                        <stat.icon
                          size={13}
                          className="mx-auto text-muted mb-1"
                        />
                        <div className="text-xs font-bold text-primary">
                          {stat.value}
                        </div>
                        <div className="text-[9px] text-muted">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="space-y-2.5">
                    <button
                      onClick={() => setPhoneVisible(true)}
                      className={`w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-sm transition-all active:scale-[0.98] ${
                        phoneVisible
                          ? "bg-primary/5 text-primary border-2 border-primary/20"
                          : "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/15"
                      }`}
                    >
                      <Phone size={16} />
                      {phoneVisible ? (
                        <span className="tracking-wider">
                          {listing.seller?.phone}
                        </span>
                      ) : (
                        "Show Phone Number"
                      )}
                    </button>

                    <a
                      href={`https://wa.me/${listing.seller?.phone?.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hi! I'm interested in your listing: ${listing.title}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2.5 py-3.5 bg-[#25D366] text-white rounded-xl font-bold text-sm hover:bg-[#20b858] transition-all active:scale-[0.98] shadow-lg shadow-[#25D366]/15"
                    >
                      <MessageCircle size={16} />
                      Chat on WhatsApp
                    </a>

                    <button
                      onClick={() => setShareOpen(true)}
                      className="w-full flex items-center justify-center gap-2 py-3 border-2 border-border text-muted rounded-xl font-semibold text-sm hover:border-gray-300 hover:bg-gray-50 transition-all"
                    >
                      <Share2 size={14} />
                      Share Listing
                    </button>
                  </div>
                </div>
              </div>

              {/* Listing performance */}
              <div className="bg-white rounded-2xl shadow-card border border-border/50 overflow-hidden">
                <div className="bg-gradient-to-r from-gray-50 to-white px-5 py-3.5 border-b border-border/30">
                  <h4 className="text-xs font-bold text-muted uppercase tracking-widest flex items-center gap-1.5">
                    <TrendingUp size={12} className="text-accent" />
                    Performance
                  </h4>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        label: "Total Views",
                        value: listing.views,
                        icon: Eye,
                        color: "bg-blue-50 text-blue-600",
                        trend: "+12%",
                      },
                      {
                        label: "Contacts",
                        value: listing.contacts,
                        icon: Phone,
                        color: "bg-emerald-50 text-emerald-600",
                        trend: "+8%",
                      },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="bg-gray-50 rounded-xl p-3.5 text-center relative overflow-hidden group"
                      >
                        <div
                          className={`w-9 h-9 ${s.color} rounded-lg flex items-center justify-center mx-auto mb-2`}
                        >
                          <s.icon size={16} />
                        </div>
                        <div className="text-xl font-black text-primary">
                          {s.value}
                        </div>
                        <div className="text-[10px] text-muted font-medium">
                          {s.label}
                        </div>
                        {s.trend && (
                          <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full mt-1.5 inline-flex items-center gap-0.5">
                            <TrendingUp size={8} /> {s.trend}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Boost prompt */}
              <button
                onClick={() => setBoostOpen(true)}
                className="w-full relative overflow-hidden bg-gradient-to-r from-boost to-orange-400 text-white rounded-2xl p-5 text-left hover:shadow-xl transition-all active:scale-[0.99] group"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3 group-hover:scale-150 transition-transform duration-500" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap size={18} className="text-yellow-200" />
                    <span className="text-base font-black">
                      Boost This Listing
                    </span>
                  </div>
                  <p className="text-xs text-orange-100 mb-3 leading-relaxed">
                    Get 10x more visibility and sell faster. Featured placement
                    in search results.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                      From ₹ 299
                    </span>
                    <span className="text-xs font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ArrowUpRight size={12} />
                    </span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Ad and Footer */}
        <div className="mt-8">
          <GoogleAdCard />
          <Footer />
        </div>
      </div>

      {/* ── Sticky bottom CTA (mobile) ── */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-20 lg:hidden bg-white/95 backdrop-blur-xl border-t border-border shadow-2xl transition-all duration-300 ${
          scrolled ? "translate-y-0" : "translate-y-0"
        }`}
      >
        <div className="p-3 flex gap-2 max-w-lg mx-auto">
          <button
            onClick={() => setPhoneVisible(true)}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-all active:scale-[0.97] ${
              phoneVisible
                ? "bg-primary/5 text-primary border-2 border-primary/20"
                : "bg-primary text-white shadow-lg shadow-primary/15"
            }`}
          >
            <Phone size={16} />
            {phoneVisible ? listing.seller?.phone : "Call Now"}
          </button>
          <a
            href={`https://wa.me/${listing.seller?.phone?.replace(/[^0-9]/g, "")}`}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-[#25D366] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#25D366]/15 active:scale-[0.97]"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
          <button
            onClick={() => setWishlisted(!wishlisted)}
            className={`w-12 flex items-center justify-center rounded-xl border-2 transition-all active:scale-[0.95] ${
              wishlisted
                ? "border-rose-200 bg-rose-50 text-rose-500"
                : "border-border text-muted"
            }`}
          >
            <Heart
              size={18}
              className={wishlisted ? "fill-rose-500 text-rose-500" : ""}
            />
          </button>
        </div>
      </div>

      {/* ── Share sheet ── */}
      <ShareSheet
        listing={listing}
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
      />

      {/* ── Boost modal ── */}
      <Modal
        isOpen={boostOpen}
        onClose={() => {
          setBoostOpen(false);
          setSelectedBoost(null);
        }}
        title=""
        size="md"
      >
        <div className="text-center mb-5">
          <div className="w-14 h-14 bg-gradient-to-br from-boost to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg shadow-orange-200">
            <Zap size={24} className="text-white" />
          </div>
          <h3 className="text-lg font-black text-primary">
            Boost Your Listing
          </h3>
          <p className="text-xs text-muted mt-1">
            Choose a plan to get more visibility
          </p>
        </div>

        <div className="space-y-3 mb-5">
          {BOOST_PLANS.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedBoost(plan.id)}
              className={`relative border-2 rounded-2xl p-4 cursor-pointer transition-all ${
                selectedBoost === plan.id
                  ? "border-accent bg-accent/5 shadow-md"
                  : "border-border hover:border-accent/40 hover:bg-gray-50"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-2.5 left-4 text-[10px] bg-boost text-white font-bold px-3 py-0.5 rounded-full shadow-sm">
                  MOST POPULAR
                </span>
              )}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center shadow-sm`}
                  >
                    <Zap size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-primary text-sm">
                      {plan.name}
                    </p>
                    <p className="text-xs text-muted">
                      {plan.duration} · {plan.reach} views
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black text-primary">
                    ₹ {plan.price}
                  </p>
                  <p className="text-[10px] text-muted">one-time</p>
                </div>
              </div>
              {selectedBoost === plan.id && (
                <div className="absolute top-4 right-4">
                  <CheckCircle2 size={18} className="text-accent" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="bg-gray-50 rounded-xl p-3.5 mb-5">
          <p className="text-[11px] font-bold text-muted uppercase tracking-wide mb-2">
            What you get
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              "Top of search results",
              "Featured badge",
              "Priority in category",
              "Social media reach",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-1.5 text-xs text-secondary"
              >
                <CheckCircle2
                  size={12}
                  className="text-success flex-shrink-0"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <Button
          variant="boost"
          fullWidth
          size="lg"
          disabled={!selectedBoost}
          onClick={() => {
            alert("Boost activated! (mock)");
            setBoostOpen(false);
          }}
        >
          🔥 Activate Boost
          {selectedBoost &&
            ` · ₹ ${BOOST_PLANS.find((p) => p.id === selectedBoost)?.price}`}
        </Button>
      </Modal>
    </>
  );
}
