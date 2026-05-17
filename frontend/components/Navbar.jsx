"use client";
import { useState, useRef, useEffect, useCallback, memo } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  Search,
  LayoutGrid,
  Bell,
  ChevronDown,
  MapPin,
  Rocket,
  LogOut,
  LayoutDashboard,
  Plus,
  MessageCircle,
  Navigation,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Globe,
  X,
  Clock,
  LocateFixed,
  Heart,
  Settings,
  User,
  BellRing,
  Sparkles,
  TrendingUp,
  Zap,
  ChevronRight,
  Star,
  Flame,
} from "lucide-react";
import AnimatedPlaceholder from "./AnimatedPlaceholder";
import MobileSidebarDrawer from "./MobileSidebarDrawer";
import SearchSuggestions from "./SearchSuggestions";
import { useListingContext } from "../context/ListingContext";
import { useSavedListings } from "../context/SavedListingsContext";
import appLogo from "../public/images/GSD_Logo.png";
import Image from "next/image";
import "./Navbar.css";

/* ─── Color Design Tokens ────────────────────────────────────────────── */
// Primary palette: Deep teal (#002f34) + electric mint (#17c8a3) + warm white
// Accent: saffron yellow (#ffc400) for CTAs that demand attention
// Neutral: slate grays for text hierarchy

const ALL_CITIES = [
  {
    name: "Mumbai",
    region: "Maharashtra",
    lat: 19.076,
    lng: 72.8777,
    popular: true,
  },
  {
    name: "Delhi",
    region: "Delhi",
    lat: 28.6139,
    lng: 77.209,
    popular: true,
  },
  {
    name: "Bengaluru",
    region: "Karnataka",
    lat: 12.9716,
    lng: 77.5946,
    popular: true,
  },
  {
    name: "Hyderabad",
    region: "Telangana",
    lat: 17.385,
    lng: 78.4867,
    popular: true,
  },
  {
    name: "Chennai",
    region: "Tamil Nadu",
    lat: 13.0827,
    lng: 80.2707,
    popular: true,
  },
  {
    name: "Kolkata",
    region: "West Bengal",
    lat: 22.5726,
    lng: 88.3639,
    popular: true,
  },
  {
    name: "Pune",
    region: "Maharashtra",
    lat: 18.5204,
    lng: 73.8567,
    popular: true,
  },
  {
    name: "Ahmedabad",
    region: "Gujarat",
    lat: 23.0225,
    lng: 72.5714,
    popular: true,
  },
  {
    name: "Jaipur",
    region: "Rajasthan",
    lat: 26.9124,
    lng: 75.7873,
    popular: true,
  },
  {
    name: "Lucknow",
    region: "Uttar Pradesh",
    lat: 26.8467,
    lng: 80.9462,
    popular: true,
  },
  {
    name: "Chandigarh",
    region: "Chandigarh",
    lat: 30.7333,
    lng: 76.7794,
    popular: true,
  },
  {
    name: "Amritsar",
    region: "Punjab",
    lat: 31.634,
    lng: 74.8723,
    popular: true,
  },
  {
    name: "Ludhiana",
    region: "Punjab",
    lat: 30.901,
    lng: 75.8573,
    popular: true,
  },
  {
    name: "Patiala",
    region: "Punjab",
    lat: 30.3398,
    lng: 76.3869,
  },
  {
    name: "Jalandhar",
    region: "Punjab",
    lat: 31.326,
    lng: 75.5762,
  },
  {
    name: "Mohali",
    region: "Punjab",
    lat: 30.7046,
    lng: 76.7179,
  },
  {
    name: "Surat",
    region: "Gujarat",
    lat: 21.1702,
    lng: 72.8311,
  },
  {
    name: "Vadodara",
    region: "Gujarat",
    lat: 22.3072,
    lng: 73.1812,
  },
  {
    name: "Indore",
    region: "Madhya Pradesh",
    lat: 22.7196,
    lng: 75.8577,
  },
  {
    name: "Bhopal",
    region: "Madhya Pradesh",
    lat: 23.2599,
    lng: 77.4126,
  },
  {
    name: "Kanpur",
    region: "Uttar Pradesh",
    lat: 26.4499,
    lng: 80.3319,
  },
  {
    name: "Varanasi",
    region: "Uttar Pradesh",
    lat: 25.3176,
    lng: 82.9739,
  },
  {
    name: "Agra",
    region: "Uttar Pradesh",
    lat: 27.1767,
    lng: 78.0081,
  },
  {
    name: "Patna",
    region: "Bihar",
    lat: 25.5941,
    lng: 85.1376,
  },
  {
    name: "Ranchi",
    region: "Jharkhand",
    lat: 23.3441,
    lng: 85.3096,
  },
  {
    name: "Bhubaneswar",
    region: "Odisha",
    lat: 20.2961,
    lng: 85.8245,
  },
  {
    name: "Visakhapatnam",
    region: "Andhra Pradesh",
    lat: 17.6868,
    lng: 83.2185,
  },
  {
    name: "Kochi",
    region: "Kerala",
    lat: 9.9312,
    lng: 76.2673,
  },
  {
    name: "Thiruvananthapuram",
    region: "Kerala",
    lat: 8.5241,
    lng: 76.9366,
  },
  {
    name: "Coimbatore",
    region: "Tamil Nadu",
    lat: 11.0168,
    lng: 76.9558,
  },
  {
    name: "Madurai",
    region: "Tamil Nadu",
    lat: 9.9252,
    lng: 78.1198,
  },
  {
    name: "Nagpur",
    region: "Maharashtra",
    lat: 21.1458,
    lng: 79.0882,
  },
  {
    name: "Nashik",
    region: "Maharashtra",
    lat: 19.9975,
    lng: 73.7898,
  },
  {
    name: "Goa",
    region: "Goa",
    lat: 15.2993,
    lng: 74.124,
  },
  {
    name: "Shimla",
    region: "Himachal Pradesh",
    lat: 31.1048,
    lng: 77.1734,
  },
  {
    name: "Dehradun",
    region: "Uttarakhand",
    lat: 30.3165,
    lng: 78.0322,
  },
  {
    name: "Srinagar",
    region: "Jammu and Kashmir",
    lat: 34.0837,
    lng: 74.7973,
  },
  {
    name: "Guwahati",
    region: "Assam",
    lat: 26.1445,
    lng: 91.7362,
  },
  {
    name: "Shillong",
    region: "Meghalaya",
    lat: 25.5788,
    lng: 91.8933,
  },
  {
    name: "Imphal",
    region: "Manipur",
    lat: 24.817,
    lng: 93.9368,
  },
  {
    name: "Aizawl",
    region: "Mizoram",
    lat: 23.7271,
    lng: 92.7176,
  },
  {
    name: "Gangtok",
    region: "Sikkim",
    lat: 27.3389,
    lng: 88.6065,
  },
  {
    name: "Itanagar",
    region: "Arunachal Pradesh",
    lat: 27.0844,
    lng: 93.6053,
  },
  {
    name: "Raipur",
    region: "Chhattisgarh",
    lat: 21.2514,
    lng: 81.6296,
  },
  {
    name: "Jodhpur",
    region: "Rajasthan",
    lat: 26.2389,
    lng: 73.0243,
  },
  {
    name: "Udaipur",
    region: "Rajasthan",
    lat: 24.5854,
    lng: 73.7125,
  },
];

