"use client";
import { useState, useEffect, useMemo } from "react";
import {
  Heart,
  X,
  Eye,
  Phone,
  MapPin,
  Calendar,
  Filter,
  Search,
  Grid,
  List,
  ChevronDown,
  Check,
  Trash2,
  Share2,
  ExternalLink,
  Clock,
  TrendingUp,
  TrendingDown,
  Bookmark,
  MessageSquare,
  Copy,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  StickyNote,
  Sparkles,
  Zap,
  MoreHorizontal,
  RefreshCw,
  Bell,
  BellOff,
  Tag,
  Star,
  Plus,
} from "lucide-react";
import { MOCK_USERS } from "../../lib/mockData";
import Button from "../../components/Button";
import Modal from "../../components/Modal";
import Link from "next/link";
import Image from "next/image";
import { useSavedListings } from "../../context/SavedListingsContext";

const CATEGORIES = [
  { id: "all", label: "All", icon: "", getCount: (listings) => listings.length },
  { id: "services", label: "Services", icon: "", getCount: (listings) => listings.filter(l => l.category === "services").length },
  { id: "real-estate", label: "Real Estate", icon: "", getCount: (listings) => listings.filter(l => l.category === "real-estate").length },
  { id: "jobs", label: "Jobs", icon: "", getCount: (listings) => listings.filter(l => l.category === "jobs").length },
  { id: "vehicles", label: "Vehicles", icon: "", getCount: (listings) => listings.filter(l => l.category === "vehicles").length },
  { id: "buy-sell", label: "Buy & Sell", icon: "", getCount: (listings) => listings.filter(l => l.category === "buy-sell").length },
];

const SORT_OPTIONS = [
  { id: "saved-desc", label: "Recently Saved", icon: Clock },
  { id: "saved-asc", label: "Oldest Saved", icon: Calendar },
  { id: "price-low", label: "Price: Low to High", icon: TrendingUp },
  { id: "price-high", label: "Price: High to Low", icon: TrendingDown },
  { id: "views-desc", label: "Most Viewed", icon: Eye },
];

