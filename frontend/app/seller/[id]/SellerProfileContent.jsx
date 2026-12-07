"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { apiMethods } from "../../../lib/api";
import ListingCard from "../../../components/ListingCard";
import "./seller-profile.css";
import {
  Star,
  MapPin,
  Calendar,
  CheckCircle2,
  Shield,
  Clock,
  Tag,
  Users,
  ChevronRight,
  ArrowUpRight,
  MessageSquare,
  Filter,
  Phone,
  MessageCircle,
  Heart,
} from "lucide-react";

export default function SellerProfileContent({ id }) {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(
    searchParams.get("tab") === "reviews" ? "reviews" : "listings",
  );
  const [saved, setSaved] = useState(false);
  const [phoneVisible, setPhoneVisible] = useState(false);
  const [seller, setSeller] = useState(null);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const reviews = [];

  useEffect(() => {
    const tab = searchParams.get("tab");
    setActiveTab(tab === "reviews" ? "reviews" : "listings");
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([
      apiMethods.getUserProfile(id),
      apiMethods.getUserListings(id, { limit: 60 }),
    ])
      .then(([profile, listingsRes]) => {
        if (cancelled) return;
        setSeller(profile);
        setListings(listingsRes.data);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setSeller(null);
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
        <p style={{ color: "var(--text-3)" }}>Loading seller profile…</p>
      </div>
    );
  }

  /* ── 404 state ── */
  if (!seller) {
    return (
      <div className="page">
        <div className="not-found-page">
          <div className="not-found-icon">🔍</div>
          <h1 className="not-found-title">Seller Not Found</h1>
          <p className="not-found-sub">
            The profile you're looking for doesn't exist or may have been
            removed.
          </p>
          <a href="/" className="not-found-btn">
            <ArrowUpRight size={15} /> Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="page">
        {/* ── Breadcrumb ── */}
        <nav className="crumb">
          <a href="/">Home</a>
          <ChevronRight size={11} className="crumb-sep" />
          <span className="crumb-current">Seller Profile</span>
        </nav>

        {/* ══════════════ PROFILE HEADER ══════════════ */}
        <div className="profile-header">
          {/* Avatar */}
          <div className="profile-avatar-wrap">
            <img
              src={seller.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(seller.name)}&background=0D8ABC&color=fff`}
              alt={seller.name}
              className="profile-avatar"
            />
            {seller.verified && (
              <div className="profile-verified" title="Verified Seller">
                <CheckCircle2 size={15} />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="profile-info">
            <h1 className="profile-name">{seller.name}</h1>

            <div className="profile-meta">
              <div className="meta-item">
                <Shield size={15} />
                {seller.verified ? "Verified Seller" : "Standard Seller"}
              </div>
              <div className="meta-item">
                <Calendar size={15} />
                Joined {seller.memberSince}
              </div>
              <div className="meta-item">
                <Star size={15} style={{ fill: "#FCD34D", color: "#FCD34D" }} />
                {seller.rating} ({seller.reviews} reviews)
              </div>
              {seller.location && (
                <div className="meta-item">
                  <MapPin size={15} />
                  {seller.location}
                </div>
              )}
            </div>

            <div className="profile-stats">
              <div className="stat-block">
                <div className="stat-val">{listings.length}</div>
                <div className="stat-lbl">Active Listings</div>
              </div>
              <div className="stat-block">
                <div className="stat-val">
                  {seller.stats?.responseRate ? `${seller.stats.responseRate}%` : "—"}
                </div>
                <div className="stat-lbl">Response Rate</div>
              </div>
              <div className="stat-block">
                <div className="stat-val">
                  {seller.stats?.responseTime || "—"}
                </div>
                <div className="stat-lbl">Avg. Response</div>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════ TABS ══════════════ */}
        <div className="tabs">
          <button
            className={`tab${activeTab === "listings" ? " active" : ""}`}
            onClick={() => setActiveTab("listings")}
          >
            Active Listings
            <span className="tab-count">{listings.length}</span>
          </button>
          <button
            className={`tab${activeTab === "reviews" ? " active" : ""}`}
            onClick={() => setActiveTab("reviews")}
          >
            Ratings &amp; Reviews
            <span className="tab-count">{reviews.length}</span>
          </button>
        </div>

        {/* ══════════════ LISTINGS TAB ══════════════ */}
        {activeTab === "listings" && (
          <div>
            {listings.length > 0 ? (
              <div className="listings-grid">
                {listings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Tag size={44} />
                <p className="empty-text">No active listings at the moment.</p>
              </div>
            )}
          </div>
        )}

        {/* ══════════════ REVIEWS TAB ══════════════ */}
        {activeTab === "reviews" && (
          <div>
            {/* Ratings summary */}
            <div className="ratings-summary">
              <div className="overall-rating">
                <div className="rating-big">{seller.rating}</div>
                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      style={
                        i < Math.floor(seller.rating)
                          ? { fill: "#FCD34D", color: "#FCD34D" }
                          : { color: "var(--border-strong)" }
                      }
                    />
                  ))}
                </div>
                <div className="reviews-total">{seller.reviews} reviews</div>
              </div>

              <div className="rating-bars">
                {[
                  { star: 5, pct: 85 },
                  { star: 4, pct: 10 },
                  { star: 3, pct: 5 },
                  { star: 2, pct: 0 },
                  { star: 1, pct: 0 },
                ].map((r) => (
                  <div key={r.star} className="rating-bar-row">
                    <div className="bar-label">{r.star} stars</div>
                    <div className="bar-container">
                      <div
                        className="bar-fill"
                        style={{ width: `${r.pct}%` }}
                      />
                    </div>
                    <div className="bar-percent">{r.pct}%</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Individual reviews */}
            <div className="reviews-container">
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <div key={review.id} className="review-card">
                    <div className="review-header">
                      <div className="reviewer-info">
                        <img
                          src={review.reviewerAvatar}
                          alt={review.reviewerName}
                          className="reviewer-avatar"
                        />
                        <div>
                          <div className="reviewer-name">
                            {review.reviewerName}
                          </div>
                          <div className="review-date">{review.date}</div>
                        </div>
                      </div>
                      <div className="review-stars">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            style={
                              i < review.rating
                                ? { fill: "#FCD34D", color: "#FCD34D" }
                                : { color: "var(--border-strong)" }
                            }
                          />
                        ))}
                      </div>
                    </div>
                    <p className="review-comment">{review.comment}</p>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <MessageSquare size={44} />
                  <p className="empty-text">No reviews yet for this seller.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ══════════════ STICKY MOBILE BAR ══════════════ */}
      <div className="sticky-bar">
        <div className="sticky-bar-inner">
          <button
            className="btn btn-primary"
            style={{ flex: 1 }}
            onClick={() => setPhoneVisible((v) => !v)}
          >
            <Phone size={15} />
            {phoneVisible ? (
              <span className="phone-reveal">{seller.phone}</span>
            ) : (
              "Call Now"
            )}
          </button>

          <a
            href={`https://wa.me/${seller.phone?.replace(/\D/g, "")}`}
            className="btn btn-wp"
            style={{ flex: 1, textDecoration: "none" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={15} />
            WhatsApp
          </a>

          <button
            className="btn btn-ghost btn-icon"
            onClick={() => setSaved((s) => !s)}
            aria-label={saved ? "Unsave seller" : "Save seller"}
          >
            <Heart
              size={17}
              style={
                saved
                  ? { fill: "var(--danger)", color: "var(--danger)" }
                  : { color: "var(--text-3)" }
              }
            />
          </button>
        </div>
      </div>
    </>
  );
}
