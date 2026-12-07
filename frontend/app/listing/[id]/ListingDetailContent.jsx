"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiMethods } from "../../../lib/api";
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
  ArrowUpRight,
  X,
  Maximize2,
  ChevronDown,
  Info,
  BarChart2,
  Sparkles,
  Tag,
  TrendingUp,
  Users,
  Calendar,
  ExternalLink,
  MessageSquare,
} from "lucide-react";

import "./listing-detail.css";

/* ─── Mock Data ─── */


const BOOST_PLANS = [
  {
    id: "basic",
    name: "Starter",
    price: 299,
    duration: "3 days",
    reach: "500+",
    color: "#2563EB",
    popular: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 599,
    duration: "7 days",
    reach: "1,500+",
    color: "#EA580C",
    popular: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: 999,
    duration: "15 days",
    reach: "5,000+",
    color: "#7C3AED",
    popular: false,
  },
];


/* ─── Sub Components ─── */

function SellerCard({ listing, sellerReviews, setPhoneVisible, phoneVisible, setShareOpen }) {
  const router = useRouter();
  const [messaging, setMessaging] = useState(false);

  const handleMessage = async () => {
    const sellerId = listing?.seller?.id;
    if (!sellerId) return;
    setMessaging(true);
    try {
      await apiMethods.startChat(sellerId);
      router.push("/chat");
    } catch (err) {
      if (err?.response?.status === 401) {
        router.push(`/login?next=/listing/${listing.id}`);
      } else {
        setMessaging(false);
      }
    }
  };

  return (
    <div className="seller-card listing-card">
      <div className="card-header">
        <Users size={11} />
        Seller Information
      </div>
      <div className="seller-body">
        <a href={`/seller/${listing.seller?.id}`} className="seller-top" style={{ textDecoration: 'none' }}>
          <div className="seller-avatar">
            <img
              src={listing.seller?.avatar}
              alt={listing.seller?.name}
            />
            {listing.seller?.verified && (
              <div className="verified-badge">
                <CheckCircle2 size={11} color="#fff" />
              </div>
            )}
          </div>
          <div>
            <div className="seller-name">{listing.seller?.name}</div>
            {listing.seller?.verified && (
              <div className="seller-verified">
                <Shield size={10} />
                Verified Seller
              </div>
            )}
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  style={
                    i < Math.floor(listing.seller?.rating || 0)
                      ? { fill: "#F59E0B", color: "#F59E0B" }
                      : { color: "var(--border-strong)" }
                  }
                />
              ))}
              <span className="star-count">
                {listing.seller?.rating} ({listing.seller?.reviews})
              </span>
            </div>
          </div>
        </a>

        <div className="seller-stats">
          {[
            {
              Icon: Calendar,
              val: listing.memberSince || listing.seller?.memberSince,
              lbl: "Member",
            },
            { Icon: Tag, val: "12", lbl: "Listings" },
            { Icon: Clock, val: "< 1h", lbl: "Response" },
          ].map((s) => (
            <div key={s.lbl} className="stat-cell">
              <div className="stat-icon">
                <s.Icon size={12} />
              </div>
              <div className="stat-val">{s.val}</div>
              <div className="stat-lbl">{s.lbl}</div>
            </div>
          ))}
        </div>

        <div className="cta-stack">
          <button
            className="btn btn-primary btn-full btn-lg"
            onClick={() => setPhoneVisible(true)}
            style={
              phoneVisible
                ? {
                    background: "var(--accent-light)",
                    color: "var(--accent)",
                    boxShadow: "none",
                    border: "1.5px solid var(--accent-border)",
                  }
                : {}
            }
          >
            <Phone size={15} />
            {phoneVisible ? (
              <span className="phone-reveal">
                {listing.seller?.phone}
              </span>
            ) : (
              "Show Phone Number"
            )}
          </button>
          <a
            href={`https://wa.me/${listing.seller?.phone?.replace(/\D/g, "")}?text=${encodeURIComponent("Hi! I'm interested in your listing: " + listing.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wp btn-full btn-lg"
            style={{ textDecoration: "none" }}
          >
            <MessageCircle size={15} />
            Chat on WhatsApp
          </a>
          <button
            className="btn btn-outline btn-full"
            onClick={handleMessage}
            disabled={messaging || !listing?.seller?.id}
          >
            <MessageCircle size={13} />
            {messaging ? "Opening chat…" : "Message Seller"}
          </button>
          <a
            href={`/seller/${listing.seller?.id}`}
            className="btn btn-outline btn-full"
            style={{ textDecoration: 'none' }}
          >
            <Users size={13} />
            View Seller Profile
          </a>
          <button
            className="btn btn-outline btn-full"
            onClick={() => setShareOpen(true)}
          >
            <Share2 size={13} />
            Share Listing
          </button>
        </div>

        {sellerReviews.length > 0 && (
          <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <MessageSquare size={11} />
              Recent Reviews
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {sellerReviews.slice(0, 2).map((review) => (
                <div key={review.id}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-1)' }}>{review.reviewerName}</span>
                    <div style={{ display: 'flex', gap: 1 }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={8} style={i < review.rating ? { fill: '#F59E0B', color: '#F59E0B' } : { color: 'var(--border-strong)' }} />
                      ))}
                    </div>
                  </div>
                  <p style={{ fontSize: 11, color: 'var(--text-2)', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: 'hidden' }}>
                    "{review.comment}"
                  </p>
                </div>
              ))}
            </div>
            <a href={`/seller/${listing.seller?.id}?tab=reviews`} style={{ display: 'block', textAlign: 'center', fontSize: 11, fontWeight: 700, color: 'var(--accent)', marginTop: 12, textDecoration: 'none' }}>
              Read all {sellerReviews.length} reviews →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function PerformanceCard({ listing }) {
  return (
    <div className="listing-card">
      <div className="card-header">
        <TrendingUp size={11} />
        Performance
      </div>
      <div className="perf-grid">
        {[
          {
            Icon: Eye,
            val: listing.views,
            lbl: "Total Views",
            bg: "var(--accent-light)",
            color: "var(--accent)",
            trend: "+12%",
          },
          {
            Icon: Phone,
            val: listing.contacts,
            lbl: "Contacts",
            bg: "var(--success-light)",
            color: "var(--success)",
            trend: "+8%",
          },
        ].map((s) => (
          <div key={s.lbl} className="perf-cell">
            <div className="perf-icon" style={{ background: s.bg }}>
              <s.Icon size={16} style={{ color: s.color }} />
            </div>
            <div className="perf-val">{s.val?.toLocaleString()}</div>
            <div className="perf-lbl">{s.lbl}</div>
            <div className="perf-trend">
              <TrendingUp size={8} />
              {s.trend}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BoostActionCard({ setBoostOpen }) {
  return (
    <button className="boost-card" onClick={() => setBoostOpen(true)}>
      <div className="boost-card-circle" />
      <div className="boost-card-circle2" />
      <div style={{ position: "relative" }}>
        <div className="boost-card-title">
          <Zap size={17} style={{ color: "#FDE68A" }} />
          Boost This Listing
        </div>
        <div className="boost-card-sub">
          Get 10× more visibility and sell faster with featured
          placement.
        </div>
        <div className="boost-card-price">From ₹299</div>
      </div>
    </button>
  );
}

/* ─── Image Carousel ─── */
function Carousel({ images, title }) {
  const [idx, setIdx] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [touchStart, setTouchStart] = useState(null);

  if (!images?.length) return null;

  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  const onTouchStart = (e) => setTouchStart(e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchStart == null) return;
    const d = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(d) > 50) d > 0 ? next() : prev();
    setTouchStart(null);
  };

  return (
    <>
      <div
        className="carousel"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="carousel-track">
          <img
            className="carousel-img"
            src={images[idx]}
            alt={`${title} – ${idx + 1}`}
          />
          <div className="carousel-gradient" />
        </div>

        {images.length > 1 && (
          <>
            <button
              className="carousel-btn carousel-btn-prev"
              onClick={prev}
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className="carousel-btn carousel-btn-next"
              onClick={next}
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
            <div className="carousel-counter">
              <Eye size={11} />
              {idx + 1}/{images.length}
            </div>
            <div className="carousel-dots">
              {images.map((_, i) => (
                <button
                  key={i}
                  className={`carousel-dot${i === idx ? " active" : ""}`}
                  style={{ width: i === idx ? 20 : 6 }}
                  onClick={() => setIdx(i)}
                  aria-label={`Image ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
        <button
          className="carousel-fullscreen-btn"
          onClick={() => setFullscreen(true)}
          aria-label="Fullscreen"
        >
          <Maximize2 size={14} />
        </button>

        {images.length > 1 && (
          <div className="carousel-thumbs">
            {images.map((img, i) => (
              <div
                key={i}
                className={`carousel-thumb${i === idx ? " active" : ""}`}
                onClick={() => setIdx(i)}
              >
                <img src={img} alt="" />
              </div>
            ))}
          </div>
        )}
      </div>

      {fullscreen && (
        <div
          className="fullscreen-overlay"
          onClick={() => setFullscreen(false)}
        >
          <button
            className="fullscreen-close"
            onClick={() => setFullscreen(false)}
          >
            <X size={18} />
          </button>
          <img
            className="fullscreen-img"
            src={images[idx]}
            alt={title}
            onClick={(e) => e.stopPropagation()}
          />
          {images.length > 1 && (
            <>
              <button
                className="fullscreen-nav"
                style={{ left: 16 }}
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                className="fullscreen-nav"
                style={{ right: 16 }}
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}

/* ─── Share Modal ─── */
function ShareModal({ listing, onClose }) {
  const [copied, setCopied] = useState(false);
  const url =
    typeof window !== "undefined"
      ? `${window.location.origin}/listing/${listing?.id}`
      : "https://yoursite.com/listing/001";

  const copy = () => {
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">Share Listing</span>
          <button className="modal-close" onClick={onClose}>
            <X size={15} />
          </button>
        </div>
        <div className="modal-body">
          <div className="share-url-row">
            <span className="share-url">{url}</span>
            <button
              className="btn btn-primary"
              style={{ padding: "6px 12px", fontSize: 12 }}
              onClick={copy}
            >
              {copied ? (
                <>
                  <Check size={12} /> Copied
                </>
              ) : (
                <>
                  <Copy size={12} /> Copy
                </>
              )}
            </button>
          </div>
          <div className="share-grid">
            <a
              className="share-opt share-wp"
              href={`https://wa.me/?text=${encodeURIComponent(listing?.title + " — " + url)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="share-opt-icon">💬</span>WhatsApp
            </a>
            <a
              className="share-opt share-fb"
              href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="share-opt-icon">📘</span>Facebook
            </a>
            <a
              className="share-opt share-tw"
              href={`https://twitter.com/intent/tweet?url=${url}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="share-opt-icon">🐦</span>Twitter
            </a>
            <a
              className="share-opt share-email"
              href={`mailto:?subject=${encodeURIComponent(listing?.title || "")}&body=${url}`}
            >
              <span className="share-opt-icon">📧</span>Email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Boost Modal ─── */
function BoostModal({ onClose }) {
  const [selected, setSelected] = useState(null);
  const planColors = { basic: "#2563EB", pro: "#EA580C", premium: "#7C3AED" };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span
            className="modal-title"
            style={{ display: "flex", alignItems: "center", gap: 7 }}
          >
            <Zap size={16} style={{ color: "var(--boost)" }} />
            Boost This Listing
          </span>
          <button className="modal-close" onClick={onClose}>
            <X size={15} />
          </button>
        </div>
        <div className="modal-body">
          <p style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 14 }}>
            Get more visibility and sell faster with a boost plan.
          </p>

          {BOOST_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`boost-plan${selected === plan.id ? " selected" : ""}`}
              onClick={() => setSelected(plan.id)}
            >
              {plan.popular && (
                <span className="boost-plan-badge">Most Popular</span>
              )}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  className="boost-plan-icon"
                  style={{ background: plan.color + "20" }}
                >
                  <Zap size={18} style={{ color: plan.color }} />
                </div>
                <div>
                  <div className="boost-plan-name">{plan.name}</div>
                  <div className="boost-plan-meta">
                    {plan.duration} · {plan.reach} views
                  </div>
                </div>
              </div>
              <div>
                <div className="boost-plan-price">₹{plan.price}</div>
                <div className="boost-plan-once">one-time</div>
              </div>
              {selected === plan.id && (
                <CheckCircle2
                  size={16}
                  style={{
                    position: "absolute",
                    top: 14,
                    right: 14,
                    color: "var(--accent)",
                  }}
                />
              )}
            </div>
          ))}

          <div className="boost-benefits">
            {[
              "Top search placement",
              "Featured badge",
              "Category priority",
              "Social reach",
            ].map((b) => (
              <div key={b} className="boost-benefit">
                <CheckCircle2 size={12} className="boost-check" />
                <span>{b}</span>
              </div>
            ))}
          </div>

          <button
            className="btn btn-boost btn-full"
            disabled={!selected}
            onClick={() => {
              alert("Boost activated! (mock)");
              onClose();
            }}
          >
            <Zap size={16} />
            Activate Boost
            {selected &&
              ` · ₹${BOOST_PLANS.find((p) => p.id === selected)?.price}`}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function ListingDetailContent({ id }) {
  const [listing, setListing] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const sellerReviews = [];

  const [saved, setSaved] = useState(false);
  const [phoneVisible, setPhoneVisible] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [boostOpen, setBoostOpen] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    apiMethods
      .getListing(id)
      .then(async (data) => {
        if (cancelled) return;
        setListing(data);
        setLoading(false);
        try {
          const res = await apiMethods.getListings({
            category: data.category,
            limit: 5,
          });
          if (!cancelled) {
            setRelated(res.data.filter((l) => l.id !== data.id).slice(0, 4));
          }
        } catch {}
      })
      .catch(() => {
        if (!cancelled) {
          setNotFound(true);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="page" style={{ textAlign: "center", padding: "100px 20px" }}>
        <p style={{ color: "var(--text-3)" }}>Loading listing…</p>
      </div>
    );
  }

  if (!listing || notFound) {
    return (
      <div className="page" style={{ textAlign: "center", padding: "100px 20px" }}>
        <h1 style={{ fontSize: 24, marginBottom: 12 }}>Listing Not Found</h1>
        <p style={{ color: "var(--text-3)", marginBottom: 24 }}>
          This listing may have been removed or expired.
        </p>
        <a href="/" className="btn btn-primary" style={{ textDecoration: "none" }}>
          Back to Home
        </a>
      </div>
    );
  }

  const desc =
    listing.description?.length > 320 && !showFullDesc
      ? listing.description.slice(0, 320) + "…"
      : listing.description;

  return (
    <div className="listing-detail-scope">
      <div className="listing-detail-page">
        {/* Breadcrumb */}
        <nav className="crumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <ChevronRight size={11} className="crumb-sep" />
          <a
            href={`/services/${listing.category}`}
            style={{ textTransform: "capitalize" }}
          >
            {listing.category}
          </a>
          <ChevronRight size={11} className="crumb-sep" />
          <span className="crumb-current">{listing.title}</span>
        </nav>

        <div className="layout">
          {/* ── Main Column ── */}
          <div className="col-main">
            <Carousel images={listing.images} title={listing.title} />

            {/* Title & Price */}
            <div className="listing-card">
              <div className="card-body">
                <div className="badge-row">
                  {listing.featured && (
                    <span className="badge badge-featured">
                      <Star size={9} style={{ fill: "#fff" }} />
                      Featured
                    </span>
                  )}
                  {listing.boosted && (
                    <span className="badge badge-boosted">
                      <Zap size={9} />
                      Boosted
                    </span>
                  )}
                  {listing.seller?.verified && (
                    <span className="badge badge-verified">
                      <CheckCircle2 size={9} />
                      Verified Seller
                    </span>
                  )}
                  <span className="badge badge-cat">
                    {listing.subcategory?.replace(/-/g, " ")}
                  </span>
                </div>

                <h1 className="listing-title">{listing.title}</h1>

                <div className="price-row">
                  <span className="listing-price">
                    ₹{listing.price?.toLocaleString("en-IN")}
                  </span>
                  {listing.priceType === "negotiable" && (
                    <span className="price-tag">Negotiable</span>
                  )}
                </div>

                <div className="meta-pills">
                  <span className="meta-pill">
                    <MapPin size={11} style={{ color: "var(--rose)" }} />
                    {listing.location?.area}, {listing.city}
                  </span>
                  <span className="meta-pill">
                    <Clock size={11} style={{ color: "var(--accent)" }} />
                    {listing.postedAt}
                  </span>
                  <span className="meta-pill">
                    <Eye size={11} style={{ color: "#7C3AED" }} />
                    {listing.views?.toLocaleString()} views
                  </span>
                </div>

                <div className="action-row">
                  <button
                    className={`btn btn-ghost${saved ? " btn-ghost-saved" : ""}`}
                    onClick={() => setSaved((s) => !s)}
                  >
                    <Heart
                      size={14}
                      style={
                        saved
                          ? { fill: "var(--rose)", color: "var(--rose)" }
                          : {}
                      }
                    />
                    {saved ? "Saved" : "Save"}
                  </button>
                  <button
                    className="btn btn-ghost"
                    onClick={() => setShareOpen(true)}
                  >
                    <Share2 size={14} />
                    Share
                  </button>
                  <button
                    className="btn btn-danger btn-icon"
                    aria-label="Report"
                    style={{ marginLeft: "auto" }}
                  >
                    <Flag size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="listing-card">
              <div className="card-header">
                <Info size={11} />
                Description
              </div>
              <div className="card-body">
                <p className="desc-text">{desc}</p>
                {listing.description?.length > 320 && (
                  <button
                    className="show-more-btn"
                    onClick={() => setShowFullDesc((s) => !s)}
                  >
                    {showFullDesc ? "Show less" : "Read more"}
                    <ChevronDown
                      size={12}
                      style={{
                        transform: showFullDesc ? "rotate(180deg)" : "none",
                        transition: "transform .2s",
                      }}
                    />
                  </button>
                )}
                {listing.tags?.length > 0 && (
                  <div className="tags-row">
                    <Tag size={12} style={{ color: "var(--text-3)" }} />
                    {listing.tags.map((t) => (
                      <a key={t} href={`/search?q=${t}`} className="tag-chip">
                        {t}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Listing Details */}
            <div className="listing-card">
              <div className="card-header">
                <BarChart2 size={11} />
                Listing Details
              </div>
              <div className="card-body">
                <div className="details-grid">
                  {[
                    {
                      label: "Category",
                      value: listing.category?.replace(/-/g, " "),
                      Icon: Tag,
                    },
                    { label: "Location", value: listing.city, Icon: MapPin },
                    {
                      label: "Posted",
                      value: listing.postedAt,
                      Icon: Calendar,
                    },
                    {
                      label: "Views",
                      value: listing.views?.toLocaleString(),
                      Icon: Eye,
                    },
                    {
                      label: "Contacts",
                      value: listing.contacts?.toLocaleString(),
                      Icon: Phone,
                    },
                    { label: "Status", value: "Active", Icon: CheckCircle2 },
                  ].map((d) => (
                    <div key={d.label} className="detail-cell">
                      <div className="detail-icon">
                        <d.Icon size={14} />
                      </div>
                      <div>
                        <div className="detail-label">{d.label}</div>
                        <div className="detail-value">{d.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Safety Tips */}
            <div className="safety-card">
              <div className="safety-header">
                <div className="safety-icon-wrap">
                  <Shield size={17} />
                </div>
                <span className="safety-title">
                  Stay Safe · Transaction Tips
                </span>
              </div>
              <div className="safety-list">
                {[
                  "Meet in a safe, public place for in-person transactions",
                  "Verify the seller's identity before making any payment",
                  "Never transfer money in advance without verification",
                  "Inspect goods or confirm services before finalising the deal",
                ].map((tip, i) => (
                  <div key={i} className="safety-item">
                    <CheckCircle2
                      size={13}
                      style={{
                        color: "var(--warning)",
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Related */}
            {related.length > 0 && (
              <div>
                <div className="section-header">
                  <span className="section-title">
                    <Sparkles size={15} style={{ color: "var(--accent)" }} />
                    Similar Listings
                  </span>
                  <a
                    href={`/services/${listing.category}`}
                    className="view-all"
                  >
                    View all <ArrowUpRight size={12} />
                  </a>
                </div>
                <div className="related-grid">
                  {related.map((r) => (
                    <a
                      key={r.id}
                      href={`/listing/${r.id}`}
                      className="related-card"
                    >
                      <div className="related-img">
                        <img src={r.images?.[0]} alt={r.title} />
                      </div>
                      <div className="related-body">
                        <div className="related-title">{r.title}</div>
                        <div className="related-price">
                          ₹{r.price?.toLocaleString("en-IN")}
                        </div>
                        <div className="related-loc">
                          <MapPin size={9} />
                          {r.city}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Mobile Only Content */}
            <div className="mobile-only-seller">
              <SellerCard 
                listing={listing} 
                sellerReviews={sellerReviews} 
                setPhoneVisible={setPhoneVisible} 
                phoneVisible={phoneVisible} 
                setShareOpen={setShareOpen} 
              />
              <PerformanceCard listing={listing} />
              <BoostActionCard setBoostOpen={setBoostOpen} />
            </div>
          </div>

          {/* ── Sidebar ── */}
          <div className="col-side">
            <div className="sidebar-sticky">
              <SellerCard 
                listing={listing} 
                sellerReviews={sellerReviews} 
                setPhoneVisible={setPhoneVisible} 
                phoneVisible={phoneVisible} 
                setShareOpen={setShareOpen} 
              />
              <PerformanceCard listing={listing} />
              <BoostActionCard setBoostOpen={setBoostOpen} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Sticky Mobile Bar ── */}
      <div className="sticky-bar">
        <div className="sticky-bar-inner">
          <button
            className="btn btn-primary"
            style={{ flex: 1, justifyContent: "center", padding: "12px" }}
            onClick={() => setPhoneVisible(true)}
          >
            <Phone size={15} />
            {phoneVisible ? (
              <span className="phone-reveal" style={{ fontSize: 12 }}>
                {listing.seller?.phone}
              </span>
            ) : (
              "Call Now"
            )}
          </button>
          <a
            href={`https://wa.me/${listing.seller?.phone?.replace(/\D/g, "")}`}
            className="btn btn-wp"
            style={{
              flex: 1,
              justifyContent: "center",
              padding: "12px",
              textDecoration: "none",
            }}
          >
            <MessageCircle size={15} />
            WhatsApp
          </a>
          <button
            className="btn btn-ghost btn-icon"
            style={{ minWidth: 46 }}
            onClick={() => setSaved((s) => !s)}
            aria-label="Save"
          >
            <Heart
              size={17}
              style={saved ? { fill: "var(--rose)", color: "var(--rose)" } : {}}
            />
          </button>
        </div>
      </div>

      {/* ── Modals ── */}
      {shareOpen && (
        <ShareModal listing={listing} onClose={() => setShareOpen(false)} />
      )}
      {boostOpen && <BoostModal onClose={() => setBoostOpen(false)} />}
    </div>
  );
}
