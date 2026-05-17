'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const SavedListingsContext = createContext(null);

export function SavedListingsProvider({ children }) {
  const [savedListings, setSavedListings] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load saved listings from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('gharsedeal_saved_listings');
      if (stored) {
        const parsed = JSON.parse(stored);
        setSavedListings(parsed);
      }
    } catch (error) {
      console.error('Failed to load saved listings:', error);
    }
  }, []);

  // Save to localStorage whenever savedListings changes
  useEffect(() => {
    try {
      localStorage.setItem('gharsedeal_saved_listings', JSON.stringify(savedListings));
    } catch (error) {
      console.error('Failed to save listings to localStorage:', error);
    }
  }, [savedListings]);

  const toggleSaveListing = useCallback((listing) => {
    setSavedListings(prev => {
      const isSaved = prev.some(saved => saved.id === listing.id);
      
      if (isSaved) {
        // Remove from saved
        return prev.filter(saved => saved.id !== listing.id);
      } else {
        // Add to saved with timestamp
        return [...prev, {
          ...listing,
          savedAt: new Date().toISOString(),
          savedDate: new Date(),
          savedNote: '',
          isAvailable: true,
          priceAlert: false
        }];
      }
    });
  }, []);

  const isListingSaved = useCallback((listingId) => {
    return savedListings.some(saved => saved.id === listingId);
  }, [savedListings]);

  const removeSavedListing = useCallback((listingId) => {
    setSavedListings(prev => prev.filter(saved => saved.id !== listingId));
  }, []);

  const updateSavedNote = useCallback((listingId, note) => {
    setSavedListings(prev => 
      prev.map(saved => 
        saved.id === listingId 
          ? { ...saved, savedNote: note }
          : saved
      )
    );
  }, []);

  const togglePriceAlert = useCallback((listingId) => {
    setSavedListings(prev => 
      prev.map(saved => 
        saved.id === listingId 
          ? { ...saved, priceAlert: !saved.priceAlert }
          : saved
      )
    );
  }, []);

  const getSavedCount = useCallback(() => {
    return savedListings.length;
  }, [savedListings]);

  const value = {
    savedListings,
    loading,
    toggleSaveListing,
    isListingSaved,
    removeSavedListing,
    updateSavedNote,
    togglePriceAlert,
    getSavedCount
  };

  return (
    <SavedListingsContext.Provider value={value}>
      {children}
    </SavedListingsContext.Provider>
  );
}

export const useSavedListings = () => {
  const ctx = useContext(SavedListingsContext);
  if (!ctx) throw new Error('useSavedListings must be used inside SavedListingsProvider');
  return ctx;
};

export default SavedListingsContext;
