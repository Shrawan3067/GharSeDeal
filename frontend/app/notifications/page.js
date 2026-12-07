"use client";
import { useState, useMemo, useEffect } from "react";
import {
  Bell,
  BellRing,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Heart,
  MessageCircle,
  AlertTriangle,
  Info,
  X,
  Trash2,
  Check,
  Filter,
  Clock,
  Calendar,
} from "lucide-react";
import Sidebar from "../../components/Sidebar";
import Link from "next/link";
import { apiMethods } from "../../lib/api";

function timeAgo(dateStr) {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return `${Math.floor(days / 7)}w ago`;
}

const TYPE_STYLE = {
  inquiry: { type: "inquiries", icon: MessageCircle, bg: "rgba(59,130,246,0.1)", color: "#3b82f6" },
  message: { type: "inquiries", icon: MessageCircle, bg: "rgba(59,130,246,0.1)", color: "#3b82f6" },
  view: { type: "views", icon: TrendingUp, bg: "rgba(16,185,129,0.1)", color: "#059669" },
  save: { type: "saves", icon: Heart, bg: "rgba(239,68,68,0.08)", color: "#dc2626" },
  system: { type: "system", icon: AlertTriangle, bg: "rgba(245,158,11,0.1)", color: "#f59e0b" },
  listing: { type: "system", icon: Sparkles, bg: "rgba(139,92,246,0.1)", color: "#7c3aed" },
};

