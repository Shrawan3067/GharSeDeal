'use client';
import { useState, useEffect, useRef, memo } from 'react';

const AD_DATA = [
  {
    id: 1,
    title: 'Premium Services',
    description: 'Get verified professionals for all your needs',
    bgColor: 'bg-gray-900',
    textColor: 'text-white',
    borderColor: 'border-gray-700'
  },
  {
    id: 2,
    title: 'Boost Your Listing',
    description: 'Reach 10x more customers with featured ads',
    bgColor: 'bg-black',
    textColor: 'text-white',
    borderColor: 'border-gray-800'
  },
  {
    id: 3,
    title: 'Business Solutions',
    description: 'Grow your business with our tools',
    bgColor: 'bg-gray-900',
    textColor: 'text-white',
    borderColor: 'border-gray-700'
  },
  {
    id: 4,
    title: 'Advertise Here',
    description: 'Promote your business to thousands',
    bgColor: 'bg-black',
    textColor: 'text-white',
    borderColor: 'border-gray-800'
  }
];

function AdSidebar({ position = 'left' }) {
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  const containerRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const startInterval = () => {
      if (intervalRef.current) return; // already running
      intervalRef.current = setInterval(() => {
        setCurrentAdIndex((prev) => (prev + 1) % AD_DATA.length);
      }, 5000);
    };

    const stopInterval = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    // Only rotate when the sidebar is in the viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          startInterval();
        } else {
          stopInterval();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);

    // Also pause when tab is hidden
    const onVisChange = () => {
      if (document.hidden) stopInterval();
      else if (el.getBoundingClientRect().top < window.innerHeight) startInterval();
    };
    document.addEventListener('visibilitychange', onVisChange);

    return () => {
      stopInterval();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, []);

  const currentAd = AD_DATA[currentAdIndex];

  return (
    <aside ref={containerRef} className="w-[140px] xl:w-[160px] 2xl:w-[200px] flex-shrink-0">
      <div className="space-y-4">
        {/* Main Ad */}
        <div className={`${currentAd.bgColor} ${currentAd.borderColor} border rounded-xl p-4 text-center transition-all duration-500`}>
          <div className="mb-3">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg mx-auto mb-2 flex items-center justify-center">
              <span className="text-black font-bold text-sm">AD</span>
            </div>
          </div>
          <h3 className={`${currentAd.textColor} text-xs font-bold mb-2 uppercase tracking-wider`}>
            {currentAd.title}
          </h3>
          <p className={`${currentAd.textColor} text-[10px] opacity-80 leading-relaxed mb-3`}>
            {currentAd.description}
          </p>
          <button className="w-full bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-bold py-2 px-3 rounded-lg transition-colors">
            Learn More
          </button>
        </div>

        {/* Smaller Banner Ads */}
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="bg-gray-900 border border-gray-700 rounded-lg p-3 text-center">
              <div className="w-6 h-6 bg-gradient-to-br from-amber-400 to-amber-600 rounded mx-auto mb-2 flex items-center justify-center">
                <span className="text-black font-bold text-[8px]">AD</span>
              </div>
              <p className="text-white text-[9px] font-medium mb-2">
                {i === 1 ? 'Promote Your Service' : 'Get Featured'}
              </p>
              <button className="text-amber-400 hover:text-amber-300 text-[8px] font-semibold underline">
                Click Here
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Square Ad */}
        <div className="bg-black border border-gray-800 rounded-xl p-4 text-center">
          <div className="w-full aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg mb-3 flex items-center justify-center">
            <span className="text-gray-600 text-lg font-bold">300x250</span>
          </div>
          <p className="text-white text-[9px] font-medium mb-2">Your Ad Here</p>
          <button className="text-amber-400 hover:text-amber-300 text-[8px] font-semibold">
            Contact Us
          </button>
        </div>
      </div>
    </aside>
  );
}

export default memo(AdSidebar);
