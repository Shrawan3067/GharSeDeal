"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Megaphone, TrendingUp, Eye, Users, Target, BarChart3,
  CheckCircle2, ArrowRight, Zap, Star, Shield, Clock,
  ChevronRight, Sparkles, Globe, MessageCircle, Mail, Phone
} from "lucide-react";

const AD_PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "4,999",
    period: "/month",
    description: "Perfect for small businesses getting started",
    features: [
      "Banner ad on homepage",
      "Up to 5,000 impressions/month",
      "Basic analytics dashboard",
      "Email support",
      "1 ad creative",
    ],
    icon: Zap,
    gradient: "from-blue-500 to-blue-600",
    popular: false,
  },
  {
    id: "growth",
    name: "Growth",
    price: "12,999",
    period: "/month",
    description: "Ideal for growing businesses seeking more reach",
    features: [
      "Premium banner placements",
      "Up to 25,000 impressions/month",
      "Advanced analytics & reporting",
      "Priority email & chat support",
      "3 ad creatives with A/B testing",
      "Category page sponsorship",
      "Targeted city-level ads",
    ],
    icon: TrendingUp,
    gradient: "from-blue-600 to-blue-700",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large brands needing maximum visibility",
    features: [
      "Exclusive homepage takeover",
      "Unlimited impressions",
      "Dedicated account manager",
      "24/7 priority support",
      "Unlimited ad creatives",
      "Custom landing pages",
      "API access for ad management",
      "Cross-platform promotion",
    ],
    icon: Star,
    gradient: "from-amber-500 to-orange-500",
    popular: false,
  },
];

const STATS = [
  { label: "Monthly Users", value: "50K+", icon: Users },
  { label: "Daily Impressions", value: "200K+", icon: Eye },
  { label: "Cities Covered", value: "28+", icon: Globe },
  { label: "Avg. CTR", value: "3.2%", icon: Target },
];

const AD_FORMATS = [
  {
    title: "Banner Ads",
    desc: "High-visibility banners on homepage and listing pages",
    size: "728×90 / 300×250",
    icon: "🖼️",
  },
  {
    title: "Sponsored Listings",
    desc: "Your business pinned at the top of search results",
    size: "Native format",
    icon: "📌",
  },
  {
    title: "Category Sponsorship",
    desc: "Own an entire category page with exclusive branding",
    size: "Full-width",
    icon: "🏷️",
  },
  {
    title: "Push Notifications",
    desc: "Reach users directly with targeted push messages",
    size: "Title + 40 chars",
    icon: "🔔",
  },
];

const TESTIMONIALS = [
  {
    name: "Rajesh Shrestha",
    company: "AutoHub Nepal",
    text: "Our vehicle listings got 5x more inquiries after advertising on Suwidh. Best ROI we've seen!",
    rating: 5,
  },
  {
    name: "Anita Gurung",
    company: "HomeDecor Kathmandu",
    text: "The targeted city-level ads helped us reach customers right in our delivery zones. Sales doubled!",
    rating: 5,
  },
  {
    name: "Bikram Thapa",
    company: "TechRepair Pro",
    text: "Category sponsorship brought our service business to the forefront. Highly recommend Growth plan.",
    rating: 5,
  },
];

const FAQS = [
  {
    q: "How do I get started with advertising?",
    a: "Simply choose a plan that fits your budget, fill out the contact form, and our team will set up your campaign within 24 hours.",
  },
  {
    q: "Can I target specific cities or categories?",
    a: "Yes! Our Growth and Enterprise plans offer city-level and category-level targeting across all 28+ cities we serve in Nepal.",
  },
  {
    q: "What ad formats do you support?",
    a: "We support banner ads (multiple sizes), sponsored listings, category sponsorships, and push notifications.",
  },
  {
    q: "How do I track my ad performance?",
    a: "All plans include an analytics dashboard with impressions, clicks, CTR, and conversion tracking in real-time.",
  },
  {
    q: "Can I change my plan later?",
    a: "Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect in the next billing cycle.",
  },
];

