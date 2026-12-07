"use client";
import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { apiMethods } from "../../lib/api";
import { useAuth } from "../../hooks/useAuth";
import "./dashboard.css";

/* ══════════════ ICON HELPER ══════════════ */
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
  bookmark: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
  share: [
    "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",
    "M16 6l-4-4-4 4",
    "M12 2v13",
  ],
  search: ["M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0"],
  x: ["M18 6 6 18", "M6 6l12 12"],
  arrowUp: ["M7 17l9.2-9.2M17 17V7H7"],
  calendar: ["M3 4h18v18H3z", "M16 2v4M8 2v4", "M3 10h18"],
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  bar: ["M18 20V10", "M12 20V4", "M6 20v-6"],
  copy: [
    "M20 9H11a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2z",
    "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 0 2 2v1",
  ],
  more: [
    "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
    "M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
    "M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  ],
};

/* ══════════════ DATA ══════════════ */






const REVIEWS = [];

const WEEK_DATA = [
  { day: "Mon", views: 35, contacts: 4 },
  { day: "Tue", views: 52, contacts: 7 },
  { day: "Wed", views: 41, contacts: 5 },
  { day: "Thu", views: 67, contacts: 9 },
  { day: "Fri", views: 58, contacts: 8 },
  { day: "Sat", views: 83, contacts: 12 },
  { day: "Sun", views: 71, contacts: 10 },
];



const BOOST_PLANS = [
  {
    id: "basic",
    name: "Starter",
    price: 299,
    duration: "3 days",
    views: "500+",
    accent: "#1A4FD6",
    bg: "#EBF0FF",
  },
  {
    id: "pro",
    name: "Pro Boost",
    price: 599,
    duration: "7 days",
    views: "1,500+",
    accent: "#C94F0A",
    bg: "#FFF2EB",
    popular: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: 999,
    duration: "15 days",
    views: "5,000+",
    accent: "#5E2BAC",
    bg: "#F4EFFF",
  },
];

