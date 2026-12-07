"use client";
import {
  Suspense,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  TrendingUp,
  Shield,
  Clock,
  Star,
  ChevronRight,
  Zap,
  Eye,
  Target,
  Sparkles,
  Plus,
  CheckCircle2,
  Users,
  Loader2,
} from "lucide-react";

import dynamic from "next/dynamic";
const MobileSidebarDrawer = dynamic(
  () => import("../components/MobileSidebarDrawer"),
  { ssr: false },
);
const LocationSelectorPopup = dynamic(
  () => import("../components/LocationSelectorPopup"),
  { ssr: false },
);
import ListingCard, { ListingCardSkeleton } from "../components/ListingCard";
import CategoryCard from "../components/CategoryCard";
import Footer from "../components/Footer";
import GoogleAdCard from "../components/GoogleAdCard";
import { apiMethods } from "../lib/api";
import { CATEGORIES } from "../lib/categories";
import { useListingContext } from "../context/ListingContext";
import noListings from "../public/images/no-listings.png";

// Banner images — optimized WebP versions
const HERO_BANNERS = [
  {
    id: 1,
    src: "/images/banner3.webp",
    alt: "Boost Your Business — Grow with GharSeDeal",
  },
  {
    id: 2,
    src: "/images/banner4.webp",
    alt: "The Future is Here — High Speed Services",
  },
  {
    id: 3,
    src: "/images/banner5.webp",
    alt: "Start Up — Launch Your Business on GharSeDeal",
  },
];

const BOOST_BANNERS = [
  {
    id: 1,
    src: "/images/banner1.webp",
    alt: "Boost Your Listing",
    href: "/boost",
  },
  {
    id: 2,
    src: "/images/banner2.webp",
    alt: "Boost — Get More Visibility",
    href: "/boost",
  },
];

