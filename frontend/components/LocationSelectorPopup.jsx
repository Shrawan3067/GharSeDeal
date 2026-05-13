'use client';
import { useState, useEffect, useRef } from 'react';
import { MapPin, X } from 'lucide-react';

export default function LocationSelectorPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const popupRef = useRef(null);
  const locationSelectorRef = useRef(null);

  useEffect(() => {
    // Check if popup has already been shown in this session
    const hasShownPopup = sessionStorage.getItem('locationPopupShown');
    
    if (hasShownPopup) {
      return; // Don't show popup if already shown in this session
    }
    
    // Wait for DOM to be ready
    const timer = setTimeout(() => {
      const locationSelector = document.querySelector('[data-location-selector="true"]');
      
      if (locationSelector) {
        const rect = locationSelector.getBoundingClientRect();
        
        // Position popup just below the location selector
        setPosition({
          top: rect.bottom + 10,
          left: rect.left + rect.width / 2 - 150 // Center the popup
        });
        
        setIsVisible(true);
        
        // Mark popup as shown in this session
        sessionStorage.setItem('locationPopupShown', 'true');
        
        // Add click handler to location selector to close popup
        const handleLocationSelectorClick = () => {
          setIsVisible(false);
        };
        
        locationSelector.addEventListener('click', handleLocationSelectorClick);
        
        return () => {
          locationSelector.removeEventListener('click', handleLocationSelectorClick);
        };
      }
    }, 1000); // Wait 1 second for page to fully load
    
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop overlay - excludes navbar area */}
      <div 
        className="fixed left-0 right-0 bottom-0 bg-black/20 backdrop-blur-sm z-40"
        style={{ top: '88px' }} // Start below navbar (navbar height)
        onClick={handleClose}
      />
      
      {/* Popup content with CSS arrow */}
      <div
        ref={popupRef}
        className="fixed z-50 bg-white rounded-2xl shadow-2xl border-2 border-primary p-4 max-w-[300px] animate-in fade-in slide-in-from-top-2 duration-300"
        style={{
          top: position.top,
          left: position.left
        }}
      >
        {/* CSS Arrow pointing up */}
        <div 
          className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-b-[12px] border-b-primary"
          style={{
            filter: 'drop-shadow(0 -2px 4px rgba(0,0,0,0.1))'
          }}
        />
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-muted hover:text-primary transition-colors"
        >
          <X size={16} />
        </button>
        
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
            <MapPin size={18} className="text-accent" />
          </div>
          <div>
            <h3 className="font-bold text-primary text-sm">Choose Your Location</h3>
            <p className="text-xs text-muted">Find services near you</p>
          </div>
        </div>
        
        <p className="text-xs text-secondary leading-relaxed mb-3">
          Select your city to see listings and services available in your area. Get personalized results based on your location.
        </p>
        
        <button
          onClick={handleClose}
          className="w-full bg-primary text-white text-xs font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors"
        >
          Got it!
        </button>
      </div>
    </>
  );
}
