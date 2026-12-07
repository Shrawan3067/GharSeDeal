"use client";
import {
  useState,
  useEffect,
  useLayoutEffect,
  useMemo,
  useCallback,
  useRef,
  memo,
} from "react";
import { CATEGORIES } from "../lib/categories";
import CategoryItem from "./CategoryItem";
import { usePathname } from "next/navigation";

const SCROLL_KEY = "sidebar-scroll-pos";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const POPULAR_SEARCHES = [
  { label: "Electrician Delhi", icon: "⚡", count: "2.1k" },
  { label: "Rooms for Rent", icon: "🏠", count: "1.8k" },
  { label: "IT Jobs", icon: "💼", count: "3.4k" },
  { label: "Honda CB350", icon: "🏍", count: "970" },
];

const PopularSearchTags = POPULAR_SEARCHES.map((s) => (
  <span
    key={s.label}
    className="group flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1.5 rounded-full border border-border/60 bg-background text-secondary cursor-pointer transition-all hover:border-amber-400 hover:text-amber-900 hover:bg-amber-50"
  >
    <span>{s.icon}</span>
    {s.label}
    {s.count && <span className="text-[9px] text-tertiary">{s.count}</span>}
  </span>
));

function deriveActiveSegments(pathname) {
  if (!pathname || pathname === "/")
    return { activeCategory: null, activeSubcategory: null };
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0)
    return { activeCategory: null, activeSubcategory: null };

  const slug = parts[0];
  const matchedCat = CATEGORIES.find((cat) => cat.id === slug);
  if (matchedCat)
    return { activeCategory: matchedCat.id, activeSubcategory: slug };

  for (const cat of CATEGORIES) {
    if (cat.subcategories?.some((sub) => sub.id === slug))
      return { activeCategory: cat.id, activeSubcategory: slug };
  }
  return { activeCategory: null, activeSubcategory: null };
}

