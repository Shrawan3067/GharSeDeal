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

/* ═══════════════════════════════════════════
   DESIGN TOKENS — identical system to BoostPage
═══════════════════════════════════════════ */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');

  :root {
    /* Backgrounds */
    --bg:            #F0EFE9;
    --surface:       #FAFAF8;
    --surface-2:     #F2F1EB;
    --surface-3:     #E8E7E0;
    --surface-4:     #DDDCD5;

    /* Borders */
    --border:        #D4D3CC;
    --border-strong: #ADACA5;

    /* Text — high contrast */
    --text-1:        #0E0E0C;
    --text-2:        #2A2A27;
    --text-3:        #5A5A55;
    --text-4:        #8A8A84;

    /* Accent — rich cobalt */
    --accent:        #1A4FD6;
    --accent-hover:  #1540B8;
    --accent-light:  #EBF0FF;
    --accent-mid:    #4A7AFF;
    --accent-border: #A8BFFF;
    --accent-text:   #0A2E8A;

    /* Orange */
    --orange:        #C94F0A;
    --orange-light:  #FFF2EB;
    --orange-border: #F9B48A;
    --orange-text:   #7A2800;

    /* Purple */
    --purple:        #5E2BAC;
    --purple-light:  #F4EFFF;
    --purple-border: #C4A8F5;
    --purple-text:   #35156A;

    /* Amber */
    --amber:         #A05C00;
    --amber-light:   #FFF7E6;
    --amber-border:  #F5C97A;

    /* Status */
    --success:       #0D7A3E;
    --success-light: #E8F9EF;
    --success-border:#7BCFA2;

    --warning:       #A05C00;
    --warning-light: #FFF7E6;
    --warning-border:#F5C97A;

    --danger:        #C01A1A;
    --danger-light:  #FFF0F0;
    --danger-border: #F5A8A8;

    /* Shadows */
    --shadow-xs: 0 1px 2px rgba(0,0,0,.06);
    --shadow-sm: 0 1px 4px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.05);
    --shadow-md: 0 4px 16px rgba(0,0,0,.10), 0 2px 4px rgba(0,0,0,.06);
    --shadow-lg: 0 12px 40px rgba(0,0,0,.13), 0 4px 8px rgba(0,0,0,.06);
    --shadow-xl: 0 24px 64px rgba(0,0,0,.15), 0 8px 16px rgba(0,0,0,.08);

    /* Radius */
    --r-sm:  6px;
    --r-md:  10px;
    --r-lg:  14px;
    --r-xl:  18px;
    --r-2xl: 24px;

    /* Typography */
    --font:      'Outfit', system-ui, sans-serif;
    --font-mono: 'JetBrains Mono', monospace;

    /* Focus ring */
    --focus: 0 0 0 3px rgba(26,79,214,.22);
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --bg:            #101010;
      --surface:       #1A1A18;
      --surface-2:     #222220;
      --surface-3:     #2C2C2A;
      --surface-4:     #363633;

      --border:        #333330;
      --border-strong: #4A4A46;

      --text-1:        #F5F5F2;
      --text-2:        #DDDDD8;
      --text-3:        #A0A09A;
      --text-4:        #6A6A64;

      --accent:        #4A7AFF;
      --accent-hover:  #5F8DFF;
      --accent-light:  #0D1A3A;
      --accent-mid:    #6E97FF;
      --accent-border: #1E3A7A;
      --accent-text:   #AABFFF;

      --orange:        #FF7B3A;
      --orange-light:  #1F0F04;
      --orange-border: #7A3010;
      --orange-text:   #FFBA8A;

      --purple:        #9F6EFF;
      --purple-light:  #120A28;
      --purple-border: #4A2880;
      --purple-text:   #CDB0FF;

      --amber:         #F5AA30;
      --amber-light:   #1A1000;
      --amber-border:  #6A4000;

      --success:       #2CC76A;
      --success-light: #041A0C;
      --success-border:#0A5A28;

      --warning:       #F5AA30;
      --warning-light: #1A1000;
      --warning-border:#6A4000;

      --danger:        #FF5A5A;
      --danger-light:  #1A0404;
      --danger-border: #7A1A1A;

      --shadow-xs: 0 1px 2px rgba(0,0,0,.4);
      --shadow-sm: 0 1px 4px rgba(0,0,0,.5);
      --shadow-md: 0 4px 16px rgba(0,0,0,.55);
      --shadow-lg: 0 12px 40px rgba(0,0,0,.6);
      --shadow-xl: 0 24px 64px rgba(0,0,0,.7);
    }
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: var(--font);
    background: var(--bg);
    color: var(--text-1);
    -webkit-font-smoothing: antialiased;
    font-size: 14px;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  .page { max-width: 1100px; margin: 0 auto; padding: 24px 20px 72px; }

  /* ════════════ HERO ════════════ */
  .hero {
    border-radius: var(--r-2xl);
    background: #0A1F5C;
    padding: 0;
    overflow: hidden;
    margin-bottom: 28px;
    position: relative;
    box-shadow: var(--shadow-xl);
  }
  @media (prefers-color-scheme: dark) {
    .hero { background: #060F2E; }
  }

  /* Grid lines texture */
  .hero-grid {
    position: absolute; inset: 0; pointer-events: none;
    background-image:
      linear-gradient(rgba(255,255,255,.032) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.032) 1px, transparent 1px);
    background-size: 48px 48px;
  }

  /* Radial colour glows */
  .hero-glows {
    position: absolute; inset: 0; pointer-events: none;
    background-image:
      radial-gradient(circle at 15% 55%, rgba(74,122,255,.20) 0%, transparent 48%),
      radial-gradient(circle at 80% 18%, rgba(159,110,255,.16) 0%, transparent 44%),
      radial-gradient(circle at 58% 88%, rgba(26,79,214,.12) 0%, transparent 40%);
  }

  .hero-inner {
    position: relative; z-index: 1;
    display: flex; flex-direction: column;
    gap: 32px; padding: 44px 44px;
  }
  @media (min-width: 860px) { .hero-inner { flex-direction: row; align-items: center; } }
  @media (max-width: 640px) { .hero-inner { padding: 28px 24px; } }

  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 7px;
    background: rgba(255,255,255,.09);
    border: 1px solid rgba(255,255,255,.16);
    border-radius: 20px; padding: 6px 14px; margin-bottom: 18px;
    font-size: 11px; font-weight: 700; color: #A8C4FF;
    letter-spacing: .07em; text-transform: uppercase;
  }

  .hero-title {
    font-size: clamp(28px, 4.5vw, 46px);
    font-weight: 900; color: #FFFFFF;
    line-height: 1.1; margin-bottom: 16px;
    letter-spacing: -.6px;
  }
  .hero-title-grad {
    background: linear-gradient(135deg, #7EB5FF 0%, #B8AAFF 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-sub { font-size: 15px; color: rgba(255,255,255,.72); line-height: 1.72; margin-bottom: 26px; max-width: 430px; }

  .hero-btns { display: flex; flex-wrap: wrap; gap: 10px; }

  .hero-btn-primary {
    display: inline-flex; align-items: center; gap: 8px;
    background: #FFFFFF; color: #0A1F5C;
    font-family: var(--font); font-weight: 800; font-size: 14px;
    padding: 12px 22px; border-radius: var(--r-md); cursor: pointer;
    text-decoration: none; border: none;
    transition: transform .15s, box-shadow .15s;
    box-shadow: 0 4px 20px rgba(0,0,0,.22);
  }
  .hero-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(0,0,0,.28); }

  .hero-btn-ghost {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(255,255,255,.08); border: 1.5px solid rgba(255,255,255,.2);
    color: rgba(255,255,255,.92); font-family: var(--font); font-weight: 700; font-size: 14px;
    padding: 11px 20px; border-radius: var(--r-md); cursor: pointer;
    text-decoration: none; transition: background .15s;
  }
  .hero-btn-ghost:hover { background: rgba(255,255,255,.16); }

  /* Hero stat grid */
  .hero-right { flex-shrink: 0; }
  @media (min-width: 860px) { .hero-right { width: 276px; } }

  .stat-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .stat-tile {
    background: rgba(255,255,255,.07);
    border: 1px solid rgba(255,255,255,.12);
    border-radius: var(--r-lg); padding: 18px 12px; text-align: center;
    backdrop-filter: blur(8px); transition: background .15s, transform .15s;
  }
  .stat-tile:hover { background: rgba(255,255,255,.13); transform: translateY(-1px); }
  .stat-val { font-size: 24px; font-weight: 900; color: #fff; letter-spacing: -.4px; line-height: 1; }
  .stat-lbl { font-size: 10px; color: rgba(255,255,255,.52); font-weight: 700; margin-top: 5px; letter-spacing: .05em; text-transform: uppercase; }

  /* ════════════ SECTION CHROME ════════════ */
  .section { margin-bottom: 28px; }

  .sec-hdr { margin-bottom: 16px; }
  .sec-hdr.centered { text-align: center; }

  .sec-title-row { display: flex; align-items: center; gap: 9px; margin-bottom: 5px; }
  .sec-hdr.centered .sec-title-row { justify-content: center; }

  .sec-pip { width: 4px; height: 20px; border-radius: 2px; flex-shrink: 0; }
  .sec-title { font-size: 18px; font-weight: 900; color: var(--text-1); letter-spacing: -.3px; }
  .sec-sub { font-size: 13px; color: var(--text-3); font-weight: 500; padding-left: 13px; }
  .sec-hdr.centered .sec-sub { padding-left: 0; }

  /* ════════════ WHY GRID ════════════ */
  .why-grid { display: grid; gap: 12px; }
  @media (min-width: 540px) { .why-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 860px) { .why-grid { grid-template-columns: repeat(4, 1fr); } }

  .why-cell {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-xl); padding: 20px 18px; box-shadow: var(--shadow-sm);
    transition: transform .18s, box-shadow .18s;
  }
  .why-cell:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }

  .why-icon { width: 44px; height: 44px; border-radius: 13px; display: flex; align-items: center; justify-content: center; margin-bottom: 14px; }
  .why-name { font-size: 14px; font-weight: 800; color: var(--text-1); margin-bottom: 5px; }
  .why-desc { font-size: 12px; color: var(--text-3); line-height: 1.65; font-weight: 500; }

  /* ════════════ AD FORMATS ════════════ */
  .formats-grid { display: grid; gap: 12px; }
  @media (min-width: 540px) { .formats-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 860px) { .formats-grid { grid-template-columns: repeat(4, 1fr); } }

  .format-cell {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-xl); padding: 20px 18px; box-shadow: var(--shadow-sm);
    transition: transform .18s, box-shadow .18s;
  }
  .format-cell:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }

  .format-emoji { font-size: 28px; margin-bottom: 12px; display: block; line-height: 1; }
  .format-name { font-size: 14px; font-weight: 800; color: var(--text-1); margin-bottom: 5px; }
  .format-desc { font-size: 12px; color: var(--text-3); line-height: 1.6; margin-bottom: 12px; font-weight: 500; }
  .format-tag {
    display: inline-block; font-size: 10px; font-weight: 700;
    background: var(--surface-2); color: var(--text-3);
    border: 1.5px solid var(--border);
    padding: 3px 10px; border-radius: var(--r-sm);
    font-family: var(--font-mono);
  }

  /* ════════════ PRICING PLANS ════════════ */
  .plans-grid { display: grid; gap: 14px; }
  @media (min-width: 640px) { .plans-grid { grid-template-columns: repeat(3, 1fr); } }

  .plan-card {
    position: relative;
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-xl); padding: 24px 22px; box-shadow: var(--shadow-sm);
    cursor: pointer; transition: all .18s;
  }
  .plan-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }
  .plan-card.selected { border-color: var(--accent); box-shadow: var(--focus), var(--shadow-md); }
  .plan-card.selected.plan-orange { border-color: var(--orange); box-shadow: 0 0 0 3px rgba(201,79,10,.18), var(--shadow-md); }
  .plan-card.selected.plan-purple { border-color: var(--purple); box-shadow: 0 0 0 3px rgba(94,43,172,.18), var(--shadow-md); }

  .plan-popular-badge {
    position: absolute; top: -11px; left: 50%; transform: translateX(-50%);
    background: var(--orange); color: #fff;
    font-size: 9px; font-weight: 800; letter-spacing: .08em;
    padding: 3px 13px; border-radius: var(--r-sm); white-space: nowrap;
  }
  .plan-check-mark {
    position: absolute; top: 14px; right: 14px;
    width: 22px; height: 22px; background: var(--accent); border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
  }

  .plan-icon { width: 46px; height: 46px; border-radius: 13px; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
  .plan-name { font-size: 17px; font-weight: 900; color: var(--text-1); margin-bottom: 5px; }
  .plan-tagline { font-size: 12px; color: var(--text-3); margin-bottom: 16px; line-height: 1.55; font-weight: 500; }
  .plan-price-row { display: flex; align-items: baseline; gap: 4px; margin-bottom: 18px; }
  .plan-price { font-size: 30px; font-weight: 900; color: var(--text-1); letter-spacing: -.6px; line-height: 1; }
  .plan-period { font-size: 12px; color: var(--text-4); font-weight: 600; }
  .plan-divider { border: none; border-top: 1.5px solid var(--border); margin-bottom: 16px; }

  .plan-feature { display: flex; align-items: flex-start; gap: 9px; font-size: 13px; color: var(--text-2); margin-bottom: 9px; line-height: 1.45; font-weight: 500; }
  .feat-check { flex-shrink: 0; margin-top: 1px; }

  .plan-cta {
    display: flex; align-items: center; justify-content: center; gap: 6px;
    width: 100%; padding: 12px;
    border-radius: var(--r-md); border: none;
    font-family: var(--font); font-size: 13px; font-weight: 800;
    cursor: pointer; text-decoration: none; transition: all .17s;
    margin-top: 20px;
  }
  .plan-cta-accent {
    background: linear-gradient(135deg, var(--accent), var(--accent-hover));
    color: #fff; box-shadow: 0 4px 16px rgba(26,79,214,.28);
  }
  .plan-cta-accent:hover { transform: translateY(-1px); box-shadow: 0 6px 22px rgba(26,79,214,.38); }
  .plan-cta-orange {
    background: linear-gradient(135deg, var(--orange), #A53800);
    color: #fff; box-shadow: 0 4px 16px rgba(201,79,10,.28);
  }
  .plan-cta-orange:hover { transform: translateY(-1px); box-shadow: 0 6px 22px rgba(201,79,10,.38); }
  .plan-cta-outline {
    background: var(--surface-2); color: var(--text-2);
    border: 1.5px solid var(--border);
  }
  .plan-cta-outline:hover { background: var(--surface-3); border-color: var(--border-strong); color: var(--text-1); }
  @media (prefers-color-scheme: dark) {
    .plan-cta-accent { background: linear-gradient(135deg, #4A7AFF, #2550CC); }
    .plan-cta-orange { background: linear-gradient(135deg, #FF7B3A, #C04010); }
  }

  /* ════════════ TESTIMONIALS ════════════ */
  .reviews-grid { display: grid; gap: 12px; }
  @media (min-width: 640px) { .reviews-grid { grid-template-columns: repeat(3, 1fr); } }

  .review-card {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-xl); padding: 20px 18px; box-shadow: var(--shadow-sm);
    transition: transform .18s, box-shadow .18s;
  }
  .review-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
  .review-stars { display: flex; gap: 3px; margin-bottom: 12px; }
  .review-quote {
    font-size: 13px; color: var(--text-2); line-height: 1.7; margin-bottom: 16px;
    font-style: italic;
    border-left: 3px solid var(--accent-border); padding-left: 12px;
  }
  .review-name { font-size: 13px; font-weight: 800; color: var(--text-1); }
  .review-co { font-size: 11px; color: var(--text-4); margin-top: 2px; font-weight: 600; }

  /* ════════════ FAQ ════════════ */
  .faq-wrap { max-width: 700px; margin: 0 auto; display: flex; flex-direction: column; gap: 7px; }

  .faq-item {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-lg); overflow: hidden; box-shadow: var(--shadow-xs);
  }
  .faq-btn {
    width: 100%; display: flex; align-items: center; justify-content: space-between;
    padding: 15px 18px; text-align: left; background: none; border: none;
    cursor: pointer; font-family: var(--font); gap: 14px; transition: background .12s;
  }
  .faq-btn:hover { background: var(--surface-2); }
  .faq-q { font-size: 14px; font-weight: 700; color: var(--text-1); flex: 1; line-height: 1.45; }
  .faq-icon { color: var(--text-4); flex-shrink: 0; transition: transform .2s, color .15s; }
  .faq-icon.open { transform: rotate(90deg); color: var(--accent); }
  .faq-body { padding: 0 18px 15px; }
  .faq-ans { font-size: 13px; color: var(--text-3); line-height: 1.72; font-weight: 500; }

  @keyframes fadeSlide { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }
  .fade-slide { animation: fadeSlide .18s ease; }

  /* ════════════ CONTACT ════════════ */
  .contact-wrap {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-2xl); overflow: hidden; box-shadow: var(--shadow-lg);
    display: grid;
  }
  @media (min-width: 760px) { .contact-wrap { grid-template-columns: 2fr 3fr; } }

  .contact-info {
    padding: 32px 28px;
    background: #0A1F5C;
    position: relative; overflow: hidden;
  }
  @media (prefers-color-scheme: dark) { .contact-info { background: #060F2E; } }

  /* Grid + glows on contact panel too */
  .contact-info::before {
    content: '';
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,.028) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.028) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }
  .contact-info::after {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 80% 60% at 110% 10%, rgba(74,122,255,.22), transparent 60%);
    pointer-events: none;
  }

  .contact-info-inner { position: relative; z-index: 1; }
  .contact-info-title { font-size: 24px; font-weight: 900; color: #fff; margin-bottom: 10px; line-height: 1.15; letter-spacing: -.3px; }
  .contact-info-sub { font-size: 13px; color: rgba(255,255,255,.65); line-height: 1.7; margin-bottom: 28px; font-weight: 500; }

  .contact-detail { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
  .contact-detail-icon {
    width: 36px; height: 36px;
    background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.15);
    border-radius: 10px; display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; color: #A8C4FF;
  }
  .contact-detail-text { font-size: 13px; color: rgba(255,255,255,.82); font-weight: 600; }

  .contact-form-panel { padding: 32px 28px; }

  /* Form success */
  .form-success { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 48px 24px; text-align: center; min-height: 320px; gap: 0; }
  .form-success-icon { width: 64px; height: 64px; background: var(--success-light); border: 2px solid var(--success-border); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 18px; }
  .form-success-title { font-size: 20px; font-weight: 900; color: var(--text-1); margin-bottom: 8px; }
  .form-success-sub { font-size: 13px; color: var(--text-3); line-height: 1.65; font-weight: 500; }

  /* Form fields */
  .form-grid-2 { display: grid; gap: 12px; margin-bottom: 12px; }
  @media (min-width: 480px) { .form-grid-2 { grid-template-columns: repeat(2, 1fr); } }

  .form-field { display: flex; flex-direction: column; gap: 5px; }

  .form-label { font-size: 10px; font-weight: 800; color: var(--text-3); letter-spacing: .06em; text-transform: uppercase; }

  .form-input {
    padding: 10px 14px; border-radius: var(--r-md);
    border: 1.5px solid var(--border); background: var(--bg);
    font-family: var(--font); font-size: 13px; color: var(--text-1);
    transition: border-color .15s, box-shadow .15s; outline: none;
  }
  .form-input::placeholder { color: var(--text-4); }
  .form-input:focus { border-color: var(--accent); box-shadow: var(--focus); }

  .form-textarea { resize: vertical; min-height: 100px; }

  .form-submit {
    display: inline-flex; align-items: center; gap: 8px;
    background: linear-gradient(135deg, var(--accent), var(--accent-hover));
    color: #fff; border: none;
    font-family: var(--font); font-size: 14px; font-weight: 800;
    padding: 13px 26px; border-radius: var(--r-md); cursor: pointer;
    transition: all .17s; box-shadow: 0 4px 18px rgba(26,79,214,.3);
  }
  .form-submit:hover { transform: translateY(-2px); box-shadow: 0 7px 26px rgba(26,79,214,.4); }
  @media (prefers-color-scheme: dark) {
    .form-submit { background: linear-gradient(135deg, #4A7AFF, #2550CC); }
    .form-input { background: var(--surface-2); }
  }
`;

/* ═══════════ DATA ═══════════ */
const AD_PLANS = [
  {
    id: "starter",
    cls: "plan-accent",
    ctaCls: "plan-cta-accent",
    name: "Starter",
    price: "4,999",
    period: "/month",
    tagline: "For small businesses just getting started",
    Icon: Zap,
    iconBg: "var(--accent-light)",
    iconColor: "var(--accent)",
    features: [
      "Homepage banner ad",
      "Up to 5,000 impressions",
      "Basic analytics dashboard",
      "Email support",
      "1 ad creative",
    ],
  },
  {
    id: "growth",
    cls: "plan-orange",
    ctaCls: "plan-cta-orange",
    name: "Growth",
    price: "12,999",
    period: "/month",
    tagline: "For businesses seeking wide, targeted reach",
    Icon: TrendingUp,
    iconBg: "var(--orange-light)",
    iconColor: "var(--orange)",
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
    cls: "plan-purple",
    ctaCls: "plan-cta-outline",
    name: "Enterprise",
    price: "Custom",
    period: "",
    tagline: "Maximum visibility for large-scale brands",
    Icon: Star,
    iconBg: "var(--purple-light)",
    iconColor: "var(--purple)",
    features: [
      "Homepage takeover",
      "Unlimited impressions",
      "Dedicated account manager",
      "24/7 priority support",
      "Unlimited creatives",
      "Custom landing pages",
      "API access & cross-platform",
    ],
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
    bg: "var(--accent-light)",
    color: "var(--accent)",
  },
  {
    Icon: Target,
    title: "Precision Targeting",
    desc: "Target by city, category, and real user intent signals.",
    bg: "var(--orange-light)",
    color: "var(--orange)",
  },
  {
    Icon: BarChart3,
    title: "Live Analytics",
    desc: "Track impressions, clicks, and conversions in real time.",
    bg: "var(--purple-light)",
    color: "var(--purple)",
  },
  {
    Icon: Shield,
    title: "Brand Safe",
    desc: "All creatives are reviewed for quality and compliance.",
    bg: "var(--success-light)",
    color: "var(--success)",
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
    a: "All plans include a live dashboard with impressions, clicks, CTR, and conversion data.",
  },
  {
    q: "Can I change my plan later?",
    a: "Absolutely. Upgrade or downgrade any time — changes take effect from the next billing cycle.",
  },
];

/* ═══════════ COMPONENT ═══════════ */
export default function AdvertisePage() {
  const [selectedPlan, setSelectedPlan] = useState("growth");
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const patch = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
    setForm({ name: "", email: "", phone: "", company: "", message: "" });
  };

  return (
    <>
      <style>{css}</style>
      <div className="page">
        {/* ════════════ HERO ════════════ */}
        <div className="hero section">
          <div className="hero-grid" />
          <div className="hero-glows" />
          <div className="hero-inner">
            <div style={{ flex: 1 }}>
              <div className="hero-eyebrow">
                <Sparkles size={11} style={{ color: "#7EB5FF" }} />
                India's Fastest-Growing Marketplace
              </div>
              <h1 className="hero-title">
                Advertise on
                <br />
                <span className="hero-title-grad">GharSeDeal</span>
              </h1>
              <p className="hero-sub">
                Reach thousands of active buyers and sellers across India. Put
                your brand in front of the right audience with premium,
                performance-driven ad solutions.
              </p>
              <div className="hero-btns">
                <a href="#plans" className="hero-btn-primary">
                  <Megaphone size={16} style={{ color: "#0A1F5C" }} />
                  View Plans
                  <ArrowRight size={15} style={{ color: "#0A1F5C" }} />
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
                        color: "#7EB5FF",
                        margin: "0 auto 8px",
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

        {/* ════════════ WHY ════════════ */}
        <div className="section">
          <div className="sec-hdr">
            <div className="sec-title-row">
              <div
                className="sec-pip"
                style={{ background: "var(--accent)" }}
              />
              <span className="sec-title">Why Advertise With Us?</span>
            </div>
            <p className="sec-sub">
              Connect with India's most engaged online marketplace audience
            </p>
          </div>
          <div className="why-grid">
            {WHY.map((w) => (
              <div key={w.title} className="why-cell">
                <div className="why-icon" style={{ background: w.bg }}>
                  <w.Icon size={20} style={{ color: w.color }} />
                </div>
                <div className="why-name">{w.title}</div>
                <div className="why-desc">{w.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ════════════ AD FORMATS ════════════ */}
        <div className="section">
          <div className="sec-hdr">
            <div className="sec-title-row">
              <div
                className="sec-pip"
                style={{ background: "var(--orange)" }}
              />
              <span className="sec-title">Ad Formats</span>
            </div>
            <p className="sec-sub">
              Multiple formats to suit every campaign goal
            </p>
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

        {/* ════════════ PLANS ════════════ */}
        <div className="section" id="plans">
          <div className="sec-hdr centered">
            <div className="sec-title-row" style={{ justifyContent: "center" }}>
              <div
                className="sec-pip"
                style={{ background: "var(--accent)" }}
              />
              <span className="sec-title">Advertising Plans</span>
            </div>
            <p className="sec-sub">
              Transparent pricing for every business size
            </p>
          </div>
          <div className="plans-grid">
            {AD_PLANS.map((plan) => {
              const isSel = selectedPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  className={`plan-card ${plan.cls}${isSel ? " selected" : ""}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && (
                    <span className="plan-popular-badge">MOST POPULAR</span>
                  )}

                  {isSel && (
                    <div className="plan-check-mark">
                      <CheckCircle2 size={13} color="#fff" />
                    </div>
                  )}

                  <div
                    className="plan-icon"
                    style={{ background: plan.iconBg }}
                  >
                    <plan.Icon size={22} style={{ color: plan.iconColor }} />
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
                        size={14}
                        style={{
                          color: "var(--success)",
                          flexShrink: 0,
                          marginTop: 1,
                        }}
                        className="feat-check"
                      />
                      <span>{f}</span>
                    </div>
                  ))}

                  <a href="#contact" className={`plan-cta ${plan.ctaCls}`}>
                    {plan.id === "enterprise" ? "Contact Sales" : "Get Started"}
                    <ArrowRight size={14} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* ════════════ TESTIMONIALS ════════════ */}
        <div className="section">
          <div className="sec-hdr centered">
            <div className="sec-title-row" style={{ justifyContent: "center" }}>
              <div className="sec-pip" style={{ background: "var(--amber)" }} />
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

        {/* ════════════ FAQ ════════════ */}
        <div className="section">
          <div className="sec-hdr centered">
            <div className="sec-title-row" style={{ justifyContent: "center" }}>
              <div
                className="sec-pip"
                style={{ background: "var(--border-strong)" }}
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
                    size={16}
                    className={`faq-icon${openFaq === i ? " open" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="faq-body fade-slide">
                    <p className="faq-ans">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ════════════ CONTACT ════════════ */}
        <div className="section" id="contact">
          <div className="sec-hdr centered">
            <div className="sec-title-row" style={{ justifyContent: "center" }}>
              <div
                className="sec-pip"
                style={{ background: "var(--accent)" }}
              />
              <span className="sec-title">Get in Touch</span>
            </div>
            <p className="sec-sub">Our team responds within 24 hours</p>
          </div>

          <div className="contact-wrap">
            {/* Info panel */}
            <div className="contact-info">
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
                      size={30}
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
                  <div className="form-grid-2">
                    <div className="form-field">
                      <label className="form-label">Full Name *</label>
                      <input
                        className="form-input"
                        type="text"
                        required
                        placeholder="Your name"
                        value={form.name}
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
                        value={form.email}
                        onChange={(e) => patch("email", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-grid-2" style={{ marginBottom: 12 }}>
                    <div className="form-field">
                      <label className="form-label">Phone</label>
                      <input
                        className="form-input"
                        type="tel"
                        placeholder="+91-XXXXXXXXXX"
                        value={form.phone}
                        onChange={(e) => patch("phone", e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Company</label>
                      <input
                        className="form-input"
                        type="text"
                        placeholder="Company name"
                        value={form.company}
                        onChange={(e) => patch("company", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-field" style={{ marginBottom: 20 }}>
                    <label className="form-label">Message *</label>
                    <textarea
                      className="form-input form-textarea"
                      required
                      placeholder="Tell us about your advertising goals…"
                      value={form.message}
                      onChange={(e) => patch("message", e.target.value)}
                    />
                  </div>
                  <button type="submit" className="form-submit">
                    <Megaphone size={15} />
                    Submit Inquiry
                    <ArrowRight size={14} />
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
