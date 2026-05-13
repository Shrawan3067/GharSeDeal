"use client";
import { useState, useEffect, useRef } from "react";

// ─── Icon Components (inline SVG, no external deps) ────────────────────────
const Icon = ({
  d,
  size = 16,
  stroke = "currentColor",
  fill = "none",
  strokeWidth = 1.75,
  className = "",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke={stroke}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {Array.isArray(d) ? (
      d.map((p, i) => <path key={i} d={p} />)
    ) : (
      <path d={d} />
    )}
  </svg>
);

const icons = {
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  phone:
    "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.85 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 5.61 5.61l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z",
  zap: "M13 2 3 14h9l-1 8 10-12h-9z",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  plus: ["M12 5v14", "M5 12h14"],
  check: "M20 6 9 17l-5-5",
  trash: [
    "M3 6h18",
    "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3-3h8a1 1 0 0 1 1 1v2H7V4a1 1 0 0 1 1-1z",
  ],
  edit: [
    "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",
    "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  ],
  trending: "M22 7 13.5 15.5 8.5 10.5 2 17M16 7h6v6",
  bell: [
    "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9",
    "M13.73 21a2 2 0 0 1-3.46 0",
  ],
  settings: [
    "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
  ],
  map: ["M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z", "M8 2v16M16 6v16"],
  package: [
    "M12.89 1.45l8 4A2 2 0 0 1 22 7.24v9.53a2 2 0 0 1-1.11 1.79l-8 4a2 2 0 0 1-1.79 0l-8-4A2 2 0 0 1 2 16.77V7.24a2 2 0 0 1 1.11-1.79l8-4a2 2 0 0 1 1.78 0z",
    "M2.32 6.16L12 11l9.68-4.84",
    "M12 22.76V11",
  ],
  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  award: [
    "M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z",
    "M8.21 13.89 7 23l5-3 5 3-1.21-9.12",
  ],
  msg: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"],
  heart:
    "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
  bookmark: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
  share: [
    "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",
    "M16 6l-4-4-4 4",
    "M12 2v13",
  ],
  search: ["M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0"],
  filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
  x: ["M18 6 6 18", "M6 6l12 12"],
  arrowUp: ["M7 17l9.2-9.2M17 17V7H7"],
  chevDown: "M6 9l6 6 6-6",
  toggle: ["M18 20H8", "M18 4H8", "M2 9.01V15", "M22 9.01V15"],
  refresh:
    "M23 4v6h-6M1 20v-6h6M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15",
  copy: [
    "M20 9H11a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2z",
    "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 0 2 2v1",
  ],
  more: [
    "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
    "M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
    "M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  ],
  external: [
    "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
    "M15 3h6v6",
    "M10 14 21 3",
  ],
  calendar: ["M3 4h18v18H3z", "M16 2v4M8 2v4M3 10h18"],
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  bar: ["M18 20V10", "M12 20V4", "M6 20v-6"],
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const USER = {
  name: "Arjun Mehta",
  phone: "+977 98-4523-1890",
  rating: 4.8,
  reviews: 26,
  verified: true,
  avatar: null,
  initials: "AM",
  memberSince: "2024",
  location: "Kathmandu",
};

const STATS = {
  totalListings: 12,
  activeListings: 8,
  totalViews: "3,291",
  contactClicks: 184,
  profileCompletion: 78,
};

const LISTINGS = [
  {
    id: 1,
    title: "iPhone 14 Pro — 256GB Deep Purple",
    price: 145000,
    status: "active",
    views: 342,
    contacts: 28,
    postedAt: "3 days ago",
    boosted: true,
    lowViews: false,
    category: "Electronics",
    image: "📱",
  },
  {
    id: 2,
    title: "Honda CB 350 — 2022 Model ABS",
    price: 520000,
    status: "active",
    views: 210,
    contacts: 15,
    postedAt: "1 week ago",
    boosted: false,
    lowViews: true,
    category: "Vehicles",
    image: "🏍️",
  },
  {
    id: 3,
    title: "MacBook Air M2 — Space Gray 8GB",
    price: 189000,
    status: "active",
    views: 89,
    contacts: 6,
    postedAt: "2 weeks ago",
    boosted: false,
    lowViews: false,
    category: "Electronics",
    image: "💻",
  },
  {
    id: 4,
    title: "Vintage Sofa Set — 5 Seater Teak",
    price: 45000,
    status: "inactive",
    views: 34,
    contacts: 2,
    postedAt: "1 month ago",
    boosted: false,
    lowViews: false,
    category: "Furniture",
    image: "🛋️",
  },
  {
    id: 5,
    title: "Sony A7III Camera Body Only",
    price: 280000,
    status: "active",
    views: 178,
    contacts: 21,
    postedAt: "5 days ago",
    boosted: true,
    lowViews: false,
    category: "Electronics",
    image: "📷",
  },
];

const WEEK_DATA = [
  { day: "Mon", views: 35, contacts: 4 },
  { day: "Tue", views: 52, contacts: 7 },
  { day: "Wed", views: 41, contacts: 5 },
  { day: "Thu", views: 67, contacts: 9 },
  { day: "Fri", views: 58, contacts: 8 },
  { day: "Sat", views: 83, contacts: 12 },
  { day: "Sun", views: 71, contacts: 10 },
];

const REVIEWS = [
  {
    rating: 5,
    text: "Excellent service, very professional and on time. Would definitely hire again.",
    from: "Sunita Shrestha",
    ago: "2 days ago",
    initials: "SS",
    color: "#E8F5E9",
  },
  {
    rating: 4,
    text: "Good service, pricing was fair. Communication could have been a bit better but overall satisfied.",
    from: "Binod Karki",
    ago: "1 week ago",
    initials: "BK",
    color: "#E3F2FD",
  },
  {
    rating: 5,
    text: "Best in Kathmandu! Fixed everything in one day. Highly recommended.",
    from: "Pratima Maharjan",
    ago: "2 weeks ago",
    initials: "PM",
    color: "#FFF3E0",
  },
];

const BOOST_PLANS = [
  {
    id: "basic",
    name: "Starter",
    price: 299,
    duration: "3 days",
    views: "500+",
    gradient: "linear-gradient(135deg, #667EEA, #764BA2)",
  },
  {
    id: "pro",
    name: "Pro Boost",
    price: 599,
    duration: "7 days",
    views: "1,500+",
    gradient: "linear-gradient(135deg, #F093FB, #F5576C)",
    popular: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: 999,
    duration: "15 days",
    views: "5,000+",
    gradient: "linear-gradient(135deg, #4ECDC4, #44CF6C)",
  },
];

// ─── Animated Counter ─────────────────────────────────────────────────────────
function Counter({ value, prefix = "", suffix = "" }) {
  const [count, setCount] = useState(0);
  const num =
    typeof value === "string" ? parseInt(value.replace(/,/g, "")) : value;
  useEffect(() => {
    if (isNaN(num)) return;
    let start = 0;
    const end = num;
    const duration = 1000;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [num]);
  if (isNaN(num))
    return (
      <>
        {prefix}
        {value}
        {suffix}
      </>
    );
  return (
    <>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </>
  );
}

// ─── Sparkline ────────────────────────────────────────────────────────────────
function Sparkline({ data, color = "#10B981", height = 40 }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 120;
  const h = height;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");
  const area = `M0,${h} ${data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ")} ${w},${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height }}>
      <defs>
        <linearGradient
          id={`sg-${color.replace("#", "")}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#sg-${color.replace("#", "")})`} />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Bar Chart ────────────────────────────────────────────────────────────────
function BarChart({ data }) {
  const max = Math.max(...data.map((d) => d.views));
  const [hovered, setHovered] = useState(null);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 8,
        height: 120,
        padding: "0 4px",
      }}
    >
      {data.map((d, i) => {
        const pct = (d.views / max) * 100;
        const isHov = hovered === i;
        return (
          <div
            key={i}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            {isHov && (
              <div
                style={{
                  background: "#0A0A0A",
                  color: "#fff",
                  borderRadius: 6,
                  padding: "3px 8px",
                  fontSize: 11,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  fontFamily: "DM Mono, monospace",
                }}
              >
                {d.views} views
              </div>
            )}
            <div
              style={{
                width: "100%",
                height: `${pct}%`,
                minHeight: 4,
                borderRadius: "6px 6px 0 0",
                background: isHov
                  ? "linear-gradient(180deg, #6366F1, #4F46E5)"
                  : "linear-gradient(180deg, #A5B4FC, #818CF8)",
                transition: "all 0.2s ease",
                cursor: "default",
              }}
            />
            <span
              style={{
                fontSize: 10,
                color: "#94A3B8",
                fontWeight: 500,
                fontFamily: "DM Mono, monospace",
              }}
            >
              {d.day}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  suffix = "",
  prefix = "",
  sub,
  trend,
  trendPositive = true,
  sparkData,
  accent,
}) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        padding: "20px 22px",
        border: "1px solid #F1F5F9",
        position: "relative",
        overflow: "hidden",
        transition: "box-shadow 0.2s, transform 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.09)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "none";
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 80,
          height: 80,
          background: accent + "18",
          borderRadius: "0 20px 0 100%",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: "#94A3B8",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontFamily: "DM Mono, monospace",
          }}
        >
          {label}
        </span>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 4,
            margin: "4px 0",
          }}
        >
          <span
            style={{
              fontSize: 30,
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "-1px",
              fontFamily: '"Syne", sans-serif',
            }}
          >
            {prefix}
            <Counter value={value} />
            {suffix}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {sub && <span style={{ fontSize: 12, color: "#94A3B8" }}>{sub}</span>}
          {trend && (
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: trendPositive ? "#10B981" : "#EF4444",
                background: trendPositive ? "#ECFDF5" : "#FEF2F2",
                padding: "2px 8px",
                borderRadius: 20,
                fontFamily: "DM Mono, monospace",
              }}
            >
              {trendPositive ? "↑" : "↓"} {trend}
            </span>
          )}
        </div>
        {sparkData && (
          <div style={{ marginTop: 8 }}>
            <Sparkline data={sparkData} color={accent} height={36} />
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Listing Card ─────────────────────────────────────────────────────────────
function ListingRow({ listing, onBoost, onDelete }) {
  const [confirm, setConfirm] = useState(false);
  const [active, setActive] = useState(listing.status === "active");
  const [menu, setMenu] = useState(false);
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        border: `1px solid ${active ? "#F1F5F9" : "#E2E8F0"}`,
        overflow: "hidden",
        opacity: active ? 1 : 0.65,
        transition: "all 0.2s",
      }}
    >
      <div style={{ display: "flex", alignItems: "stretch", gap: 0 }}>
        {/* Image placeholder */}
        <div
          style={{
            width: 88,
            flexShrink: 0,
            background: "linear-gradient(135deg, #F8FAFF, #EEF2FF)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 32,
            borderRight: "1px solid #F1F5F9",
          }}
        >
          {listing.image}
        </div>
        {/* Content */}
        <div
          style={{
            flex: 1,
            padding: "14px 16px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 2,
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: active ? "#10B981" : "#94A3B8",
                    flexShrink: 0,
                  }}
                />
                {listing.boosted && active && (
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      background: "linear-gradient(135deg, #F59E0B, #EF4444)",
                      color: "#fff",
                      padding: "1px 8px",
                      borderRadius: 20,
                      display: "flex",
                      alignItems: "center",
                      gap: 3,
                    }}
                  >
                    ⚡ BOOSTED
                  </span>
                )}
                <span
                  style={{
                    fontSize: 10,
                    color: "#94A3B8",
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {listing.category}
                </span>
              </div>
              <h3
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#0F172A",
                  margin: 0,
                  fontFamily: '"Syne", sans-serif',
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: 280,
                }}
              >
                {listing.title}
              </h3>
              <p
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: "#4F46E5",
                  margin: "2px 0 0",
                  fontFamily: '"Syne", sans-serif',
                  letterSpacing: "-0.5px",
                }}
              >
                ₹ {listing.price.toLocaleString()}
              </p>
            </div>
            <div style={{ position: "relative", flexShrink: 0 }}>
              <button
                onClick={() => setMenu(!menu)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 8,
                  border: "none",
                  background: menu ? "#F1F5F9" : "transparent",
                  cursor: "pointer",
                  color: "#64748B",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Icon d={icons.more} size={15} />
              </button>
              {menu && (
                <>
                  <div
                    style={{ position: "fixed", inset: 0, zIndex: 40 }}
                    onClick={() => setMenu(false)}
                  />
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: "100%",
                      marginTop: 4,
                      width: 160,
                      background: "#fff",
                      borderRadius: 12,
                      boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                      border: "1px solid #F1F5F9",
                      padding: "6px 0",
                      zIndex: 50,
                    }}
                  >
                    {[
                      ["Edit", icons.edit],
                      ["Share", icons.share],
                      ["Duplicate", icons.copy],
                    ].map(([lbl, ic]) => (
                      <button
                        key={lbl}
                        onClick={() => setMenu(false)}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          padding: "8px 14px",
                          border: "none",
                          background: "none",
                          cursor: "pointer",
                          fontSize: 12,
                          color: "#374151",
                          textAlign: "left",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#F8FAFC")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "none")
                        }
                      >
                        <Icon d={ic} size={13} />
                        {lbl}
                      </button>
                    ))}
                    <div
                      style={{
                        height: 1,
                        background: "#F1F5F9",
                        margin: "4px 0",
                      }}
                    />
                    <button
                      onClick={() => {
                        setMenu(false);
                        setConfirm(true);
                      }}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "8px 14px",
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        fontSize: 12,
                        color: "#EF4444",
                        textAlign: "left",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#FEF2F2")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "none")
                      }
                    >
                      <Icon d={icons.trash} size={13} />
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
          {/* Stats */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {[
              {
                icon: icons.eye,
                val: `${listing.views} views`,
                color: "#6366F1",
              },
              {
                icon: icons.phone,
                val: `${listing.contacts} contacts`,
                color: "#10B981",
              },
              { icon: icons.calendar, val: listing.postedAt, color: "#94A3B8" },
            ].map(({ icon, val, color }) => (
              <span
                key={val}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 11,
                  color: "#64748B",
                }}
              >
                <Icon d={icon} size={11} stroke={color} />
                {val}
              </span>
            ))}
          </div>
          {/* Low views prompt */}
          {listing.lowViews && active && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "linear-gradient(135deg, #FFFBEB, #FEF3C7)",
                border: "1px solid #FDE68A",
                borderRadius: 10,
                padding: "7px 12px",
              }}
            >
              <span style={{ fontSize: 11, color: "#92400E", fontWeight: 600 }}>
                ⚠️ Views are lower than usual
              </span>
              <button
                onClick={() => onBoost(listing)}
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#fff",
                  background: "linear-gradient(135deg, #F59E0B, #EF4444)",
                  border: "none",
                  borderRadius: 8,
                  padding: "4px 12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                ⚡ Boost Now
              </button>
            </div>
          )}
        </div>
        {/* Toggle strip */}
        <div
          style={{
            width: 44,
            flexShrink: 0,
            borderLeft: "1px solid #F1F5F9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <button
            onClick={() => setActive(!active)}
            title={active ? "Deactivate" : "Activate"}
            style={{
              width: 28,
              height: 16,
              borderRadius: 8,
              background: active ? "#4F46E5" : "#E2E8F0",
              border: "none",
              cursor: "pointer",
              position: "relative",
              transition: "background 0.2s",
              padding: 0,
            }}
          >
            <span
              style={{
                position: "absolute",
                top: 2,
                left: active ? 14 : 2,
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#fff",
                transition: "left 0.2s",
                boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
              }}
            />
          </button>
        </div>
      </div>
      {/* Delete confirm */}
      {confirm && (
        <div
          style={{
            borderTop: "1px solid #FEE2E2",
            background: "#FFF5F5",
            padding: "10px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontSize: 12, color: "#991B1B", fontWeight: 600 }}>
            Delete this listing permanently?
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => setConfirm(false)}
              style={{
                fontSize: 12,
                padding: "5px 12px",
                border: "1px solid #E2E8F0",
                borderRadius: 8,
                background: "#fff",
                cursor: "pointer",
                color: "#374151",
              }}
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onDelete(listing.id);
                setConfirm(false);
              }}
              style={{
                fontSize: 12,
                padding: "5px 12px",
                border: "none",
                borderRadius: 8,
                background: "#EF4444",
                color: "#fff",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(15,23,42,0.6)",
          backdropFilter: "blur(4px)",
        }}
        onClick={onClose}
      />
      <div
        style={{
          position: "relative",
          background: "#fff",
          borderRadius: 24,
          padding: "28px 24px",
          width: "100%",
          maxWidth: 440,
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            width: 32,
            height: 32,
            borderRadius: 8,
            border: "1px solid #E2E8F0",
            background: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#94A3B8",
          }}
        >
          <Icon d={icons.x} size={14} />
        </button>
        {children}
      </div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const [listings, setListings] = useState(LISTINGS);
  const [activeTab, setActiveTab] = useState("listings");
  const [boostModal, setBoostModal] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [greeting, setGreeting] = useState("Good morning");

  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(
      h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening",
    );
  }, []);

  const handleDelete = (id) => setListings((l) => l.filter((x) => x.id !== id));
  const filtered = listings
    .filter((l) =>
      statusFilter === "all"
        ? true
        : statusFilter === "boosted"
          ? l.boosted
          : l.status === statusFilter,
    )
    .filter((l) =>
      searchQuery
        ? l.title.toLowerCase().includes(searchQuery.toLowerCase())
        : true,
    );

  const tabs = [
    {
      id: "listings",
      label: "My Listings",
      icon: icons.package,
      count: listings.length,
    },
    { id: "analytics", label: "Analytics", icon: icons.activity },
    { id: "reviews", label: "Reviews", icon: icons.msg, count: 3 },
    { id: "saved", label: "Saved", icon: icons.bookmark },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; background: #F8FAFF; font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 2px; }
        .tab-pill:hover { background: #F1F5F9 !important; }
        .stat-hover:hover { box-shadow: 0 12px 32px rgba(99,102,241,0.12) !important; transform: translateY(-2px) !important; }
        input:focus { outline: none !important; }
        select:focus { outline: none !important; }
        button:focus { outline: none !important; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
        .animate-in { animation: slideUp 0.4s ease both; }
        .live-dot { animation: pulse 2s ease infinite; }
      `}</style>

      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "20px 16px 40px",
          minHeight: "100vh",
        }}
      >
        {/* ── Hero Header ── */}
        <div
          className="animate-in"
          style={{
            background:
              "linear-gradient(135deg, #0F172A 0%, #1E1B4B 50%, #1E3A5F 100%)",
            borderRadius: 28,
            padding: "28px 28px 0",
            marginBottom: 20,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative circles */}
          <div
            style={{
              position: "absolute",
              top: -40,
              right: -40,
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: "rgba(99,102,241,0.15)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: -60,
              left: "30%",
              width: 180,
              height: 180,
              borderRadius: "50%",
              background: "rgba(16,185,129,0.08)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 80,
              right: "25%",
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#818CF8",
              opacity: 0.6,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 40,
              right: "40%",
              width: 3,
              height: 3,
              borderRadius: "50%",
              background: "#34D399",
              opacity: 0.8,
              pointerEvents: "none",
            }}
          />

          {/* Top row */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              marginBottom: 24,
              position: "relative",
            }}
          >
            <div>
              <p
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontSize: 12,
                  margin: "0 0 4px",
                  fontFamily: "DM Mono, monospace",
                }}
              >
                {greeting} ✦
              </p>
              <h1
                style={{
                  color: "#fff",
                  fontSize: 26,
                  fontWeight: 800,
                  margin: 0,
                  fontFamily: '"Syne", sans-serif',
                  letterSpacing: "-0.5px",
                }}
              >
                {USER.name}
              </h1>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {[icons.bell, icons.settings].map((ic, i) => (
                <button
                  key={i}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    cursor: "pointer",
                    color: "rgba(255,255,255,0.7)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      "rgba(255,255,255,0.16)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background =
                      "rgba(255,255,255,0.08)")
                  }
                >
                  <Icon d={ic} size={15} stroke="currentColor" />
                  {i === 0 && (
                    <span
                      style={{
                        position: "absolute",
                        top: -2,
                        right: -2,
                        width: 14,
                        height: 14,
                        background: "#EF4444",
                        borderRadius: "50%",
                        border: "2px solid #0F172A",
                        fontSize: 8,
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                      }}
                    >
                      3
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Profile row */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 16,
              position: "relative",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {/* Avatar */}
              <div style={{ position: "relative", flexShrink: 0 }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 20,
                    background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                    fontWeight: 800,
                    color: "#fff",
                    fontFamily: '"Syne", sans-serif',
                    border: "2px solid rgba(255,255,255,0.15)",
                  }}
                >
                  {USER.initials}
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: -3,
                    right: -3,
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #10B981, #34D399)",
                    border: "2px solid #0F172A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon
                    d={icons.check}
                    size={10}
                    stroke="#fff"
                    strokeWidth={3}
                  />
                </div>
              </div>
              <div>
                <div style={{ display: "flex", gap: 3, marginBottom: 5 }}>
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: 13,
                        color:
                          i < Math.floor(USER.rating)
                            ? "#FCD34D"
                            : "rgba(255,255,255,0.2)",
                      }}
                    >
                      ★
                    </span>
                  ))}
                  <span
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.4)",
                      marginLeft: 4,
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {USER.rating} · {USER.reviews} reviews
                  </span>
                </div>
                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px" }}
                >
                  {[
                    ["📱", USER.phone],
                    ["📍", USER.location],
                    ["📅", `Since ${USER.memberSince}`],
                  ].map(([em, txt]) => (
                    <span
                      key={txt}
                      style={{
                        fontSize: 11,
                        color: "rgba(255,255,255,0.45)",
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      {em} {txt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <button
              style={{
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
                border: "none",
                borderRadius: 14,
                padding: "10px 20px",
                color: "#fff",
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
                fontFamily: '"DM Sans", sans-serif',
                boxShadow: "0 8px 20px rgba(99,102,241,0.4)",
                transition: "transform 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 24px rgba(99,102,241,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(99,102,241,0.4)";
              }}
            >
              <Icon d={icons.plus} size={15} />
              New Listing
            </button>
          </div>

          {/* Profile completion bar */}
          <div
            style={{
              margin: "20px -28px 0",
              padding: "14px 28px",
              borderTop: "1px solid rgba(255,255,255,0.07)",
              background: "rgba(0,0,0,0.2)",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.5)",
                    fontWeight: 600,
                  }}
                >
                  Profile Completion
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#A5B4FC",
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {STATS.profileCompletion}%
                </span>
              </div>
              <div
                style={{
                  height: 4,
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${STATS.profileCompletion}%`,
                    background: "linear-gradient(90deg, #6366F1, #34D399)",
                    borderRadius: 2,
                    transition: "width 1s ease",
                  }}
                />
              </div>
            </div>
            <button
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#A5B4FC",
                background: "none",
                border: "none",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Complete →
            </button>
          </div>
        </div>

        {/* ── Stats Grid ── */}
        <div
          className="animate-in"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 12,
            marginBottom: 16,
            animationDelay: "0.05s",
          }}
        >
          <StatCard
            label="Total Listings"
            value={STATS.totalListings}
            sub={`${STATS.activeListings} active`}
            sparkData={[8, 9, 10, 10, 11, 11, 12]}
            accent="#6366F1"
          />
          <StatCard
            label="Total Views"
            value={STATS.totalViews}
            trend="+12%"
            sparkData={[280, 310, 290, 340, 380, 360, 410]}
            accent="#10B981"
          />
          <StatCard
            label="Contact Clicks"
            value={STATS.contactClicks}
            trend="+8%"
            sub="This month"
            sparkData={[14, 17, 15, 20, 21, 18, 24]}
            accent="#F59E0B"
          />
          <StatCard
            label="Avg. Rating"
            value={USER.rating}
            suffix=""
            sub={`${USER.reviews} reviews`}
            sparkData={[4.6, 4.7, 4.6, 4.8, 4.8, 4.7, 4.8]}
            accent="#8B5CF6"
          />
        </div>

        {/* ── Quick Actions + Chart Row ── */}
        <div
          className="animate-in"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: 12,
            marginBottom: 16,
            animationDelay: "0.1s",
          }}
        >
          {/* Quick Actions */}
          <div
            style={{
              background: "#fff",
              borderRadius: 20,
              padding: "18px 16px",
              border: "1px solid #F1F5F9",
            }}
          >
            <h3
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#94A3B8",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                margin: "0 0 14px",
                fontFamily: "DM Mono, monospace",
              }}
            >
              Quick Actions
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 8,
              }}
            >
              {[
                {
                  icon: icons.plus,
                  label: "New Listing",
                  bg: "linear-gradient(135deg, #EEF2FF, #E0E7FF)",
                  color: "#4F46E5",
                },
                {
                  icon: icons.zap,
                  label: "Boost Ad",
                  bg: "linear-gradient(135deg, #FFF7ED, #FEF3C7)",
                  color: "#F59E0B",
                },
                {
                  icon: icons.share,
                  label: "Share",
                  bg: "linear-gradient(135deg, #F0FDF4, #DCFCE7)",
                  color: "#10B981",
                },
                {
                  icon: icons.bell,
                  label: "Alerts ×3",
                  bg: "linear-gradient(135deg, #FDF4FF, #FAE8FF)",
                  color: "#9333EA",
                },
              ].map(({ icon, label, bg, color }) => (
                <button
                  key={label}
                  style={{
                    padding: "12px 8px",
                    borderRadius: 14,
                    border: "none",
                    background: bg,
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                    transition: "transform 0.15s, box-shadow 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.03)";
                    e.currentTarget.style.boxShadow = `0 4px 16px ${color}30`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      background: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: `0 2px 8px ${color}25`,
                    }}
                  >
                    <Icon d={icon} size={16} stroke={color} />
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: "#374151",
                      textAlign: "center",
                      lineHeight: 1.2,
                    }}
                  >
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Weekly Chart */}
          <div
            style={{
              background: "#fff",
              borderRadius: 20,
              padding: "18px 20px",
              border: "1px solid #F1F5F9",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#0F172A",
                    margin: "0 0 2px",
                    fontFamily: '"Syne", sans-serif',
                  }}
                >
                  Weekly Performance
                </h3>
                <p
                  style={{
                    fontSize: 11,
                    color: "#94A3B8",
                    margin: 0,
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  Views & contacts, last 7 days
                </p>
              </div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#10B981",
                  background: "#ECFDF5",
                  padding: "3px 10px",
                  borderRadius: 20,
                  fontFamily: "DM Mono, monospace",
                }}
              >
                ↑ +24%
              </span>
            </div>
            <BarChart data={WEEK_DATA} />
          </div>
        </div>

        {/* ── Tabs ── */}
        <div
          className="animate-in"
          style={{
            display: "flex",
            gap: 4,
            background: "#fff",
            borderRadius: 16,
            padding: 4,
            border: "1px solid #F1F5F9",
            marginBottom: 14,
            overflowX: "auto",
            animationDelay: "0.15s",
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="tab-pill"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "8px 16px",
                borderRadius: 12,
                border: "none",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                transition: "all 0.15s",
                fontFamily: '"DM Sans", sans-serif',
                background:
                  activeTab === tab.id
                    ? "linear-gradient(135deg, #4F46E5, #7C3AED)"
                    : "transparent",
                color: activeTab === tab.id ? "#fff" : "#64748B",
              }}
            >
              <Icon d={tab.icon} size={13} stroke="currentColor" />
              {tab.label}
              {tab.count !== undefined && (
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "1px 6px",
                    borderRadius: 10,
                    background:
                      activeTab === tab.id
                        ? "rgba(255,255,255,0.25)"
                        : "#F1F5F9",
                    color: activeTab === tab.id ? "#fff" : "#64748B",
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Listings Tab ── */}
        {activeTab === "listings" && (
          <div className="animate-in">
            {/* Toolbar */}
            <div
              style={{
                display: "flex",
                gap: 10,
                marginBottom: 12,
                flexWrap: "wrap",
              }}
            >
              <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
                <div
                  style={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                  }}
                >
                  <Icon d={icons.search} size={14} stroke="#94A3B8" />
                </div>
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search listings..."
                  style={{
                    width: "100%",
                    paddingLeft: 36,
                    paddingRight: 36,
                    height: 38,
                    border: "1px solid #E2E8F0",
                    borderRadius: 12,
                    fontSize: 13,
                    background: "#fff",
                    color: "#374151",
                    transition: "border-color 0.15s",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#6366F1")}
                  onBlur={(e) => (e.target.style.borderColor = "#E2E8F0")}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    style={{
                      position: "absolute",
                      right: 10,
                      top: "50%",
                      transform: "translateY(-50%)",
                      border: "none",
                      background: "none",
                      cursor: "pointer",
                      color: "#94A3B8",
                      display: "flex",
                      padding: 2,
                    }}
                  >
                    <Icon d={icons.x} size={13} />
                  </button>
                )}
              </div>
              {["all", "active", "inactive", "boosted"].map((f) => (
                <button
                  key={f}
                  onClick={() => setStatusFilter(f)}
                  style={{
                    padding: "0 14px",
                    height: 38,
                    borderRadius: 12,
                    border: `1px solid ${statusFilter === f ? "#6366F1" : "#E2E8F0"}`,
                    background: statusFilter === f ? "#EEF2FF" : "#fff",
                    color: statusFilter === f ? "#4F46E5" : "#64748B",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.15s",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            <p
              style={{
                fontSize: 12,
                color: "#94A3B8",
                marginBottom: 10,
                fontFamily: "DM Mono, monospace",
              }}
            >
              {filtered.length} listing{filtered.length !== 1 ? "s" : ""}
              {statusFilter !== "all" ? ` · ${statusFilter}` : ""}
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filtered.length > 0 ? (
                filtered.map((l, i) => (
                  <div
                    key={l.id}
                    className="animate-in"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <ListingRow
                      listing={l}
                      onBoost={setBoostModal}
                      onDelete={handleDelete}
                    />
                  </div>
                ))
              ) : (
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 20,
                    border: "1px solid #F1F5F9",
                    padding: "48px 24px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 40, marginBottom: 12 }}>📦</div>
                  <h3
                    style={{
                      fontSize: 17,
                      fontWeight: 700,
                      color: "#0F172A",
                      margin: "0 0 6px",
                      fontFamily: '"Syne", sans-serif',
                    }}
                  >
                    No listings found
                  </h3>
                  <p
                    style={{
                      fontSize: 13,
                      color: "#94A3B8",
                      margin: "0 0 20px",
                    }}
                  >
                    Try adjusting your filters
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setStatusFilter("all");
                    }}
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#4F46E5",
                      background: "#EEF2FF",
                      border: "none",
                      borderRadius: 10,
                      padding: "8px 18px",
                      cursor: "pointer",
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Analytics Tab ── */}
        {activeTab === "analytics" && (
          <div
            className="animate-in"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            {/* Metric trio */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 12,
              }}
            >
              {[
                {
                  label: "This Week",
                  val: "847",
                  sub: "Total impressions",
                  badge: "+18%",
                  good: true,
                },
                {
                  label: "Click-Through",
                  val: "3.2%",
                  sub: "Conversion rate",
                  badge: "+5%",
                  good: true,
                },
                {
                  label: "Response Time",
                  val: "2.4h",
                  sub: "Avg reply time",
                  badge: "Avg",
                  good: null,
                },
              ].map(({ label, val, sub, badge, good }) => (
                <div
                  key={label}
                  style={{
                    background: "#fff",
                    borderRadius: 18,
                    padding: "18px 20px",
                    border: "1px solid #F1F5F9",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 12,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#94A3B8",
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {label}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color:
                          good === true
                            ? "#10B981"
                            : good === false
                              ? "#EF4444"
                              : "#F59E0B",
                        background:
                          good === true
                            ? "#ECFDF5"
                            : good === false
                              ? "#FEF2F2"
                              : "#FFFBEB",
                        padding: "2px 8px",
                        borderRadius: 20,
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {badge}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      color: "#0F172A",
                      margin: "0 0 2px",
                      fontFamily: '"Syne", sans-serif',
                      letterSpacing: "-1px",
                    }}
                  >
                    {val}
                  </p>
                  <p style={{ fontSize: 11, color: "#94A3B8", margin: 0 }}>
                    {sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: "20px 24px",
                border: "1px solid #F1F5F9",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 20,
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: "#0F172A",
                      margin: "0 0 2px",
                      fontFamily: '"Syne", sans-serif',
                    }}
                  >
                    Views Over Time
                  </h3>
                  <p
                    style={{
                      fontSize: 11,
                      color: "#94A3B8",
                      margin: 0,
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    Last 7 days
                  </p>
                </div>
              </div>
              <BarChart data={WEEK_DATA} />
            </div>

            {/* Top listings */}
            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: "20px 24px",
                border: "1px solid #F1F5F9",
              }}
            >
              <h3
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#0F172A",
                  margin: "0 0 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: '"Syne", sans-serif',
                }}
              >
                <Icon d={icons.award} size={14} stroke="#F59E0B" /> Top
                Performing
              </h3>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {listings.slice(0, 3).map((l, i) => (
                  <div
                    key={l.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "10px 12px",
                      borderRadius: 12,
                      background: "#F8FAFF",
                      border: "1px solid #F1F5F9",
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 12,
                        fontWeight: 800,
                        fontFamily: "DM Mono, monospace",
                        background: [
                          "linear-gradient(135deg,#FEF3C7,#FDE68A)",
                          "linear-gradient(135deg,#F1F5F9,#E2E8F0)",
                          "linear-gradient(135deg,#FFF7ED,#FED7AA)",
                        ][i],
                        color: ["#92400E", "#374151", "#9A3412"][i],
                      }}
                    >
                      {i + 1}
                    </span>
                    <span style={{ fontSize: 24 }}>{l.image}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: "#0F172A",
                          margin: 0,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {l.title}
                      </p>
                      <p
                        style={{
                          fontSize: 11,
                          color: "#94A3B8",
                          margin: 0,
                          fontFamily: "DM Mono, monospace",
                        }}
                      >
                        {l.views} views · {l.contacts} contacts
                      </p>
                    </div>
                    <Icon d={icons.arrowUp} size={14} stroke="#10B981" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Reviews Tab ── */}
        {activeTab === "reviews" && (
          <div
            className="animate-in"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            {/* Summary */}
            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: "20px 24px",
                border: "1px solid #F1F5F9",
                display: "flex",
                gap: 24,
                alignItems: "center",
              }}
            >
              <div style={{ textAlign: "center", flexShrink: 0 }}>
                <p
                  style={{
                    fontSize: 48,
                    fontWeight: 800,
                    color: "#0F172A",
                    margin: "0 0 4px",
                    fontFamily: '"Syne", sans-serif',
                    letterSpacing: "-2px",
                  }}
                >
                  {USER.rating}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 2,
                    justifyContent: "center",
                    marginBottom: 4,
                  }}
                >
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: 14,
                        color:
                          i < Math.floor(USER.rating) ? "#FCD34D" : "#E2E8F0",
                      }}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p
                  style={{
                    fontSize: 11,
                    color: "#94A3B8",
                    margin: 0,
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {USER.reviews} reviews
                </p>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                {[5, 4, 3, 2, 1].map((star) => {
                  const counts = { 5: 15, 4: 8, 3: 2, 2: 1, 1: 0 };
                  const pct = (counts[star] / 26) * 100;
                  return (
                    <div
                      key={star}
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                      <span
                        style={{
                          fontSize: 11,
                          color: "#94A3B8",
                          width: 12,
                          textAlign: "right",
                          fontFamily: "DM Mono, monospace",
                        }}
                      >
                        {star}
                      </span>
                      <span style={{ fontSize: 11, color: "#FCD34D" }}>★</span>
                      <div
                        style={{
                          flex: 1,
                          height: 6,
                          background: "#F1F5F9",
                          borderRadius: 3,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${pct}%`,
                            background:
                              "linear-gradient(90deg, #FCD34D, #FBBF24)",
                            borderRadius: 3,
                            transition: "width 0.8s ease",
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          color: "#94A3B8",
                          width: 16,
                          fontFamily: "DM Mono, monospace",
                        }}
                      >
                        {counts[star]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            {REVIEWS.map((r, i) => (
              <div
                key={i}
                style={{
                  background: "#fff",
                  borderRadius: 18,
                  padding: "18px 20px",
                  border: "1px solid #F1F5F9",
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 14,
                    background: r.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 800,
                    color: "#374151",
                    flexShrink: 0,
                    fontFamily: '"Syne", sans-serif',
                  }}
                >
                  {r.initials}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 4,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#0F172A",
                        fontFamily: '"Syne", sans-serif',
                      }}
                    >
                      {r.from}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        color: "#94A3B8",
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {r.ago}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 2, marginBottom: 8 }}>
                    {[...Array(5)].map((_, j) => (
                      <span
                        key={j}
                        style={{
                          fontSize: 12,
                          color: j < r.rating ? "#FCD34D" : "#E2E8F0",
                        }}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <p
                    style={{
                      fontSize: 13,
                      color: "#374151",
                      margin: 0,
                      lineHeight: 1.6,
                    }}
                  >
                    {r.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Saved Tab ── */}
        {activeTab === "saved" && (
          <div
            className="animate-in"
            style={{
              background: "#fff",
              borderRadius: 18,
              border: "1px solid #F1F5F9",
              padding: "48px 24px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 20,
                background: "linear-gradient(135deg, #FDF2F8, #FCE7F3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                fontSize: 28,
              }}
            >
              💝
            </div>
            <h3
              style={{
                fontSize: 17,
                fontWeight: 700,
                color: "#0F172A",
                margin: "0 0 6px",
                fontFamily: '"Syne", sans-serif',
              }}
            >
              No saved listings yet
            </h3>
            <p style={{ fontSize: 13, color: "#94A3B8", margin: "0 0 20px" }}>
              Browse and save listings you love for easy access later.
            </p>
            <button
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#4F46E5",
                background: "#EEF2FF",
                border: "none",
                borderRadius: 12,
                padding: "10px 20px",
                cursor: "pointer",
              }}
            >
              Browse Listings →
            </button>
          </div>
        )}
      </div>

      {/* ── Boost Modal ── */}
      <Modal
        open={!!boostModal}
        onClose={() => {
          setBoostModal(null);
          setSelectedPlan(null);
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 18,
              background: "linear-gradient(135deg, #F59E0B, #EF4444)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px",
              fontSize: 24,
            }}
          >
            ⚡
          </div>
          <h3
            style={{
              fontSize: 19,
              fontWeight: 800,
              color: "#0F172A",
              margin: "0 0 4px",
              fontFamily: '"Syne", sans-serif',
            }}
          >
            Boost Your Listing
          </h3>
          <p style={{ fontSize: 12, color: "#94A3B8", margin: 0 }}>
            Get{" "}
            <strong style={{ color: "#0F172A" }}>
              "{boostModal?.title?.substring(0, 30)}..."
            </strong>{" "}
            seen by more buyers
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            marginBottom: 16,
          }}
        >
          {BOOST_PLANS.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              style={{
                position: "relative",
                border: `2px solid ${selectedPlan === plan.id ? "#4F46E5" : "#F1F5F9"}`,
                borderRadius: 16,
                padding: "14px 16px",
                cursor: "pointer",
                transition: "all 0.15s",
                background: selectedPlan === plan.id ? "#EEF2FF" : "#fff",
              }}
            >
              {plan.popular && (
                <span
                  style={{
                    position: "absolute",
                    top: -10,
                    left: 16,
                    fontSize: 9,
                    fontWeight: 700,
                    background: "linear-gradient(135deg,#F59E0B,#EF4444)",
                    color: "#fff",
                    padding: "3px 10px",
                    borderRadius: 20,
                    letterSpacing: "0.06em",
                  }}
                >
                  MOST POPULAR
                </span>
              )}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 14,
                      background: plan.gradient,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                    }}
                  >
                    ⚡
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#0F172A",
                        margin: 0,
                        fontFamily: '"Syne", sans-serif',
                      }}
                    >
                      {plan.name}
                    </p>
                    <p
                      style={{
                        fontSize: 11,
                        color: "#94A3B8",
                        margin: 0,
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {plan.duration} · {plan.views} views
                    </p>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p
                    style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: "#0F172A",
                      margin: 0,
                      fontFamily: '"Syne", sans-serif',
                      letterSpacing: "-0.5px",
                    }}
                  >
                    ₹ {plan.price}
                  </p>
                  <p
                    style={{
                      fontSize: 10,
                      color: "#94A3B8",
                      margin: 0,
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    one-time
                  </p>
                </div>
              </div>
              {selectedPlan === plan.id && (
                <div style={{ position: "absolute", top: 14, right: 14 }}>
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: "#4F46E5",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon
                      d={icons.check}
                      size={11}
                      stroke="#fff"
                      strokeWidth={3}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div
          style={{
            background: "#F8FAFF",
            borderRadius: 12,
            padding: "12px 14px",
            marginBottom: 16,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "6px 12px",
          }}
        >
          {[
            "Top of search results",
            "Featured badge",
            "Priority in category",
            "Social media share",
          ].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                color: "#374151",
              }}
            >
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: "#ECFDF5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon
                  d={icons.check}
                  size={9}
                  stroke="#10B981"
                  strokeWidth={3}
                />
              </div>
              {item}
            </div>
          ))}
        </div>

        <button
          disabled={!selectedPlan}
          onClick={() => {
            alert("Boost activated! (mock)");
            setBoostModal(null);
            setSelectedPlan(null);
          }}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: 14,
            border: "none",
            cursor: selectedPlan ? "pointer" : "default",
            fontWeight: 800,
            fontSize: 14,
            color: "#fff",
            background: selectedPlan
              ? "linear-gradient(135deg, #4F46E5, #7C3AED)"
              : "#E2E8F0",
            transition: "all 0.15s",
            fontFamily: '"Syne", sans-serif',
            opacity: selectedPlan ? 1 : 0.6,
            boxShadow: selectedPlan
              ? "0 8px 20px rgba(99,102,241,0.35)"
              : "none",
          }}
        >
          {selectedPlan
            ? `⚡ Activate · ₹ ${BOOST_PLANS.find((p) => p.id === selectedPlan)?.price}`
            : "Select a Plan"}
        </button>
      </Modal>
    </>
  );
}