const RECENT_KEY = "gharsedeal_recent_cities";

function getDistanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function isInIndia(lat, lng) {
  return lat >= 8.0 && lat <= 38.0 && lng >= 68.0 && lng <= 98.0;
}

async function getLocationName(lat, lng) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=16&addressdetails=1`,
      { headers: { "User-Agent": "GharSeDeal WebApp/1.0" } },
    );
    if (!response.ok) throw new Error("Geocoding failed");
    const data = await response.json();
    if (data?.address) {
      const a = data.address;
      const area =
        a.neighbourhood ||
        a.suburb ||
        a.quarter ||
        a.hamlet ||
        a.road ||
        a.village ||
        a.town ||
        a.city ||
        a.county ||
        a.state_district;
      const district =
        a.city || a.town || a.village || a.county || a.state_district || "";
      const postcode = a.postcode || "";
      const state = a.state || "";
      const country = a.country || "";
      const nameParts = [area, district !== area ? district : null]
        .filter(Boolean)
        .join(", ");
      const nameWithPin = postcode ? `${nameParts} - ${postcode}` : nameParts;
      return {
        name: nameWithPin || `${lat.toFixed(4)}°, ${lng.toFixed(4)}°`,
        region: [state, country].filter(Boolean).join(", "),
        postcode,
        area,
        district,
        isInIndia: isInIndia(lat, lng),
        fullAddress: data.display_name,
        country,
      };
    }
    return null;
  } catch (error) {
    console.error("Geocoding error:", error);
    return null;
  }
}

function getNearestCity(lat, lng) {
  if (!isInIndia(lat, lng)) return null;
  return ALL_CITIES.reduce(
    (best, city) => {
      const d = getDistanceKm(lat, lng, city.lat, city.lng);
      return d < best.dist ? { city, dist: d } : best;
    },
    { city: ALL_CITIES[0], dist: Infinity },
  ).city;
}

/* ─── Location Dropdown ──────────────────────────────────────────────── */
function LocationDropdown({ selectedCity, onSelect, onClose }) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [geoState, setGeoState] = useState("idle");
  const [geoCity, setGeoCity] = useState(null);
  const [geoCoords, setGeoCoords] = useState(null);
  const [geoError, setGeoError] = useState("");
  const [recents, setRecents] = useState([]);
  const [actualLocation, setActualLocation] = useState(null);
  const [isLoadingLocationName, setIsLoadingLocationName] = useState(false);
  const [activeTab, setActiveTab] = useState("popular");
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      setRecents(stored.slice(0, 4));
    } catch {}
    setTimeout(() => inputRef.current?.focus(), 60);
  }, []);

  const saveRecent = (name) => {
    try {
      const prev = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      const next = [name, ...prev.filter((c) => c !== name)].slice(0, 6);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {}
  };

  const handleSelect = (name) => {
    saveRecent(name);
    onSelect(name);
    onClose();
  };

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setGeoState("error");
      setGeoError("Your browser does not support geolocation.");
      return;
    }
    setGeoState("loading");
    setGeoError("");
    setActualLocation(null);
    navigator.geolocation.getCurrentPosition(
      async ({ coords: { latitude, longitude } }) => {
        setGeoCoords({ lat: latitude, lng: longitude });
        if (!isInIndia(latitude, longitude)) {
          setIsLoadingLocationName(true);
          const locationInfo = await getLocationName(latitude, longitude);
          setIsLoadingLocationName(false);
          setActualLocation(
            locationInfo || {
              name: `${latitude.toFixed(4)}°, ${longitude.toFixed(4)}°`,
              region: "Current Location",
              isInIndia: false,
              country: "Unknown",
            },
          );
          setGeoCity(null);
          setGeoState("success");
        } else {
          const nearestCity = getNearestCity(latitude, longitude);
          if (nearestCity) {
            setGeoCity(nearestCity);
            setActualLocation(null);
            setGeoState("success");
          } else {
            setGeoState("error");
            setGeoError("Could not find nearest city in India");
          }
        }
      },
      (err) => {
        setGeoState("error");
        setGeoError(
          err.code === 1
            ? "Location access denied. Please enable location services."
            : "Could not detect your location. Please check your GPS.",
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  }, []);

  const filtered = query.trim()
    ? ALL_CITIES.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.region.toLowerCase().includes(query.toLowerCase()),
      )
    : activeTab === "popular"
      ? ALL_CITIES.filter((c) => c.popular)
      : ALL_CITIES;

  const sorted =
    geoCoords && geoCity
      ? [...filtered].sort(
          (a, b) =>
            getDistanceKm(geoCoords.lat, geoCoords.lng, a.lat, a.lng) -
            getDistanceKm(geoCoords.lat, geoCoords.lng, b.lat, b.lng),
        )
      : filtered;

  return (
    <div className="location-dropdown-container">
      <div className="location-dropdown-card">
        {/* Header */}
        <div
          className="px-4 pt-4 pb-3 location-dropdown-header"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.2)" }}
              >
                <MapPin size={14} style={{ color: "#ffffff" }} />
              </div>
              <div>
                <p className="text-white text-xs font-bold leading-none">
                  Choose Location
                </p>
                <p
                  className="text-xs mt-0.5"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  Browse listings near you
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              <X size={13} />
            </button>
          </div>

          {/* Search input */}
          <div
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 transition-all"
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.12)",
              outline: isFocused ? "1px solid #0481ff" : "none",
            }}
          >
            <Search
              size={13}
              style={{ color: "rgba(255,255,255,0.5)", flexShrink: 0 }}
            />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Search city or province…"
              className="flex-1 bg-transparent text-sm outline-none focus:outline-none focus:ring-0"
              style={{ color: "white" }}
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="w-5 h-5 rounded-full flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.15)" }}
              >
                <X size={10} style={{ color: "rgba(255,255,255,0.7)" }} />
              </button>
            )}
          </div>
        </div>

        {/* Detect Location */}
        <div
          className="px-3 pt-3 pb-2.5"
          style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}
        >
          {geoState === "idle" && (
            <button
              onClick={detectLocation}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all group"
              style={{
                background:
                  "linear-gradient(135deg, rgba(4,129,255,0.08), rgba(4,129,255,0.04))",
                border: "1px solid rgba(4,129,255,0.2)",
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #0481ff, #0366d6)",
                }}
              >
                <LocateFixed
                  strokeWidth={1.25}
                  size={25}
                  style={{ color: "#ffffff" }}
                />
              </div>
              <div className="text-left flex-1">
                <p
                  className="text-sm font-semibold"
                  style={{ color: "#0481ff" }}
                >
                  Use my current location
                </p>
                <p className="text-xs" style={{ color: "#7a8a8b" }}>
                  Powered by device GPS
                </p>
              </div>
              <ChevronRight size={15} style={{ color: "#0481ff" }} />
            </button>
          )}

          {geoState === "loading" && (
            <div
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl"
              style={{
                background: "rgba(4,129,255,0.06)",
                border: "1px solid rgba(4,129,255,0.15)",
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(4,129,255,0.12)" }}
              >
                <Loader2
                  size={17}
                  style={{ color: "#0481ff" }}
                  className="animate-spin"
                />
              </div>
              <div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: "#0481ff" }}
                >
                  Detecting location…
                </p>
                <p className="text-xs" style={{ color: "#7a8a8b" }}>
                  {isLoadingLocationName
                    ? "Resolving address…"
                    : "Allow location access"}
                </p>
              </div>
            </div>
          )}

          {geoState === "success" && (geoCity || actualLocation) && (
            <button
              onClick={() => {
                if (actualLocation) {
                  const n = `${actualLocation.name}, ${actualLocation.country}`;
                  saveRecent(n);
                  onSelect(n);
                  onClose();
                } else if (geoCity) handleSelect(geoCity.name);
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all"
              style={{
                background: "rgba(16,185,129,0.06)",
                border: "1px solid rgba(16,185,129,0.2)",
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(16,185,129,0.12)" }}
              >
                <CheckCircle2 size={17} style={{ color: "#10b981" }} />
              </div>
              <div className="flex-1 text-left">
                {geoCity && (
                  <>
                    <p
                      className="text-sm font-semibold flex items-center gap-2"
                      style={{ color: "#0481ff" }}
                    >
                      {geoCity.name}
                      <span
                        className="inline-block mt-1 text-[9px] font-bold px-2 py-0.5 rounded-full"
                        style={{
                          background: "rgba(4,129,255,0.2)",
                          color: "#0481ff",
                        }}
                      >
                        NEARBY
                      </span>
                    </p>
                    <p className="text-xs" style={{ color: "#7a8a8b" }}>
                      {geoCity.region}
                    </p>
                  </>
                )}
                {actualLocation && (
                  <>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "#0481ff" }}
                    >
                      📍 {actualLocation.name}
                    </p>
                    <p className="text-xs" style={{ color: "#7a8a8b" }}>
                      {actualLocation.region}
                    </p>
                  </>
                )}
              </div>
              <span className="text-xs font-bold" style={{ color: "#10b981" }}>
                Select →
              </span>
            </button>
          )}

          {geoState === "error" && (
            <div
              className="px-3.5 py-3 rounded-xl"
              style={{
                background: "rgba(239,68,68,0.05)",
                border: "1px solid rgba(239,68,68,0.15)",
              }}
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  size={14}
                  style={{ color: "#ef4444", flexShrink: 0, marginTop: 2 }}
                />
                <div className="flex-1">
                  <p
                    className="text-xs font-semibold"
                    style={{ color: "#dc2626" }}
                  >
                    Location unavailable
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "#f87171" }}>
                    {geoError}
                  </p>
                  <button
                    onClick={detectLocation}
                    className="mt-1.5 text-xs font-semibold flex items-center gap-1"
                    style={{ color: "#dc2626" }}
                  >
                    <Navigation size={10} /> Try again
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Recent cities */}
        {!query && recents.length > 0 && (
          <div
            className="px-3 pt-2.5 pb-2"
            style={{ borderBottom: "1px solid rgba(0,0,0,0.05)" }}
          >
            <div className="flex items-center gap-1.5 mb-2">
              <Clock size={10} style={{ color: "#9ca3af" }} />
              <p
                className="text-[10px] font-bold uppercase tracking-wider"
                style={{ color: "#9ca3af" }}
              >
                Recent
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {recents.map((name) => (
                <button
                  key={name}
                  onClick={() => handleSelect(name)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                  style={
                    selectedCity === name
                      ? { background: "#0481ff", color: "white" }
                      : {
                          background: "#f8f9fa",
                          color: "#374151",
                          border: "1px solid #e5e7eb",
                        }
                  }
                >
                  {name}
                  {selectedCity === name && <CheckCircle2 size={10} />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tabs */}
        {!query && (
          <div className="px-3 pt-2.5 pb-1 flex items-center gap-1">
            {[
              { id: "popular", label: "Popular" },
              { id: "all", label: "All Cities" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-all"
                style={
                  activeTab === tab.id
                    ? { background: "#0481ff", color: "white" }
                    : { color: "#6b7280" }
                }
              >
                {tab.label}
              </button>
            ))}
            <span className="ml-auto text-[10px]" style={{ color: "#9ca3af" }}>
              {sorted.length} cities
            </span>
          </div>
        )}

        {/* City list */}
        <div className="overflow-y-auto" style={{ maxHeight: "240px" }}>
          {sorted.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-semibold" style={{ color: "#374151" }}>
                No results for "{query}"
              </p>
              <p className="text-xs mt-1" style={{ color: "#9ca3af" }}>
                Try a different name
              </p>
            </div>
          ) : (
            <div className="py-1">
              {sorted.map((city) => {
                const isActive = selectedCity === city.name;
                const dist =
                  geoCoords && geoCity
                    ? Math.round(
                        getDistanceKm(
                          geoCoords.lat,
                          geoCoords.lng,
                          city.lat,
                          city.lng,
                        ),
                      )
                    : null;
                return (
                  <button
                    key={city.name}
                    onClick={() => handleSelect(city.name)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 transition-all group"
                    style={
                      isActive
                        ? {
                            background: "rgba(4,129,255,0.06)",
                            borderLeft: "3px solid #0481ff",
                          }
                        : { borderLeft: "3px solid transparent" }
                    }
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                      style={
                        isActive
                          ? { background: "rgba(4,129,255,0.15)" }
                          : { background: "#f3f4f6" }
                      }
                    >
                      <MapPin
                        size={12}
                        style={{ color: isActive ? "#0481ff" : "#9ca3af" }}
                      />
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <p
                        className="text-sm font-medium leading-tight truncate"
                        style={{ color: isActive ? "#0481ff" : "#1f2937" }}
                      >
                        {city.name}
                        {city.popular && !query && (
                          <Star
                            size={9}
                            style={{
                              display: "inline",
                              marginLeft: 5,
                              color: "#f59e0b",
                              fill: "#f59e0b",
                            }}
                          />
                        )}
                      </p>
                      <p
                        className="text-[10px] truncate mt-0.5"
                        style={{ color: "#9ca3af" }}
                      >
                        {city.region}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {dist !== null && (
                        <span
                          className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                          style={{ background: "#f3f4f6", color: "#6b7280" }}
                        >
                          {dist < 1 ? "<1" : dist}km
                        </span>
                      )}
                      {isActive && (
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center"
                          style={{ background: "#0481ff" }}
                        >
                          <CheckCircle2
                            size={11}
                            style={{ color: "#ffffff" }}
                          />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-4 py-2 flex items-center justify-between"
          style={{
            borderTop: "1px solid rgba(0,0,0,0.05)",
            background: "#fafafa",
          }}
        >
          <div
            className="flex items-center gap-1.5 text-[10px]"
            style={{ color: "#9ca3af" }}
          >
            <Globe size={10} />
            <span>India · {ALL_CITIES.length} cities</span>
          </div>
          <div
            className="flex items-center gap-1.5 text-[10px]"
            style={{ color: "#9ca3af" }}
          >
            <div
              className="w-1.5 h-1.5 bg-emerald-400 rounded-full"
              style={{ animation: "pulse 2s infinite" }}
            />
            Live listings
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Post Ad Button ─────────────────────────────────────────────────── */
function PostAdButton() {
  return (
    <svg
      height="46"
      viewBox="0 0 300 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="16"
        y="16"
        width="268"
        height="108"
        rx="54"
        ry="54"
        fill="none"
        stroke="#21c90eff"
        strokeWidth="16"
        strokeDasharray="240 700"
        strokeDashoffset="2"
        strokeLinecap="round"
      />
      <rect
        x="16"
        y="16"
        width="268"
        height="108"
        rx="54"
        ry="54"
        fill="none"
        stroke="#ff9900ff"
        strokeWidth="16"
        strokeDasharray="185 700"
        strokeDashoffset="-230"
        strokeLinecap="round"
      />
      <rect
        x="16"
        y="16"
        width="268"
        height="108"
        rx="54"
        ry="54"
        fill="none"
        stroke="#0481ff"
        strokeWidth="16"
        strokeDasharray="295 700"
        strokeDashoffset="-410"
        strokeLinecap="round"
      />
      <rect
        x="24"
        y="24"
        width="252"
        height="92"
        rx="46"
        ry="46"
        fill="white"
      />
      <line
        x1="88"
        y1="52"
        x2="88"
        y2="88"
        stroke="#1a1a2e"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <line
        x1="70"
        y1="70"
        x2="106"
        y2="70"
        stroke="#1a1a2e"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <text
        x="132"
        y="82"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
        fontSize="40"
        fontWeight="700"
        fill="#1a1a2e"
        letterSpacing="1"
      >
        POST
      </text>
    </svg>
  );
}

/* ─── Boost Button ───────────────────────────────────────────────────── */
function BoostButton({ variant = "default" }) {
  if (variant === "icon") {
    return (
      <Link
        href="/boost"
        className="lg:hidden relative flex items-center justify-center rounded-md transition-all duration-150 hover:scale-[1.05] active:scale-[0.95] overflow-hidden"
        style={{
          width: 42,
          height: 42,
          backgroundColor: "#0070f3",
          color: "#fff",
        }}
        aria-label="Boost listing"
      >
        <ShimmerOverlay />
        <Rocket size={24} />
      </Link>
    );
  }

  return (
    <Link
      href="/boost"
      className="hidden lg:flex items-center gap-1.5 px-4 rounded-lg font-medium text-md transition-all duration-150 hover:scale-[1.03] active:scale-[0.97] overflow-hidden relative"
      style={{
        height: 42,
        backgroundColor: "#0070f3",
        color: "white",
        letterSpacing: "0.01em",
      }}
    >
      <ShimmerOverlay />
      <Rocket size={20} />
      <span>Boost</span>
    </Link>
  );
}

function ShimmerOverlay() {
  return (
    <span
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)",
        animation: "boost-shimmer 2.4s infinite",
      }}
    />
  );
}

/* ─── Profile Dropdown ───────────────────────────────────────────────── */
function ProfileDropdown({ onClose, onLogout }) {
  const { getSavedCount } = useSavedListings();

  return (
    <div
      className="absolute right-0 top-full mt-2 z-50 overflow-hidden"
      style={{
        width: 248,
        background: "white",
        borderRadius: 16,
        border: "1px solid rgba(0,47,52,0.08)",
        boxShadow: "0 8px 40px rgba(0,47,52,0.16), 0 1px 4px rgba(0,0,0,0.04)",
        animation: "dropIn 0.18s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      {/* Profile header */}
      <div
        className="p-4"
        style={{
          background: "linear-gradient(135deg, #002f34 0%, #003d42 100%)",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <Image
              src="https://i.pravatar.cc/150?img=1"
              alt="Profile"
              width={44}
              height={44}
              className="rounded-xl object-cover"
              style={{ border: "2px solid rgba(23,200,163,0.4)" }}
            />
            <span
              className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
              style={{ background: "#10b981", borderColor: "#002f34" }}
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white truncate">
              Aarav Sharma
            </p>
            <p
              className="text-xs truncate"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              aarav@gmail.com
            </p>
            <span
              className="inline-block mt-1 text-[9px] font-bold px-2 py-0.5 rounded-full"
              style={{ background: "rgba(23,200,163,0.2)", color: "#17c8a3" }}
            >
              VERIFIED
            </span>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[
            { label: "Listings", value: "12" },
            { label: "Views", value: "2.4K" },
            { label: "Rating", value: "4.8★" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-lg py-2 text-center"
              style={{ background: "rgba(255,255,255,0.07)" }}
            >
              <div className="text-sm font-bold text-white">{s.value}</div>
              <div
                className="text-[9px]"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nav items */}
      <div className="py-1.5">
        {[
          { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
          { href: "/post", icon: Plus, label: "Post New Ad" },
          {
            href: "/saved",
            icon: Heart,
            label: "Saved Listings",
            badge: getSavedCount()?.toString(),
          },
          { href: "/chat", icon: MessageCircle, label: "Messages", badge: "5" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2.5 text-sm transition-all group"
            style={{ color: "#374151" }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
              style={{ background: "#f8f9fa" }}
            >
              <item.icon size={14} style={{ color: "#6b7280" }} />
            </div>
            <span className="flex-1 font-medium">{item.label}</span>
            {item.badge && (
              <span
                className="text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center"
                style={{ background: "#17c8a3", color: "#002f34" }}
              >
                {item.badge}
              </span>
            )}
          </Link>
        ))}
      </div>

      <div
        style={{ height: 1, background: "rgba(0,0,0,0.06)", margin: "0 12px" }}
      />

      <div className="py-1.5">
        <Link
          href="/settings"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2.5 text-sm transition-all"
          style={{ color: "#374151" }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "#f8f9fa" }}
          >
            <Settings size={14} style={{ color: "#6b7280" }} />
          </div>
          <span className="font-medium">Settings</span>
        </Link>
      </div>

      <div
        style={{ height: 1, background: "rgba(0,0,0,0.06)", margin: "0 12px" }}
      />

      <div className="py-1.5">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all"
          style={{ color: "#dc2626" }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(239,68,68,0.06)" }}
          >
            <LogOut size={14} style={{ color: "#dc2626" }} />
          </div>
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
}

/* ─── Notification Bell ──────────────────────────────────────────────── */
function NotificationBell() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const notifs = [
    {
      icon: Sparkles,
      bg: "rgba(139,92,246,0.1)",
      color: "#7c3aed",
      title: "New inquiry on your listing",
      desc: "Someone is interested in your electrician service",
      time: "2m ago",
      unread: true,
    },
    {
      icon: TrendingUp,
      bg: "rgba(16,185,129,0.1)",
      color: "#059669",
      title: "Your listing hit 50 views",
      desc: "Professional Plumber is trending",
      time: "1h ago",
      unread: true,
    },
    {
      icon: Heart,
      bg: "rgba(239,68,68,0.08)",
      color: "#dc2626",
      title: "3 people saved your listing",
      desc: "AC repair service is popular",
      time: "3h ago",
      unread: false,
    },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2.5 rounded-xl transition-all duration-200"
        style={{ color: open ? "#002f34" : "#6b7280" }}
        aria-label="Notifications"
      >
        <Bell size={22} />
        <span
          className="absolute top-1.5 right-1.5 w-4 h-4 text-white text-[8px] font-bold rounded-full flex items-center justify-center"
          style={{ background: "#ef4444", border: "2px solid white" }}
        >
          3
        </span>
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-2 overflow-hidden"
          style={{
            width: 320,
            background: "white",
            borderRadius: 16,
            border: "1px solid rgba(0,47,52,0.08)",
            boxShadow: "0 8px 40px rgba(0,47,52,0.16)",
            animation: "dropIn 0.18s cubic-bezier(0.16,1,0.3,1)",
            zIndex: 50,
          }}
        >
          <div
            className="flex items-center justify-between px-4 py-3.5"
            style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}
          >
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold" style={{ color: "#002f34" }}>
                Notifications
              </h3>
              <span
                className="w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center"
                style={{ background: "#fef2f2", color: "#dc2626" }}
              >
                3
              </span>
            </div>
            <button
              className="text-xs font-semibold"
              style={{ color: "#17c8a3" }}
            >
              Mark all read
            </button>
          </div>

          <div style={{ maxHeight: 280, overflowY: "auto" }}>
            {notifs.map((n, i) => (
              <div
                key={i}
                className="flex items-start gap-3 px-4 py-3 cursor-pointer transition-all"
                style={{
                  background: n.unread
                    ? "rgba(23,200,163,0.02)"
                    : "transparent",
                  borderBottom: "1px solid rgba(0,0,0,0.04)",
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: n.bg }}
                >
                  <n.icon size={14} style={{ color: n.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-xs leading-snug"
                    style={{
                      fontWeight: n.unread ? 600 : 400,
                      color: "#1f2937",
                    }}
                  >
                    {n.title}
                  </p>
                  <p
                    className="text-[11px] mt-0.5 line-clamp-1"
                    style={{ color: "#6b7280" }}
                  >
                    {n.desc}
                  </p>
                  <p className="text-[10px] mt-1" style={{ color: "#9ca3af" }}>
                    {n.time}
                  </p>
                </div>
                {n.unread && (
                  <div
                    className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                    style={{ background: "#17c8a3" }}
                  />
                )}
              </div>
            ))}
          </div>

          <Link
            href="/notifications"
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-center text-xs font-semibold transition-colors"
            style={{
              color: "#17c8a3",
              borderTop: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            View all notifications →
          </Link>
        </div>
      )}
    </div>
  );
}

/* ─── Main Navbar ────────────────────────────────────────────────────── */
export default function Navbar() {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cityRef = useRef(null);
  const mobileCityRef = useRef(null);
  const profileRef = useRef(null);
  const { selectedCity, setSelectedCity } = useListingContext();

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsLoggedIn(!!localStorage.getItem("gharsedeal_token"));
    try {
      const recents = JSON.parse(
        localStorage.getItem("gharsedeal_recent_cities") || "[]",
      );
      if (recents[0] && !selectedCity) {
        console.log("Navbar: Initializing city from localStorage:", recents[0]);
        setSelectedCity(recents[0]);
      }
    } catch {}
  }, [selectedCity, setSelectedCity]);

  useEffect(() => {
    function onClickOutside(e) {
      const isInsideCity =
        (cityRef.current && cityRef.current.contains(e.target)) ||
        (mobileCityRef.current && mobileCityRef.current.contains(e.target));

      if (!isInsideCity) setCityOpen(false);

      if (profileRef.current && !profileRef.current.contains(e.target))
        setProfileOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  // Clear search query when navigating away from search page
  const pathname = usePathname();
  useEffect(() => {
    if (pathname !== "/search") {
      setSearchQuery("");
      setShowSuggestions(false);
    }
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = useCallback(
    (e) => {
      e.preventDefault();
      if (!searchQuery.trim()) return;
      const recentSearches = JSON.parse(
        localStorage.getItem("gharsedeal_recent_searches") || "[]",
      );
      localStorage.setItem(
        "gharsedeal_recent_searches",
        JSON.stringify(
          [
            searchQuery,
            ...recentSearches.filter((i) => i !== searchQuery),
          ].slice(0, 5),
        ),
      );
      const params = new URLSearchParams();
      params.set("search", searchQuery);
      if (selectedCity) params.set("city", selectedCity);
      router.push(`/search?${params.toString()}`);
    },
    [searchQuery, selectedCity, router],
  );

  const handleSuggestionSelect = useCallback(
    (suggestion) => {
      setSearchQuery(suggestion);
      setShowSuggestions(false);
      const params = new URLSearchParams();
      params.set("search", suggestion);
      if (selectedCity) params.set("city", selectedCity);
      router.push(`/search?${params.toString()}`);
    },
    [selectedCity, router],
  );

  const handleSearchInputChange = useCallback((e) => {
    const v = e.target.value;
    setSearchQuery(v);
    setShowSuggestions(v.length >= 2);
  }, []);
  const displayCity = selectedCity?.includes(",")
    ? selectedCity.split(",")[0]
    : selectedCity;

  return (
    <div className="sticky top-0 z-30">
      {/* ① Top utility strip */}
      {/* <div
        className="hidden sm:block"
        style={{ background: "#FFFFFF", borderBottom: "1px solid #E5E7EB" }}
      >
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-5">
            {[
              { href: "/", label: "Home" },
              { href: "/faq", label: "FAQ" },
              { href: "/safety", label: "Safety Tips", hideOnMd: true },
              { href: "/advertise", label: "Advertise" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link-item ${link.hideOnMd ? "hidden md:inline" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-5">
            <Link
              href="/saved"
              className="nav-link-item flex items-center gap-1.5"
            >
              <Heart size={14} /> Saved
            </Link>
            <Link
              href="/alerts"
              className="nav-link-item flex items-center gap-1.5"
            >
              <BellRing size={14} /> Alerts
            </Link>
          </div>
        </div>
      </div> */}

      {/* ② Main header */}
      <header
        className="w-full transition-all duration-300"
        style={{
          background: "#FFFFFF",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <div className="max-w-[1720px] mx-auto px-2 sm:px-4 py-2 flex items-center gap-3">
          {/* Mobile hamburger */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden flex items-center border rounded-md justify-center transition-all"
            style={{ color: "#6b7280", width: 42, height: 42 }}
            aria-label="Open menu"
          >
            <LayoutGrid size={30} strokeWidth={1.5} />
          </button>

          {/* Logo */}
          <Link href="/" className="hidden sm:flex items-center flex-shrink-0">
            <Image
              src={appLogo}
              alt="GharSeDeal Logo"
              width={183}
              height={45}
              priority
            />
          </Link>

          {/* Location picker */}
          <div ref={cityRef} className="relative hidden lg:block flex-shrink-0">
            <button
              onClick={() => setCityOpen(!cityOpen)}
              className="flex items-center gap-2.5 pl-2 px-3 py-2 rounded-full transition-all duration-200"
              aria-label={`Selected city: ${displayCity || "Select City"}. Click to change`}
              aria-expanded={cityOpen}
              style={{
                border: cityOpen
                  ? "1.5px solid #0481ff"
                  : "1.5px solid #000000",
                background: cityOpen ? "rgba(23,200,163,0.04)" : "white",
              }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: cityOpen ? "#0481ff" : "#f3f4f6" }}
              >
                <MapPin
                  size={13}
                  style={{ color: cityOpen ? "#ffffffff" : "#525353ff" }}
                />
              </div>
              <div className="text-left max-w-[96px]">
                <p
                  className="text-sm font-semibold truncate"
                  style={{ color: "#111827" }}
                >
                  {displayCity || "Select City"}
                </p>
              </div>
              <ChevronDown
                size={16}
                style={{
                  color: "#525353ff",
                  transition: "transform 0.2s",
                  transform: cityOpen ? "rotate(180deg)" : "none",
                }}
              />
            </button>

            {cityOpen && (
              <LocationDropdown
                selectedCity={selectedCity}
                onSelect={setSelectedCity}
                onClose={() => setCityOpen(false)}
              />
            )}
          </div>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="flex-1 flex items-center min-w-0"
            role="search"
            aria-label="Search listings"
          >
            <div
              className="flex-1 flex items-center rounded-full transition-all duration-200 relative"
              style={{
                border: isSearchFocused
                  ? "1.5px solid #0481ff"
                  : "1.5px solid #000000",
                background: isSearchFocused ? "white" : "#f9fafb",
              }}
            >
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchInputChange}
                  onFocus={() => {
                    setIsSearchFocused(true);
                    if (searchQuery.length >= 2) setShowSuggestions(true);
                  }}
                  onBlur={() => {
                    setIsSearchFocused(false);
                    setTimeout(() => setShowSuggestions(false), 200);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setShowSuggestions(false);
                      handleSearch(e);
                    }
                  }}
                  placeholder="Search services, items, jobs..."
                  aria-label="Search listings"
                  className="w-full bg-transparent px-4 py-2.5 sm:px-5 text-sm focus:outline-none nav-search-input"
                  style={{ color: "#111827", height: 42 }}
                />
                {!searchQuery && !isSearchFocused && (
                  <div className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <AnimatedPlaceholder />
                  </div>
                )}
              </div>

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setShowSuggestions(false);
                  }}
                  className="p-1.5 mr-1 transition-colors"
                  style={{ color: "#d1d5db" }}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}

              <button
                type="submit"
                className="flex items-center justify-center w-[52px] h-[42px] rounded-tr-full rounded-br-full transition-all"
                aria-label="Submit search"
                style={{
                  background: "#002f34",
                  color: searchQuery ? "white" : "#9ca3af",
                }}
              >
                <Search size={20} />
              </button>

              <SearchSuggestions
                query={searchQuery}
                onSelect={handleSuggestionSelect}
                isVisible={showSuggestions}
                onClose={() => setShowSuggestions(false)}
              />
            </div>
          </form>

          {/* Boost button for small devices - positioned to right of search box row */}
          <BoostButton variant="icon" />

          {/* Right actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Post button */}
            <Link
              href="/post"
              className="hidden md:flex items-center justify-center rounded-xl hover:shadow-lg hover:scale-[1.03] transition-all duration-300 active:scale-[0.97]"
            >
              <PostAdButton />
            </Link>
            <BoostButton />

            {isLoggedIn ? (
              <>
                <NotificationBell />

                {/* Chat */}
                <Link
                  href="/chat"
                  className="hidden sm:flex p-2.5 rounded-xl transition-all relative"
                  style={{ color: "#6b7280" }}
                  aria-label="Messages"
                >
                  <MessageCircle size={22} />
                  <span
                    className="absolute top-1.5 right-1.5 w-4 h-4 text-white text-[8px] font-bold rounded-full flex items-center justify-center"
                    style={{ background: "#002f34", border: "2px solid white" }}
                  >
                    2
                  </span>
                </Link>

                {/* Profile avatar */}
                <div ref={profileRef} className="relative hidden sm:block">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 p-1 rounded-xl transition-all"
                    style={{
                      background: profileOpen ? "#f3f4f6" : "transparent",
                    }}
                  >
                    <div className="relative">
                      <Image
                        src="https://i.pravatar.cc/150?img=1"
                        alt="Profile"
                        width={34}
                        height={34}
                        className="rounded-xl object-cover"
                        style={{ border: "2px solid rgba(23,200,163,0.35)" }}
                      />
                      <span
                        className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                        style={{ background: "#10b981", borderColor: "white" }}
                      />
                    </div>
                    <ChevronDown
                      size={13}
                      className="hidden lg:block"
                      style={{
                        color: "#9ca3af",
                        transition: "transform 0.2s",
                        transform: profileOpen ? "rotate(180deg)" : "none",
                      }}
                    />
                  </button>

                  {profileOpen && (
                    <ProfileDropdown
                      onClose={() => setProfileOpen(false)}
                      onLogout={() => {
                        localStorage.removeItem("gharsedeal_token");
                        setIsLoggedIn(false);
                        setProfileOpen(false);
                      }}
                    />
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-md font-semibold transition-all"
                  style={{ border: "1.5px solid #0481ff", color: "#0481ff" }}
                >
                  <User size={20} />
                  <span>Login</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile location bar */}
        <div
          ref={mobileCityRef}
          className="lg:hidden px-4 py-2 relative"
          style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}
        >
          <button
            onClick={() => setCityOpen(!cityOpen)}
            className="flex items-center gap-2 text-xs transition-colors"
            style={{ color: "#374151" }}
          >
            <MapPin size={12} style={{ color: "#17c8a3", flexShrink: 0 }} />
            <span className="font-semibold truncate">
              {displayCity || "Select your city"}
            </span>
            <ChevronDown
              size={12}
              style={{
                color: "#9ca3af",
                transform: cityOpen ? "rotate(180deg)" : "none",
                transition: "transform 0.2s",
              }}
            />
          </button>
          {cityOpen && (
            <div className="mobile-location-dropdown-wrapper">
              <LocationDropdown
                selectedCity={selectedCity}
                onSelect={(city) => {
                  console.log("Navbar (Mobile): Selected city:", city);
                  setSelectedCity(city);
                  setCityOpen(false);
                }}
                onClose={() => {
                  console.log("Navbar (Mobile): Closing dropdown");
                  setCityOpen(false);
                }}
              />
            </div>
          )}
        </div>
      </header>

      <MobileSidebarDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
