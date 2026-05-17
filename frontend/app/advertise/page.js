"use client";
import { useState } from "react";
import {
  Megaphone,
  TrendingUp,
  Eye,
  Users,
  Target,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Zap,
  Star,
  Shield,
  Clock,
  ChevronRight,
  Sparkles,
  Globe,
  MessageCircle,
  Mail,
  Phone,
} from "lucide-react";

/* ─── Design Tokens ─── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=DM+Serif+Display:ital@0;1&display=swap');

  :root {
    --bg:            #F6F6F3;
    --surface:       #FFFFFF;
    --surface-2:     #F0F0ED;
    --surface-3:     #E8E8E4;
    --border:        #E2E2DE;
    --border-strong: #CACAC5;
    --text-1:        #111110;
    --text-2:        #3A3A37;
    --text-3:        #84847F;
    --accent:        #1D4ED8;
    --accent-mid:    #2563EB;
    --accent-light:  #EEF2FF;
    --accent-border: #C7D7FD;
    --success:       #15803D;
    --success-light: #ECFDF5;
    --warning:       #B45309;
    --warning-light: #FFFBEB;
    --amber:         #D97706;
    --amber-light:   #FEF3C7;
    --boost:         #C2410C;
    --boost-light:   #FFF7ED;
    --purple:        #6D28D9;
    --purple-light:  #F5F3FF;
    --shadow-xs: 0 1px 2px rgba(0,0,0,.05);
    --shadow-sm: 0 1px 4px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);
    --shadow-md: 0 4px 16px rgba(0,0,0,.08), 0 2px 4px rgba(0,0,0,.04);
    --shadow-lg: 0 12px 36px rgba(0,0,0,.10), 0 4px 8px rgba(0,0,0,.05);
    --r-sm:  8px;
    --r-md:  12px;
    --r-lg:  16px;
    --r-xl:  20px;
    --r-2xl: 24px;
    --font:         'DM Sans', system-ui, sans-serif;
    --font-display: 'DM Serif Display', Georgia, serif;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --bg:            #101010;
      --surface:       #1A1A18;
      --surface-2:     #222220;
      --surface-3:     #2C2C29;
      --border:        #2C2C29;
      --border-strong: #3C3C38;
      --text-1:        #EDEDE9;
      --text-2:        #B4B4AF;
      --text-3:        #6A6A65;
      --accent:        #3B82F6;
      --accent-mid:    #60A5FA;
      --accent-light:  #172244;
      --accent-border: #1E3A6E;
      --success:       #22C55E;
      --success-light: #052E16;
      --warning:       #F59E0B;
      --warning-light: #1C1400;
      --amber:         #FBBF24;
      --amber-light:   #1C1200;
      --boost:         #FB923C;
      --boost-light:   #1A0C00;
      --purple:        #A78BFA;
      --purple-light:  #1A1030;
      --shadow-xs: 0 1px 2px rgba(0,0,0,.4);
      --shadow-sm: 0 1px 4px rgba(0,0,0,.5);
      --shadow-md: 0 4px 16px rgba(0,0,0,.55);
      --shadow-lg: 0 12px 36px rgba(0,0,0,.65);
    }
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: var(--font);
    background: var(--bg);
    color: var(--text-1);
    -webkit-font-smoothing: antialiased;
  }

  .page { max-width: 1100px; margin: 0 auto; padding: 20px 16px 60px; }

  /* ── Hero ── */
  .hero {
    border-radius: var(--r-2xl);
    background: linear-gradient(140deg, #1741B0 0%, #1033A0 45%, #0B2280 100%);
    padding: 40px 32px;
    position: relative; overflow: hidden;
    margin-bottom: 20px;
  }
  @media (prefers-color-scheme: dark) {
    .hero { background: linear-gradient(140deg, #0F2B80 0%, #0A1E60 50%, #061540 100%); }
  }
  .hero-mesh {
    position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(ellipse 60% 60% at 80% 20%, rgba(96,165,250,.18) 0%, transparent 70%),
                radial-gradient(ellipse 40% 50% at 10% 90%, rgba(251,146,60,.12) 0%, transparent 70%);
  }
  .hero-inner {
    position: relative; z-index: 1;
    display: flex; flex-direction: column; gap: 32px;
  }
  @media (min-width: 860px) { .hero-inner { flex-direction: row; align-items: center; } }

  .hero-pill {
    display: inline-flex; align-items: center; gap: 6px;
    background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.18);
    border-radius: 20px; padding: 5px 13px; margin-bottom: 14px;
    font-size: 11px; font-weight: 700; color: rgba(255,255,255,.9);
    letter-spacing: .02em;
  }
  .hero-title {
    font-family: var(--font-display);
    font-size: clamp(26px, 4vw, 42px);
    color: #fff; line-height: 1.15; margin-bottom: 12px;
  }
  .hero-title em { font-style: italic; color: #93C5FD; }
  .hero-sub { font-size: 13.5px; color: rgba(255,255,255,.68); line-height: 1.7; margin-bottom: 22px; max-width: 400px; }
  .hero-actions { display: flex; flex-wrap: wrap; gap: 10px; }
  .hero-btn-primary {
    display: inline-flex; align-items: center; gap: 7px;
    background: rgba(255,255,255,.95); color: var(--accent);
    font-family: var(--font); font-weight: 800; font-size: 13px;
    padding: 10px 20px; border-radius: var(--r-md); cursor: pointer;
    text-decoration: none; transition: all .15s;
    box-shadow: 0 4px 14px rgba(0,0,0,.2);
  }
  .hero-btn-primary:hover { background: #fff; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0,0,0,.25); }
  .hero-btn-ghost {
    display: inline-flex; align-items: center; gap: 7px;
    background: rgba(255,255,255,.1); border: 1.5px solid rgba(255,255,255,.2);
    color: rgba(255,255,255,.9); font-family: var(--font); font-weight: 700; font-size: 13px;
    padding: 10px 18px; border-radius: var(--r-md); cursor: pointer;
    text-decoration: none; transition: all .15s;
  }
  .hero-btn-ghost:hover { background: rgba(255,255,255,.18); }

  .hero-right { flex-shrink: 0; }
  @media (min-width: 860px) { .hero-right { width: 268px; } }
  .stat-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .stat-tile {
    background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.1);
    border-radius: var(--r-lg); padding: 16px 12px; text-align: center;
    transition: background .15s;
  }
  .stat-tile:hover { background: rgba(255,255,255,.14); }
  .stat-val { font-size: 22px; font-weight: 800; color: #fff; letter-spacing: -.3px; }
  .stat-lbl { font-size: 10px; color: rgba(255,255,255,.55); font-weight: 600; margin-top: 2px; }

  /* ── Section chrome ── */
  .section { margin-bottom: 20px; }
  .sec-head { margin-bottom: 14px; }
  .sec-title-row { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
  .sec-bar { width: 4px; height: 18px; border-radius: 2px; }
  .sec-title { font-size: 17px; font-weight: 800; color: var(--text-1); letter-spacing: -.2px; }
  .sec-sub { font-size: 12px; color: var(--text-3); }
  .sec-centered { text-align: center; }
  .sec-centered .sec-title-row { justify-content: center; }

  /* ── Cards ── */
  .card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-xl); overflow: hidden; box-shadow: var(--shadow-sm);
  }
  .card-hd {
    display: flex; align-items: center; gap: 8px;
    padding: 12px 18px; border-bottom: 1px solid var(--border);
    background: var(--surface-2); font-size: 10px; font-weight: 700;
    letter-spacing: .08em; text-transform: uppercase; color: var(--text-3);
  }
  .card-body { padding: 18px; }

  /* ── Why section grid ── */
  .why-grid { display: grid; gap: 10px; }
  @media (min-width: 540px) { .why-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 860px) { .why-grid { grid-template-columns: repeat(4, 1fr); } }
  .why-cell {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-xl); padding: 18px; box-shadow: var(--shadow-sm);
    transition: transform .15s, box-shadow .15s;
  }
  .why-cell:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
  .why-icon { width: 40px; height: 40px; border-radius: 11px; display: flex; align-items: center; justify-content: center; margin-bottom: 12px; }
  .why-name { font-size: 13px; font-weight: 700; color: var(--text-1); margin-bottom: 4px; }
  .why-desc { font-size: 11.5px; color: var(--text-3); line-height: 1.6; }

  /* ── Ad formats ── */
  .formats-grid { display: grid; gap: 10px; }
  @media (min-width: 540px) { .formats-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 860px) { .formats-grid { grid-template-columns: repeat(4, 1fr); } }
  .format-cell {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-xl); padding: 18px; box-shadow: var(--shadow-sm);
    transition: transform .15s, box-shadow .15s;
  }
  .format-cell:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
  .format-emoji { font-size: 26px; margin-bottom: 10px; display: block; }
  .format-name { font-size: 13px; font-weight: 700; color: var(--text-1); margin-bottom: 4px; }
  .format-desc { font-size: 11.5px; color: var(--text-3); line-height: 1.55; margin-bottom: 10px; }
  .format-tag {
    display: inline-block; font-size: 10px; font-weight: 700;
    background: var(--surface-2); color: var(--text-3); border: 1px solid var(--border);
    padding: 3px 9px; border-radius: 5px; font-family: var(--font);
  }

  /* ── Pricing plans ── */
  .plans-grid { display: grid; gap: 12px; }
  @media (min-width: 640px) { .plans-grid { grid-template-columns: repeat(3, 1fr); } }
  .plan-card {
    position: relative;
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-xl); padding: 22px; box-shadow: var(--shadow-sm);
    cursor: pointer; transition: all .15s;
  }
  .plan-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
  .plan-card.selected { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(37,99,235,.12), var(--shadow-md); }
  .plan-card.featured { border-color: var(--accent); }
  .plan-popular-badge {
    position: absolute; top: -10px; left: 50%; transform: translateX(-50%);
    background: var(--accent); color: #fff;
    font-size: 9px; font-weight: 800; letter-spacing: .06em;
    padding: 3px 11px; border-radius: 5px; white-space: nowrap;
  }
  .plan-check {
    position: absolute; top: 14px; right: 14px;
    width: 22px; height: 22px; background: var(--accent); border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
  }
  .plan-icon { width: 40px; height: 40px; border-radius: 11px; display: flex; align-items: center; justify-content: center; margin-bottom: 14px; }
  .plan-name { font-size: 16px; font-weight: 800; color: var(--text-1); margin-bottom: 3px; }
  .plan-tagline { font-size: 11.5px; color: var(--text-3); margin-bottom: 14px; line-height: 1.5; }
  .plan-price-row { display: flex; align-items: baseline; gap: 4px; margin-bottom: 16px; }
  .plan-price { font-size: 28px; font-weight: 900; color: var(--text-1); letter-spacing: -.5px; line-height: 1; }
  .plan-period { font-size: 12px; color: var(--text-3); }
  .plan-divider { border: none; border-top: 1px solid var(--border); margin-bottom: 14px; }
  .plan-feature { display: flex; align-items: flex-start; gap: 8px; font-size: 12px; color: var(--text-2); margin-bottom: 8px; line-height: 1.4; }
  .plan-feature-check { flex-shrink: 0; margin-top: 1px; }
  .plan-cta {
    display: block; width: 100%; text-align: center;
    padding: 11px; border-radius: var(--r-md); border: none;
    font-family: var(--font); font-size: 13px; font-weight: 800;
    cursor: pointer; text-decoration: none; transition: all .15s;
    margin-top: 18px;
  }
  .plan-cta-primary { background: var(--accent); color: #fff; box-shadow: 0 3px 12px rgba(37,99,235,.3); }
  .plan-cta-primary:hover { background: var(--accent-mid); box-shadow: 0 5px 18px rgba(37,99,235,.4); transform: translateY(-1px); }
  .plan-cta-secondary { background: var(--surface-2); color: var(--text-2); border: 1.5px solid var(--border); }
  .plan-cta-secondary:hover { background: var(--surface-3); }

  /* ── Testimonials ── */
  .reviews-grid { display: grid; gap: 10px; }
  @media (min-width: 640px) { .reviews-grid { grid-template-columns: repeat(3, 1fr); } }
  .review-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-xl); padding: 18px; box-shadow: var(--shadow-sm);
    transition: transform .15s;
  }
  .review-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
  .review-stars { display: flex; gap: 3px; margin-bottom: 10px; }
  .review-quote {
    font-size: 12.5px; color: var(--text-2); line-height: 1.65;
    margin-bottom: 14px; font-style: italic;
    border-left: 3px solid var(--accent-light); padding-left: 10px;
  }
  @media (prefers-color-scheme: dark) {
    .review-quote { border-left-color: var(--accent-border); }
  }
  .review-name { font-size: 13px; font-weight: 800; color: var(--text-1); }
  .review-co { font-size: 11px; color: var(--text-3); margin-top: 1px; }

  /* ── FAQ ── */
  .faq-wrap { max-width: 680px; margin: 0 auto; display: flex; flex-direction: column; gap: 6px; }
  .faq-item {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-lg); overflow: hidden; box-shadow: var(--shadow-xs);
  }
  .faq-btn {
    width: 100%; display: flex; align-items: center; justify-content: space-between;
    padding: 14px 16px; text-align: left; background: none; border: none;
    cursor: pointer; font-family: var(--font); gap: 12px; transition: background .12s;
  }
  .faq-btn:hover { background: var(--surface-2); }
  .faq-q { font-size: 13px; font-weight: 700; color: var(--text-1); flex: 1; line-height: 1.4; }
  .faq-icon { color: var(--text-3); flex-shrink: 0; transition: transform .2s; }
  .faq-icon.open { transform: rotate(90deg); color: var(--accent); }
  .faq-body { padding: 0 16px 14px; }
  .faq-ans { font-size: 12.5px; color: var(--text-3); line-height: 1.7; }

  /* ── Contact form ── */
  .contact-wrap {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-2xl); overflow: hidden; box-shadow: var(--shadow-md);
    display: grid;
  }
  @media (min-width: 760px) { .contact-wrap { grid-template-columns: 2fr 3fr; } }

  .contact-info {
    padding: 28px 24px;
    background: linear-gradient(150deg, #1741B0 0%, #0F2780 100%);
    position: relative; overflow: hidden;
  }
  @media (prefers-color-scheme: dark) {
    .contact-info { background: linear-gradient(150deg, #0F2268 0%, #081540 100%); }
  }
  .contact-info-mesh {
    position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(ellipse 80% 60% at 110% 10%, rgba(96,165,250,.2), transparent);
  }
  .contact-info-inner { position: relative; z-index: 1; }
  .contact-info-title { font-family: var(--font-display); font-size: 22px; color: #fff; margin-bottom: 8px; line-height: 1.2; }
  .contact-info-sub { font-size: 12.5px; color: rgba(255,255,255,.65); line-height: 1.65; margin-bottom: 24px; }
  .contact-detail { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
  .contact-detail-icon { width: 34px; height: 34px; background: rgba(255,255,255,.1); border-radius: 9px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: #93C5FD; }
  .contact-detail-text { font-size: 12.5px; color: rgba(255,255,255,.8); }

  .contact-form-panel { padding: 28px 24px; }
  .form-success { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 20px; text-align: center; min-height: 300px; }
  .form-success-icon { width: 60px; height: 60px; background: var(--success-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; }
  .form-success-title { font-size: 18px; font-weight: 800; color: var(--text-1); margin-bottom: 6px; }
  .form-success-sub { font-size: 12.5px; color: var(--text-3); }

  .form-row { display: grid; gap: 12px; margin-bottom: 12px; }
  @media (min-width: 480px) { .form-row { grid-template-columns: repeat(2, 1fr); } }
  .form-field { display: flex; flex-direction: column; gap: 5px; }
  .form-label { font-size: 11px; font-weight: 700; color: var(--text-2); letter-spacing: .02em; }
  .form-input {
    padding: 10px 13px; border-radius: var(--r-sm);
    border: 1.5px solid var(--border); background: var(--surface);
    font-family: var(--font); font-size: 13px; color: var(--text-1);
    transition: border-color .15s, box-shadow .15s; outline: none;
  }
  .form-input::placeholder { color: var(--text-3); }
  .form-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(37,99,235,.1); }
  .form-textarea { resize: none; min-height: 96px; }
  .form-submit {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--accent); color: #fff; border: none;
    font-family: var(--font); font-size: 13px; font-weight: 800;
    padding: 12px 24px; border-radius: var(--r-md); cursor: pointer;
    transition: all .15s; box-shadow: 0 4px 14px rgba(37,99,235,.3);
  }
  .form-submit:hover { background: var(--accent-mid); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(37,99,235,.4); }

  /* ── Utility ── */
  @keyframes fadeSlide { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
  .fade-slide { animation: fadeSlide .18s ease; }
`;

/* ─── Data ─── */
const AD_PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "4,999",
    period: "/month",
    tagline: "For small businesses getting started",
    Icon: Zap,
    iconBg: "#EEF2FF",
    iconColor: "#2563EB",
    features: [
      "Homepage banner ad",
      "Up to 5,000 impressions",
      "Basic analytics",
      "Email support",
      "1 ad creative",
    ],
    popular: false,
  },
  {
    id: "growth",
    name: "Growth",
    price: "12,999",
    period: "/month",
    tagline: "For growing businesses seeking wider reach",
    Icon: TrendingUp,
    iconBg: "#FFF7ED",
    iconColor: "#EA580C",
    features: [
      "Premium banner placements",
      "Up to 25,000 impressions",
      "Advanced analytics & A/B tests",
      "Priority support",
      "3 ad creatives",
      "Category page sponsorship",
      "City-level targeting",
    ],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    tagline: "Maximum visibility for large-scale brands",
    Icon: Star,
    iconBg: "#F5F3FF",
    iconColor: "#7C3AED",
    features: [
      "Homepage takeover",
      "Unlimited impressions",
      "Dedicated account manager",
      "24/7 priority support",
      "Unlimited creatives",
      "Custom landing pages",
      "API access & cross-platform",
    ],
    popular: false,
  },
];

const STATS = [
  { label: "Monthly Users", value: "50K+", Icon: Users },
  { label: "Daily Impressions", value: "200K+", Icon: Eye },
  { label: "Cities Covered", value: "28+", Icon: Globe },
  { label: "Avg. CTR", value: "3.2%", Icon: Target },
];

const WHY = [
  {
    Icon: Eye,
    title: "High Visibility",
    desc: "200K+ daily impressions across all marketplace pages.",
    bg: "#EEF2FF",
    color: "#2563EB",
  },
  {
    Icon: Target,
    title: "Precision Targeting",
    desc: "Target by city, category, and real user intent signals.",
    bg: "#FFF7ED",
    color: "#EA580C",
  },
  {
    Icon: BarChart3,
    title: "Live Analytics",
    desc: "Track impressions, clicks, and conversions in real time.",
    bg: "#F5F3FF",
    color: "#7C3AED",
  },
  {
    Icon: Shield,
    title: "Brand Safe",
    desc: "All creatives are reviewed for quality and compliance.",
    bg: "#ECFDF5",
    color: "#15803D",
  },
];

const AD_FORMATS = [
  {
    emoji: "🖼️",
    name: "Banner Ads",
    desc: "High-visibility banners on homepage and listing pages.",
    tag: "728×90 / 300×250",
  },
  {
    emoji: "📌",
    name: "Sponsored Listings",
    desc: "Your business pinned to the top of relevant search results.",
    tag: "Native format",
  },
  {
    emoji: "🏷️",
    name: "Category Sponsorship",
    desc: "Own an entire category page with exclusive brand presence.",
    tag: "Full-width",
  },
  {
    emoji: "🔔",
    name: "Push Notifications",
    desc: "Reach users directly with targeted, personalised messages.",
    tag: "Title + 40 chars",
  },
];

const TESTIMONIALS = [
  {
    name: "Rajesh Sharma",
    co: "AutoHub India",
    rating: 5,
    text: "Our vehicle listings got 5× more inquiries. Best ROI we've seen from any platform.",
  },
  {
    name: "Anita Sen",
    co: "HomeDecor Mumbai",
    rating: 5,
    text: "City-level targeting helped us reach customers within our exact delivery zones. Sales doubled.",
  },
  {
    name: "Bikram Gupta",
    co: "TechRepair Pro",
    rating: 5,
    text: "Category sponsorship put our service front and centre. We'd highly recommend the Growth plan.",
  },
];

const FAQS = [
  {
    q: "How do I get started?",
    a: "Choose a plan, fill out the contact form, and our team will set up your campaign within 24 hours.",
  },
  {
    q: "Can I target specific cities or categories?",
    a: "Yes — Growth and Enterprise plans support city-level and category-level targeting across all 28+ cities.",
  },
  {
    q: "What ad formats do you support?",
    a: "Banner ads (multiple sizes), sponsored listings, category sponsorships, and push notifications.",
  },
  {
    q: "How do I track ad performance?",
    a: "All plans include a dashboard with live impressions, clicks, CTR, and conversion data.",
  },
  {
    q: "Can I change my plan later?",
    a: "Absolutely. Upgrade or downgrade any time — changes take effect from the next billing cycle.",
  },
];

/* ─── Component ─── */
export default function AdvertisePage() {
  const [selectedPlan, setSelectedPlan] = useState("growth");
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const patch = (k, v) => setFormData((p) => ({ ...p, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", email: "", phone: "", company: "", message: "" });
  };

  return (
    <>
      <style>{css}</style>
      <div className="page">
        {/* ── Hero ── */}
        <div className="hero section">
          <div className="hero-mesh" />
          <div className="hero-inner">
            <div style={{ flex: 1 }}>
              <div className="hero-pill">
                <Sparkles size={12} style={{ color: "#FCD34D" }} />
                India's Fastest Growing Marketplace
              </div>
              <h1 className="hero-title">
                Advertise on
                <br />
                <em>GharSeDeal</em>
              </h1>
              <p className="hero-sub">
                Reach thousands of active buyers and sellers across India. Put
                your brand in front of the right audience with premium ad
                solutions.
              </p>
              <div className="hero-actions">
                <a href="#plans" className="hero-btn-primary">
                  <Megaphone size={15} />
                  View Plans
                  <ArrowRight size={14} />
                </a>
                <a href="#contact" className="hero-btn-ghost">
                  <MessageCircle size={15} />
                  Contact Sales
                </a>
              </div>
            </div>
            <div className="hero-right">
              <div className="stat-grid">
                {STATS.map((s) => (
                  <div key={s.label} className="stat-tile">
                    <s.Icon
                      size={16}
                      style={{
                        color: "#93C5FD",
                        margin: "0 auto 5px",
                        display: "block",
                      }}
                    />
                    <div className="stat-val">{s.value}</div>
                    <div className="stat-lbl">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Why Advertise ── */}
        <div className="section">
          <div className="sec-head">
            <div className="sec-title-row">
              <div
                className="sec-bar"
                style={{ background: "var(--accent)" }}
              />
              <span className="sec-title">Why Advertise With Us?</span>
            </div>
            <div className="sec-sub">
              Connect with India's most engaged online marketplace audience
            </div>
          </div>
          <div className="why-grid">
            {WHY.map((w) => (
              <div key={w.title} className="why-cell">
                <div className="why-icon" style={{ background: w.bg }}>
                  <w.Icon size={18} style={{ color: w.color }} />
                </div>
                <div className="why-name">{w.title}</div>
                <div className="why-desc">{w.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Ad Formats ── */}
        <div className="section">
          <div className="sec-head">
            <div className="sec-title-row">
              <div className="sec-bar" style={{ background: "var(--boost)" }} />
              <span className="sec-title">Ad Formats</span>
            </div>
            <div className="sec-sub">
              Multiple formats to suit every campaign goal
            </div>
          </div>
          <div className="formats-grid">
            {AD_FORMATS.map((f) => (
              <div key={f.name} className="format-cell">
                <span className="format-emoji">{f.emoji}</span>
                <div className="format-name">{f.name}</div>
                <div className="format-desc">{f.desc}</div>
                <span className="format-tag">{f.tag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Pricing Plans ── */}
        <div className="section" id="plans">
          <div className="sec-head sec-centered">
            <div className="sec-title-row" style={{ justifyContent: "center" }}>
              <div
                className="sec-bar"
                style={{ background: "var(--accent)" }}
              />
              <span className="sec-title">Advertising Plans</span>
            </div>
            <div className="sec-sub">
              Transparent pricing for every business size
            </div>
          </div>
          <div className="plans-grid">
            {AD_PLANS.map((plan) => {
              const isSel = selectedPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  className={`plan-card${isSel ? " selected" : ""}${plan.popular ? " featured" : ""}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && (
                    <span className="plan-popular-badge">MOST POPULAR</span>
                  )}
                  {isSel && (
                    <div className="plan-check">
                      <CheckCircle2 size={13} color="#fff" />
                    </div>
                  )}

                  <div
                    className="plan-icon"
                    style={{ background: plan.iconBg }}
                  >
                    <plan.Icon size={20} style={{ color: plan.iconColor }} />
                  </div>
                  <div className="plan-name">{plan.name}</div>
                  <div className="plan-tagline">{plan.tagline}</div>
                  <div className="plan-price-row">
                    <span className="plan-price">₹{plan.price}</span>
                    {plan.period && (
                      <span className="plan-period">{plan.period}</span>
                    )}
                  </div>
                  <hr className="plan-divider" />
                  {plan.features.map((f) => (
                    <div key={f} className="plan-feature">
                      <CheckCircle2
                        size={13}
                        style={{ color: "var(--success)" }}
                        className="plan-feature-check"
                      />
                      <span>{f}</span>
                    </div>
                  ))}
                  <a
                    href="#contact"
                    className={`plan-cta${plan.popular ? " plan-cta-primary" : " plan-cta-secondary"}`}
                  >
                    {plan.id === "enterprise" ? "Contact Sales" : "Get Started"}
                    <ArrowRight
                      size={13}
                      style={{ display: "inline", marginLeft: 5 }}
                    />
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Testimonials ── */}
        <div className="section">
          <div className="sec-head sec-centered">
            <div className="sec-title-row" style={{ justifyContent: "center" }}>
              <div className="sec-bar" style={{ background: "var(--amber)" }} />
              <span className="sec-title">What Advertisers Say</span>
            </div>
          </div>
          <div className="reviews-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="review-card">
                <div className="review-stars">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      style={{ fill: "#F59E0B", color: "#F59E0B" }}
                    />
                  ))}
                </div>
                <div className="review-quote">{t.text}</div>
                <div className="review-name">{t.name}</div>
                <div className="review-co">{t.co}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="section">
          <div className="sec-head sec-centered">
            <div className="sec-title-row" style={{ justifyContent: "center" }}>
              <div
                className="sec-bar"
                style={{ background: "var(--text-3)" }}
              />
              <span className="sec-title">Frequently Asked Questions</span>
            </div>
          </div>
          <div className="faq-wrap">
            {FAQS.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  className="faq-btn"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="faq-q">{faq.q}</span>
                  <ChevronRight
                    size={15}
                    className={`faq-icon${openFaq === i ? " open" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="faq-body fade-slide">
                    <div className="faq-ans">{faq.a}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Contact Form ── */}
        <div className="section" id="contact">
          <div className="sec-head sec-centered">
            <div className="sec-title-row" style={{ justifyContent: "center" }}>
              <div
                className="sec-bar"
                style={{ background: "var(--accent)" }}
              />
              <span className="sec-title">Get in Touch</span>
            </div>
            <div className="sec-sub">Our team responds within 24 hours</div>
          </div>
          <div className="contact-wrap">
            {/* Info panel */}
            <div className="contact-info">
              <div className="contact-info-mesh" />
              <div className="contact-info-inner">
                <div className="contact-info-title">
                  Start Your
                  <br />
                  Campaign
                </div>
                <div className="contact-info-sub">
                  Tell us your goals and we'll tailor the perfect advertising
                  solution for your business.
                </div>
                {[
                  { Icon: Mail, text: "ads@gharsedeal.com" },
                  { Icon: Phone, text: "+91-22-4XXXXXX" },
                  { Icon: Globe, text: "gharsedeal.com" },
                  { Icon: Clock, text: "Response within 24 hours" },
                ].map((d) => (
                  <div key={d.text} className="contact-detail">
                    <div className="contact-detail-icon">
                      <d.Icon size={15} />
                    </div>
                    <span className="contact-detail-text">{d.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-panel">
              {submitted ? (
                <div className="form-success">
                  <div className="form-success-icon">
                    <CheckCircle2
                      size={28}
                      style={{ color: "var(--success)" }}
                    />
                  </div>
                  <div className="form-success-title">Message Sent!</div>
                  <div className="form-success-sub">
                    Our advertising team will contact you within 24 hours.
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-field">
                      <label className="form-label">Full Name *</label>
                      <input
                        className="form-input"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => patch("name", e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Email *</label>
                      <input
                        className="form-input"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => patch("email", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-row" style={{ marginBottom: 12 }}>
                    <div className="form-field">
                      <label className="form-label">Phone</label>
                      <input
                        className="form-input"
                        type="tel"
                        placeholder="+91-XXXXXXXXXX"
                        value={formData.phone}
                        onChange={(e) => patch("phone", e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Company</label>
                      <input
                        className="form-input"
                        type="text"
                        placeholder="Company name"
                        value={formData.company}
                        onChange={(e) => patch("company", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-field" style={{ marginBottom: 16 }}>
                    <label className="form-label">Message *</label>
                    <textarea
                      className="form-input form-textarea"
                      required
                      placeholder="Tell us about your advertising goals…"
                      value={formData.message}
                      onChange={(e) => patch("message", e.target.value)}
                    />
                  </div>
                  <button type="submit" className="form-submit">
                    <Megaphone size={15} />
                    Submit Inquiry
                    <ArrowRight size={13} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
