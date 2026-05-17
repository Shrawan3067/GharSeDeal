'use client';
import { memo } from 'react';

function GoogleAdCard() {
  return (
    <div className="w-full bg-black border border-gray-800 rounded-lg p-4 text-center overflow-hidden mb-6 mt-6 shadow-xl relative group">
      {/* Sparkle effects */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>

      <div className="relative flex flex-col items-center justify-between gap-4">
        {/* Ad Placeholder Box */}
        <div className="w-full md:w-[728px] h-[90px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center border border-gray-700/50 shadow-inner flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-amber-500 rounded text-black text-[10px] font-black flex items-center justify-center">AD</span>
            <span className="text-gray-500 font-medium text-sm tracking-widest">728 x 90 LEADERBOARD</span>
          </div>
        </div>

        {/* Ad Info/CTA */}
        <div className="flex flex-col items-center md:items-end justify-center min-w-0 pr-2">
          <p className="text-white text-sm font-bold mb-1">Promote Your Business</p>
          <p className="text-gray-400 text-xs mb-3 text-center md:text-right">Reach thousands of customers daily on GharSeDeal.</p>
          <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-bold py-2 px-5 rounded-lg transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_20px_rgba(245,158,11,0.5)] active:scale-95">
            Advertise With Us
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(GoogleAdCard);