function SavedListingCard({
  listing,
  viewMode,
  isSelected,
  onSelect,
  onDelete,
  onShare,
  onNote,
}) {
  const [showActions, setShowActions] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const timeSince = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return `${Math.floor(days / 7)} weeks ago`;
  };

  if (viewMode === "grid") {
    return (
      <div
        className={`group bg-white rounded-2xl border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 relative ${
          isSelected
            ? "border-accent ring-2 ring-accent/20"
            : !listing.isAvailable
              ? "border-gray-200 opacity-75"
              : "border-border/50"
        }`}
      >
        {/* Selection checkbox */}
        <div className="absolute top-3 left-3 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(listing.id);
            }}
            className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all shadow-sm backdrop-blur-sm ${
              isSelected
                ? "bg-accent border-accent text-white scale-110"
                : "bg-white/80 border-white/60 hover:border-accent opacity-0 group-hover:opacity-100"
            }`}
          >
            {isSelected && <Check size={12} strokeWidth={3} />}
          </button>
        </div>

        {/* Image */}
        <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
          <img
            src={listing.images?.[0]}
            alt={listing.title}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-100 animate-pulse" />
          )}

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Badges */}
          <div className="absolute top-3 right-3 flex flex-col gap-1.5">
            {listing.boosted && (
              <span className="text-[10px] font-bold bg-boost/90 text-white px-2.5 py-1 rounded-full backdrop-blur-sm flex items-center gap-1 shadow-sm">
                <Zap size={9} /> Boosted
              </span>
            )}
            {!listing.isAvailable && (
              <span className="text-[10px] font-bold bg-gray-800/80 text-white px-2.5 py-1 rounded-full backdrop-blur-sm">
                Unavailable
              </span>
            )}
          </div>

          {listing.priceChange && listing.priceChange !== 0 && (
            <div className="absolute bottom-3 left-3">
              <span
                className={`text-[10px] font-bold px-2 py-1 rounded-full backdrop-blur-sm flex items-center gap-1 shadow-sm ${
                  listing.priceChange < 0
                    ? "bg-emerald-500/90 text-white"
                    : "bg-red-500/90 text-white"
                }`}
              >
                {listing.priceChange < 0 ? (
                  <TrendingDown size={10} />
                ) : (
                  <TrendingUp size={10} />
                )}
                {listing.priceChange > 0 ? "+" : ""}
                {listing.priceChange}%
              </span>
            </div>
          )}

          {/* Quick actions on hover */}
          <div className="absolute bottom-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onShare(listing);
              }}
              className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white transition-colors shadow-sm"
            >
              <Share2 size={13} className="text-primary" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNote(listing);
              }}
              className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white transition-colors shadow-sm"
            >
              <StickyNote size={13} className="text-primary" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category & saved time */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded-full uppercase tracking-wide">
              {listing.category?.replace("-", " ")}
            </span>
            <span className="text-[10px] text-muted flex items-center gap-1">
              <Bookmark size={9} className="text-rose-400" />
              {timeSince(listing.savedDate)}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-primary text-sm line-clamp-2 mb-1.5 leading-snug group-hover:text-accent transition-colors">
            {listing.title}
          </h3>

          {/* Price */}
          <div className="flex items-baseline gap-1.5 mb-3">
            <span className="text-lg font-black text-primary">
              ₹ {listing.price?.toLocaleString()}
            </span>
            {listing.priceType && listing.priceType !== "fixed" && (
              <span className="text-[11px] text-muted font-medium">
                /{listing.priceType}
              </span>
            )}
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-3 text-[11px] text-muted mb-3">
            <span className="flex items-center gap-1">
              <MapPin size={11} className="text-rose-400" /> {listing.city}
            </span>
            <span className="flex items-center gap-1">
              <Eye size={11} className="text-blue-400" /> {listing.views}
            </span>
            {listing.sellerRating && (
              <span className="flex items-center gap-1">
                <Star size={11} className="text-yellow-400 fill-yellow-400" />{" "}
                {listing.sellerRating}
              </span>
            )}
          </div>

          {/* Note */}
          {listing.savedNote && (
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-3 py-2 mb-3">
              <div className="flex items-start gap-2">
                <StickyNote
                  size={11}
                  className="text-amber-500 flex-shrink-0 mt-0.5"
                />
                <p className="text-[11px] text-amber-700 italic line-clamp-2 leading-relaxed">
                  &ldquo;{listing.savedNote}&rdquo;
                </p>
              </div>
            </div>
          )}

          {/* Tags */}
          {listing.tags && listing.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {listing.tags.slice(0, 3).map((tag, i) => (
                <span
                  key={i}
                  className="text-[10px] bg-gray-50 text-gray-500 px-2 py-0.5 rounded-md border border-gray-100"
                >
                  {tag}
                </span>
              ))}
              {listing.tags.length > 3 && (
                <span className="text-[10px] text-muted">
                  +{listing.tags.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 pt-3 border-t border-border/50">
            <Link href={`/listing/${listing.id}`} className="flex-1">
              <button className="w-full flex items-center justify-center gap-1.5 bg-primary hover:bg-primary/90 text-white py-2.5 rounded-xl text-xs font-bold transition-all active:scale-[0.98]">
                <Eye size={13} /> View Details
              </button>
            </Link>
            <button
              onClick={() => onDelete(listing)}
              className="w-10 h-10 border-2 border-border rounded-xl flex items-center justify-center text-muted hover:text-danger hover:border-danger/30 hover:bg-red-50 transition-all"
              title="Remove from saved"
            >
              <Heart size={14} className="fill-current text-rose-400" />
            </button>
          </div>
        </div>

        {/* Price alert indicator */}
        {listing.priceAlert && (
          <div className="absolute top-3 left-12 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-primary text-white text-[9px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 shadow-lg">
              <Bell size={9} /> Price alert on
            </div>
          </div>
        )}
      </div>
    );
  }

  // List view
  return (
    <div
      className={`group bg-white rounded-2xl border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 ${
        isSelected
          ? "border-accent ring-2 ring-accent/20"
          : !listing.isAvailable
            ? "border-gray-200 opacity-75"
            : "border-border/50"
      }`}
    >
      <div className="flex">
        {/* Checkbox + Image */}
        <div className="relative w-36 sm:w-44 flex-shrink-0">
          <div className="absolute top-3 left-3 z-10">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect(listing.id);
              }}
              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all shadow-sm backdrop-blur-sm ${
                isSelected
                  ? "bg-accent border-accent text-white"
                  : "bg-white/80 border-white/60 hover:border-accent"
              }`}
            >
              {isSelected && <Check size={10} strokeWidth={3} />}
            </button>
          </div>

          <div className="h-full bg-gray-100">
            <img
              src={listing.images?.[0]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          </div>

          {!listing.isAvailable && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-[9px] font-bold bg-gray-800/90 text-white px-2 py-0.5 rounded-full">
                UNAVAILABLE
              </span>
            </div>
          )}

          {listing.priceChange && listing.priceChange !== 0 && (
            <div className="absolute bottom-2 left-2">
              <span
                className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full backdrop-blur-sm flex items-center gap-0.5 ${
                  listing.priceChange < 0
                    ? "bg-emerald-500/90 text-white"
                    : "bg-red-500/90 text-white"
                }`}
              >
                {listing.priceChange < 0 ? (
                  <TrendingDown size={8} />
                ) : (
                  <TrendingUp size={8} />
                )}
                {Math.abs(listing.priceChange)}%
              </span>
            </div>
          )}

          {listing.boosted && (
            <div className="absolute top-2 right-2">
              <span className="text-[8px] font-bold bg-boost/90 text-white px-1.5 py-0.5 rounded-full backdrop-blur-sm flex items-center gap-0.5">
                <Zap size={7} /> BOOST
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-3.5 sm:p-4 min-w-0 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[9px] font-semibold text-accent bg-accent/10 px-1.5 py-0.5 rounded uppercase tracking-wide">
                  {listing.category?.replace("-", " ")}
                </span>
                <span className="text-[10px] text-muted flex items-center gap-1">
                  <Bookmark size={8} className="text-rose-400" />{" "}
                  {timeSince(listing.savedDate)}
                </span>
              </div>
              <h3 className="text-sm font-bold text-primary line-clamp-1 group-hover:text-accent transition-colors">
                {listing.title}
              </h3>
            </div>

            <div className="relative flex-shrink-0">
              <button
                onClick={() => setShowActions(!showActions)}
                className="p-1.5 text-muted hover:text-primary hover:bg-gray-100 rounded-lg transition-all"
              >
                <MoreHorizontal size={16} />
              </button>
              {showActions && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowActions(false)}
                  />
                  <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-xl shadow-lg border border-border/50 py-1.5 z-50 animate-fade-in">
                    <Link href={`/listing/${listing.id}`}>
                      <button className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-secondary hover:bg-gray-50 transition-colors">
                        <ExternalLink size={12} /> View Listing
                      </button>
                    </Link>
                    <button
                      onClick={() => {
                        setShowActions(false);
                        onShare(listing);
                      }}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-secondary hover:bg-gray-50 transition-colors"
                    >
                      <Share2 size={12} /> Share
                    </button>
                    <button
                      onClick={() => {
                        setShowActions(false);
                        onNote(listing);
                      }}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-secondary hover:bg-gray-50 transition-colors"
                    >
                      <StickyNote size={12} /> Add Note
                    </button>
                    <hr className="my-1 border-border/50" />
                    <button
                      onClick={() => {
                        setShowActions(false);
                        onDelete(listing);
                      }}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-danger hover:bg-red-50 transition-colors"
                    >
                      <X size={12} /> Unsave
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-1.5 mb-2">
            <span className="text-base sm:text-lg font-black text-primary">
              ₹ {listing.price?.toLocaleString()}
            </span>
            {listing.priceType && listing.priceType !== "fixed" && (
              <span className="text-[10px] text-muted">
                /{listing.priceType}
              </span>
            )}
          </div>

          {/* Meta */}
          <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted mb-2">
            <span className="flex items-center gap-1">
              <MapPin size={11} className="text-rose-400" /> {listing.city}
            </span>
            <span className="flex items-center gap-1">
              <Eye size={11} className="text-blue-400" /> {listing.views} views
            </span>
            <span className="flex items-center gap-1">
              <Star size={11} className="text-yellow-400 fill-yellow-400" />{" "}
              {listing.sellerRating}
            </span>
            {listing.priceAlert && (
              <span className="flex items-center gap-1 text-primary font-medium">
                <Bell size={10} /> Alert on
              </span>
            )}
          </div>

          {/* Note */}
          {listing.savedNote && (
            <div className="bg-amber-50 border border-amber-100 rounded-lg px-2.5 py-1.5 mb-2 inline-flex items-center gap-1.5 max-w-full">
              <StickyNote size={10} className="text-amber-500 flex-shrink-0" />
              <p className="text-[10px] text-amber-700 italic truncate">
                &ldquo;{listing.savedNote}&rdquo;
              </p>
            </div>
          )}

          {/* Bottom row */}
          <div className="mt-auto flex items-center gap-2 pt-2">
            <Link href={`/listing/${listing.id}`}>
              <button className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-white py-2 px-4 rounded-lg text-xs font-bold transition-all active:scale-[0.98]">
                <Eye size={12} /> View
              </button>
            </Link>
            <button
              onClick={() => onShare(listing)}
              className="p-2 border border-border rounded-lg text-muted hover:text-primary hover:bg-gray-50 transition-all"
            >
              <Share2 size={12} />
            </button>
            <button
              onClick={() => onDelete(listing)}
              className="p-2 border border-border rounded-lg text-muted hover:text-danger hover:bg-red-50 transition-all"
            >
              <Heart size={12} className="fill-current text-rose-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CollectionPill({ category, isActive, onClick, count }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
        isActive
          ? "bg-primary text-white shadow-md shadow-primary/20"
          : "bg-white text-secondary border border-border hover:border-accent/30 hover:bg-gray-50"
      }`}
    >
      <span>{category.icon}</span>
      <span>{category.label}</span>
      <span
        className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
          isActive ? "bg-white/20" : "bg-gray-100"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

export default function SavedPage() {
  const { savedListings, removeSavedListing, updateSavedNote, togglePriceAlert } = useSavedListings();
  const [viewMode, setViewMode] = useState("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("saved-desc");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);
  const [shareModal, setShareModal] = useState(null);
  const [noteModal, setNoteModal] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [copied, setCopied] = useState(false);
  const [deleteAnimation, setDeleteAnimation] = useState(null);

  // Filter and sort listings
  const filteredListings = useMemo(() => {
    return savedListings
      .filter((listing) => {
        const matchesSearch =
          listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          listing.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory =
          selectedCategory === "all" || listing.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "saved-desc":
            return new Date(b.savedDate) - new Date(a.savedDate);
          case "saved-asc":
            return new Date(a.savedDate) - new Date(b.savedDate);
          case "price-low":
            return (a.price || 0) - (b.price || 0);
          case "price-high":
            return (b.price || 0) - (a.price || 0);
          case "views-desc":
            return (b.views || 0) - (a.views || 0);
          default:
            return 0;
        }
      });
  }, [savedListings, searchQuery, selectedCategory, sortBy]);

  const handleSelect = (id) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedItems(newSelected);
    setShowBulkActions(newSelected.size > 0);
  };

  const handleSelectAll = () => {
    if (selectedItems.size === filteredListings.length) {
      setSelectedItems(new Set());
      setShowBulkActions(false);
    } else {
      setSelectedItems(new Set(filteredListings.map((l) => l.id)));
      setShowBulkActions(true);
    }
  };

  const handleBulkDelete = () => {
    selectedItems.forEach(id => removeSavedListing(id));
    setSelectedItems(new Set());
    setShowBulkActions(false);
    setDeleteModal(null);
  };

  const handleSingleDelete = (id) => {
    setDeleteAnimation(id);
    setTimeout(() => {
      removeSavedListing(id);
      setDeleteModal(null);
      setDeleteAnimation(null);
    }, 300);
  };

  const handleSaveNote = (id) => {
    updateSavedNote(id, noteText);
    setNoteModal(null);
    setNoteText("");
  };

  const handleCopyLink = (listing) => {
    navigator.clipboard.writeText(
      `${window.location.origin}/listing/${listing.id}`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = (listing) => {
    if (navigator.share) {
      navigator.share({
        title: listing.title,
        text: listing.description,
        url: `${window.location.origin}/listing/${listing.id}`,
      });
    } else {
      handleCopyLink(listing);
    }
    setShareModal(null);
  };

  const activeSortLabel =
    SORT_OPTIONS.find((o) => o.id === sortBy)?.label || "Sort";

  const stats = useMemo(() => {
    const priceDrops = savedListings.filter(
      (l) => l.priceChange && l.priceChange < 0,
    ).length;
    const withAlerts = savedListings.filter((l) => l.priceAlert).length;
    const unavailable = savedListings.filter((l) => !l.isAvailable).length;
    return { priceDrops, withAlerts, unavailable };
  }, [savedListings]);

  return (
    <div className="flex-1 min-w-0 space-y-0 overflow-x-hidden pb-8">
        {/* Header */}
        <div className="relative bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-600 text-white rounded-3xl p-5 sm:p-6 lg:p-8 mb-6 overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/8 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-white/20 rounded-full" />
          <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-white/15 rounded-full" />

          <div className="relative">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Heart className="fill-white" size={20} />
                  </div>
                  <div>
                    <h1 className="text-xl sm:text-2xl font-black">
                      Saved Listings
                    </h1>
                    <p className="text-white/60 text-xs sm:text-sm">
                      Your curated collection
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <div className="text-2xl font-black">
                  {savedListings.length}
                </div>
                <div className="text-[11px] text-white/60 font-medium">
                  Total Saved
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <div className="text-2xl font-black flex items-center justify-center gap-1">
                  {stats.priceDrops}
                  {stats.priceDrops > 0 && (
                    <TrendingDown size={16} className="text-green-300" />
                  )}
                </div>
                <div className="text-[11px] text-white/60 font-medium">
                  Price Drops
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <div className="text-2xl font-black">{stats.withAlerts}</div>
                <div className="text-[11px] text-white/60 font-medium">
                  Alerts Active
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <div className="text-2xl font-black">{stats.unavailable}</div>
                <div className="text-[11px] text-white/60 font-medium">
                  Unavailable
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div className="mb-5">
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <CollectionPill
                key={cat.id}
                category={cat}
                isActive={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                count={cat.getCount(savedListings)}
              />
            ))}
          </div>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-white rounded-2xl shadow-card border border-border/50 p-3 sm:p-4 mb-5">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your saved listings..."
                className="w-full pl-10 pr-10 py-2.5 border-2 border-border rounded-xl focus:border-accent text-sm outline-none transition-colors bg-background"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Sort dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                  className="flex items-center gap-2 bg-background border-2 border-border rounded-xl px-3.5 py-2.5 text-xs font-medium text-secondary hover:border-accent/50 transition-colors"
                >
                  <Filter size={13} />
                  <span className="hidden sm:inline">{activeSortLabel}</span>
                  <ChevronDown
                    size={13}
                    className={`transition-transform ${showSortDropdown ? "rotate-180" : ""}`}
                  />
                </button>
                {showSortDropdown && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowSortDropdown(false)}
                    />
                    <div className="absolute right-0 top-full mt-1.5 w-52 bg-white rounded-xl shadow-lg border border-border/50 py-1.5 z-50 animate-fade-in">
                      {SORT_OPTIONS.map((option) => {
                        const SortIcon = option.icon;
                        return (
                          <button
                            key={option.id}
                            onClick={() => {
                              setSortBy(option.id);
                              setShowSortDropdown(false);
                            }}
                            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs transition-colors ${
                              sortBy === option.id
                                ? "bg-accent/10 text-primary font-semibold"
                                : "text-secondary hover:bg-gray-50"
                            }`}
                          >
                            <SortIcon size={13} />
                            <span>{option.label}</span>
                            {sortBy === option.id && (
                              <Check
                                size={12}
                                className="ml-auto text-accent"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              {/* View toggle */}
              <div className="flex items-center bg-background border-2 border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2.5 transition-all ${
                    viewMode === "grid"
                      ? "bg-primary text-white"
                      : "text-muted hover:text-primary"
                  }`}
                >
                  <Grid size={14} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2.5 transition-all ${
                    viewMode === "list"
                      ? "bg-primary text-white"
                      : "text-muted hover:text-primary"
                  }`}
                >
                  <List size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bulk Actions Bar */}
        {showBulkActions && (
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-3.5 sm:p-4 mb-5 flex items-center justify-between gap-3 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-200 rounded-lg flex items-center justify-center">
                <CheckCircle2 size={16} className="text-amber-700" />
              </div>
              <div>
                <span className="text-sm font-bold text-amber-800">
                  {selectedItems.size} selected
                </span>
                <button
                  onClick={handleSelectAll}
                  className="text-xs text-amber-600 hover:text-amber-800 font-medium ml-2"
                >
                  {selectedItems.size === filteredListings.length
                    ? "Deselect all"
                    : "Select all"}
                </button>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setDeleteModal("bulk")}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-danger text-white rounded-xl text-xs font-bold hover:bg-red-600 transition-colors shadow-sm"
              >
                <Trash2 size={12} /> Remove
              </button>
              <button
                onClick={() => {
                  setSelectedItems(new Set());
                  setShowBulkActions(false);
                }}
                className="px-3.5 py-2 bg-white border border-amber-200 rounded-xl text-xs text-amber-700 hover:bg-amber-50 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Results header */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs text-muted">
            Showing{" "}
            <span className="font-semibold text-primary">
              {filteredListings.length}
            </span>{" "}
            listing{filteredListings.length !== 1 ? "s" : ""}
            {selectedCategory !== "all" && (
              <span className="text-accent">
                {" "}
                ·{" "}
                {CATEGORIES.find((c) => c.id === selectedCategory)?.label}{" "}
              </span>
            )}
          </p>
          <div className="flex items-center gap-2">
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-xs text-accent hover:text-primary font-medium flex items-center gap-1"
              >
                <RefreshCw size={11} /> Clear
              </button>
            )}
            {filteredListings.length > 0 && (
              <button
                onClick={handleSelectAll}
                className="text-xs text-muted hover:text-primary font-medium"
              >
                {selectedItems.size === filteredListings.length
                  ? "Deselect all"
                  : "Select all"}
              </button>
            )}
          </div>
        </div>

        {/* Listings Grid/List */}
        {filteredListings.length > 0 ? (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
                : "space-y-3"
            }
          >
            {filteredListings.map((listing) => (
              <div
                key={listing.id}
                className={`transition-all duration-300 ${
                  deleteAnimation === listing.id
                    ? "opacity-0 scale-95 -translate-x-4"
                    : "opacity-100"
                }`}
              >
                <SavedListingCard
                  listing={listing}
                  viewMode={viewMode}
                  isSelected={selectedItems.has(listing.id)}
                  onSelect={handleSelect}
                  onDelete={(l) => setDeleteModal(l)}
                  onShare={(l) => setShareModal(l)}
                  onNote={(l) => {
                    setNoteModal(l);
                    setNoteText(l.savedNote || "");
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 sm:py-20 bg-white rounded-3xl border border-border/50 shadow-card">
            {searchQuery || selectedCategory !== "all" ? (
              <>
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Search size={28} className="text-gray-300" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">
                  No results found
                </h3>
                <p className="text-sm text-muted mb-5 max-w-xs mx-auto">
                  Try different keywords or change the category filter
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="text-sm text-accent font-semibold hover:text-primary transition-colors flex items-center gap-1 mx-auto"
                >
                  <RefreshCw size={13} /> Reset filters
                </button>
              </>
            ) : (
              <>
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <div className="absolute inset-0 bg-rose-100 rounded-3xl rotate-6" />
                  <div className="relative w-24 h-24 bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl flex items-center justify-center border border-rose-100">
                    <Heart
                      size={40}
                      className="text-rose-300"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <h3 className="text-xl font-black text-primary mb-2">
                  No saved listings yet
                </h3>
                <p className="text-sm text-muted mb-6 max-w-sm mx-auto leading-relaxed">
                  Browse listings and tap the{" "}
                  <Heart
                    size={12}
                    className="inline text-rose-400 fill-rose-400"
                  />{" "}
                  icon to save your favorites. They&apos;ll appear here for easy
                  access.
                </p>
                <Link href="/services/all">
                  <Button
                    variant="primary"
                    size="lg"
                    icon={<Search size={16} />}
                  >
                    Browse Listings
                  </Button>
                </Link>
              </>
            )}
          </div>
        )}

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={!!deleteModal}
          onClose={() => setDeleteModal(null)}
          title=""
        >
          {deleteModal === "bulk" ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Trash2 size={28} className="text-danger" />
              </div>
              <h3 className="text-lg font-black text-primary mb-2">
                Remove {selectedItems.size} listing
                {selectedItems.size > 1 ? "s" : ""}?
              </h3>
              <p className="text-sm text-muted mb-6">
                These listings will be removed from your saved collection. You
                can always save them again later.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteModal(null)}
                  className="flex-1 py-3 border-2 border-border text-secondary font-bold rounded-xl text-sm hover:bg-gray-50 transition-all"
                >
                  Keep Them
                </button>
                <button
                  onClick={handleBulkDelete}
                  className="flex-1 py-3 bg-danger text-white font-bold rounded-xl text-sm hover:bg-red-600 transition-all"
                >
                  Remove All
                </button>
              </div>
            </div>
          ) : deleteModal ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart size={28} className="text-danger" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-black text-primary mb-2">
                Unsave Listing?
              </h3>
              <p className="text-sm text-muted mb-2">
                Remove &ldquo;
                <strong className="text-primary">{deleteModal?.title}</strong>
                &rdquo; from saved?
              </p>
              <p className="text-xs text-muted mb-6">
                You can always save it again from the listing page.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteModal(null)}
                  className="flex-1 py-3 border-2 border-border text-secondary font-bold rounded-xl text-sm hover:bg-gray-50 transition-all"
                >
                  Keep
                </button>
                <button
                  onClick={() => handleSingleDelete(deleteModal.id)}
                  className="flex-1 py-3 bg-danger text-white font-bold rounded-xl text-sm hover:bg-red-600 transition-all"
                >
                  Remove
                </button>
              </div>
            </div>
          ) : null}
        </Modal>

        {/* Share Modal */}
        <Modal
          isOpen={!!shareModal}
          onClose={() => setShareModal(null)}
          title=""
        >
          {shareModal && (
            <div>
              <div className="text-center mb-5">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Share2 size={24} className="text-blue-600" />
                </div>
                <h3 className="text-lg font-black text-primary">
                  Share Listing
                </h3>
                <p className="text-xs text-muted mt-1">
                  Share &ldquo;{shareModal.title}&rdquo;
                </p>
              </div>

              {/* Listing preview */}
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 mb-5 border border-border/50">
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-gray-200">
                  <img
                    src={shareModal.images?.[0]}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-primary truncate">
                    {shareModal.title}
                  </p>
                  <p className="text-sm font-black text-primary">
                    ₹ {shareModal.price?.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Copy link */}
              <div className="flex items-center gap-2 bg-background border-2 border-border rounded-xl p-2.5 mb-4">
                <div className="flex-1 text-xs text-muted truncate px-1">
                  {typeof window !== "undefined"
                    ? `${window.location.origin}/listing/${shareModal.id}`
                    : ""}
                </div>
                <button
                  onClick={() => handleCopyLink(shareModal)}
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

              <button
                onClick={() => handleShare(shareModal)}
                className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl text-sm font-bold transition-all"
              >
                <Share2 size={15} />
                Share via...
              </button>
            </div>
          )}
        </Modal>

        {/* Note Modal */}
        <Modal isOpen={!!noteModal} onClose={() => setNoteModal(null)} title="">
          {noteModal && (
            <div>
              <div className="text-center mb-5">
                <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <StickyNote size={24} className="text-amber-600" />
                </div>
                <h3 className="text-lg font-black text-primary">
                  {noteModal.savedNote ? "Edit Note" : "Add Note"}
                </h3>
                <p className="text-xs text-muted mt-1">
                  Personal note for &ldquo;{noteModal.title}&rdquo;
                </p>
              </div>

              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Why did you save this? Any reminders?"
                className="w-full p-4 border-2 border-border rounded-xl resize-none h-28 text-sm focus:border-accent outline-none transition-colors bg-background leading-relaxed"
                maxLength={200}
                autoFocus
              />
              <div className="flex justify-between items-center mt-3">
                <span
                  className={`text-xs ${noteText.length > 180 ? "text-amber-500 font-semibold" : "text-muted"}`}
                >
                  {noteText.length}/200
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setNoteModal(null)}
                    className="px-4 py-2.5 border-2 border-border rounded-xl text-xs font-medium text-secondary hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSaveNote(noteModal.id)}
                    className="px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary/90 transition-all disabled:opacity-40"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            </div>
          )}
        </Modal>
    </div>
  );
}
