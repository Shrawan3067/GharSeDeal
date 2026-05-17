"use client";
import { useState, useEffect } from "react";
import {
  Zap,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Clock,
  Eye,
  Shield,
  Sparkles,
  Star,
  Target,
  BarChart3,
  Award,
  ChevronRight,
  Lock,
} from "lucide-react";

/* ─── Design Tokens ─── */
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

    /* Orange for Pro */
    --pro:           #C94F0A;
    --pro-light:     #FFF2EB;
    --pro-border:    #F9B48A;
    --pro-text:      #7A2800;

    /* Purple for Premium */
    --prem:          #5E2BAC;
    --prem-light:    #F4EFFF;
    --prem-border:   #C4A8F5;
    --prem-text:     #35156A;

    /* Status */
    --success:       #0D7A3E;
    --success-light: #E8F9EF;
    --success-border:#7BCFA2;

    --warning:       #A05C00;
    --warning-light: #FFF7E6;
    --warning-border:#F5C97A;

    /* UI */
    --shadow-sm:  0 1px 3px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.05);
    --shadow-md:  0 4px 16px rgba(0,0,0,.10), 0 2px 4px rgba(0,0,0,.06);
    --shadow-lg:  0 12px 40px rgba(0,0,0,.13), 0 4px 8px rgba(0,0,0,.06);
    --shadow-xl:  0 24px 64px rgba(0,0,0,.15), 0 8px 16px rgba(0,0,0,.08);

    --r-sm: 6px;
    --r-md: 10px;
    --r-lg: 14px;
    --r-xl: 18px;
    --r-2xl: 24px;

    --font: 'Outfit', system-ui, sans-serif;
    --font-mono: 'JetBrains Mono', monospace;

    --focus: 0 0 0 3px rgba(26,79,214,.25);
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

      --pro:           #FF7B3A;
      --pro-light:     #1F0F04;
      --pro-border:    #7A3010;
      --pro-text:      #FFBA8A;

      --prem:          #9F6EFF;
      --prem-light:    #120A28;
      --prem-border:   #4A2880;
      --prem-text:     #CDB0FF;

      --success:       #2CC76A;
      --success-light: #041A0C;
      --success-border:#0A5A28;

      --warning:       #F5AA30;
      --warning-light: #1A1000;
      --warning-border:#6A4000;

      --shadow-sm:  0 1px 3px rgba(0,0,0,.4);
      --shadow-md:  0 4px 16px rgba(0,0,0,.5);
      --shadow-lg:  0 12px 40px rgba(0,0,0,.6);
      --shadow-xl:  0 24px 64px rgba(0,0,0,.7);
    }
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: var(--font);
    background: var(--bg);
    color: var(--text-1);
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
    font-size: 14px;
  }

  .page { max-width: 1120px; margin: 0 auto; padding: 24px 20px 80px; }

  /* ══════════════ HERO ══════════════ */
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

  .hero-texture {
    position: absolute; inset: 0;
    background-image:
      radial-gradient(circle at 20% 50%, rgba(74,122,255,.18) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(159,110,255,.15) 0%, transparent 45%),
      radial-gradient(circle at 60% 80%, rgba(26,79,214,.12) 0%, transparent 40%);
    pointer-events: none;
  }
  .hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .hero-inner {
    position: relative; z-index: 1;
    display: flex; flex-direction: column;
    gap: 32px; padding: 40px 36px;
  }
  @media (min-width: 900px) {
    .hero-inner { flex-direction: row; align-items: center; padding: 48px 48px; }
  }

  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 7px;
    background: rgba(255,255,255,.08);
    border: 1px solid rgba(255,255,255,.14);
    border-radius: 20px; padding: 6px 14px;
    font-size: 11px; font-weight: 700;
    color: #A8C4FF;
    letter-spacing: .06em; text-transform: uppercase;
    margin-bottom: 16px;
  }
  .hero-title {
    font-size: clamp(28px, 4.5vw, 44px);
    font-weight: 900; color: #FFFFFF;
    line-height: 1.12; margin-bottom: 14px;
    letter-spacing: -.5px;
  }
  .hero-title-accent {
    background: linear-gradient(135deg, #7EB5FF 0%, #B8AAFF 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .hero-sub { font-size: 15px; color: rgba(255,255,255,.72); line-height: 1.7; margin-bottom: 24px; max-width: 440px; }
  .hero-cta {
    display: inline-flex; align-items: center; gap: 8px;
    background: #FFFFFF; color: #0A1F5C;
    font-weight: 800; font-size: 14px; font-family: var(--font);
    padding: 12px 22px; border-radius: var(--r-md);
    cursor: pointer; border: none;
    transition: transform .15s, box-shadow .15s;
    box-shadow: 0 4px 20px rgba(0,0,0,.25);
    text-decoration: none;
  }
  .hero-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(0,0,0,.3); }

  .hero-stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; flex-shrink: 0; }
  @media (min-width: 900px) { .hero-stats { width: 300px; } }

  .stat-tile {
    background: rgba(255,255,255,.07);
    border: 1px solid rgba(255,255,255,.12);
    border-radius: var(--r-lg); padding: 18px 16px;
    text-align: center; backdrop-filter: blur(8px);
    transition: background .15s, transform .15s;
  }
  .stat-tile:hover { background: rgba(255,255,255,.12); transform: translateY(-1px); }
  .stat-icon { margin: 0 auto 8px; opacity: .75; }
  .stat-val { font-size: 26px; font-weight: 900; color: #fff; letter-spacing: -.4px; line-height: 1; }
  .stat-lbl { font-size: 10px; color: rgba(255,255,255,.55); font-weight: 600; margin-top: 4px; letter-spacing: .05em; text-transform: uppercase; }

  /* ══════════════ HOW IT WORKS ══════════════ */
  .section-hdr { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; }
  .section-pip { width: 4px; height: 22px; background: var(--accent); border-radius: 2px; flex-shrink: 0; }
  .section-title { font-size: 18px; font-weight: 800; color: var(--text-1); }
  .section-sub { font-size: 13px; color: var(--text-3); margin-bottom: 16px; padding-left: 14px; }

  .steps-grid { display: grid; gap: 12px; margin-bottom: 28px; }
  @media (min-width: 600px) { .steps-grid { grid-template-columns: repeat(3, 1fr); } }

  .step-card {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-xl); padding: 20px 18px;
    position: relative; overflow: hidden;
    box-shadow: var(--shadow-sm);
    transition: transform .2s, box-shadow .2s, border-color .2s;
  }
  .step-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }
  .step-card.active-step { border-color: var(--accent); }

  .step-n {
    position: absolute; bottom: 12px; right: 16px;
    font-size: 52px; font-weight: 900; line-height: 1;
    user-select: none; color: var(--surface-3);
  }
  .step-icon-ring {
    width: 44px; height: 44px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 14px;
  }
  .step-name { font-size: 14px; font-weight: 800; color: var(--text-1); margin-bottom: 5px; }
  .step-desc { font-size: 12px; color: var(--text-3); line-height: 1.65; }

  /* ══════════════ LAYOUT ══════════════ */
  .boost-layout { display: flex; flex-direction: column; gap: 16px; }
  @media (min-width: 900px) { .boost-layout { flex-direction: row; align-items: flex-start; } }
  .boost-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 16px; }
  .boost-side { width: 100%; }
  @media (min-width: 900px) { .boost-side { width: 296px; flex-shrink: 0; } }
  .side-sticky { position: sticky; top: 20px; display: flex; flex-direction: column; gap: 14px; }

  /* ══════════════ CARD ══════════════ */
  .bcard {
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: var(--r-xl);
    overflow: hidden;
    box-shadow: var(--shadow-sm);
  }
  .bcard-header {
    display: flex; align-items: center; gap: 10px;
    padding: 14px 20px; border-bottom: 1.5px solid var(--border);
    background: var(--surface-2);
  }
  .step-badge {
    width: 28px; height: 28px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 900; color: #fff; flex-shrink: 0;
  }
  .bcard-title { font-size: 14px; font-weight: 800; color: var(--text-1); }
  .bcard-body { padding: 18px; }

  /* ══════════════ LISTING SELECTOR ══════════════ */
  .listings-grid { display: grid; gap: 10px; }
  @media (min-width: 540px) { .listings-grid { grid-template-columns: repeat(2, 1fr); } }

  .listing-btn {
    position: relative; padding: 14px; border-radius: var(--r-lg);
    border: 1.5px solid var(--border); background: var(--surface);
    text-align: left; cursor: pointer; transition: all .17s;
    display: flex; gap: 12px; align-items: center; font-family: var(--font);
  }
  .listing-btn:hover { border-color: var(--border-strong); background: var(--surface-2); box-shadow: var(--shadow-sm); }
  .listing-btn.active { border-color: var(--accent); background: var(--accent-light); box-shadow: var(--focus); }
  .listing-thumb { width: 60px; height: 60px; border-radius: 10px; object-fit: cover; flex-shrink: 0; border: 1.5px solid var(--border); }
  .listing-name { font-size: 13px; font-weight: 700; color: var(--text-1); line-height: 1.35; margin-bottom: 4px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
  .listing-price { font-size: 14px; font-weight: 800; color: var(--accent); }
  .listing-views { font-size: 11px; color: var(--text-3); display: flex; align-items: center; gap: 4px; margin-top: 3px; font-weight: 600; }
  .active-check {
    position: absolute; top: 10px; right: 10px;
    width: 20px; height: 20px; background: var(--accent);
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
  }

  /* ══════════════ PLANS ══════════════ */
  .plans-grid { display: grid; gap: 12px; }
  @media (min-width: 540px) { .plans-grid { grid-template-columns: repeat(3, 1fr); } }

  .plan-btn {
    position: relative; padding: 20px 16px; border-radius: var(--r-xl);
    border: 1.5px solid var(--border); background: var(--surface);
    cursor: pointer; transition: all .18s; text-align: center; font-family: var(--font);
  }
  .plan-btn:hover { border-color: var(--border-strong); transform: translateY(-3px); box-shadow: var(--shadow-md); }
  .plan-btn.active { box-shadow: var(--focus); }

  .plan-btn.plan-basic.active { border-color: var(--accent); background: var(--accent-light); }
  .plan-btn.plan-pro.active   { border-color: var(--pro);   background: var(--pro-light); }
  .plan-btn.plan-prem.active  { border-color: var(--prem);  background: var(--prem-light); }

  .popular-badge {
    position: absolute; top: -11px; left: 50%; transform: translateX(-50%);
    background: var(--pro); color: #fff;
    font-size: 9px; font-weight: 800; letter-spacing: .08em;
    padding: 3px 12px; border-radius: 4px; white-space: nowrap;
  }
  .plan-icon { width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; }
  .plan-name { font-size: 15px; font-weight: 800; color: var(--text-1); margin-bottom: 6px; }
  .plan-price { font-size: 28px; font-weight: 900; color: var(--text-1); letter-spacing: -.5px; line-height: 1; }
  .plan-dur { font-size: 12px; color: var(--text-3); font-weight: 600; margin-top: 3px; margin-bottom: 12px; }
  .plan-divider { border: none; border-top: 1.5px solid var(--border); margin-bottom: 12px; }
  .plan-feature { font-size: 12px; color: var(--text-2); display: flex; align-items: center; justify-content: center; gap: 5px; margin-bottom: 6px; font-weight: 600; }
  .value-badge { display: inline-block; font-size: 10px; font-weight: 800; padding: 3px 10px; border-radius: 4px; margin-top: 6px; }

  /* ══════════════ PAYMENT METHODS ══════════════ */
  .payment-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
  @media (min-width: 480px) { .payment-grid { grid-template-columns: repeat(4, 1fr); } }

  .pay-btn {
    position: relative; padding: 14px 10px; border-radius: var(--r-md);
    border: 1.5px solid var(--border); background: var(--surface);
    cursor: pointer; transition: all .15s;
    display: flex; flex-direction: column; align-items: center; gap: 6px;
    font-family: var(--font);
  }
  .pay-btn:hover { border-color: var(--border-strong); background: var(--surface-2); }
  .pay-btn.active { border-color: var(--accent); background: var(--accent-light); box-shadow: var(--focus); }
  .pay-icon { font-size: 24px; line-height: 1; }
  .pay-name { font-size: 11px; font-weight: 700; color: var(--text-2); text-align: center; }
  .pay-btn.active .pay-name { color: var(--accent-text); }

  /* ══════════════ UPI ══════════════ */
  .payment-subpanel {
    margin-top: 18px; padding-top: 18px;
    border-top: 1.5px dashed var(--border);
    animation: fadeUp .22s ease-out;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .upi-tabs {
    display: flex; gap: 6px; margin-bottom: 18px;
    background: var(--surface-2);
    border: 1.5px solid var(--border);
    padding: 4px; border-radius: var(--r-md);
  }
  .upi-tab-btn {
    flex: 1; padding: 9px 12px; border-radius: var(--r-sm);
    border: none; font-size: 12px; font-weight: 700;
    font-family: var(--font); cursor: pointer;
    background: transparent; color: var(--text-3); transition: all .15s;
    display: flex; align-items: center; justify-content: center; gap: 6px;
  }
  .upi-tab-btn.active { background: var(--surface); color: var(--accent); box-shadow: var(--shadow-sm); border: 1px solid var(--border); }

  .upi-qr-container { display: flex; flex-direction: column; align-items: center; }
  .qr-timer-badge {
    background: var(--warning-light); color: var(--warning);
    border: 1.5px solid var(--warning-border);
    font-size: 12px; font-weight: 700;
    padding: 5px 12px; border-radius: 20px;
    display: flex; align-items: center; gap: 5px; margin-bottom: 14px;
  }
  .upi-qr-card {
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: var(--r-xl); padding: 22px;
    box-shadow: var(--shadow-md);
    max-width: 260px; width: 100%;
    margin-bottom: 12px;
    display: flex; flex-direction: column; align-items: center;
  }
  .bhim-logo {
    font-size: 15px; font-weight: 900; letter-spacing: .1em;
    color: var(--text-1);
    margin-bottom: 14px; display: flex; align-items: center; gap: 5px;
  }
  .bhim-logo span:last-child { color: var(--accent); }
  .qr-frame {
    padding: 12px; background: #FFFFFF;
    border-radius: var(--r-md); border: 1.5px solid var(--border);
    margin-bottom: 12px;
  }
  .qr-amount-pill {
    background: var(--accent-light); color: var(--accent);
    border: 1.5px solid var(--accent-border);
    font-size: 13px; font-weight: 800;
    padding: 5px 14px; border-radius: 14px; margin-top: 4px;
  }
  .qr-status-pill {
    display: flex; align-items: center; gap: 7px;
    font-size: 11px; font-weight: 700; color: var(--success);
    margin-top: 10px;
  }
  .pulse-dot {
    width: 8px; height: 8px; background: var(--success);
    border-radius: 50%; animation: pulse 1.5s infinite;
  }
  @keyframes pulse {
    0%,100% { transform: scale(.9); opacity: .6; }
    50%      { transform: scale(1.3); opacity: 1; }
  }
  .upi-hint { font-size: 11.5px; color: var(--text-3); text-align: center; line-height: 1.5; }

  .upi-input-group { display: flex; gap: 8px; }
  .upi-input {
    flex: 1; padding: 10px 14px;
    border: 1.5px solid var(--border); border-radius: var(--r-md);
    background: var(--bg); color: var(--text-1);
    font-size: 13px; font-family: var(--font); outline: none;
    transition: border-color .15s, box-shadow .15s;
  }
  .upi-input:focus { border-color: var(--accent); box-shadow: var(--focus); }
  .upi-input::placeholder { color: var(--text-4); }
  .upi-verify-btn {
    padding: 10px 18px; border-radius: var(--r-md); border: none;
    background: var(--accent); color: #fff;
    font-size: 12px; font-weight: 800; font-family: var(--font);
    cursor: pointer; transition: background .15s; display: flex; align-items: center; gap: 6px;
  }
  .upi-verify-btn:hover:not(:disabled) { background: var(--accent-hover); }
  .upi-verify-btn:disabled { background: var(--surface-3); color: var(--text-3); cursor: not-allowed; }
  .verified-text { font-size: 12px; color: var(--success); display: flex; align-items: center; gap: 5px; font-weight: 700; }

  /* ══════════════ CARD FORM ══════════════ */
  .card-preview-wrapper { perspective: 1200px; margin-bottom: 22px; display: flex; justify-content: center; }
  .card-preview {
    width: 100%; max-width: 320px; height: 185px;
    border-radius: var(--r-xl);
    background: linear-gradient(135deg, #111927 0%, #0A1019 100%);
    box-shadow: var(--shadow-xl);
    padding: 22px; color: #fff;
    display: flex; flex-direction: column; justify-content: space-between;
    position: relative; overflow: hidden;
    border: 1px solid rgba(255,255,255,.08);
  }
  .card-preview::before {
    content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%;
    background: radial-gradient(circle at 30% 40%, rgba(74,122,255,.12), transparent 55%);
    pointer-events: none;
  }
  .card-preview::after {
    content: ''; position: absolute; top: 0; left: 0; right: 0;
    height: 1px; background: linear-gradient(90deg, transparent, rgba(255,255,255,.15), transparent);
  }
  .card-chip {
    width: 36px; height: 27px;
    background: linear-gradient(135deg, #E5C14A 0%, #C9A32A 100%);
    border-radius: 5px; border: 1px solid rgba(255,255,255,.2);
  }
  .card-brand { font-size: 15px; font-weight: 900; font-style: italic; color: rgba(255,255,255,.75); }
  .card-num {
    font-family: var(--font-mono); font-size: 17px; letter-spacing: 2.5px;
    color: #fff; margin: 16px 0 8px; text-shadow: 0 2px 6px rgba(0,0,0,.5);
  }
  .card-footer { display: flex; justify-content: space-between; align-items: flex-end; }
  .card-field-lbl { font-size: 7px; text-transform: uppercase; letter-spacing: .1em; color: rgba(255,255,255,.45); margin-bottom: 2px; }
  .card-field-val { font-size: 11px; font-weight: 700; font-family: var(--font-mono); text-transform: uppercase; }

  .card-form { display: grid; gap: 12px; }
  .form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .field-label {
    display: block; font-size: 10px; font-weight: 800;
    text-transform: uppercase; letter-spacing: .06em;
    color: var(--text-3); margin-bottom: 5px;
  }

  /* ══════════════ NET BANKING ══════════════ */
  .bank-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 14px; }
  .bank-item {
    padding: 12px; border-radius: var(--r-lg);
    border: 1.5px solid var(--border); background: var(--surface);
    cursor: pointer; font-family: var(--font); font-size: 12px; font-weight: 700;
    color: var(--text-1); display: flex; align-items: center; gap: 9px; transition: all .15s;
  }
  .bank-item:hover { border-color: var(--border-strong); background: var(--surface-2); }
  .bank-item.active { border-color: var(--accent); background: var(--accent-light); color: var(--accent-text); }
  .bank-abbr {
    width: 28px; height: 28px; border-radius: 7px;
    background: var(--accent); color: #fff;
    display: flex; align-items: center; justify-content: center;
    font-size: 9px; font-weight: 900; flex-shrink: 0; letter-spacing: .03em;
  }
  .bank-item.active .bank-abbr { background: var(--accent-hover); }
  .nb-select {
    width: 100%; padding: 10px 14px; border-radius: var(--r-md);
    border: 1.5px solid var(--border); background: var(--bg);
    color: var(--text-1); font-size: 13px; font-family: var(--font); outline: none;
    transition: border-color .15s, box-shadow .15s;
  }
  .nb-select:focus { border-color: var(--accent); box-shadow: var(--focus); }

  /* ══════════════ WALLETS ══════════════ */
  .wallet-list { display: flex; flex-direction: column; gap: 8px; }
  .wallet-row {
    padding: 13px 16px; border-radius: var(--r-lg);
    border: 1.5px solid var(--border); background: var(--surface);
    cursor: pointer; font-family: var(--font); font-size: 13px; font-weight: 700;
    color: var(--text-1); display: flex; align-items: center; justify-content: space-between;
    transition: all .15s;
  }
  .wallet-row:hover { border-color: var(--border-strong); background: var(--surface-2); }
  .wallet-row.active { border-color: var(--accent); background: var(--accent-light); color: var(--accent-text); }
  .wallet-left { display: flex; align-items: center; gap: 10px; }
  .radio-dot {
    width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--border-strong);
    display: flex; align-items: center; justify-content: center; transition: border-color .15s; flex-shrink: 0;
  }
  .wallet-row.active .radio-dot { border-color: var(--accent); }
  .radio-dot::after {
    content: ''; width: 8px; height: 8px; border-radius: 50%;
    background: var(--accent); opacity: 0; transition: opacity .15s;
  }
  .wallet-row.active .radio-dot::after { opacity: 1; }

  /* ══════════════ NOTICE ══════════════ */
  .notice {
    display: flex; align-items: flex-start; gap: 14px;
    background: var(--warning-light); border: 1.5px solid var(--warning-border);
    border-radius: var(--r-xl); padding: 16px; margin-top: 8px;
  }
  .notice-icon-wrap {
    width: 38px; height: 38px; background: rgba(160,92,0,.12);
    border-radius: 10px; display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; color: var(--warning);
  }
  .notice-title { font-size: 13px; font-weight: 800; color: var(--text-1); margin-bottom: 4px; }
  .notice-body { font-size: 12px; color: var(--text-2); line-height: 1.65; }

  /* ══════════════ SUMMARY SIDEBAR ══════════════ */
  .info-block {
    background: var(--surface-2); border: 1px solid var(--border);
    border-radius: var(--r-md); padding: 12px; margin-bottom: 12px;
  }
  .info-lbl { font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; color: var(--text-4); margin-bottom: 4px; }
  .info-name { font-size: 13px; font-weight: 700; color: var(--text-1); line-height: 1.35; }
  .info-sub { font-size: 11px; color: var(--text-3); margin-top: 2px; font-weight: 600; }

  .sum-row { display: flex; justify-content: space-between; align-items: center; font-size: 13px; padding: 5px 0; }
  .sum-lbl { color: var(--text-3); font-weight: 600; }
  .sum-val { color: var(--text-1); font-weight: 700; }
  .sum-total {
    display: flex; justify-content: space-between; align-items: center;
    padding-top: 12px; border-top: 1.5px solid var(--border); margin-top: 8px;
  }
  .sum-total-lbl { font-size: 15px; font-weight: 800; color: var(--text-1); }
  .sum-total-val { font-size: 22px; font-weight: 900; color: var(--accent); letter-spacing: -.4px; }

  /* ══════════════ BUTTONS ══════════════ */
  .boost-btn {
    width: 100%; padding: 15px; border-radius: var(--r-md); border: none;
    font-family: var(--font); font-size: 15px; font-weight: 800; color: #fff;
    cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
    transition: all .17s;
    background: linear-gradient(135deg, #1A4FD6 0%, #1033A0 100%);
    box-shadow: 0 4px 20px rgba(26,79,214,.35);
  }
  .boost-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(26,79,214,.45); }
  .boost-btn:active:not(:disabled) { transform: translateY(0); }
  .boost-btn:disabled { background: var(--surface-3); color: var(--text-4); box-shadow: none; cursor: not-allowed; }
  @media (prefers-color-scheme: dark) {
    .boost-btn { background: linear-gradient(135deg, #4A7AFF 0%, #2550CC 100%); box-shadow: 0 4px 20px rgba(74,122,255,.3); }
  }

  .outline-btn {
    width: 100%; padding: 12px; border-radius: var(--r-md);
    border: 1.5px solid var(--border); background: transparent;
    font-family: var(--font); font-size: 13px; font-weight: 700;
    color: var(--text-2); cursor: pointer; transition: all .15s;
    display: flex; align-items: center; justify-content: center; gap: 6px;
    margin-top: 8px;
  }
  .outline-btn:hover { background: var(--surface-2); border-color: var(--border-strong); color: var(--text-1); }

  .secure-note {
    display: flex; align-items: center; justify-content: center; gap: 6px;
    font-size: 11px; color: var(--text-4); margin-top: 10px; font-weight: 600;
  }

  /* ══════════════ EMPTY STATE ══════════════ */
  .empty-state { padding: 36px 20px; text-align: center; }
  .empty-icon {
    width: 56px; height: 56px; background: var(--surface-2);
    border: 1.5px solid var(--border);
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    margin: 0 auto 12px;
  }
  .empty-text { font-size: 13px; color: var(--text-3); line-height: 1.6; }

  /* ══════════════ BENEFITS ══════════════ */
  .benefit-row { display: flex; align-items: flex-start; gap: 9px; font-size: 13px; color: var(--text-2); padding: 6px 0; line-height: 1.5; font-weight: 500; }

  /* ══════════════ CHECKOUT HEADER ══════════════ */
  .checkout-hdr {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-xl); padding: 16px 18px;
    display: flex; justify-content: space-between; align-items: center;
    box-shadow: var(--shadow-sm); animation: fadeUp .22s ease-out;
  }
  .checkout-hdr-inner { display: flex; gap: 14px; align-items: center; }
  .checkout-hdr-img { width: 50px; height: 50px; border-radius: 9px; object-fit: cover; border: 1.5px solid var(--border); }
  .checkout-hdr-title { font-size: 14px; font-weight: 800; color: var(--text-1); }
  .checkout-hdr-sub { font-size: 12px; color: var(--text-3); margin-top: 3px; font-weight: 600; }
  .change-btn {
    background: var(--surface-2); border: 1.5px solid var(--border);
    border-radius: var(--r-md); padding: 8px 16px;
    font-size: 12px; font-weight: 700; color: var(--text-1);
    cursor: pointer; transition: all .15s; font-family: var(--font);
    white-space: nowrap; flex-shrink: 0;
  }
  .change-btn:hover { background: var(--surface-3); border-color: var(--border-strong); }

  /* ══════════════ SPINNER ══════════════ */
  .spinner {
    width: 18px; height: 18px;
    border: 2.5px solid rgba(255,255,255,.25); border-top-color: #fff;
    border-radius: 50%; animation: spin .65s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* ══════════════ SUCCESS ══════════════ */
  .success-wrap { display: flex; align-items: center; justify-content: center; min-height: 70vh; padding: 24px; }
  .success-card {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-2xl); padding: 44px 36px; max-width: 420px; width: 100%;
    text-align: center; box-shadow: var(--shadow-xl);
    animation: scaleIn .28s cubic-bezier(.34,1.56,.64,1);
  }
  @keyframes scaleIn { from { opacity: 0; transform: scale(.93) translateY(12px); } to { opacity: 1; transform: scale(1) translateY(0); } }
  .success-icon { width: 76px; height: 76px; background: var(--success-light); border: 2px solid var(--success-border); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 22px; }
  .success-title { font-size: 26px; font-weight: 900; color: var(--text-1); margin-bottom: 10px; letter-spacing: -.4px; }
  .success-sub { font-size: 14px; color: var(--text-3); margin-bottom: 24px; line-height: 1.65; }
  .success-details { background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--r-lg); padding: 14px; margin-bottom: 24px; text-align: left; }
  .success-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 13px; border-bottom: 1px solid var(--border); }
  .success-row:last-child { border-bottom: none; }
  .success-row-lbl { color: var(--text-3); font-weight: 600; }
  .success-row-val { font-weight: 800; color: var(--text-1); }
  .success-btn {
    width: 100%; padding: 14px; border-radius: var(--r-md); border: none;
    font-family: var(--font); font-size: 15px; font-weight: 800; color: #fff;
    background: linear-gradient(135deg, #1A4FD6 0%, #1033A0 100%);
    cursor: pointer; box-shadow: 0 4px 20px rgba(26,79,214,.35);
    transition: all .17s; display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .success-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(26,79,214,.45); }
  @media (prefers-color-scheme: dark) {
    .success-btn { background: linear-gradient(135deg, #4A7AFF 0%, #2550CC 100%); }
  }
`;

/* ─── Data ─── */
const PLANS = [
  {
    id: "basic",
    cls: "plan-basic",
    name: "Starter",
    price: 299,
    dur: "3 days",
    reach: "500+ views",
    Icon: Zap,
    color: "#1A4FD6",
    bg: "var(--accent-light)",
    iconColor: "var(--accent)",
  },
  {
    id: "pro",
    cls: "plan-pro",
    name: "Pro",
    price: 599,
    dur: "7 days",
    reach: "1,500+ views",
    Icon: Star,
    color: "#C94F0A",
    bg: "var(--pro-light)",
    iconColor: "var(--pro)",
    popular: true,
  },
  {
    id: "prem",
    cls: "plan-prem",
    name: "Premium",
    price: 999,
    dur: "15 days",
    reach: "5,000+ views",
    Icon: Award,
    color: "#5E2BAC",
    bg: "var(--prem-light)",
    iconColor: "var(--prem)",
    badge: "Best Value",
  },
];

const LISTINGS = [
  {
    id: 1,
    title: "iPhone 14 Pro Max · 256GB Space Black",
    price: "₹1,45,000",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=120&q=80",
    views: 234,
  },
  {
    id: 2,
    title: "Honda City 2021 ZX Petrol",
    price: "₹12,50,000",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=120&q=80",
    views: 567,
  },
  {
    id: 3,
    title: "2 BHK Apartment in Lazimpat",
    price: "₹1,20,00,000",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=120&q=80",
    views: 89,
  },
];

const PAY_METHODS = [
  { id: "upi", name: "UPI / QR", icon: "🇮🇳" },
  { id: "card", name: "Card", icon: "💳" },
  { id: "netbanking", name: "Net Banking", icon: "🏦" },
  { id: "wallet", name: "Wallets", icon: "📱" },
];

const BANKS = [
  { id: "sbi", name: "State Bank of India", short: "SBI" },
  { id: "hdfc", name: "HDFC Bank", short: "HDFC" },
  { id: "icici", name: "ICICI Bank", short: "ICICI" },
  { id: "axis", name: "Axis Bank", short: "Axis" },
];

const WALLETS = [
  { id: "paytm", name: "Paytm Wallet", icon: "🔴" },
  { id: "phonepe", name: "PhonePe", icon: "🟣" },
  { id: "gpay", name: "Google Pay", icon: "🔵" },
  { id: "amazon", name: "Amazon Pay", icon: "🟡" },
];

/* ─── Component ─── */
export default function BoostPage() {
  const [listing, setListing] = useState(null);
  const [plan, setPlan] = useState(null);
  const [payMethod, setPayMethod] = useState("upi");
  const [step, setStep] = useState("select");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const [upiMode, setUpiMode] = useState("qr");
  const [upiId, setUpiId] = useState("");
  const [upiVerified, setUpiVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [qrTimer, setQrTimer] = useState(300);
  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });
  const [bank, setBank] = useState("");
  const [wallet, setWallet] = useState("");

  useEffect(() => {
    if (payMethod !== "upi" || upiMode !== "qr") return;
    const t = setInterval(() => setQrTimer((s) => (s > 0 ? s - 1 : 300)), 1000);
    return () => clearInterval(t);
  }, [payMethod, upiMode]);

  const fmtTimer = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const verifyUpi = () => {
    if (!upiId) return;
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setUpiVerified(true);
    }, 1000);
  };

  const handlePay = async () => {
    if (!listing || !plan) return;
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1900));
    setProcessing(false);
    setSuccess(true);
  };

  /* ── Success ── */
  if (success)
    return (
      <>
        <style>{css}</style>
        <div className="success-wrap">
          <div className="success-card">
            <div className="success-icon">
              <CheckCircle2 size={36} style={{ color: "var(--success)" }} />
            </div>
            <h1 className="success-title">Boost Activated!</h1>
            <p className="success-sub">
              Your listing is now live at the top of search results. Expect a
              surge in views within minutes.
            </p>
            <div className="success-details">
              {[
                ["Listing", listing?.title],
                ["Plan", plan?.name],
                ["Duration", plan?.dur],
                ["Reach", plan?.reach],
                ["Amount Paid", `₹${plan?.price}`],
              ].map(([l, v]) => (
                <div key={l} className="success-row">
                  <span className="success-row-lbl">{l}</span>
                  <span className="success-row-val">{v}</span>
                </div>
              ))}
            </div>
            <button
              className="success-btn"
              onClick={() => (window.location.href = "/dashboard")}
            >
              Go to Dashboard <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </>
    );

  return (
    <>
      <style>{css}</style>
      <div className="page">
        {/* ── HERO ── */}
        <div className="hero">
          <div className="hero-texture" />
          <div className="hero-grid" />
          <div className="hero-inner">
            <div style={{ flex: 1 }}>
              <div className="hero-eyebrow">
                <Sparkles size={11} style={{ color: "#7EB5FF" }} />
                Sponsored Boost — Sell Faster
              </div>
              <h1 className="hero-title">
                Supercharge Your
                <br />
                <span className="hero-title-accent">Listing Reach</span>
              </h1>
              <p className="hero-sub">
                Get top placement in search results, earn a featured badge, and
                reach thousands of active buyers — instantly.
              </p>
              <a href="#boost-flow" className="hero-cta">
                <Zap size={16} style={{ color: "#1A4FD6" }} />
                Start Boosting Now
                <ArrowRight size={15} style={{ color: "#1A4FD6" }} />
              </a>
            </div>
            <div className="hero-stats">
              {[
                { v: "5×", lbl: "More Views", Icon: Eye },
                { v: "3×", lbl: "Faster Sale", Icon: TrendingUp },
                { v: "#1", lbl: "Top Result", Icon: Target },
                { v: "92%", lbl: "Success Rate", Icon: BarChart3 },
              ].map(({ v, lbl, Icon }) => (
                <div key={lbl} className="stat-tile">
                  <Icon
                    size={16}
                    style={{
                      color: "#7EB5FF",
                      margin: "0 auto 8px",
                      display: "block",
                    }}
                    className="stat-icon"
                  />
                  <div className="stat-val">{v}</div>
                  <div className="stat-lbl">{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── HOW IT WORKS ── */}
        <div style={{ marginBottom: 28 }}>
          <div className="section-hdr">
            <div className="section-pip" />
            <span className="section-title">How It Works</span>
          </div>
          <div className="section-sub">
            Three quick steps to take your listing to #1
          </div>
          <div className="steps-grid">
            {[
              {
                n: "1",
                Icon: Eye,
                title: "Select Listing",
                desc: "Choose which active listing you want to promote to the top.",
                bg: "var(--accent-light)",
                ic: "var(--accent)",
                active: step === "select",
              },
              {
                n: "2",
                Icon: Zap,
                title: "Choose Plan",
                desc: "Pick the boost duration and reach that fits your goals.",
                bg: "var(--pro-light)",
                ic: "var(--pro)",
                active: step === "select",
              },
              {
                n: "3",
                Icon: TrendingUp,
                title: "Pay & Go Live",
                desc: "Complete payment and your listing hits the top instantly.",
                bg: "var(--prem-light)",
                ic: "var(--prem)",
                active: step === "payment",
              },
            ].map((s) => (
              <div
                key={s.n}
                className={`step-card${s.active ? " active-step" : ""}`}
                style={{ opacity: s.active ? 1 : 0.5 }}
              >
                <span className="step-n">{s.n}</span>
                <div className="step-icon-ring" style={{ background: s.bg }}>
                  <s.Icon size={20} style={{ color: s.ic }} />
                </div>
                <div className="step-name">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── MAIN FLOW ── */}
        <div id="boost-flow" className="boost-layout">
          <div className="boost-main">
            {step === "select" && (
              <>
                {/* Step 1 */}
                <div className="bcard">
                  <div className="bcard-header">
                    <div
                      className="step-badge"
                      style={{
                        background: "linear-gradient(135deg,#1A4FD6,#1033A0)",
                      }}
                    >
                      1
                    </div>
                    <span className="bcard-title">Select Your Listing</span>
                  </div>
                  <div className="bcard-body">
                    <div className="listings-grid">
                      {LISTINGS.map((l) => (
                        <button
                          key={l.id}
                          className={`listing-btn${listing?.id === l.id ? " active" : ""}`}
                          onClick={() => setListing(l)}
                        >
                          {listing?.id === l.id && (
                            <div className="active-check">
                              <CheckCircle2 size={12} color="#fff" />
                            </div>
                          )}
                          <img
                            className="listing-thumb"
                            src={l.image}
                            alt={l.title}
                          />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div className="listing-name">{l.title}</div>
                            <div className="listing-price">{l.price}</div>
                            <div className="listing-views">
                              <Eye size={10} /> {l.views} views
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="bcard">
                  <div className="bcard-header">
                    <div
                      className="step-badge"
                      style={{
                        background: "linear-gradient(135deg,#C94F0A,#9A3500)",
                      }}
                    >
                      2
                    </div>
                    <span className="bcard-title">Choose Boost Plan</span>
                  </div>
                  <div className="bcard-body">
                    <div className="plans-grid">
                      {PLANS.map((p) => (
                        <button
                          key={p.id}
                          className={`plan-btn ${p.cls}${plan?.id === p.id ? " active" : ""}`}
                          onClick={() => setPlan(p)}
                        >
                          {p.popular && (
                            <span className="popular-badge">MOST POPULAR</span>
                          )}
                          {plan?.id === p.id && (
                            <div
                              className="active-check"
                              style={{
                                position: "absolute",
                                top: 10,
                                right: 10,
                              }}
                            >
                              <CheckCircle2 size={12} color="#fff" />
                            </div>
                          )}
                          <div
                            className="plan-icon"
                            style={{ background: p.bg }}
                          >
                            <p.Icon size={22} style={{ color: p.iconColor }} />
                          </div>
                          <div className="plan-name">{p.name}</div>
                          <div className="plan-price">₹{p.price}</div>
                          <div className="plan-dur">{p.dur}</div>
                          <hr className="plan-divider" />
                          <div className="plan-feature">
                            <TrendingUp
                              size={12}
                              style={{ color: p.iconColor }}
                            />
                            {p.reach}
                          </div>
                          {p.badge && (
                            <span
                              className="value-badge"
                              style={{ background: p.bg, color: p.iconColor }}
                            >
                              {p.badge}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {step === "payment" && (
              <>
                {/* Checkout header */}
                <div className="checkout-hdr">
                  <div className="checkout-hdr-inner">
                    <img
                      className="checkout-hdr-img"
                      src={listing?.image}
                      alt={listing?.title}
                    />
                    <div>
                      <div className="checkout-hdr-title">{listing?.title}</div>
                      <div className="checkout-hdr-sub">
                        {plan?.name} Plan · {plan?.dur} ·{" "}
                        <strong style={{ color: "var(--accent)" }}>
                          ₹{plan?.price}
                        </strong>
                      </div>
                    </div>
                  </div>
                  <button
                    className="change-btn"
                    onClick={() => setStep("select")}
                  >
                    Change
                  </button>
                </div>

                {/* Step 3 */}
                <div
                  className="bcard"
                  style={{ animation: "fadeUp .22s ease-out" }}
                >
                  <div className="bcard-header">
                    <div
                      className="step-badge"
                      style={{
                        background: "linear-gradient(135deg,#5E2BAC,#3D1580)",
                      }}
                    >
                      3
                    </div>
                    <span className="bcard-title">Payment Method</span>
                  </div>
                  <div className="bcard-body">
                    <div className="payment-grid">
                      {PAY_METHODS.map((m) => (
                        <button
                          key={m.id}
                          className={`pay-btn${payMethod === m.id ? " active" : ""}`}
                          onClick={() => setPayMethod(m.id)}
                        >
                          {payMethod === m.id && (
                            <div
                              className="active-check"
                              style={{
                                position: "absolute",
                                top: 8,
                                right: 8,
                                width: 16,
                                height: 16,
                              }}
                            >
                              <CheckCircle2 size={10} color="#fff" />
                            </div>
                          )}
                          <span className="pay-icon">{m.icon}</span>
                          <span className="pay-name">{m.name}</span>
                        </button>
                      ))}
                    </div>

                    {/* UPI */}
                    {payMethod === "upi" && (
                      <div className="payment-subpanel">
                        <div className="upi-tabs">
                          <button
                            className={`upi-tab-btn${upiMode === "qr" ? " active" : ""}`}
                            onClick={() => setUpiMode("qr")}
                          >
                            <Zap size={13} /> Scan QR Code
                          </button>
                          <button
                            className={`upi-tab-btn${upiMode === "id" ? " active" : ""}`}
                            onClick={() => setUpiMode("id")}
                          >
                            <Shield size={13} /> Enter UPI ID
                          </button>
                        </div>

                        {upiMode === "qr" && (
                          <div className="upi-qr-container">
                            <div className="qr-timer-badge">
                              <Clock size={12} /> QR expires in{" "}
                              {fmtTimer(qrTimer)}
                            </div>
                            <div className="upi-qr-card">
                              <div className="bhim-logo">
                                <span>BHIM</span>
                                <span>UPI</span>
                              </div>
                              <div className="qr-frame">
                                <svg
                                  width="148"
                                  height="148"
                                  viewBox="0 0 100 100"
                                  style={{ display: "block" }}
                                >
                                  <rect width="100" height="100" fill="#fff" />
                                  <rect
                                    x="0"
                                    y="0"
                                    width="30"
                                    height="30"
                                    fill="#111"
                                  />
                                  <rect
                                    x="5"
                                    y="5"
                                    width="20"
                                    height="20"
                                    fill="#fff"
                                  />
                                  <rect
                                    x="10"
                                    y="10"
                                    width="10"
                                    height="10"
                                    fill="#111"
                                  />
                                  <rect
                                    x="70"
                                    y="0"
                                    width="30"
                                    height="30"
                                    fill="#111"
                                  />
                                  <rect
                                    x="75"
                                    y="5"
                                    width="20"
                                    height="20"
                                    fill="#fff"
                                  />
                                  <rect
                                    x="80"
                                    y="10"
                                    width="10"
                                    height="10"
                                    fill="#111"
                                  />
                                  <rect
                                    x="0"
                                    y="70"
                                    width="30"
                                    height="30"
                                    fill="#111"
                                  />
                                  <rect
                                    x="5"
                                    y="75"
                                    width="20"
                                    height="20"
                                    fill="#fff"
                                  />
                                  <rect
                                    x="10"
                                    y="80"
                                    width="10"
                                    height="10"
                                    fill="#111"
                                  />
                                  <rect
                                    x="35"
                                    y="5"
                                    width="10"
                                    height="15"
                                    fill="#111"
                                  />
                                  <rect
                                    x="55"
                                    y="0"
                                    width="10"
                                    height="10"
                                    fill="#111"
                                  />
                                  <rect
                                    x="45"
                                    y="20"
                                    width="20"
                                    height="10"
                                    fill="#111"
                                  />
                                  <rect
                                    x="0"
                                    y="35"
                                    width="15"
                                    height="10"
                                    fill="#111"
                                  />
                                  <rect
                                    x="25"
                                    y="45"
                                    width="10"
                                    height="20"
                                    fill="#111"
                                  />
                                  <rect
                                    x="40"
                                    y="35"
                                    width="30"
                                    height="15"
                                    fill="#111"
                                  />
                                  <rect
                                    x="80"
                                    y="40"
                                    width="15"
                                    height="10"
                                    fill="#111"
                                  />
                                  <rect
                                    x="35"
                                    y="70"
                                    width="20"
                                    height="10"
                                    fill="#111"
                                  />
                                  <rect
                                    x="65"
                                    y="60"
                                    width="15"
                                    height="25"
                                    fill="#111"
                                  />
                                  <rect
                                    x="90"
                                    y="75"
                                    width="10"
                                    height="10"
                                    fill="#111"
                                  />
                                  <rect
                                    x="50"
                                    y="90"
                                    width="30"
                                    height="10"
                                    fill="#111"
                                  />
                                </svg>
                              </div>
                              <div className="qr-amount-pill">
                                ₹{plan?.price ?? 0}
                              </div>
                              <div className="qr-status-pill">
                                <span className="pulse-dot" /> Awaiting payment…
                              </div>
                            </div>
                            <p className="upi-hint">
                              Scan using Google Pay, PhonePe, Paytm or any BHIM
                              UPI app
                            </p>
                          </div>
                        )}

                        {upiMode === "id" && (
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 10,
                            }}
                          >
                            <label className="field-label">
                              UPI ID / Virtual Payment Address
                            </label>
                            <div className="upi-input-group">
                              <input
                                className="upi-input"
                                type="text"
                                placeholder="yourname@upi or phone@ybl"
                                value={upiId}
                                onChange={(e) => {
                                  setUpiId(e.target.value);
                                  setUpiVerified(false);
                                }}
                              />
                              <button
                                className="upi-verify-btn"
                                disabled={!upiId || verifying}
                                onClick={verifyUpi}
                              >
                                {verifying
                                  ? "Verifying…"
                                  : upiVerified
                                    ? "✓ Verified"
                                    : "Verify"}
                              </button>
                            </div>
                            {upiVerified && (
                              <div className="verified-text">
                                <CheckCircle2 size={13} /> Verified: Rajesh
                                Sharma (AutoHub Mumbai)
                              </div>
                            )}
                            <p
                              style={{
                                fontSize: 11.5,
                                color: "var(--text-4)",
                                lineHeight: 1.5,
                                fontWeight: 500,
                              }}
                            >
                              A collect request will be sent to your UPI app.
                              Open the app to authorise.
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Card */}
                    {payMethod === "card" && (
                      <div className="payment-subpanel">
                        <div className="card-preview-wrapper">
                          <div className="card-preview">
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <div className="card-chip" />
                              <div className="card-brand">
                                {card.number.startsWith("4")
                                  ? "VISA"
                                  : card.number.startsWith("5")
                                    ? "MASTERCARD"
                                    : card.number.startsWith("6")
                                      ? "RUPAY"
                                      : "CARD"}
                              </div>
                            </div>
                            <div className="card-num">
                              {card.number
                                ? card.number.replace(/(.{4})/g, "$1 ").trim()
                                : "•••• •••• •••• ••••"}
                            </div>
                            <div className="card-footer">
                              <div>
                                <div className="card-field-lbl">
                                  Card Holder
                                </div>
                                <div className="card-field-val">
                                  {card.name || "YOUR NAME"}
                                </div>
                              </div>
                              <div style={{ textAlign: "right" }}>
                                <div className="card-field-lbl">Expires</div>
                                <div className="card-field-val">
                                  {card.expiry || "MM / YY"}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="card-form">
                          <div>
                            <label className="field-label">Card Number</label>
                            <input
                              className="upi-input"
                              type="text"
                              maxLength={16}
                              placeholder="4111 2222 3333 4444"
                              value={card.number}
                              onChange={(e) =>
                                setCard({
                                  ...card,
                                  number: e.target.value.replace(/\D/g, ""),
                                })
                              }
                            />
                          </div>
                          <div>
                            <label className="field-label">
                              Cardholder Name
                            </label>
                            <input
                              className="upi-input"
                              type="text"
                              placeholder="As printed on card"
                              value={card.name}
                              onChange={(e) =>
                                setCard({ ...card, name: e.target.value })
                              }
                            />
                          </div>
                          <div className="form-row-2">
                            <div>
                              <label className="field-label">Expiry Date</label>
                              <input
                                className="upi-input"
                                type="text"
                                maxLength={5}
                                placeholder="MM / YY"
                                value={card.expiry}
                                onChange={(e) => {
                                  let v = e.target.value;
                                  if (v.length === 2 && !v.includes("/"))
                                    v += "/";
                                  setCard({ ...card, expiry: v });
                                }}
                              />
                            </div>
                            <div>
                              <label className="field-label">CVV</label>
                              <input
                                className="upi-input"
                                type="password"
                                maxLength={3}
                                placeholder="•••"
                                value={card.cvv}
                                onChange={(e) =>
                                  setCard({
                                    ...card,
                                    cvv: e.target.value.replace(/\D/g, ""),
                                  })
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Net Banking */}
                    {payMethod === "netbanking" && (
                      <div className="payment-subpanel">
                        <div className="bank-grid">
                          {BANKS.map((b) => (
                            <button
                              key={b.id}
                              className={`bank-item${bank === b.id ? " active" : ""}`}
                              onClick={() => setBank(b.id)}
                            >
                              <div className="bank-abbr">{b.short}</div>
                              <span>{b.name}</span>
                              {bank === b.id && (
                                <CheckCircle2
                                  size={13}
                                  style={{
                                    color: "var(--accent)",
                                    marginLeft: "auto",
                                  }}
                                />
                              )}
                            </button>
                          ))}
                        </div>
                        <label
                          className="field-label"
                          style={{ marginBottom: 6, display: "block" }}
                        >
                          Other Bank
                        </label>
                        <select
                          className="nb-select"
                          value={
                            ["sbi", "hdfc", "icici", "axis"].includes(bank)
                              ? ""
                              : bank
                          }
                          onChange={(e) => setBank(e.target.value)}
                        >
                          <option value="">— Select Bank —</option>
                          <option value="pnb">Punjab National Bank</option>
                          <option value="bob">Bank of Baroda</option>
                          <option value="kotak">Kotak Mahindra Bank</option>
                          <option value="indusind">IndusInd Bank</option>
                          <option value="yes">Yes Bank</option>
                        </select>
                      </div>
                    )}

                    {/* Wallets */}
                    {payMethod === "wallet" && (
                      <div className="payment-subpanel">
                        <div className="wallet-list">
                          {WALLETS.map((w) => (
                            <div
                              key={w.id}
                              className={`wallet-row${wallet === w.id ? " active" : ""}`}
                              onClick={() => setWallet(w.id)}
                            >
                              <div className="wallet-left">
                                <span>{w.icon}</span>
                                <span>{w.name}</span>
                              </div>
                              <div className="radio-dot" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* Notice */}
            <div className="notice">
              <div className="notice-icon-wrap">
                <Clock size={18} />
              </div>
              <div>
                <div className="notice-title">Before You Boost</div>
                <div className="notice-body">
                  Boosted listings are reviewed within 24 hours and appear at
                  the top of search results for the selected duration. All
                  payments are final once a boost is activated.
                </div>
              </div>
            </div>
          </div>

          {/* ── SIDEBAR ── */}
          <div className="boost-side">
            <div className="side-sticky">
              <div className="bcard">
                <div className="bcard-header">
                  <Zap size={14} style={{ color: "var(--pro)" }} />
                  <span className="bcard-title">Order Summary</span>
                </div>
                <div className="bcard-body">
                  {listing ? (
                    <>
                      <div className="info-block">
                        <div className="info-lbl">Listing</div>
                        <div className="info-name">{listing.title}</div>
                        <div className="info-sub">{listing.price}</div>
                      </div>
                      {plan && (
                        <div
                          className="info-block"
                          style={{
                            background: "var(--accent-light)",
                            border: "1.5px solid var(--accent-border)",
                            marginBottom: 14,
                          }}
                        >
                          <div className="info-lbl">Boost Plan</div>
                          <div
                            className="info-name"
                            style={{ color: "var(--accent-text)" }}
                          >
                            {plan.name}
                          </div>
                          <div className="info-sub">
                            {plan.dur} · {plan.reach}
                          </div>
                        </div>
                      )}
                      <div
                        style={{
                          borderTop: "1.5px solid var(--border)",
                          paddingTop: 12,
                          marginBottom: 16,
                        }}
                      >
                        <div className="sum-row">
                          <span className="sum-lbl">Boost price</span>
                          <span className="sum-val">
                            {plan ? `₹${plan.price}` : "—"}
                          </span>
                        </div>
                        <div className="sum-row">
                          <span className="sum-lbl">Service fee</span>
                          <span
                            className="sum-val"
                            style={{ color: "var(--success)" }}
                          >
                            Free
                          </span>
                        </div>
                        <div className="sum-total">
                          <span className="sum-total-lbl">Total</span>
                          <span className="sum-total-val">
                            {plan ? `₹${plan.price}` : "₹0"}
                          </span>
                        </div>
                      </div>

                      {step === "select" ? (
                        <button
                          className="boost-btn"
                          disabled={!listing || !plan}
                          onClick={() => setStep("payment")}
                        >
                          Continue to Payment <ArrowRight size={16} />
                        </button>
                      ) : (
                        <>
                          <button
                            className="boost-btn"
                            disabled={!plan || processing}
                            onClick={handlePay}
                          >
                            {processing ? (
                              <>
                                <div className="spinner" /> Processing…
                              </>
                            ) : (
                              <>
                                <Lock size={15} /> Pay & Activate Boost
                              </>
                            )}
                          </button>
                          <button
                            className="outline-btn"
                            onClick={() => setStep("select")}
                          >
                            ← Change Selection
                          </button>
                          <div className="secure-note">
                            <Shield size={11} /> Secured via{" "}
                            {PAY_METHODS.find((m) => m.id === payMethod)?.name}
                          </div>
                        </>
                      )}
                    </>
                  ) : (
                    <div className="empty-state">
                      <div className="empty-icon">
                        <Zap
                          size={24}
                          style={{ color: "var(--border-strong)" }}
                        />
                      </div>
                      <p className="empty-text">
                        Select a listing and plan above to see your order
                        summary.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="bcard">
                <div className="bcard-header">
                  <TrendingUp size={14} style={{ color: "var(--accent)" }} />
                  <span className="bcard-title">Why Boost?</span>
                </div>
                <div className="bcard-body">
                  {[
                    "Top placement in all search results",
                    "Up to 5× more daily views",
                    "Featured badge on your listing",
                    "Priority on category browse pages",
                    "Reach buyers who are ready to buy",
                  ].map((b) => (
                    <div key={b} className="benefit-row">
                      <CheckCircle2
                        size={14}
                        style={{
                          color: "var(--success)",
                          flexShrink: 0,
                          marginTop: 1,
                        }}
                      />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
