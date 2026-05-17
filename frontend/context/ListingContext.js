"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { mockAPI } from "../lib/api";

// Split into two contexts so components that only need selectedCity
// don't re-render when listings change (and vice-versa)
const ListingDataContext = createContext(null);
const ListingUIContext = createContext(null);

export function ListingProvider({ children }) {
  const [listings, setListings] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [selectedCity, setSelectedCity] = useState("Delhi");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const recents = JSON.parse(
        localStorage.getItem("gharsedeal_recent_cities") || "[]",
      );
      if (recents[0]) {
        setSelectedCity(recents[0]);
      }
    } catch {
      // Keep default Delhi
    }
  }, []);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 10000000,
    sort: "newest",
  });

  const fetchListings = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await mockAPI.getListings(params);
      setListings(data);
    } catch (err) {
      console.error("Failed to fetch listings:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const selectCategory = useCallback((cat) => {
    setSelectedCategory(cat);
    setSelectedSubcategory(null);
  }, []);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  // Stable UI value — city, category, filters (changes less often)
  const uiValue = useMemo(
    () => ({
      selectedCategory,
      selectedSubcategory,
      selectedCity,
      filters,
      selectCategory,
      setSelectedSubcategory,
      setSelectedCity,
      updateFilters,
    }),
    [
      selectedCategory,
      selectedSubcategory,
      selectedCity,
      filters,
      selectCategory,
      updateFilters,
    ],
  );

  // Data value — listings + loading (changes on fetches)
  const dataValue = useMemo(
    () => ({
      listings,
      loading,
      setListings,
      fetchListings,
    }),
    [listings, loading, fetchListings],
  );

  return (
    <ListingUIContext.Provider value={uiValue}>
      <ListingDataContext.Provider value={dataValue}>
        {children}
      </ListingDataContext.Provider>
    </ListingUIContext.Provider>
  );
}

// Main hook — backward-compatible, merges both contexts
export const useListingContext = () => {
  const ui = useContext(ListingUIContext);
  const data = useContext(ListingDataContext);
  if (!ui || !data)
    throw new Error("useListingContext must be used inside ListingProvider");
  return { ...ui, ...data };
};

// Focused hooks for components that only need one slice
export const useListingUI = () => {
  const ctx = useContext(ListingUIContext);
  if (!ctx) throw new Error("useListingUI must be used inside ListingProvider");
  return ctx;
};

export const useListingData = () => {
  const ctx = useContext(ListingDataContext);
  if (!ctx)
    throw new Error("useListingData must be used inside ListingProvider");
  return ctx;
};

export default ListingUIContext;