export default function AdvertisePage() {
  const [selectedPlan, setSelectedPlan] = useState("growth");
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", company: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
    setFormData({ name: "", email: "", phone: "", company: "", message: "" });
  };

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
          {[...Array(20)].map((_, i) => (
            <div key={i} className="absolute rounded-full animate-pulse"
              style={{
                width: Math.random() * 4 + 2,
                height: Math.random() * 4 + 2,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                background: "rgba(255,255,255,0.2)",
                animationDelay: `${Math.random() * 3}s`,
              }} />
          ))}
        </div>

        <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-5 border border-white/10">
                <Sparkles size={14} className="text-amber-400" />
                <span className="text-white/90 text-xs font-semibold">Nepal&apos;s Fastest Growing Marketplace</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 font-poppins">
                Advertise on{" "}
                <span className="bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">Suwidh</span>
              </h1>
              <p className="text-base sm:text-lg text-white/75 max-w-xl mb-8 leading-relaxed">
                Reach thousands of active buyers and sellers across Nepal. Put your brand in front of the right audience with our premium advertising solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <a href="#plans"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-600/25">
                  <Megaphone size={18} /> View Plans <ArrowRight size={16} />
                </a>
                <a href="#contact"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-xl border border-white/15 transition-all">
                  <MessageCircle size={18} /> Contact Sales
                </a>
              </div>
            </div>

            {/* Stats grid */}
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

      {/* Why Advertise */}
      <section className="py-10 sm:py-14">
        <div className="text-center mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-1 h-5 bg-blue-600 rounded-full" />
            <h2 className="text-xl sm:text-2xl font-bold text-primary font-poppins">Why Advertise With Us?</h2>
          </div>
          <p className="text-sm text-muted max-w-lg mx-auto">Suwidh connects your business with Nepal&apos;s most engaged online marketplace audience</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Eye, title: "High Visibility", desc: "200K+ daily impressions across all pages", color: "text-blue-500", bg: "bg-blue-50" },
            { icon: Target, title: "Precision Targeting", desc: "Target by city, category, and user behavior", color: "text-blue-600", bg: "bg-blue-50" },
            { icon: BarChart3, title: "Real-Time Analytics", desc: "Track impressions, clicks, and conversions live", color: "text-purple-500", bg: "bg-purple-50" },
            { icon: Shield, title: "Brand Safe", desc: "All ads reviewed for quality and compliance", color: "text-amber-500", bg: "bg-amber-50" },
          ].map((item) => (
            <div key={item.title}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 group">
              <div className={`w-11 h-11 ${item.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <item.icon size={20} className={item.color} />
              </div>
              <h3 className="font-bold text-primary text-sm mb-1.5">{item.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ad Formats */}
      <section className="py-10 sm:py-14">
        <div className="text-center mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-1 h-5 bg-boost rounded-full" />
            <h2 className="text-xl sm:text-2xl font-bold text-primary font-poppins">Ad Formats</h2>
          </div>
          <p className="text-sm text-muted max-w-lg mx-auto">Multiple formats to suit every campaign goal</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {AD_FORMATS.map((f) => (
            <div key={f.title}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1">
              <span className="text-3xl mb-3 block">{f.icon}</span>
              <h3 className="font-bold text-primary text-sm mb-1">{f.title}</h3>
              <p className="text-xs text-muted mb-3 leading-relaxed">{f.desc}</p>
              <span className="inline-block text-[10px] font-semibold bg-gray-100 text-muted px-2.5 py-1 rounded-full">{f.size}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Plans */}
      <section id="plans" className="py-10 sm:py-14">
        <div className="text-center mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-1 h-5 bg-blue-600 rounded-full" />
            <h2 className="text-xl sm:text-2xl font-bold text-primary font-poppins">Advertising Plans</h2>
          </div>
          <p className="text-sm text-muted max-w-lg mx-auto">Transparent pricing for every business size</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {AD_PLANS.map((plan) => {
            const isSelected = selectedPlan === plan.id;
            return (
              <div key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`relative bg-white rounded-2xl p-6 border-2 transition-all cursor-pointer hover:-translate-y-1 ${
                  isSelected
                    ? "border-blue-600 shadow-lg shadow-blue-600/15"
                    : "border-gray-100 shadow-card hover:shadow-card-hover hover:border-blue-600/30"
                } ${plan.popular ? "ring-2 ring-blue-600/20" : ""}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                {isSelected && (
                  <div className="absolute top-4 right-4 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={14} className="text-white" />
                  </div>
                )}

                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-4`}>
                  <plan.icon size={18} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-primary">{plan.name}</h3>
                <p className="text-xs text-muted mt-1 mb-4">{plan.description}</p>

                <div className="mb-5">
                  <span className="text-3xl font-black text-primary">₹ {plan.price}</span>
                  <span className="text-sm text-muted">{plan.period}</span>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-gray-700">
                      <CheckCircle2 size={14} className="text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a href="#contact"
                  className={`block w-full text-center py-3 rounded-xl font-bold text-sm transition-all ${
                    plan.popular
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:shadow-lg hover:shadow-blue-600/25 hover:scale-[1.02]"
                      : "bg-gray-100 text-primary hover:bg-gray-200"
                  }`}>
                  {plan.id === "enterprise" ? "Contact Sales" : "Get Started"} <ArrowRight size={14} className="inline ml-1" />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-10 sm:py-14">
        <div className="text-center mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-1 h-5 bg-featured rounded-full" />
            <h2 className="text-xl sm:text-2xl font-bold text-primary font-poppins">What Advertisers Say</h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t) => (
            <div key={t.name}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-card hover:shadow-card-hover transition-all">
              <div className="flex gap-1 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-gray-700 italic mb-4 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div>
                <p className="text-sm font-bold text-primary">{t.name}</p>
                <p className="text-xs text-muted">{t.company}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-10 sm:py-14">
        <div className="text-center mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-1 h-5 bg-primary rounded-full" />
            <h2 className="text-xl sm:text-2xl font-bold text-primary font-poppins">Frequently Asked Questions</h2>
          </div>
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors">
                <span className="text-sm font-semibold text-primary pr-4">{faq.q}</span>
                <ChevronRight size={16}
                  className={`text-muted flex-shrink-0 transition-transform ${openFaq === i ? "rotate-90" : ""}`} />
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 pt-0 animate-fade-in">
                  <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-10 sm:py-14">
        <div className="bg-white rounded-2xl lg:rounded-3xl border border-gray-100 shadow-card overflow-hidden">
          <div className="grid lg:grid-cols-5 gap-0">
            {/* Left info panel */}
            <div className="lg:col-span-2 p-6 sm:p-8"
              style={{ background: "linear-gradient(135deg, #0481ff 0%, #0366d6 100%)" }}>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 font-poppins">Get in Touch</h2>
              <p className="text-sm text-white/70 mb-8 leading-relaxed">
                Ready to grow your business? Fill out the form and our advertising team will reach out within 24 hours.
              </p>

              <div className="space-y-5">
                {[
                  { icon: Mail, label: "ads@suwidh.com.np" },
                  { icon: Phone, label: "+977-1-4XXXXXX" },
                  { icon: Globe, label: "suwidh.com.np" },
                  { icon: Clock, label: "Response within 24 hours" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon size={16} className="text-blue-400" />
                    </div>
                    <span className="text-sm text-white/80">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right form */}
            <div className="lg:col-span-3 p-6 sm:p-8">
              {formSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center animate-scale-in">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} className="text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">Message Sent!</h3>
                  <p className="text-sm text-muted">Our team will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-primary mb-1.5">Full Name *</label>
                      <input type="text" required value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-primary focus:border-accent outline-none transition-colors"
                        placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-primary mb-1.5">Email *</label>
                      <input type="email" required value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-primary focus:border-accent outline-none transition-colors"
                        placeholder="you@company.com" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-primary mb-1.5">Phone</label>
                      <input type="tel" value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-primary focus:border-accent outline-none transition-colors"
                        placeholder="+977-XXXXXXXXXX" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-primary mb-1.5">Company</label>
                      <input type="text" value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-primary focus:border-accent outline-none transition-colors"
                        placeholder="Company name" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1.5">Message *</label>
                    <textarea required rows={4} value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-primary focus:border-accent outline-none transition-colors resize-none"
                      placeholder="Tell us about your advertising goals..." />
                  </div>
                  <button type="submit"
                    className="w-full sm:w-auto bg-gradient-to-r from-accent to-accent-dark text-white font-bold py-3 px-8 rounded-xl hover:shadow-lg hover:shadow-accent/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                    <Megaphone size={16} /> Submit Inquiry <ArrowRight size={14} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