function normalizeNotification(n) {
  const style = TYPE_STYLE[n.type] || TYPE_STYLE.system;
  const listingMatch = n.link?.match(/\/listing\/([^/?#]+)/);
  return {
    id: n._id,
    type: style.type,
    icon: style.icon,
    bg: style.bg,
    color: style.color,
    title: n.title,
    desc: n.body || "",
    time: timeAgo(n.createdAt),
    unread: !n.read,
    listingId: listingMatch?.[1] || null,
    createdAt: n.createdAt,
  };
}

const NOTIFICATION_TYPES = [
  { id: "all", label: "All", icon: Bell },
  { id: "inquiries", label: "Inquiries", icon: MessageCircle },
  { id: "views", label: "Views", icon: TrendingUp },
  { id: "saves", label: "Saves", icon: Heart },
  { id: "system", label: "System", icon: Info },
];

const SORT_OPTIONS = [
  { id: "newest", label: "Newest First", icon: Clock },
  { id: "oldest", label: "Oldest First", icon: Calendar },
];

function NotificationCard({ notification, onRead, onDelete }) {
  const [showActions, setShowActions] = useState(false);

  return (
    <div
      className={`group bg-white rounded-2xl border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 ${
        notification.unread
          ? "border-accent ring-2 ring-accent/20"
          : "border-border/50"
      }`}
    >
      <div className="flex items-start gap-4 p-4">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: notification.bg }}
        >
          <notification.icon size={20} style={{ color: notification.color }} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="min-w-0 flex-1">
              <h3
                className={`text-sm font-bold leading-snug ${
                  notification.unread ? "text-primary" : "text-secondary"
                }`}
              >
                {notification.title}
              </h3>
              <p className="text-xs text-muted mt-0.5 line-clamp-2">
                {notification.desc}
              </p>
            </div>
            <div className="relative flex-shrink-0">
              <button
                onClick={() => setShowActions(!showActions)}
                className="p-1.5 text-muted hover:text-primary hover:bg-gray-100 rounded-lg transition-all"
              >
                <X size={14} />
              </button>
              {showActions && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowActions(false)}
                  />
                  <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-xl shadow-lg border border-border/50 py-1.5 z-50 animate-fade-in">
                    {notification.unread && (
                      <button
                        onClick={() => {
                          onRead(notification.id);
                          setShowActions(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-secondary hover:bg-gray-50 transition-colors"
                      >
                        <Check size={12} /> Mark as read
                      </button>
                    )}
                    <button
                      onClick={() => {
                        onDelete(notification.id);
                        setShowActions(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-danger hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={12} /> Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Time & action */}
          <div className="flex items-center justify-between mt-2">
            <span className="text-[10px] text-muted flex items-center gap-1">
              <Clock size={10} /> {notification.time}
            </span>
            {notification.listingId && (
              <Link
                href={`/listing/${notification.listingId}`}
                className="text-[10px] font-semibold text-accent hover:text-accent/80 transition-colors"
              >
                View listing →
              </Link>
            )}
          </div>
        </div>

        {/* Unread indicator */}
        {notification.unread && (
          <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0 bg-accent" />
        )}
      </div>
    </div>
  );
}

function TypePill({ type, isActive, onClick, count }) {
  const TypeIcon = type.icon;
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
        isActive
          ? "bg-primary text-white shadow-md shadow-primary/20"
          : "bg-white text-secondary border border-border hover:border-accent/30 hover:bg-gray-50"
      }`}
    >
      <TypeIcon size={14} />
      <span>{type.label}</span>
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

export default function NotificationsPage() {
  const [selectedType, setSelectedType] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  useEffect(() => {
    let cancelled = false;
    apiMethods
      .getNotifications()
      .then((data) => {
        if (!cancelled) {
          setNotifications((data.notifications || []).map(normalizeNotification));
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Filter and sort notifications
  const filteredNotifications = useMemo(() => {
    return notifications
      .filter((n) => selectedType === "all" || n.type === selectedType)
      .sort((a, b) => {
        const ta = new Date(a.createdAt || 0).getTime();
        const tb = new Date(b.createdAt || 0).getTime();
        return sortBy === "newest" ? tb - ta : ta - tb;
      });
  }, [notifications, selectedType, sortBy]);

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
    if (selectedItems.size === filteredNotifications.length) {
      setSelectedItems(new Set());
      setShowBulkActions(false);
    } else {
      setSelectedItems(new Set(filteredNotifications.map((n) => n.id)));
      setShowBulkActions(true);
    }
  };

  const handleMarkAsRead = (id) => {
    apiMethods.markNotificationRead(id).catch(() => {});
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleDelete = (id) => {
    apiMethods.deleteNotification(id).catch(() => {});
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    setSelectedItems((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const handleBulkDelete = () => {
    setNotifications((prev) =>
      prev.filter((n) => !selectedItems.has(n.id))
    );
    setSelectedItems(new Set());
    setShowBulkActions(false);
  };

  const handleBulkMarkAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) =>
        selectedItems.has(n.id) ? { ...n, unread: false } : n
      )
    );
    setSelectedItems(new Set());
    setShowBulkActions(false);
  };

  const unreadCount = notifications.filter((n) => n.unread).length;
  const activeSortLabel =
    SORT_OPTIONS.find((o) => o.id === sortBy)?.label || "Sort";

  return (
    <div className="flex gap-3 sm:gap-4 md:gap-6 min-w-0">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-0 overflow-x-hidden pb-8">
        {/* Header */}
        <div className="relative bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 text-white rounded-3xl p-5 sm:p-6 lg:p-8 mb-6 overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/8 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-white/20 rounded-full" />

          <div className="relative">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <BellRing size={20} />
                  </div>
                  <div>
                    <h1 className="text-xl sm:text-2xl font-black">
                      Notifications
                    </h1>
                    <p className="text-white/60 text-xs sm:text-sm">
                      Stay updated on your listings
                    </p>
                  </div>
                </div>
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllAsRead}
                  className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-white/20 transition-all"
                >
                  <CheckCircle2 size={14} /> Mark all read
                </button>
              )}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <div className="text-2xl font-black">{notifications.length}</div>
                <div className="text-[11px] text-white/60 font-medium">Total</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <div className="text-2xl font-black text-accent">
                  {unreadCount}
                </div>
                <div className="text-[11px] text-white/60 font-medium">Unread</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <div className="text-2xl font-black">
                  {notifications.filter((n) => n.type === "inquiries").length}
                </div>
                <div className="text-[11px] text-white/60 font-medium">Inquiries</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <div className="text-2xl font-black">
                  {notifications.filter((n) => n.type === "views").length}
                </div>
                <div className="text-[11px] text-white/60 font-medium">Views</div>
              </div>
            </div>
          </div>
        </div>

        {/* Type pills */}
        <div className="mb-5">
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {NOTIFICATION_TYPES.map((type) => (
              <TypePill
                key={type.id}
                type={type}
                isActive={selectedType === type.id}
                onClick={() => setSelectedType(type.id)}
                count={
                  type.id === "all"
                    ? notifications.length
                    : notifications.filter((n) => n.type === type.id).length
                }
              />
            ))}
          </div>
        </div>

        {/* Filters Bar */}
        <div className="bg-white rounded-2xl shadow-card border border-border/50 p-3 sm:p-4 mb-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {selectedItems.size > 0 && (
                <>
                  <button
                    onClick={handleSelectAll}
                    className="text-xs font-semibold text-muted hover:text-primary transition-colors"
                  >
                    {selectedItems.size === filteredNotifications.length
                      ? "Deselect all"
                      : "Select all"}
                  </button>
                  <div className="w-px h-4 bg-border" />
                </>
              )}
              <span className="text-xs text-muted">
                {filteredNotifications.length} notifications
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Sort dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                  className="flex items-center gap-2 bg-background border-2 border-border rounded-xl px-3.5 py-2 text-xs font-medium text-secondary hover:border-accent/50 transition-colors"
                >
                  <Filter size={13} />
                  <span className="hidden sm:inline">{activeSortLabel}</span>
                </button>
                {showSortDropdown && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowSortDropdown(false)}
                    />
                    <div className="absolute right-0 top-full mt-1.5 w-40 bg-white rounded-xl shadow-lg border border-border/50 py-1.5 z-50 animate-fade-in">
                      {SORT_OPTIONS.map((option) => {
                        const SortIcon = option.icon;
                        return (
                          <button
                            key={option.id}
                            onClick={() => {
                              setSortBy(option.id);
                              setShowSortDropdown(false);
                            }}
                            className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-xs transition-colors ${
                              sortBy === option.id
                                ? "bg-accent/10 text-primary font-semibold"
                                : "text-secondary hover:bg-gray-50"
                            }`}
                          >
                            <SortIcon size={13} />
                            <span>{option.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Bulk actions */}
          {showBulkActions && (
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/50">
              <button
                onClick={handleBulkMarkAsRead}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-primary text-white hover:bg-primary/90 transition-all"
              >
                <CheckCircle2 size={12} /> Mark as read
              </button>
              <button
                onClick={handleBulkDelete}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-danger text-white hover:bg-danger/90 transition-all"
              >
                <Trash2 size={12} /> Delete selected
              </button>
            </div>
          )}
        </div>

        {/* Notifications list */}
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell size={32} className="text-muted" />
            </div>
            <h3 className="text-lg font-bold text-primary mb-2">
              No notifications
            </h3>
            <p className="text-muted text-sm">
              {selectedType === "all"
                ? "You're all caught up!"
                : `No ${selectedType} notifications`}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                onRead={handleMarkAsRead}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
