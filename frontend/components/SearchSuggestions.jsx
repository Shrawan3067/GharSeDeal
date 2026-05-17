"use client";
import { useState, useEffect, useRef } from "react";
import { Search, Clock, TrendingUp, MapPin } from "lucide-react";

const SEARCH_SUGGESTIONS = {
  popular: [
    "Electrician Delhi",
    "Plumber Mumbai",
    "Rooms for Rent",
    "IT Jobs India",
    "Web Design Services",
    "Home Tutor",
    "Car Rental",
    "Photography Services",
    "Event Management",
    "Digital Marketing",
    "iPhone Repair",
    "Mobile Phone Repair",
    "Laptop Repair",
    "AC Repair Services",
    "Home Cleaning Services",
    "Packers and Movers",
    "Beauty Parlor",
    "Gym Membership",
    "Yoga Classes",
    "Online Courses",
    "Food Delivery",
    "Grocery Delivery",
    "Laundry Services",
    "Car Mechanic",
    "Bike Repair",
    "Wedding Photography",
    "Catering Services",
    "Interior Design",
    "Construction Services",
    "Real Estate",
    "Travel Agency",
    "Hotel Booking",
    "Taxi Service",
    "Airport Transfer",
    "Tour Guide",
    "Trekking Guide",
    "Mountaineering Equipment",
    "Camping Gear",
    "Solar Panel Installation",
    "Generator Repair",
    "Water Tank Cleaning",
    "Pest Control",
    "Gardening Services",
    "Painting Services",
    "Carpenter",
    "Welder",
    "Fabrication Work",
    "Printing Services",
    "Computer Repair",
    "Data Recovery",
    "Software Development",
    "Mobile App Development",
    "SEO Services",
    "Social Media Marketing",
    "Content Writing",
    "Translation Services",
    "Legal Services",
    "Accounting Services",
    "Business Consulting",
    "Financial Advisor",
    "Insurance Agent",
    "Loan Services",
    "Education Consultancy",
    "Study Abroad",
    "Language Classes",
    "Music Classes",
    "Dance Classes",
    "Art Classes",
    "Driving School",
    "Fitness Trainer",
    "Nutritionist",
    "Doctor Appointment",
    "Dental Clinic",
    "Eye Clinic",
    "Physiotherapy",
    "Ambulance Service",
    "Blood Bank",
    "Medical Store",
    "Pathology Lab",
  ],
  recent: [], // Will be populated from localStorage
  locations: [
    "Mumbai",
    "Delhi",
    "Bengaluru",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
    "Chandigarh",
    "Amritsar",
    "Ludhiana",
    "Patiala",
    "Jalandhar",
    "Mohali",
    "Surat",
    "Vadodara",
    "Indore",
    "Bhopal",
    "Kanpur",
    "Varanasi",
    "Agra",
    "Patna",
    "Ranchi",
    "Bhubaneswar",
    "Visakhapatnam",
    "Kochi",
    "Thiruvananthapuram",
    "Coimbatore",
    "Madurai",
    "Nagpur",
    "Nashik",
    "Goa",
    "Shimla",
    "Dehradun",
    "Srinagar",
    "Guwahati",
    "Shillong",
    "Imphal",
    "Aizawl",
    "Gangtok",
    "Itanagar",
    "Raipur",
    "Jodhpur",
    "Udaipur",
  ],
};