// Image Banner Carousel Component
function ImageBannerCarousel({
  banners,
  height = "h-40 sm:h-48 md:h-56 lg:h-64",
  autoplayMs = 4000,
  linkable = false,
}) {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(0);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, autoplayMs);
    return () => clearInterval(interval);
  }, [banners.length, autoplayMs, isHovered]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      setCurrent((prev) =>
        diff > 0
          ? (prev + 1) % banners.length
          : (prev - 1 + banners.length) % banners.length,
      );
    }
  };

  const content = (
    <div
      className={`relative overflow-hidden rounded-xl shadow-lg ${height} group`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Promotional banners"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        aria-live="polite"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner, idx) => (
          <div
            key={banner.id}
            className="relative w-full h-full flex-shrink-0"
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${idx + 1} of ${banners.length}: ${banner.alt}`}
          >
            <Image
              src={banner.src}
              alt={banner.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
              priority={banner.id === 1}
            />
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      {banners.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrent(
                (prev) => (prev - 1 + banners.length) % banners.length,
              );
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 backdrop-blur-sm z-10"
            aria-label="Previous banner"
          >
            ‹
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrent((prev) => (prev + 1) % banners.length);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 backdrop-blur-sm z-10"
            aria-label="Next banner"
          >
            ›
          </button>
        </>
      )}

      {/* Dots */}
      {banners.length > 1 && (
        <div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10"
          role="tablist"
          aria-label="Banner slides"
        >
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.preventDefault();
                setCurrent(i);
              }}
              role="tab"
              aria-selected={i === current}
              aria-label={`Show banner ${i + 1}`}
              className="border-none cursor-pointer rounded-full transition-all duration-300"
              style={{
                width: i === current ? "24px" : "8px",
                height: "8px",
                backgroundColor:
                  i === current ? "white" : "rgba(255, 255, 255, 0.5)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );

  if (linkable && banners[current]?.href) {
    return <Link href={banners[current].href}>{content}</Link>;
  }
  return content;
}

// Featured listings
function FeaturedListings() {
  const { selectedCity } = useListingContext();
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef(null);
  const scrollIntervalRef = useRef(null);

  const [featured, setFeatured] = useState([]);
  const [featuredLoading, setFeaturedLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setFeaturedLoading(true);
    apiMethods
      .getFeaturedListings({ city: selectedCity || undefined, limit: 50 })
      .then(({ data }) => {
        if (!cancelled) setFeatured(data);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setFeaturedLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedCity]);

  // Auto-scroll animation
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || featured.length <= 3) return;

    const cardWidth = 200;
    const gap = 16;
    const cardsToShow = 3;
    const scrollDistance = (cardWidth + gap) * cardsToShow;

    let currentIndex = 0;
    const maxIndex = Math.ceil(featured.length / cardsToShow) - 1;

    const scroll = () => {
      if (!isPaused && container) {
        currentIndex = (currentIndex + 1) % (maxIndex + 1);
        container.scrollTo({
          left: currentIndex * scrollDistance,
          behavior: "smooth",
        });
      }
    };

    scrollIntervalRef.current = setInterval(scroll, 4000);
    return () => {
      if (scrollIntervalRef.current) clearInterval(scrollIntervalRef.current);
    };
  }, [isPaused, featured.length]);

  if (featuredLoading) {
    return (
      <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="min-w-[200px] max-w-[200px] flex-shrink-0">
            <ListingCardSkeleton />
          </div>
        ))}
      </div>
    );
  }

  if (featured.length === 0) {
    return (
      <>
        <style>
          {`        .cat-empty { text-align:center; padding:56px 16px; display:flex; flex-direction:column; align-items:center; }
        .cat-empty h3 { font-size:18px; font-weight:700; color:var(--cat-ink); margin:16px 0 6px; font-family:var(--cat-font); }
        .cat-empty p  { font-size:14px; color:var(--cat-ink-3); margin-bottom:24px; font-family:var(--cat-font); }`}
        </style>
        <div className="cat-empty">
          <Image
            src={noListings}
            alt="No listings found"
            className="w-full max-w-[200px] h-auto object-contain"
            priority
          />
          <h3>No featured listings{selectedCity ? ` in ${selectedCity}` : ""}</h3>
          <p>Featured listings will appear here when available</p>
        </div>
      </>
    );
  }

  return (
    <div
      ref={scrollContainerRef}
      className="flex gap-3 overflow-x-auto no-scrollbar py-2 scroll-smooth snap-x snap-mandatory"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {featured.map((listing) => (
        <div
          key={listing.id}
          className="min-w-[200px] max-w-[200px] flex-shrink-0 snap-start"
        >
          <ListingCard listing={listing} />
        </div>
      ))}
    </div>
  );
}

// Nearby listings — reduced initial count from 40 to 12 for better LCP
function NearbyListings() {
  const { selectedCity } = useListingContext();
  const [visibleCount, setVisibleCount] = useState(12);
  const [loadingMore, setLoadingMore] = useState(false);
  const [nearby, setNearby] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [nearbyLoading, setNearbyLoading] = useState(true);

  const fetchPage = useCallback(
    async (pageNum, append = false) => {
      try {
        const res = await apiMethods.getListings({
          city: selectedCity || undefined,
          page: pageNum,
          limit: 24,
          sortBy: "newest",
        });
        setNearby((prev) => (append ? [...prev, ...res.data] : res.data));
        setTotal(res.total ?? res.data.length);
        setPage(pageNum);
      } catch (err) {
        console.error("Failed to load listings:", err);
      } finally {
        setNearbyLoading(false);
        setLoadingMore(false);
      }
    },
    [selectedCity],
  );

  useEffect(() => {
    setNearbyLoading(true);
    setNearby([]);
    setVisibleCount(12);
    setPage(1);
    fetchPage(1);
  }, [fetchPage]);

  const visibleListings = nearby.slice(0, visibleCount);
  const hasMore = nearby.length < total;

  const loadMore = useCallback(() => {
    setLoadingMore(true);
    if (visibleCount + 20 >= nearby.length && nearby.length < total) {
      fetchPage(page + 1, true);
    }
    setVisibleCount((prev) => prev + 20);
  }, [visibleCount, nearby.length, total, page, fetchPage]);

  if (nearbyLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 listings-grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <ListingCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (nearby.length === 0) {
    return (
      <>
        <style>
          {`        .cat-empty { text-align:center; padding:56px 16px; display:flex; flex-direction:column; align-items:center; }
        .cat-empty h3 { font-size:18px; font-weight:700; color:var(--cat-ink); margin:16px 0 6px; font-family:var(--cat-font); }
        .cat-empty p  { font-size:14px; color:var(--cat-ink-3); margin-bottom:24px; font-family:var(--cat-font); }`}
        </style>
        <div className="cat-empty">
          <Image
            src={noListings}
            alt="No listings found"
            className="w-full max-w-[200px] h-auto object-contain"
            priority
          />
          <h3>No listings{selectedCity ? ` in ${selectedCity}` : ""}</h3>
          <p>Be the first to post a listing in {selectedCity}!</p>
          <Link
            href="/post"
            className="inline-flex jusify-center items-center gap-1 px-6 py-2.5 bg-blue-600 text-white border-none rounded-lg text-[14px] font-semibold cursor-pointer hover:opacity-90 transition-opacity shadow-md"
          >
            <Plus size={16} />
            Post First Listing
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 listings-grid">
        {visibleListings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
      {hasMore && (
        <div className="col-span-full flex justify-center mt-6">
          <button
            onClick={loadMore}
            disabled={loadingMore}
            className="flex justify-center items-center gap-1 px-6 py-2.5 bg-blue-600 text-white border-none rounded-lg text-[14px] font-semibold cursor-pointer hover:opacity-90 transition-opacity shadow-md disabled:opacity-70"
          >
            {loadingMore ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Loading...
              </>
            ) : (
              `Load More (${nearby.length - visibleCount} remaining)`
            )}
          </button>
        </div>
      )}
    </>
  );
}

export default function HomeContent() {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { selectedCity } = useListingContext();

  const [totalListings, setTotalListings] = useState(0);

  useEffect(() => {
    let cancelled = false;
    apiMethods
      .getListings({ city: selectedCity || undefined, limit: 1 })
      .then((res) => {
        if (!cancelled) setTotalListings(res.total ?? res.data.length);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [selectedCity]);

  return (
    <>
      {/* Main content area */}
      <div className="space-y-4 sm:space-y-6 md:space-y-8 pb-1 overflow-x-hidden">
        {/* Hero Image Banner Carousel */}
        <section aria-label="Promotional banners">
          <ImageBannerCarousel
            banners={HERO_BANNERS}
            height="h-40 sm:h-48 md:h-56 lg:h-64"
            autoplayMs={5000}
          />
        </section>

        {/* Mobile category preview */}
        <section className="lg:hidden" aria-label="Popular categories">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <h2 className="text-sm sm:text-base md:text-lg font-bold text-primary">
              Popular Categories
            </h2>
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="text-xs sm:text-sm text-accent-dark font-semibold hover:underline flex items-center gap-1"
            >
              Show more <ChevronRight size={12} />
            </button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 sm:gap-3">
            {CATEGORIES.slice(0, 8).map((cat, i) => (
              <CategoryCard key={cat.id} category={cat} index={i} />
            ))}
          </div>
        </section>

        {/* Featured listings */}
        <section aria-label="Featured listings">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3 sm:mb-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs sm:text-sm text-muted font-medium">
                {totalListings} listings
              </span>
              <div className="flex items-center gap-2">
                <div
                  className="w-1 h-4 sm:h-5 bg-boost rounded-full"
                  aria-hidden="true"
                />
                <h2 className="text-sm sm:text-base md:text-lg font-bold text-primary">
                  Featured Listings
                </h2>
                <span className="featured-badge text-white text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full">
                  TOP
                </span>
              </div>
            </div>
            <Link
              href="/search?filter=featured"
              className="text-xs sm:text-sm text-accent-dark font-semibold hover:underline flex items-center gap-1"
            >
              See all <ChevronRight size={12} />
            </Link>
          </div>
          <Suspense
            fallback={
              <div className="flex gap-3 sm:gap-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="min-w-[200px]">
                    <ListingCardSkeleton horizontal />
                  </div>
                ))}
              </div>
            }
          >
            <FeaturedListings />
          </Suspense>
        </section>

        {/* Boost CTA Image Banner */}
        <section aria-label="Promotional offer">
          <ImageBannerCarousel
            banners={BOOST_BANNERS}
            height="h-28 sm:h-36 md:h-44"
            autoplayMs={3500}
            linkable
          />
        </section>

        {/* Nearby listings */}
        <section aria-label="Nearby listings">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3 sm:mb-4">
            <div className="flex items-center gap-2">
              <div
                className="w-1 h-4 sm:h-5 bg-accent rounded-full"
                aria-hidden="true"
              />
              <h2 className="text-sm sm:text-base md:text-lg font-bold text-primary">
                Nearby You
              </h2>
              <span className="flex items-center gap-1 text-xs text-muted">
                <MapPin size={10} /> {selectedCity || "Delhi"}
              </span>
            </div>
            <Link
              href="/search"
              className="text-xs sm:text-sm text-accent-dark font-semibold hover:underline flex items-center gap-1"
            >
              View all <ChevronRight size={12} />
            </Link>
          </div>
          <Suspense
            fallback={
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3 md:gap-3">
                {[...Array(6)].map((_, i) => (
                  <ListingCardSkeleton key={i} />
                ))}
              </div>
            }
          >
            <NearbyListings />
          </Suspense>
        </section>

        {/* Footer inside listing cards container */}
        <section>
          <GoogleAdCard />
          <Footer />
        </section>
      </div>

      {/* Mobile Sidebar Drawer */}
      <MobileSidebarDrawer
        isOpen={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
      />

      {/* Location Selector Popup */}
      <LocationSelectorPopup />
    </>
  );
}
