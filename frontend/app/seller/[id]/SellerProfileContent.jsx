"use client";
import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { MOCK_LISTINGS, MOCK_USERS, MOCK_REVIEWS } from "../../../lib/mockListings";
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
  Heart
} from "lucide-react";

export default function SellerProfileContent({ id }) {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") === "reviews" ? "reviews" : "listings");

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab === "reviews") {
      setActiveTab("reviews");
    } else {
      setActiveTab("listings");
    }
  }, [searchParams]);
  
  const seller = useMemo(() => MOCK_USERS.find((u) => u.id === id), [id]);
  const listings = useMemo(() => MOCK_LISTINGS.filter((l) => l.seller?.id === id), [id]);
  const reviews = useMemo(() => MOCK_REVIEWS.filter((r) => r.sellerId === id), [id]);
  
  const [saved, setSaved] = useState(false);
  const [phoneVisible, setPhoneVisible] = useState(false);

  if (!seller) {
    return (
      <div className="page" style={{ textAlign: "center", padding: "100px 20px" }}>
        <h1 style={{ fontSize: 24, marginBottom: 12 }}>Seller Not Found</h1>
        <p style={{ color: "#888884", marginBottom: 24 }}>The profile you're looking for doesn't exist.</p>
        <a href="/" style={{ 
          background: "#2563EB", 
          color: "#FFF", 
          padding: "12px 24px", 
          borderRadius: "10px", 
          textDecoration: "none",
          fontWeight: 700 
        }}>Back to Home</a>
      </div>
    );
  }

  return (
    <>
      <div className="page">
        <nav className="crumb">
          <a href="/">Home</a>
          <ChevronRight size={11} className="crumb-sep" />
          <span className="crumb-current">Seller Profile</span>
        </nav>

        <div className="profile-header">
          <div className="profile-avatar-wrap">
            <img
              src={seller.avatar}
              alt={seller.name}
              className="profile-avatar"
            />
            {seller.verified && (
              <div className="profile-verified" title="Verified Seller">
                <CheckCircle2 size={18} />
              </div>
            )}
          </div>

          <div className="profile-info">
            <h1 className="profile-name">{seller.name}</h1>
            <div className="profile-meta">
              <div className="meta-item">
                <Shield size={16} />
                {seller.verified ? "Verified Seller" : "Standard Seller"}
              </div>
              <div className="meta-item">
                <Calendar size={16} />
                Joined {seller.memberSince}
              </div>
              <div className="meta-item">
                <Star size={16} style={{ fill: "#F59E0B", color: "#F59E0B" }} />
                {seller.rating} ({seller.reviews} Reviews)
              </div>
            </div>

            <div className="profile-stats">
              <div className="stat-block">
                <div className="stat-val">{listings.length}</div>
                <div className="stat-lbl">Active Listings</div>
              </div>
              <div className="stat-block">
                <div className="stat-val">98%</div>
                <div className="stat-lbl">Response Rate</div>
              </div>
              <div className="stat-block">
                <div className="stat-val">{"< 1 hr"}</div>
                <div className="stat-lbl">Avg Response</div>
              </div>
            </div>
          </div>
        </div>

        <div className="tabs">
          <button
            className={`tab ${activeTab === "listings" ? "active" : ""}`}
            onClick={() => setActiveTab("listings")}
          >
            Active Listings
            <span className="tab-count">{listings.length}</span>
          </button>
          <button
            className={`tab ${activeTab === "reviews" ? "active" : ""}`}
            onClick={() => setActiveTab("reviews")}
          >
            Ratings & Reviews
            <span className="tab-count">{reviews.length}</span>
          </button>
        </div>

        {activeTab === "listings" ? (
          <div>
            {listings.length > 0 ? (
              <div className="listings-grid">
                {listings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Tag size={48} />
                <p className="empty-text">No active listings at the moment.</p>
              </div>
            )}
          </div>
        ) : (
          <div>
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
                          ? { fill: "#F59E0B", color: "#F59E0B" }
                          : { color: "#D4D4CE" }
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
                      <div className="bar-fill" style={{ width: `${r.pct}%` }} />
                    </div>
                    <div className="bar-percent">{r.pct}%</div>
                  </div>
                ))}
              </div>
            </div>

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
                                ? { fill: "#F59E0B", color: "#F59E0B" }
                                : { color: "#D4D4CE" }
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
                  <MessageSquare size={48} />
                  <p className="empty-text">No reviews yet for this seller.</p>
                </div>
              )}
            </div>
          </div>
        )}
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
                {seller.phone}
              </span>
            ) : (
              "Call Now"
            )}
          </button>
          <a
            href={`https://wa.me/${seller.phone?.replace(/\D/g, "")}`}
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
              style={saved ? { fill: "#E11D48", color: "#E11D48" } : {}}
            />
          </button>
        </div>
      </div>
    </>
  );
}