const Sidebar = memo(function Sidebar() {
  const pathname = usePathname();
  const initializedRef = useRef(false);
  const scrollRef = useRef(null);
  const rafRef = useRef(null);

  const { activeCategory, activeSubcategory } = useMemo(
    () => deriveActiveSegments(pathname),
    [pathname],
  );

  const [expandedCategories, setExpandedCategories] = useState(() => {
    if (typeof window === "undefined") return new Set();
    try {
      const saved = localStorage.getItem("expandedCategories");
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    if (!activeCategory) return;
    setExpandedCategories((prev) => {
      if (prev.has(activeCategory)) return prev;
      const next = new Set(prev);
      next.add(activeCategory);
      return next;
    });
  }, [activeCategory]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!initializedRef.current) {
      initializedRef.current = true;
      return;
    }
    localStorage.setItem(
      "expandedCategories",
      JSON.stringify([...expandedCategories]),
    );
  }, [expandedCategories]);

  const toggleExpanded = useCallback((categoryId) => {
    setExpandedCategories((prev) => {
      const isOpen = prev.has(categoryId);
      const next = new Set();
      if (!isOpen) next.add(categoryId);
      return next;
    });
  }, []);

  useIsomorphicLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    try {
      const saved = sessionStorage.getItem(SCROLL_KEY);
      if (saved) el.scrollTop = Number(saved);
    } catch {}
  }, [pathname]);

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = scrollRef.current;
      if (!el) return;
      try {
        sessionStorage.setItem(SCROLL_KEY, String(el.scrollTop));
      } catch {}
    });
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <aside
      className="hidden lg:block w-[260px] xl:w-[280px] 2xl:w-[300px] flex-shrink-0"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
      aria-label="Category navigation"
    >
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="sticky max-h-[calc(100vh-var(--navbar-h-full))] overflow-y-auto space-y-2.5 pb-3 sidebar-scrollbar"
        style={{ top: "var(--navbar-h-full)" }}
      >
        {/* ── Categories ── */}
        <div className="rounded-xl border border-border/50 overflow-hidden bg-white shadow-sm">
          {/* Header */}
          <div
            className="flex items-center gap-3 px-5 py-3 border-b border-white/10 backdrop-blur-sm"
            style={{
              background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
            }}
          >
            {/* Simplified icon - cleaner grid representation */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="flex-shrink-0 opacity-80"
            >
              <rect
                x="0.5"
                y="0.5"
                width="3"
                height="3"
                rx="0.75"
                fill="#cbd5e1"
              />
              <rect
                x="5.5"
                y="0.5"
                width="8"
                height="3"
                rx="0.75"
                fill="#cbd5e1"
              />
              <rect
                x="0.5"
                y="5.5"
                width="3"
                height="3"
                rx="0.75"
                fill="#cbd5e1"
              />
              <rect
                x="5.5"
                y="5.5"
                width="8"
                height="3"
                rx="0.75"
                fill="#cbd5e1"
              />
              <rect
                x="0.5"
                y="10.5"
                width="3"
                height="3"
                rx="0.75"
                fill="#cbd5e1"
              />
              <rect
                x="5.5"
                y="10.5"
                width="8"
                height="3"
                rx="0.75"
                fill="#cbd5e1"
              />
            </svg>

            <h2
              className="flex-1 text-xs font-semibold tracking-wider uppercase"
              style={{
                fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                color: "#f1f5f9",
                letterSpacing: "0.05em",
              }}
            >
              Browse Categories
            </h2>

            {/* Live indicator - modernized */}
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[10px] font-medium text-emerald-300/90 tracking-wide hidden sm:inline">
                Live
              </span>
            </div>
          </div>

          {/* Category list */}
          <ul className="py-1.5">
            {CATEGORIES.map((cat) => (
              <CategoryItem
                key={cat.id}
                category={cat}
                active={activeCategory === cat.id}
                expanded={expandedCategories.has(cat.id)}
                activeSubcategory={activeSubcategory}
                onToggleExpand={toggleExpanded}
              />
            ))}
          </ul>
        </div>

        {/* ── Trending searches ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-border/50 p-3.5">
          <div className="flex items-center gap-2 mb-3">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
            <h3 className="text-[10px] font-semibold text-tertiary uppercase tracking-widest">
              Trending searches
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">{PopularSearchTags}</div>
        </div>

        {/* ── Boost CTA ── */}
        <div
          className="rounded-2xl p-4 relative overflow-hidden shadow-lg"
          style={{
            background: "linear-gradient(135deg, #0A1F5C 0%, #060F2E 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Glow texture - radial glows similar to BoostPage */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 80% 20%, rgba(159,110,255,0.2) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(74,122,255,0.15) 0%, transparent 60%)",
            }}
          />

          {/* Grid lines pattern overlay - matching boost/page.js exactly */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <span className="relative z-10 text-2xl block mb-2.5">🚀</span>

          <h3
            className="relative z-10 text-[14px] font-bold text-white mb-1.5"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Boost your listing
          </h3>
          <p
            className="relative z-10 text-[11px] leading-relaxed mb-3.5"
            style={{ color: "rgba(255, 255, 255, 0.72)" }}
          >
            Reach 10× more buyers with a sponsored placement — sold in days, not
            weeks.
          </p>

          <a
            href="/boost"
            className="relative z-10 flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-[12px] font-bold transition-all hover:bg-slate-50 hover:-translate-y-px active:translate-y-0 shadow-md"
            style={{
              background: "#FFFFFF",
              color: "#0A1F5C",
            }}
          >
            ✦ Post &amp; boost now
          </a>

          {/* Stats row */}
          <div className="relative z-10 grid grid-cols-3 gap-2 mt-3">
            {[
              { num: "10×", lbl: "Visibility" },
              { num: "3×", lbl: "Faster sale" },
              { num: "48h", lbl: "Avg. sold" },
            ].map(({ num, lbl }) => (
              <div
                key={lbl}
                className="flex flex-col items-center py-2 px-1 rounded-lg"
                style={{
                  background: "rgba(255, 255, 255, 0.07)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                }}
              >
                <span
                  className="text-[13px] font-extrabold"
                  style={{ color: "#A8C4FF" }}
                >
                  {num}
                </span>
                <span
                  className="text-[9px] mt-0.5 uppercase tracking-wide font-medium"
                  style={{ color: "rgba(255, 255, 255, 0.55)" }}
                >
                  {lbl}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
});

export default Sidebar;