export default function SearchSuggestions({
  query,
  onSelect,
  isVisible,
  onClose,
}) {
  const [suggestions, setSuggestions] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const suggestionsRef = useRef(null);

  // Filter suggestions based on query
  useEffect(() => {
    if (!query || query.length < 2) {
      setSuggestions([]);
      return;
    }

    const filtered = [];
    const queryLower = query.toLowerCase();

    // Popular searches matching query
    const popularMatches = SEARCH_SUGGESTIONS.popular.filter((item) =>
      item.toLowerCase().includes(queryLower),
    );

    // Location matches
    const locationMatches = SEARCH_SUGGESTIONS.locations
      .filter((item) => item.toLowerCase().includes(queryLower))
      .map((item) => `${item} - Services`);

    // Get recent searches from localStorage - FIXED KEY NAME
    let recentSearches = JSON.parse(
      localStorage.getItem("gharsedeal_recent_searches") || "[]",
    );

    // Add some test data if localStorage is empty
    if (recentSearches.length === 0) {
      recentSearches = [
        "iPhone Repair",
        "Mobile Phone Repair",
        "Laptop Repair",
      ];
      localStorage.setItem(
        "gharsedeal_recent_searches",
        JSON.stringify(recentSearches),
      );
    }

    const recentMatches = recentSearches.filter((item) =>
      item.toLowerCase().includes(queryLower),
    );

    if (recentMatches.length > 0) {
      filtered.push(
        ...recentMatches.slice(0, 3).map((item) => ({
          text: item,
          type: "recent",
        })),
      );
    }

    if (popularMatches.length > 0) {
      filtered.push(
        ...popularMatches.slice(0, 3).map((item) => ({
          text: item,
          type: "popular",
        })),
      );
    }

    if (locationMatches.length > 0) {
      filtered.push(
        ...locationMatches.slice(0, 2).map((item) => ({
          text: item,
          type: "location",
        })),
      );
    }

    // If no matches found, show some popular suggestions as fallback
    if (filtered.length === 0) {
      const fallbackSuggestions = [
        "iPhone Repair",
        "Mobile Phone Repair",
        "Laptop Repair",
        "Electrician Delhi",
        "Rooms for Rent",
        "IT Jobs India",
      ]
        .slice(0, 4)
        .map((item) => ({
          text: item,
          type: "popular",
        }));

      filtered.push(...fallbackSuggestions);
    }

    setSuggestions(filtered.slice(0, 6)); // Max 6 suggestions
    setSelectedIndex(-1);
  }, [query]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isVisible || suggestions.length === 0) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < suggestions.length - 1 ? prev + 1 : 0,
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev > 0 ? prev - 1 : suggestions.length - 1,
          );
          break;
        case "Enter":
          e.preventDefault();
          if (selectedIndex >= 0) {
            onSelect(suggestions[selectedIndex].text);
          }
          break;
        case "Escape":
          onClose();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isVisible, suggestions, selectedIndex, onClose]);

  const getIcon = (type) => {
    switch (type) {
      case "recent":
        return <Clock size={14} className="text-muted" />;
      case "popular":
        return <TrendingUp size={14} className="text-accent" />;
      case "location":
        return <MapPin size={14} className="text-primary" />;
      default:
        return <Search size={14} className="text-muted" />;
    }
  };

  const getLabel = (type) => {
    switch (type) {
      case "recent":
        return "Recent";
      case "popular":
        return "Popular";
      case "location":
        return "Location";
      default:
        return "";
    }
  };

  if (!isVisible || suggestions.length === 0) {
    return null;
  }

  return (
    <div
      ref={suggestionsRef}
      className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-xl shadow-lg z-[9999] max-h-64 overflow-y-auto"
      style={{ zIndex: 9999 }}
    >
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSelect(suggestion.text)}
          className={`w-full px-3 py-2 flex items-center gap-3 text-left hover:bg-accent/10 transition-colors ${
            index === selectedIndex ? "bg-accent/10" : ""
          }`}
        >
          <div className="flex-shrink-0">{getIcon(suggestion.type)}</div>
          <div className="flex-1 min-w-0">
            <div className="text-sm text-secondary truncate">
              {suggestion.text}
            </div>
            <div className="text-xs text-muted">
              {getLabel(suggestion.type)}
            </div>
          </div>
        </button>
      ))}

      {suggestions.length === 0 && (
        <div className="px-3 py-4 text-center text-muted text-sm">
          No suggestions found
        </div>
      )}
    </div>
  );
}
