"use client";
import { useState, useCallback } from "react";
import { X, Copy, Check, Mail } from "lucide-react";

/* ─── Social platform configs ─────────────────────────────────────────── */
const PLATFORMS = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    color: "#25D366",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    getUrl: (url, text) =>
      `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`,
  },
  {
    id: "facebook",
    name: "Facebook",
    color: "#1877F2",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    getUrl: (url) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    id: "messenger",
    name: "Messenger",
    color: "#0099FF",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.301 2.246.464 3.443.464 6.627 0 12-4.975 12-11.111C24 4.974 18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8.2l3.131 3.26 5.887-3.26-6.559 6.763z" />
      </svg>
    ),
    getUrl: (url) =>
      `https://www.facebook.com/dialog/send?link=${encodeURIComponent(url)}&app_id=291494419107518&redirect_uri=${encodeURIComponent(url)}`,
  },
  {
    id: "x",
    name: "X (Twitter)",
    color: "#000000",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    getUrl: (url, text) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
  },
  {
    id: "viber",
    name: "Viber",
    color: "#7360F2",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M11.4 0C9.473.028 5.333.344 3.236 2.267 1.612 3.862.94 6.2.88 9.081c-.06 2.881-.137 8.283 5.076 9.858h.004l-.006 2.262s-.037.915.567 1.1c.731.227 1.16-.47 1.858-1.221.383-.412.912-.981 1.312-1.427 3.613.305 6.393-.39 6.709-.5.731-.253 4.87-.77 5.543-6.273.695-5.676-.335-9.269-2.183-10.875C18.067.914 14.632.074 11.4 0zm.283 1.945c2.88.054 5.89.68 7.524 2.095 1.566 1.357 2.393 4.47 1.786 9.412-.555 4.559-3.932 4.898-4.543 5.11-.261.091-2.676.683-5.716.455 0 0-2.264 2.735-2.97 3.454-.112.114-.245.154-.333.133-.124-.028-.158-.152-.156-.337l.02-3.748c-4.37-1.309-4.113-5.834-4.062-8.254.05-2.42.554-4.405 1.904-5.737 1.736-1.63 5.293-2.424 6.546-2.583z" />
      </svg>
    ),
    getUrl: (url, text) =>
      `viber://forward?text=${encodeURIComponent(`${text}\n${url}`)}`,
  },
  {
    id: "email",
    name: "Email",
    color: "#6B7280",
    icon: <Mail size={22} />,
    getUrl: (url, text) =>
      `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(`Check out this listing on GharSeDeal:\n\n${text}\n${url}`)}`,
  },
];

/* ─── ShareModal Component ────────────────────────────────────────────── */
export default function ShareModal({ isOpen, onClose, listing }) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/listing/${listing?.id}`
      : "";
  const shareText = listing?.title
  ? `${listing.title} — ₹ ${listing.price?.toLocaleString()}`
    : "";

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [shareUrl]);

  const handlePlatformClick = useCallback(
    (platform) => {
      const url = platform.getUrl(shareUrl, shareText);
      window.open(url, "_blank", "noopener,noreferrer,width=600,height=500");
    },
    [shareUrl, shareText],
  );

  if (!isOpen || !listing) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        style={{ animation: "fadeIn 0.2s ease-out" }}
      />

      {/* Modal */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md z-10 overflow-hidden"
        style={{ animation: "scaleIn 0.25s cubic-bezier(0.16,1,0.3,1)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-5 pt-5 pb-4 flex items-center justify-between"
          style={{ borderBottom: "1px solid #f0f0f0" }}
        >
          <h2
            id="share-modal-title"
            className="text-lg font-bold"
            style={{ color: "#002f34" }}
          >
            Share this ad
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
            aria-label="Close share dialog"
          >
            <X size={18} className="text-gray-500" />
          </button>
        </div>

        {/* Listing preview card */}
        <div className="px-5 pt-4 pb-3">
          <div
            className="flex gap-3 p-3 rounded-xl"
            style={{ background: "#f8f9fa", border: "1px solid #e5e7eb" }}
          >
            {listing.images?.[0] && (
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                <img
                  src={listing.images[0]}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p
                className="text-sm font-bold truncate"
                style={{ color: "#002f34" }}
              >
                ₹ {listing.price?.toLocaleString()}
              </p>
              <p className="text-xs text-gray-600 line-clamp-2 leading-snug mt-0.5">
                {listing.title}
              </p>
              {listing.city && (
                <p className="text-[10px] text-gray-400 mt-1">
                  📍 {listing.city}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Social share grid */}
        <div className="px-5 py-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            Share via
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {PLATFORMS.map((platform) => (
              <button
                key={platform.id}
                onClick={() => handlePlatformClick(platform)}
                className="flex flex-col items-center gap-2 py-3 px-2 rounded-xl transition-all hover:scale-105 active:scale-95"
                style={{
                  background: `${platform.color}08`,
                  border: `1px solid ${platform.color}18`,
                }}
                aria-label={`Share on ${platform.name}`}
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center"
                  style={{
                    background: `${platform.color}12`,
                    color: platform.color,
                  }}
                >
                  {platform.icon}
                </div>
                <span className="text-[11px] font-medium text-gray-600 leading-none">
                  {platform.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Copy link section */}
        <div className="px-5 pt-2 pb-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
            Or copy link
          </p>
          <div
            className="flex items-center gap-2 p-1 rounded-xl"
            style={{ background: "#f3f4f6", border: "1px solid #e5e7eb" }}
          >
            <input
              type="text"
              value={shareUrl}
              readOnly
              className="flex-1 bg-transparent px-3 py-2 text-sm text-gray-600 outline-none select-all truncate"
              onClick={(e) => e.target.select()}
            />
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all flex-shrink-0"
              style={
                copied
                  ? { background: "#10b981", color: "white" }
                  : { background: "#002f34", color: "white" }
              }
            >
              {copied ? (
                <>
                  <Check size={14} />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={14} />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