/* ══════════════ ANIMATED COUNTER ══════════════ */
function Counter({ value }) {
  const [count, setCount] = useState(0);
  const num =
    typeof value === "string" ? parseInt(value.replace(/,/g, "")) : value;
  useEffect(() => {
    if (isNaN(num)) return;
    let start = 0;
    const duration = 900;
    const inc = num / (duration / 16);
    const t = setInterval(() => {
      start += inc;
      if (start >= num) {
        setCount(num);
        clearInterval(t);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(t);
  }, [num]);
  if (isNaN(num)) return <>{value}</>;
  return <>{count.toLocaleString()}</>;
}

/* ══════════════ SPARKLINE ══════════════ */
function Sparkline({ data, color = "#1A4FD6", height = 40 }) {
  const max = Math.max(...data),
    min = Math.min(...data),
    range = max - min || 1;
  const w = 120,
    h = height;
  const pts = data
    .map(
      (v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`,
    )
    .join(" ");
  const area = `M0,${h} ${data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ")} ${w},${h} Z`;
  const id = `sg${color.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity=".22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ══════════════ BAR CHART ══════════════ */
function BarChart({ data }) {
  const max = Math.max(...data.map((d) => d.views));
  const [hov, setHov] = useState(null);
  return (
    <div className="bar-chart-container">
      {data.map((d, i) => {
        const pct = (d.views / max) * 100;
        const isH = hov === i;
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
            onMouseEnter={() => setHov(i)}
            onMouseLeave={() => setHov(null)}
          >
            {isH && (
              <div
                style={{
                  background: "var(--text-1)",
                  color: "var(--surface)",
                  borderRadius: 6,
                  padding: "3px 8px",
                  fontSize: 11,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  fontFamily: "var(--font-mono)",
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
                background: isH
                  ? "linear-gradient(180deg,#4A7AFF,#1A4FD6)"
                  : "linear-gradient(180deg,#A8BFFF,#6E97FF)",
                transition: "all .18s",
                cursor: "default",
              }}
            />
            <span
              style={{
                fontSize: 10,
                color: "var(--text-4)",
                fontWeight: 600,
                fontFamily: "var(--font-mono)",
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

/* ══════════════ STAT CARD ══════════════ */
function StatCard({
  label,
  value,
  suffix = "",
  prefix = "",
  sub,
  trend,
  trendPositive = true,
  sparkData,
  accent = "#1A4FD6",
}) {
  return (
    <div className="card stat-hover">
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 72,
          height: 72,
          background: accent + "14",
          borderRadius: "0 18px 0 100%",
          pointerEvents: "none",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <span
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: "var(--text-4)",
            letterSpacing: ".08em",
            textTransform: "uppercase",
            fontFamily: "var(--font-mono)",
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
              fontSize: 28,
              fontWeight: 900,
              color: "var(--text-1)",
              letterSpacing: "-1px",
              lineHeight: 1,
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
            gap: 8,
          }}
        >
          {sub && (
            <span
              style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600 }}
            >
              {sub}
            </span>
          )}
          {trend && (
            <span
              style={{
                fontSize: 11,
                fontWeight: 800,
                color: trendPositive ? "var(--success)" : "var(--danger)",
                background: trendPositive
                  ? "var(--success-light)"
                  : "var(--danger-light)",
                border: `1px solid ${trendPositive ? "var(--success-border)" : "var(--danger-border)"}`,
                padding: "2px 9px",
                borderRadius: 20,
                fontFamily: "var(--font-mono)",
                whiteSpace: "nowrap",
              }}
            >
              {trendPositive ? "↑" : "↓"} {trend}
            </span>
          )}
        </div>
        {sparkData && (
          <div style={{ marginTop: 8 }}>
            <Sparkline data={sparkData} color={accent} height={34} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════ LISTING ROW ══════════════ */
function ListingRow({ listing, onBoost, onDelete, onToggle }) {
  const [confirm, setConfirm] = useState(false);
  const [active, setActive] = useState(listing.status === "active");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    setActive(listing.status === "active");
  }, [listing.status]);

  return (
    <div className="listing-row" style={{ opacity: active ? 1 : 0.6 }}>
      <div style={{ display: "flex", alignItems: "stretch", width: "100%" }}>
        {/* Thumb */}
        <div className="listing-image-box">
          {listing.image && String(listing.image).startsWith("http") ? (
            <img
              src={listing.image}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 10 }}
            />
          ) : (
            listing.image
          )}
        </div>

        {/* Content */}
        <div className="listing-content">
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
                  marginBottom: 3,
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: active ? "var(--success)" : "var(--text-4)",
                    flexShrink: 0,
                  }}
                />
                {listing.boosted && active && (
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      background:
                        "linear-gradient(135deg,var(--orange),#E84949)",
                      color: "#fff",
                      padding: "2px 9px",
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
                    color: "var(--text-4)",
                    fontFamily: "var(--font-mono)",
                    fontWeight: 600,
                  }}
                >
                  {listing.category}
                </span>
              </div>
              <h3 className="listing-title">{listing.title}</h3>
              <p className="listing-price">
                ₹ {listing.price.toLocaleString()}
              </p>
            </div>

            {/* Menu */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <button
                onClick={() => setMenu(!menu)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 8,
                  border: "none",
                  background: menu ? "var(--surface-2)" : "transparent",
                  cursor: "pointer",
                  color: "var(--text-3)",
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
                      background: "var(--surface)",
                      borderRadius: var_r_lg,
                      boxShadow: "var(--shadow-lg)",
                      border: "1.5px solid var(--border)",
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
                          padding: "9px 14px",
                          border: "none",
                          background: "none",
                          cursor: "pointer",
                          fontSize: 13,
                          color: "var(--text-2)",
                          textAlign: "left",
                          fontFamily: "var(--font)",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background =
                            "var(--surface-2)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "none")
                        }
                      >
                        <Icon d={ic} size={13} stroke="var(--text-3)" /> {lbl}
                      </button>
                    ))}
                    <div
                      style={{
                        height: 1,
                        background: "var(--border)",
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
                        padding: "9px 14px",
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        fontSize: 13,
                        color: "var(--danger)",
                        textAlign: "left",
                        fontFamily: "var(--font)",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background =
                          "var(--danger-light)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "none")
                      }
                    >
                      <Icon d={icons.trash} size={13} stroke="var(--danger)" />{" "}
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Meta stats */}
          <div className="listing-stats">
            {[
              {
                icon: icons.eye,
                val: `${listing.views} views`,
                color: "var(--accent)",
              },
              {
                icon: icons.phone,
                val: `${listing.contacts} contacts`,
                color: "var(--success)",
              },
              {
                icon: icons.calendar,
                val: listing.postedAt,
                color: "var(--text-4)",
              },
            ].map(({ icon, val, color }) => (
              <span key={val} className="stat-item">
                <Icon d={icon} size={11} stroke={color} /> {val}
              </span>
            ))}
          </div>

          {/* Low-views prompt */}
          {listing.lowViews && active && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "var(--warning-light)",
                border: "1.5px solid var(--warning-border)",
                borderRadius: 10,
                padding: "8px 12px",
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  color: "var(--warning)",
                  fontWeight: 700,
                }}
              >
                ⚠️ Views are lower than usual
              </span>
              <button
                onClick={() => onBoost(listing)}
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: "#fff",
                  background: "linear-gradient(135deg,var(--orange),#E84949)",
                  border: "none",
                  borderRadius: 8,
                  padding: "5px 12px",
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

        {/* Toggle */}
        <div
          style={{
            width: 46,
            flexShrink: 0,
            borderLeft: "1.5px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <button
            onClick={() => {
              const next = !active;
              setActive(next);
              if (onToggle) onToggle(listing, next);
            }}
            title={active ? "Deactivate" : "Activate"}
            style={{
              width: 30,
              height: 17,
              borderRadius: 9,
              background: active ? "var(--accent)" : "var(--surface-3)",
              border: "none",
              cursor: "pointer",
              position: "relative",
              transition: "background .2s",
              padding: 0,
            }}
          >
            <span
              style={{
                position: "absolute",
                top: 2.5,
                left: active ? 15 : 2.5,
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#fff",
                transition: "left .2s",
                boxShadow: "0 1px 4px rgba(0,0,0,.25)",
              }}
            />
          </button>
        </div>
      </div>

      {/* Delete confirm */}
      {confirm && (
        <div
          style={{
            borderTop: "1.5px solid var(--danger-border)",
            background: "var(--danger-light)",
            padding: "10px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{ fontSize: 12, color: "var(--danger)", fontWeight: 700 }}
          >
            Delete this listing permanently?
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => setConfirm(false)}
              style={{
                fontSize: 12,
                padding: "6px 14px",
                border: "1.5px solid var(--border)",
                borderRadius: 8,
                background: "var(--surface)",
                cursor: "pointer",
                color: "var(--text-1)",
                fontFamily: "var(--font)",
                fontWeight: 700,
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
                padding: "6px 14px",
                border: "none",
                borderRadius: 8,
                background: "var(--danger)",
                color: "#fff",
                cursor: "pointer",
                fontWeight: 800,
                fontFamily: "var(--font)",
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

// css var helper (used in menu dropdown corner radius)
const var_r_lg = "var(--r-lg)";

/* ══════════════ MODAL ══════════════ */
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
          background: "rgba(0,0,0,.55)",
          backdropFilter: "blur(6px)",
        }}
        onClick={onClose}
      />
      <div
        style={{
          position: "relative",
          background: "var(--surface)",
          borderRadius: "var(--r-2xl)",
          padding: "28px 24px",
          width: "100%",
          maxWidth: 460,
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "var(--shadow-xl)",
          margin: "auto",
          border: "1.5px solid var(--border)",
          animation: "slideUp .28s cubic-bezier(.34,1.56,.64,1)",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            width: 34,
            height: 34,
            borderRadius: 9,
            border: "1.5px solid var(--border)",
            background: "var(--surface-2)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text-3)",
          }}
        >
          <Icon d={icons.x} size={14} />
        </button>
        {children}
      </div>
    </div>
  );
}

/* ══════════════ MAIN DASHBOARD ══════════════ */
const DASHBOARD_STATUS = {
  active: "active",
  sold: "sold",
  pending: "pending",
  draft: "inactive",
  expired: "inactive",
  rejected: "inactive",
  flagged: "inactive",
  deleted: "inactive",
};

function toDashboardListing(l) {
  return {
    id: l.id,
    title: l.title,
    price: l.price,
    status: DASHBOARD_STATUS[l.status] || "inactive",
    views: l.views || 0,
    contacts: l.contacts || 0,
    postedAt: l.postedAt,
    boosted: !!l.boosted,
    lowViews: (l.views || 0) < 50,
    category: l.categoryName || String(l.category || "").replace(/-/g, " "),
    image: l.images?.[0] || "📦",
  };
}

export default function Dashboard() {
  const router = useRouter();
  const { user: authUser, isAuthenticated, loading: authLoading } = useAuth();
  const [listings, setListings] = useState([]);
  const [listingsLoading, setListingsLoading] = useState(true);
  const [unreadNotifs, setUnreadNotifs] = useState(0);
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

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace("/login?next=/dashboard");
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (!isAuthenticated) return;
    let cancelled = false;
    apiMethods
      .getMyListings({ status: "all", limit: 100 })
      .then((res) => {
        if (!cancelled) {
          setListings(res.data.map(toDashboardListing));
          setListingsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setListingsLoading(false);
      });
    apiMethods
      .getNotifications()
      .then((data) => {
        if (!cancelled) setUnreadNotifs(data.unreadCount || 0);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  const USER = useMemo(() => {
    const name = authUser
      ? `${authUser.firstName || ""} ${authUser.lastName || ""}`.trim() ||
        authUser.username ||
        "User"
      : "User";
    const stats = authUser?.stats || {};
    return {
      name,
      phone: authUser?.phone || "",
      rating: stats.rating || 0,
      reviews: stats.reviewCount || 0,
      verified: (authUser?.badges || []).some((b) => b.type === "verified"),
      initials: name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      memberSince: authUser?.createdAt
        ? new Date(authUser.createdAt).getFullYear().toString()
        : "",
      location:
        authUser?.location?.city || authUser?.preferences?.city || "India",
    };
  }, [authUser]);

  const STATS_DATA = useMemo(
    () => ({
      totalListings: listings.length,
      activeListings: listings.filter((l) => l.status === "active").length,
      totalViews: listings
        .reduce((sum, l) => sum + (l.views || 0), 0)
        .toLocaleString("en-IN"),
      contactClicks: listings.reduce((sum, l) => sum + (l.contacts || 0), 0),
      profileCompletion: authUser ? 100 : 0,
    }),
    [listings, authUser],
  );

  const handleDelete = (id) => {
    apiMethods.deleteListing(id).catch(() => {});
    setListings((l) => l.filter((x) => x.id !== id));
  };

  const handleToggle = (listing, nextActive) => {
    apiMethods
      .updateListing(listing.id, { status: nextActive ? "active" : "draft" })
      .catch(() => {});
    setListings((l) =>
      l.map((x) =>
        x.id === listing.id
          ? { ...x, status: nextActive ? "active" : "inactive" }
          : x,
      ),
    );
  };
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
    { id: "reviews", label: "Reviews", icon: icons.msg, count: REVIEWS.length },
    { id: "saved", label: "Saved", icon: icons.bookmark },
  ];

  /* ── SECTION TITLE SHARED STYLE ── */
  const sectionTitle = {
    fontSize: 15,
    fontWeight: 800,
    color: "var(--text-1)",
    margin: "0 0 2px",
  };
  const sectionSub = {
    fontSize: 11,
    color: "var(--text-4)",
    margin: 0,
    fontFamily: "var(--font-mono)",
    fontWeight: 500,
  };

  if (authLoading || !isAuthenticated) {
    return (
      <div style={{ textAlign: "center", padding: "80px 20px", color: "var(--text-3)" }}>
        Loading dashboard…
      </div>
    );
  }

  return (
    <>
      <div className="dashboard-container">
        {/* ══════════════ HERO ══════════════ */}
        <div className="hero-header animate-in">
          {/* Top row */}
          <div className="hero-top-row">
            <div>
              <p className="hero-greeting">{greeting} ✦</p>
              <h1 className="hero-name">{USER.name}</h1>
            </div>
            <div className="hero-actions">
              {[icons.bell, icons.settings].map((ic, i) => (
                <button key={i} className="icon-btn">
                  <Icon d={ic} size={15} />
                  {i === 0 && unreadNotifs > 0 && (
                    <span className="notification-badge">{unreadNotifs > 9 ? "9+" : unreadNotifs}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Profile */}
          <div className="profile-row">
            <div className="profile-info-group">
              <div className="avatar-container">
                <div className="avatar">{USER.initials}</div>
                <div className="verified-badge">
                  <Icon
                    d={icons.check}
                    size={10}
                    stroke="#fff"
                    strokeWidth={3}
                  />
                </div>
              </div>
              <div>
                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="star"
                      style={{
                        color:
                          i < Math.floor(USER.rating)
                            ? "#FCD34D"
                            : "rgba(255,255,255,.18)",
                      }}
                    >
                      ★
                    </span>
                  ))}
                  <span className="rating-text">
                    {USER.rating} · {USER.reviews} reviews
                  </span>
                </div>
                <div className="user-meta">
                  {[
                    ["📱", USER.phone],
                    ["📍", USER.location],
                    ["📅", `Since ${USER.memberSince}`],
                  ].map(([em, txt]) => (
                    <span key={txt} className="meta-item">
                      {em} {txt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <button className="new-listing-btn">
              <Icon d={icons.plus} size={15} stroke="#0A1F5C" /> New Listing
            </button>
          </div>

          {/* Completion bar */}
          <div className="completion-bar-container">
            <div style={{ flex: 1 }}>
              <div className="completion-label-row">
                <span className="completion-label">Profile Completion</span>
                <span className="completion-pct">
                  {STATS_DATA.profileCompletion}%
                </span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${STATS_DATA.profileCompletion}%` }}
                />
              </div>
            </div>
            <button className="complete-btn">Complete →</button>
          </div>
        </div>

        {/* ══════════════ STATS GRID ══════════════ */}
        <div
          className="stats-grid animate-in"
          style={{ animationDelay: ".05s" }}
        >
          <StatCard
            label="Total Listings"
            value={STATS_DATA.totalListings}
            sub={`${STATS_DATA.activeListings} active`}
            sparkData={[8, 9, 10, 10, 11, 11, 12]}
            accent="#1A4FD6"
          />
          <StatCard
            label="Total Views"
            value={STATS_DATA.totalViews}
            trend="+12%"
            sparkData={[280, 310, 290, 340, 380, 360, 410]}
            accent="#0D7A3E"
          />
          <StatCard
            label="Contact Clicks"
            value={STATS_DATA.contactClicks}
            trend="+8%"
            sub="This month"
            sparkData={[14, 17, 15, 20, 21, 18, 24]}
            accent="#C94F0A"
          />
          <StatCard
            label="Avg. Rating"
            value={USER.rating}
            sub={`${USER.reviews} reviews`}
            sparkData={[4.6, 4.7, 4.6, 4.8, 4.8, 4.7, 4.8]}
            accent="#5E2BAC"
          />
        </div>

        {/* ══════════════ QUICK ACTIONS + CHART ══════════════ */}
        <div
          className="dashboard-row animate-in"
          style={{ animationDelay: ".10s" }}
        >
          {/* Quick Actions */}
          <div className="card">
            <h3
              style={{
                fontSize: 10,
                fontWeight: 800,
                color: "var(--text-4)",
                letterSpacing: ".08em",
                textTransform: "uppercase",
                margin: "0 0 14px",
                fontFamily: "var(--font-mono)",
              }}
            >
              Quick Actions
            </h3>
            <div className="quick-actions-grid">
              {[
                {
                  icon: icons.plus,
                  label: "New Listing",
                  bg: "var(--accent-light)",
                  color: "var(--accent)",
                },
                {
                  icon: icons.zap,
                  label: "Boost Ad",
                  bg: "var(--orange-light)",
                  color: "var(--orange)",
                },
                {
                  icon: icons.share,
                  label: "Share",
                  bg: "var(--success-light)",
                  color: "var(--success)",
                },
                {
                  icon: icons.bell,
                  label: "Alerts ×3",
                  bg: "var(--purple-light)",
                  color: "var(--purple)",
                },
              ].map(({ icon, label, bg, color }) => (
                <button
                  key={label}
                  className="action-btn"
                  style={{ background: bg }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.03)";
                    e.currentTarget.style.boxShadow = `0 4px 16px ${color}28`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div className="action-btn-icon">
                    <Icon d={icon} size={17} stroke={color} />
                  </div>
                  <span className="action-btn-label">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Weekly Chart */}
          <div className="card">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <div>
                <h3 style={sectionTitle}>Weekly Performance</h3>
                <p style={sectionSub}>Views & contacts, last 7 days</p>
              </div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: "var(--success)",
                  background: "var(--success-light)",
                  border: "1px solid var(--success-border)",
                  padding: "3px 10px",
                  borderRadius: 20,
                  fontFamily: "var(--font-mono)",
                }}
              >
                ↑ +24%
              </span>
            </div>
            <BarChart data={WEEK_DATA} />
          </div>
        </div>

        {/* ══════════════ TABS ══════════════ */}
        <div
          className="tabs-container animate-in"
          style={{ animationDelay: ".15s" }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-pill${activeTab === tab.id ? " active" : ""}`}
            >
              <Icon d={tab.icon} size={13} />
              {tab.label}
              {tab.count !== undefined && (
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    padding: "1px 7px",
                    borderRadius: 10,
                    background:
                      activeTab === tab.id
                        ? "rgba(255,255,255,.2)"
                        : "var(--surface-3)",
                    color: activeTab === tab.id ? "#fff" : "var(--text-3)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ══════════════ LISTINGS TAB ══════════════ */}
        {activeTab === "listings" && (
          <div className="animate-in">
            <div className="toolbar">
              <div className="search-container">
                <div
                  style={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                  }}
                >
                  <Icon d={icons.search} size={14} stroke="var(--text-4)" />
                </div>
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search listings…"
                  className="search-input"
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
                      color: "var(--text-4)",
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
                  className={`filter-btn${statusFilter === f ? " active" : ""}`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            <p
              style={{
                fontSize: 12,
                color: "var(--text-4)",
                marginBottom: 10,
                fontFamily: "var(--font-mono)",
                fontWeight: 600,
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
                      onToggle={handleToggle}
                    />
                  </div>
                ))
              ) : (
                <div
                  style={{
                    background: "var(--surface)",
                    borderRadius: "var(--r-xl)",
                    border: "1.5px solid var(--border)",
                    padding: "48px 24px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 40, marginBottom: 12 }}>📦</div>
                  <h3
                    style={{
                      fontSize: 17,
                      fontWeight: 800,
                      color: "var(--text-1)",
                      margin: "0 0 6px",
                    }}
                  >
                    No listings found
                  </h3>
                  <p
                    style={{
                      fontSize: 13,
                      color: "var(--text-3)",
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
                      fontWeight: 800,
                      color: "var(--accent-text)",
                      background: "var(--accent-light)",
                      border: "1.5px solid var(--accent-border)",
                      borderRadius: 10,
                      padding: "8px 18px",
                      cursor: "pointer",
                      fontFamily: "var(--font)",
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══════════════ ANALYTICS TAB ══════════════ */}
        {activeTab === "analytics" && (
          <div
            className="animate-in"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <div className="analytics-metric-grid">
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
                    background: "var(--surface)",
                    borderRadius: "var(--r-xl)",
                    padding: "18px 20px",
                    border: "1.5px solid var(--border)",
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
                        fontSize: 10,
                        fontWeight: 700,
                        color: "var(--text-4)",
                        fontFamily: "var(--font-mono)",
                        letterSpacing: ".06em",
                        textTransform: "uppercase",
                      }}
                    >
                      {label}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        color:
                          good === true
                            ? "var(--success)"
                            : good === false
                              ? "var(--danger)"
                              : "var(--warning)",
                        background:
                          good === true
                            ? "var(--success-light)"
                            : good === false
                              ? "var(--danger-light)"
                              : "var(--warning-light)",
                        border: `1px solid ${good === true ? "var(--success-border)" : good === false ? "var(--danger-border)" : "var(--warning-border)"}`,
                        padding: "2px 9px",
                        borderRadius: 20,
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {badge}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: 28,
                      fontWeight: 900,
                      color: "var(--text-1)",
                      margin: "0 0 3px",
                      letterSpacing: "-1px",
                    }}
                  >
                    {val}
                  </p>
                  <p
                    style={{
                      fontSize: 11,
                      color: "var(--text-4)",
                      margin: 0,
                      fontWeight: 500,
                    }}
                  >
                    {sub}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                background: "var(--surface)",
                borderRadius: "var(--r-xl)",
                padding: "20px 24px",
                border: "1.5px solid var(--border)",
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
                  <h3 style={sectionTitle}>Views Over Time</h3>
                  <p style={sectionSub}>Last 7 days</p>
                </div>
              </div>
              <BarChart data={WEEK_DATA} />
            </div>

            <div
              style={{
                background: "var(--surface)",
                borderRadius: "var(--r-xl)",
                padding: "20px 24px",
                border: "1.5px solid var(--border)",
              }}
            >
              <h3
                style={{
                  ...sectionTitle,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 16,
                }}
              >
                <Icon d={icons.award} size={15} stroke="var(--orange)" /> Top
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
                      padding: "11px 13px",
                      borderRadius: "var(--r-md)",
                      background: "var(--surface-2)",
                      border: "1.5px solid var(--border)",
                    }}
                  >
                    <span
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 9,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        fontWeight: 900,
                        fontFamily: "var(--font-mono)",
                        background:
                          [
                            ["#FFF7E6", "var(--orange)"],
                            ["var(--surface-3)", "var(--text-3)"],
                            ["#FFF2EB", "var(--pro, #C94F0A)"],
                          ][i]?.[0] || "var(--surface-3)",
                        color:
                          [
                            ["var(--orange-text)", ""],
                            ["var(--text-2)", ""],
                            ["var(--orange-text)", ""],
                          ][i]?.[0] || "var(--text-2)",
                      }}
                    >
                      {i + 1}
                    </span>
                    <span style={{ fontSize: 24 }}>{l.image}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        style={{
                          fontSize: 13,
                          fontWeight: 800,
                          color: "var(--text-1)",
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
                          color: "var(--text-4)",
                          margin: 0,
                          fontFamily: "var(--font-mono)",
                          fontWeight: 600,
                        }}
                      >
                        {l.views} views · {l.contacts} contacts
                      </p>
                    </div>
                    <Icon d={icons.arrowUp} size={15} stroke="var(--success)" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══════════════ REVIEWS TAB ══════════════ */}
        {activeTab === "reviews" && (
          <div
            className="animate-in"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <div className="card reviews-summary">
              <div style={{ textAlign: "center", flexShrink: 0 }}>
                <p
                  style={{
                    fontSize: 52,
                    fontWeight: 900,
                    color: "var(--text-1)",
                    margin: "0 0 6px",
                    letterSpacing: "-2px",
                    lineHeight: 1,
                  }}
                >
                  {USER.rating}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 3,
                    justifyContent: "center",
                    marginBottom: 5,
                  }}
                >
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: 14,
                        color:
                          i < Math.floor(USER.rating)
                            ? "#FCD34D"
                            : "var(--border-strong)",
                      }}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p
                  style={{
                    fontSize: 11,
                    color: "var(--text-4)",
                    margin: 0,
                    fontFamily: "var(--font-mono)",
                    fontWeight: 600,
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
                  gap: 7,
                }}
              >
                {[5, 4, 3, 2, 1].map((star) => {
                  const counts = { 5: 15, 4: 8, 3: 2, 2: 1, 1: 0 };
                  return (
                    <div
                      key={star}
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                      <span
                        style={{
                          fontSize: 11,
                          color: "var(--text-4)",
                          width: 12,
                          textAlign: "right",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        {star}
                      </span>
                      <span style={{ fontSize: 11, color: "#FCD34D" }}>★</span>
                      <div
                        style={{
                          flex: 1,
                          height: 6,
                          background: "var(--surface-3)",
                          borderRadius: 3,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${(counts[star] / 26) * 100}%`,
                            background:
                              "linear-gradient(90deg,#FCD34D,#F59E0B)",
                            borderRadius: 3,
                            transition: "width .8s ease",
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          color: "var(--text-4)",
                          width: 16,
                          fontFamily: "var(--font-mono)",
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
                  background: "var(--surface)",
                  borderRadius: "var(--r-xl)",
                  padding: "18px 20px",
                  border: "1.5px solid var(--border)",
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 14,
                    background: [
                      "var(--success-light)",
                      "var(--accent-light)",
                      "var(--orange-light)",
                    ][i],
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 900,
                    color: ["var(--success)", "var(--accent)", "var(--orange)"][
                      i
                    ],
                    flexShrink: 0,
                    border: `1.5px solid ${["var(--success-border)", "var(--accent-border)", "var(--orange-border)"][i]}`,
                  }}
                >
                  {r.initials}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 5,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 800,
                        color: "var(--text-1)",
                      }}
                    >
                      {r.from}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        color: "var(--text-4)",
                        fontFamily: "var(--font-mono)",
                        fontWeight: 600,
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
                          color:
                            j < r.rating ? "#FCD34D" : "var(--border-strong)",
                        }}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <p
                    style={{
                      fontSize: 13,
                      color: "var(--text-2)",
                      margin: 0,
                      lineHeight: 1.65,
                    }}
                  >
                    {r.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ══════════════ SAVED TAB ══════════════ */}
        {activeTab === "saved" && (
          <div
            className="animate-in"
            style={{
              background: "var(--surface)",
              borderRadius: "var(--r-xl)",
              border: "1.5px solid var(--border)",
              padding: "56px 24px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 20,
                background: "var(--purple-light)",
                border: "1.5px solid var(--purple-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 18px",
                fontSize: 30,
              }}
            >
              💝
            </div>
            <h3
              style={{
                fontSize: 18,
                fontWeight: 900,
                color: "var(--text-1)",
                margin: "0 0 7px",
              }}
            >
              No saved listings yet
            </h3>
            <p
              style={{
                fontSize: 13,
                color: "var(--text-3)",
                margin: "0 0 22px",
                lineHeight: 1.6,
              }}
            >
              Browse and save listings you love for easy access later.
            </p>
            <button
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "var(--accent-text)",
                background: "var(--accent-light)",
                border: "1.5px solid var(--accent-border)",
                borderRadius: 12,
                padding: "11px 22px",
                cursor: "pointer",
                fontFamily: "var(--font)",
              }}
            >
              Browse Listings →
            </button>
          </div>
        )}
      </div>

      {/* ══════════════ BOOST MODAL ══════════════ */}
      <Modal
        open={!!boostModal}
        onClose={() => {
          setBoostModal(null);
          setSelectedPlan(null);
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 18,
              background: "linear-gradient(135deg,var(--orange),#E84949)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 14px",
              fontSize: 26,
              boxShadow: "0 8px 24px rgba(201,79,10,.3)",
            }}
          >
            ⚡
          </div>
          <h3
            style={{
              fontSize: 20,
              fontWeight: 900,
              color: "var(--text-1)",
              margin: "0 0 5px",
            }}
          >
            Boost Your Listing
          </h3>
          <p
            style={{
              fontSize: 12,
              color: "var(--text-3)",
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            Get{" "}
            <strong style={{ color: "var(--text-1)" }}>
              "{boostModal?.title?.substring(0, 32)}…"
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
                border: `1.5px solid ${selectedPlan === plan.id ? plan.accent : "var(--border)"}`,
                borderRadius: "var(--r-lg)",
                padding: "15px 16px",
                cursor: "pointer",
                transition: "all .15s",
                background:
                  selectedPlan === plan.id ? plan.bg : "var(--surface)",
                boxShadow:
                  selectedPlan === plan.id
                    ? `0 0 0 3px ${plan.accent}22`
                    : "none",
              }}
            >
              {plan.popular && (
                <span
                  style={{
                    position: "absolute",
                    top: -10,
                    left: 16,
                    fontSize: 9,
                    fontWeight: 800,
                    background: "linear-gradient(135deg,var(--orange),#E84949)",
                    color: "#fff",
                    padding: "3px 10px",
                    borderRadius: 4,
                    letterSpacing: ".08em",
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
                      width: 42,
                      height: 42,
                      borderRadius: 13,
                      background: plan.bg,
                      border: `1.5px solid ${plan.accent}44`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 20,
                    }}
                  >
                    ⚡
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: 14,
                        fontWeight: 800,
                        color: "var(--text-1)",
                        margin: 0,
                      }}
                    >
                      {plan.name}
                    </p>
                    <p
                      style={{
                        fontSize: 11,
                        color: "var(--text-4)",
                        margin: 0,
                        fontFamily: "var(--font-mono)",
                        fontWeight: 600,
                      }}
                    >
                      {plan.duration} · {plan.views} views
                    </p>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p
                    style={{
                      fontSize: 22,
                      fontWeight: 900,
                      color: "var(--text-1)",
                      margin: 0,
                      letterSpacing: "-.5px",
                    }}
                  >
                    ₹ {plan.price}
                  </p>
                  <p
                    style={{
                      fontSize: 10,
                      color: "var(--text-4)",
                      margin: 0,
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    one-time
                  </p>
                </div>
              </div>
              {selectedPlan === plan.id && (
                <div
                  style={{
                    position: "absolute",
                    top: 14,
                    right: 14,
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: plan.accent,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `0 2px 8px ${plan.accent}55`,
                  }}
                >
                  <Icon
                    d={icons.check}
                    size={11}
                    stroke="#fff"
                    strokeWidth={3}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="benefits-grid">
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
                gap: 7,
                fontSize: 12,
                color: "var(--text-2)",
                fontWeight: 600,
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: "var(--success-light)",
                  border: "1px solid var(--success-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon
                  d={icons.check}
                  size={9}
                  stroke="var(--success)"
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
            padding: "15px",
            borderRadius: "var(--r-md)",
            border: "none",
            cursor: selectedPlan ? "pointer" : "default",
            fontWeight: 800,
            fontSize: 15,
            color: "#fff",
            fontFamily: "var(--font)",
            background: selectedPlan
              ? "linear-gradient(135deg,#1A4FD6,#5E2BAC)"
              : "var(--surface-3)",
            transition: "all .17s",
            opacity: selectedPlan ? 1 : 0.55,
            boxShadow: selectedPlan ? "0 8px 24px rgba(26,79,214,.3)" : "none",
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
