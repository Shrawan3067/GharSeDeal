"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Zap, TrendingUp, CheckCircle2, ArrowRight, Clock, Eye,
  Shield, ChevronRight, Sparkles, Star, Target, BarChart3, Award
} from "lucide-react";
import { BOOST_PLANS } from "../../lib/constants";

const STATS = [
  { label: "Avg. View Increase", value: "5x", icon: Eye },
  { label: "Faster Sales", value: "3x", icon: TrendingUp },
  { label: "Top Placement", value: "#1", icon: Target },
  { label: "Success Rate", value: "92%", icon: BarChart3 },
];

const USER_LISTINGS = [
  { id: 1, title: "iPhone 14 Pro Max - 256GB", price: "₹ 145,000", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=100", views: 234 },
  { id: 2, title: "Honda City 2021 Model", price: "₹ 45,00,000", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=100", views: 567 },
  { id: 3, title: "2 BHK Apartment in Lazimpat", price: "₹ 1,20,00,000", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=100", views: 89 },
];

const PAYMENT_METHODS = [
  { id: "esewa", name: "eSewa", icon: "💳" },
  { id: "khalti", name: "Khalti", icon: "🔵" },
  { id: "imepay", name: "IME Pay", icon: "📱" },
  { id: "bank", name: "Bank Transfer", icon: "🏦" },
];

const PLAN_ICONS = { basic: Zap, pro: Star, premium: Award };
const PLAN_GRADIENTS = { basic: "from-blue-500 to-blue-600", pro: "from-blue-600 to-blue-700", premium: "from-amber-500 to-orange-500" };

export default function BoostPage() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedListing, setSelectedListing] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("esewa");
  const [isProcessing, setIsProcessing] = useState(false);
  const [boostSuccess, setBoostSuccess] = useState(false);

  const handleBoost = async () => {
    if (!selectedListing || !selectedPlan) return;
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setBoostSuccess(true);
  };

  if (boostSuccess) {
    return (
      <div className="flex items-center justify-center p-4 py-16">
        <div className="bg-white rounded-3xl shadow-card p-8 md:p-12 max-w-md w-full text-center animate-scale-in border border-gray-100">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-blue-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-3 font-poppins">Boost Successful!</h1>
          <p className="text-muted mb-6">
            Your listing &ldquo;{selectedListing?.title}&rdquo; has been boosted for {selectedPlan?.duration}.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2.5 text-sm">
            {[
              ["Plan", selectedPlan?.name],
              ["Duration", selectedPlan?.duration],
              ["Highlights", selectedPlan?.highlights],
            ].map(([l, v]) => (
              <div key={l} className="flex justify-between">
                <span className="text-muted">{l}</span>
                <span className="font-semibold text-primary">{v}</span>
              </div>
            ))}
          </div>
          <button onClick={() => router.push("/dashboard")}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3.5 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all">
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl lg:rounded-3xl"
        style={{ background: "linear-gradient(135deg, #0481ff 0%, #0366d6 50%, #0254cc 100%)" }}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #ffffff, transparent)" }} />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #FF6B00, transparent)" }} />
          {[...Array(15)].map((_, i) => (
            <div key={i} className="absolute rounded-full animate-pulse"
              style={{
                width: Math.random() * 4 + 2, height: Math.random() * 4 + 2,
                top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
                background: "rgba(255,255,255,0.2)", animationDelay: `${Math.random() * 3}s`,
              }} />
          ))}
        </div>
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-5 border border-white/10">
                <Sparkles size={14} className="text-amber-400" />
                <span className="text-white/90 text-xs font-semibold">Sell Faster With Boost</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 font-poppins">
                Boost Your{" "}
                <span className="bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">Listing</span>
              </h1>
              <p className="text-base sm:text-lg text-white/75 max-w-xl mb-8 leading-relaxed">
                Get more views and sell faster by boosting your listing to the top of search results. Stand out from the crowd.
              </p>
              <a href="#select-listing"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-600/25">
                <Zap size={18} /> Start Boosting <ArrowRight size={16} />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-sm">
              {STATS.map((s) => (
                <div key={s.label}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/10 text-center hover:bg-white/15 transition-all group">
                  <s.icon size={20} className="text-blue-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-xl sm:text-2xl font-bold text-white">{s.value}</p>
                  <p className="text-[11px] text-white/60 font-medium mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-10 sm:py-14">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-1 h-5 bg-blue-600 rounded-full" />
            <h2 className="text-xl sm:text-2xl font-bold text-primary font-poppins">How Boosting Works</h2>
          </div>
          <p className="text-sm text-muted max-w-lg mx-auto">Three simple steps to get your listing to the top</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { step: "1", icon: Eye, title: "Select Listing", desc: "Choose the listing you want to boost from your active ads", color: "text-blue-500", bg: "bg-blue-50" },
            { step: "2", icon: Zap, title: "Choose Plan", desc: "Pick a boost plan that fits your budget and goals", color: "text-blue-600", bg: "bg-blue-50" },
            { step: "3", icon: TrendingUp, title: "Go Live", desc: "Pay securely and watch your views skyrocket instantly", color: "text-amber-500", bg: "bg-amber-50" },
          ].map((item) => (
            <div key={item.step}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 group relative">
              <span className="absolute top-4 right-4 text-4xl font-black text-gray-100 select-none">{item.step}</span>
              <div className={`w-11 h-11 ${item.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <item.icon size={20} className={item.color} />
              </div>
              <h3 className="font-bold text-primary text-sm mb-1.5">{item.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Boost Flow */}
      <section id="select-listing" className="pb-10 sm:pb-14">
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-5">
            {/* Step 1: Select Listing */}
            <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-5 sm:p-6">
              <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2 font-poppins">
                <span className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">1</span>
                Select Your Listing
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {USER_LISTINGS.map((listing) => {
                  const isActive = selectedListing?.id === listing.id;
                  return (
                    <button key={listing.id} onClick={() => setSelectedListing(listing)}
                      className={`relative p-4 rounded-xl border-2 transition-all text-left hover:-translate-y-0.5 ${
                        isActive ? "border-blue-600 bg-blue-50 shadow-lg shadow-blue-600/10" : "border-gray-100 hover:border-blue-600/30 hover:bg-gray-50 shadow-sm"
                      }`}>
                      {isActive && (
                        <div className="absolute top-3 right-3 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center animate-scale-in">
                          <CheckCircle2 size={14} className="text-white" />
                        </div>
                      )}
                      <div className="flex gap-3">
                        <img src={listing.image} alt={listing.title} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-primary text-sm truncate">{listing.title}</h3>
                          <p className="text-blue-600 font-bold text-sm">{listing.price}</p>
                          <div className="flex items-center gap-1 mt-1 text-xs text-muted">
                            <Eye size={12} /><span>{listing.views} views</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Choose Plan */}
            <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-5 sm:p-6">
              <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2 font-poppins">
                <span className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white text-sm font-bold">2</span>
                Choose Boost Plan
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {BOOST_PLANS.map((plan) => {
                  const isActive = selectedPlan?.id === plan.id;
                  const Icon = PLAN_ICONS[plan.id] || Zap;
                  const grad = PLAN_GRADIENTS[plan.id] || "from-accent to-accent-dark";
                  return (
                    <button key={plan.id} onClick={() => setSelectedPlan(plan)}
                      className={`relative p-5 rounded-2xl border-2 transition-all hover:-translate-y-1 ${
                        isActive ? "border-blue-600 bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg shadow-blue-600/15" : "border-gray-100 hover:border-blue-600/30 hover:bg-gray-50 shadow-sm"
                      } ${plan.popular ? "ring-2 ring-blue-600/20" : ""}`}>
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <span className="bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">MOST POPULAR</span>
                        </div>
                      )}
                      {isActive && (
                        <div className="absolute top-3 right-3 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center animate-scale-in">
                          <CheckCircle2 size={14} className="text-white" />
                        </div>
                      )}
                      <div className="text-center">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center mx-auto mb-3`}>
                          <Icon size={18} className="text-white" />
                        </div>
                        <h3 className="font-bold text-primary text-base">{plan.name}</h3>
                        <div className="mt-2">
                          <span className="text-2xl font-black text-primary">₹ {plan.price}</span>
                        </div>
                        <p className="text-muted text-xs mt-1">{plan.duration}</p>
                        <div className="mt-3 pt-3 border-t border-gray-100 space-y-1.5">
                          <div className="flex items-center justify-center gap-1 text-xs font-semibold text-primary">
                            <TrendingUp size={12} className="text-accent" />
                            <span>{plan.highlights} highlights</span>
                          </div>
                          {plan.badge && (
                            <span className="inline-block bg-amber-50 text-amber-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-200">{plan.badge}</span>
                          )}
                          {plan.extra && <p className="text-[10px] text-accent font-medium">{plan.extra}</p>}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Payment */}
            <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-5 sm:p-6">
              <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2 font-poppins">
                <span className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">3</span>
                Select Payment Method
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PAYMENT_METHODS.map((m) => {
                  const isActive = paymentMethod === m.id;
                  return (
                    <button key={m.id} onClick={() => setPaymentMethod(m.id)}
                      className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 hover:-translate-y-0.5 ${
                        isActive ? "border-accent bg-accent/5 shadow-md shadow-accent/10" : "border-gray-100 hover:border-accent/30 hover:bg-gray-50 shadow-sm"
                      }`}>
                      <span className="text-2xl">{m.icon}</span>
                      <span className="text-xs font-semibold text-primary">{m.name}</span>
                      {isActive && (
                        <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center animate-scale-in">
                          <CheckCircle2 size={10} className="text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="lg:col-span-1 space-y-5">
            <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-5 sm:p-6 sticky top-24">
              <h2 className="text-lg font-bold text-primary mb-4 font-poppins flex items-center gap-2">
                <Zap size={18} className="text-accent" /> Boost Summary
              </h2>
              {selectedListing ? (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-[10px] text-muted font-semibold uppercase tracking-wider mb-1">Selected Listing</p>
                    <p className="font-semibold text-primary text-sm">{selectedListing.title}</p>
                    <p className="text-accent font-bold text-sm">{selectedListing.price}</p>
                  </div>
                  {selectedPlan && (
                    <div className="bg-accent/5 rounded-xl p-4 border border-accent/15">
                      <p className="text-[10px] text-muted font-semibold uppercase tracking-wider mb-1">Boost Plan</p>
                      <p className="font-bold text-primary">{selectedPlan.name}</p>
                      <p className="text-xs text-muted">{selectedPlan.duration} · {selectedPlan.highlights} highlights</p>
                    </div>
                  )}
                  <div className="border-t border-gray-100 pt-4 space-y-2">
                    {[["Boost Price", selectedPlan ? `₹ ${selectedPlan.price}` : "-"], ["Service Fee", "₹ 0"]].map(([l, v]) => (
                      <div key={l} className="flex justify-between text-sm">
                        <span className="text-muted">{l}</span>
                        <span className="font-semibold text-primary">{v}</span>
                      </div>
                    ))}
                    <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-100">
                      <span className="text-primary">Total</span>
                      <span className="text-accent">{selectedPlan ? `₹ ${selectedPlan.price}` : "₹ 0"}</span>
                    </div>
                  </div>
                  <button onClick={handleBoost}
                    disabled={!selectedListing || !selectedPlan || isProcessing}
                    className={`w-full py-3.5 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${
                      !selectedListing || !selectedPlan || isProcessing
                        ? "bg-gray-300 cursor-not-allowed"
                        : "bg-gradient-to-r from-accent to-accent-dark hover:shadow-lg hover:shadow-accent/25 hover:scale-[1.02]"
                    }`}>
                    {isProcessing ? (
                      <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
                    ) : (
                      <><Zap size={18} /> Boost Now</>
                    )}
                  </button>
                  <div className="flex items-center gap-2 text-[11px] text-muted justify-center">
                    <Shield size={12} />
                    <span>Secure payment via {PAYMENT_METHODS.find(m => m.id === paymentMethod)?.name}</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap size={24} className="text-gray-300" />
                  </div>
                  <p className="text-sm text-muted">Select a listing and plan to see summary</p>
                </div>
              )}
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-5 sm:p-6">
              <h3 className="font-bold text-primary mb-3 flex items-center gap-2 font-poppins">
                <TrendingUp size={16} className="text-accent" /> Boost Benefits
              </h3>
              <ul className="space-y-2.5">
                {[
                  "Top placement in search results",
                  "Up to 5x more views",
                  "Faster selling time",
                  "Featured badge on listing",
                  "Priority in category pages",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-gray-700">
                    <CheckCircle2 size={14} className="text-accent flex-shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-6 bg-amber-50 border border-amber-200/60 rounded-2xl p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Clock size={18} className="text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-primary mb-1 text-sm">Important Information</h3>
              <p className="text-xs text-muted leading-relaxed">
                Boosted listings appear at the top of search results for the selected duration.
                All boost requests are reviewed within 24 hours. Payments are non-refundable once the boost is activated.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
