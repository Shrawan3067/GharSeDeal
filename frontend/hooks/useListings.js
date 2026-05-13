'use client';
import { useState, useEffect } from 'react';
import { mockAPI } from '../lib/api';
import { MOCK_LISTINGS } from '../lib/mockData';

export function useListings(params = {}) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    mockAPI.getListings(params)
      .then(({ data }) => { if (!cancelled) { setListings(data); setLoading(false); } })
      .catch((err) => { if (!cancelled) { setError(err.message); setLoading(false); } });
    return () => { cancelled = true; };
  }, [params.category, params.city, params.search]);

  return { listings, loading, error };
}

export function useListing(id) {
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    mockAPI.getListing(id)
      .then((data) => { setListing(data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, [id]);

  return { listing, loading, error };
}
