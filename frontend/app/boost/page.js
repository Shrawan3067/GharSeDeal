"use client";
import { useState, useEffect, useRef } from "react";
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
  Lock,
  AlertCircle,
  CreditCard,
  Building2,
  Wallet,
  Smartphone,
  ChevronRight,
  RefreshCw,
  Copy,
  Check,
  Info,
  X,
  ChevronDown,
} from "lucide-react";

/* ─── Design Tokens ─────────────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');

  :root {
    --bg:            #F0EFE9;
    --surface:       #FAFAF8;
    --surface-2:     #F2F1EB;
    --surface-3:     #E8E7E0;
    --surface-4:     #DDDCD5;
    --border:        rgba(0,0,0,.09);
    --border-strong: rgba(0,0,0,.18);
    --text-1:        #0E0E0C;
    --text-2:        #2A2A27;
    --text-3:        #5A5A55;
    --text-4:        #8A8A84;
    --accent:        #1A4FD6;
    --accent-hover:  #1540B8;
    --accent-light:  #EBF0FF;
    --accent-border: #A8BFFF;
    --accent-text:   #0A2E8A;
    --pro:           #C94F0A;
    --pro-light:     #FFF2EB;
    --pro-border:    #F9B48A;
    --pro-text:      #7A2800;
    --prem:          #5E2BAC;
    --prem-light:    #F4EFFF;
    --prem-border:   #C4A8F5;
    --prem-text:     #35156A;
    --success:       #0D7A3E;
    --success-light: #E8F9EF;
    --success-border:#7BCFA2;
    --warning:       #A05C00;
    --warning-light: #FFF7E6;
    --warning-border:#F5C97A;
    --danger:        #E11D48;
    --danger-light:  #FFF1F2;
    --danger-border: #FDA4AF;
    --shadow-sm: 0 1px 3px rgba(0,0,0,.07),0 1px 2px rgba(0,0,0,.04);
    --shadow-md: 0 4px 16px rgba(0,0,0,.09),0 2px 4px rgba(0,0,0,.05);
    --shadow-lg: 0 12px 40px rgba(0,0,0,.12),0 4px 8px rgba(0,0,0,.05);
    --shadow-xl: 0 24px 64px rgba(0,0,0,.14),0 8px 16px rgba(0,0,0,.07);
    --r-sm:4px; --r-md:10px; --r-lg:14px; --r-xl:18px; --r-2xl:24px;
    --font:'Outfit',system-ui,sans-serif;
    --mono:'DM Mono',monospace;
    --focus:0 0 0 3px rgba(26,79,214,.22);
  }
  @media (prefers-color-scheme:dark){
    :root{
      --bg:#101010; --surface:#1A1A18; --surface-2:#222220; --surface-3:#2C2C2A; --surface-4:#363633;
      --border:rgba(255,255,255,.08); --border-strong:rgba(255,255,255,.16);
      --text-1:#F5F5F2; --text-2:#DDDDD8; --text-3:#A0A09A; --text-4:#6A6A64;
      --accent:#4A7AFF; --accent-hover:#5F8DFF; --accent-light:#0D1A3A; --accent-border:#1E3A7A; --accent-text:#AABFFF;
      --pro:#FF7B3A; --pro-light:#1F0F04; --pro-border:#7A3010; --pro-text:#FFBA8A;
      --prem:#9F6EFF; --prem-light:#120A28; --prem-border:#4A2880; --prem-text:#CDB0FF;
      --success:#2CC76A; --success-light:#041A0C; --success-border:#0A5A28;
      --warning:#F5AA30; --warning-light:#1A1000; --warning-border:#6A4000;
      --danger:#FB7185; --danger-light:#2F0815; --danger-border:#7F1D1D;
      --shadow-sm:0 1px 3px rgba(0,0,0,.4);
      --shadow-md:0 4px 16px rgba(0,0,0,.5);
      --shadow-lg:0 12px 40px rgba(0,0,0,.6);
      --shadow-xl:0 24px 64px rgba(0,0,0,.7);
    }
  }
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:var(--font);background:var(--bg);color:var(--text-1);-webkit-font-smoothing:antialiased;min-height:100vh;font-size:14px;}
  .page{max-width:1120px;margin:0 auto;padding:24px 20px 80px;}

  /* HERO */
  .hero{border-radius:var(--r-2xl);background:#071640;padding:0;overflow:hidden;margin-bottom:28px;position:relative;box-shadow:var(--shadow-xl);}
  @media(prefers-color-scheme:dark){.hero{background:#04102A;}}
  .hero-texture{position:absolute;inset:0;background-image:radial-gradient(circle at 20% 50%,rgba(74,122,255,.2) 0%,transparent 50%),radial-gradient(circle at 80% 20%,rgba(159,110,255,.16) 0%,transparent 45%),radial-gradient(circle at 60% 80%,rgba(26,79,214,.13) 0%,transparent 40%);pointer-events:none;}
  .hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);background-size:52px 52px;pointer-events:none;}
  .hero-inner{position:relative;z-index:1;display:flex;flex-direction:column;gap:32px;padding:40px 36px;}
  @media(min-width:900px){.hero-inner{flex-direction:row;align-items:center;padding:48px 52px;}}
  .hero-eyebrow{display:inline-flex;align-items:center;gap:7px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.13);border-radius:20px;padding:6px 14px;font-size:11px;font-weight:700;color:#A8C4FF;letter-spacing:.06em;text-transform:uppercase;margin-bottom:16px;}
  .hero-title{font-size:clamp(26px,4.5vw,44px);font-weight:900;color:#fff;line-height:1.12;margin-bottom:14px;letter-spacing:-.5px;}
  .hero-title-accent{background:linear-gradient(135deg,#7EB5FF 0%,#B8AAFF 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
  .hero-sub{font-size:15px;color:rgba(255,255,255,.7);line-height:1.7;margin-bottom:24px;max-width:440px;}
  .hero-cta{display:inline-flex;align-items:center;gap:8px;background:#fff;color:#071640;font-weight:800;font-size:14px;font-family:var(--font);padding:12px 22px;border-radius:var(--r-md);cursor:pointer;border:none;transition:transform .15s,box-shadow .15s;box-shadow:0 4px 20px rgba(0,0,0,.2);text-decoration:none;}
  .hero-cta:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,0,0,.28);}
  .hero-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;flex-shrink:0;}
  @media(min-width:900px){.hero-stats{width:310px;}}
  .stat-tile{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.11);border-radius:var(--r-lg);padding:18px 16px;text-align:center;backdrop-filter:blur(8px);transition:background .15s,transform .15s;}
  .stat-tile:hover{background:rgba(255,255,255,.11);transform:translateY(-1px);}
  .stat-val{font-size:28px;font-weight:900;color:#fff;letter-spacing:-.4px;line-height:1;}
  .stat-lbl{font-size:10px;color:rgba(255,255,255,.52);font-weight:600;margin-top:5px;letter-spacing:.05em;text-transform:uppercase;}

  /* SECTION HEADER */
  .section-hdr{display:flex;align-items:center;gap:10px;margin-bottom:6px;}
  .section-pip{width:4px;height:22px;background:var(--accent);border-radius:2px;flex-shrink:0;}
  .section-title{font-size:18px;font-weight:800;color:var(--text-1);}
  .section-sub{font-size:13px;color:var(--text-3);margin-bottom:16px;padding-left:14px;}

  /* STEPS */
  .steps-grid{display:grid;gap:12px;margin-bottom:28px;}
  @media(min-width:600px){.steps-grid{grid-template-columns:repeat(3,1fr);}}
  .step-card{background:var(--surface);border:1.5px solid var(--border);border-radius:var(--r-xl);padding:20px 18px;position:relative;overflow:hidden;box-shadow:var(--shadow-sm);transition:transform .2s,box-shadow .2s,border-color .2s,opacity .2s;}
  .step-card:hover{transform:translateY(-3px);box-shadow:var(--shadow-md);}
  .step-card.active-step{border-color:var(--accent);}
  .step-n{position:absolute;bottom:10px;right:14px;font-size:54px;font-weight:900;line-height:1;user-select:none;color:var(--surface-3);}
  .step-icon-ring{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;margin-bottom:14px;}
  .step-name{font-size:14px;font-weight:800;color:var(--text-1);margin-bottom:5px;}
  .step-desc{font-size:12px;color:var(--text-3);line-height:1.65;}

  /* LAYOUT */
  .boost-layout{display:flex;flex-direction:column;gap:16px;}
  @media(min-width:900px){.boost-layout{flex-direction:row;align-items:flex-start;}}
  .boost-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:16px;}
  .boost-side{width:100%;}
  @media(min-width:900px){.boost-side{width:296px;flex-shrink:0;}}
  .side-sticky{position:sticky;top:20px;display:flex;flex-direction:column;gap:14px;}

  /* CARD */
  .bcard{background:var(--surface);border:1.5px solid var(--border);border-radius:var(--r-xl);overflow:hidden;box-shadow:var(--shadow-sm);}
  .bcard-header{display:flex;align-items:center;gap:10px;padding:14px 20px;border-bottom:1.5px solid var(--border);background:var(--surface-2);}
  .step-badge{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;color:#fff;flex-shrink:0;}
  .bcard-title{font-size:14px;font-weight:800;color:var(--text-1);}
  .bcard-body{padding:18px;}

  /* LISTINGS */
  .listings-grid{display:grid;gap:10px;}
  @media(min-width:540px){.listings-grid{grid-template-columns:repeat(2,1fr);}}
  .listing-btn{position:relative;padding:14px;border-radius:var(--r-lg);border:1.5px solid var(--border);background:var(--surface);text-align:left;cursor:pointer;transition:all .17s;display:flex;gap:12px;align-items:center;font-family:var(--font);}
  .listing-btn:hover{border-color:var(--border-strong);background:var(--surface-2);box-shadow:var(--shadow-sm);}
  .listing-btn.active{border-color:var(--accent);background:var(--accent-light);box-shadow:var(--focus);}
  .listing-thumb{width:60px;height:60px;border-radius:10px;object-fit:cover;flex-shrink:0;border:1.5px solid var(--border);}
  .listing-name{font-size:13px;font-weight:700;color:var(--text-1);line-height:1.35;margin-bottom:4px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;}
  .listing-price{font-size:14px;font-weight:800;color:var(--accent);}
  .listing-views{font-size:11px;color:var(--text-3);display:flex;align-items:center;gap:4px;margin-top:3px;font-weight:600;}
  .active-check{position:absolute;top:10px;right:10px;width:20px;height:20px;background:var(--accent);border-radius:50%;display:flex;align-items:center;justify-content:center;}

  /* PLANS */
  .plans-grid{display:grid;gap:12px;}
  @media(min-width:540px){.plans-grid{grid-template-columns:repeat(3,1fr);}}
  .plan-btn{position:relative;padding:20px 16px;border-radius:var(--r-xl);border:1.5px solid var(--border);background:var(--surface);cursor:pointer;transition:all .18s;text-align:center;font-family:var(--font);}
  .plan-btn:hover{border-color:var(--border-strong);transform:translateY(-3px);box-shadow:var(--shadow-md);}
  .plan-btn.plan-basic.active{border-color:var(--accent);background:var(--accent-light);box-shadow:var(--focus);}
  .plan-btn.plan-pro.active{border-color:var(--pro);background:var(--pro-light);box-shadow:0 0 0 3px rgba(201,79,10,.18);}
  .plan-btn.plan-prem.active{border-color:var(--prem);background:var(--prem-light);box-shadow:0 0 0 3px rgba(94,43,172,.18);}
  .popular-badge{position:absolute;top:-11px;left:50%;transform:translateX(-50%);background:var(--pro);color:#fff;font-size:9px;font-weight:800;letter-spacing:.08em;padding:3px 12px;border-radius:4px;white-space:nowrap;}
  .plan-icon{width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;}
  .plan-name{font-size:15px;font-weight:800;color:var(--text-1);margin-bottom:6px;}
  .plan-price{font-size:28px;font-weight:900;color:var(--text-1);letter-spacing:-.5px;line-height:1;}
  .plan-dur{font-size:12px;color:var(--text-3);font-weight:600;margin-top:3px;margin-bottom:12px;}
  .plan-divider{border:none;border-top:1.5px solid var(--border);margin-bottom:12px;}
  .plan-feature{font-size:12px;color:var(--text-2);display:flex;align-items:center;justify-content:center;gap:5px;margin-bottom:6px;font-weight:600;}
  .value-badge{display:inline-block;font-size:10px;font-weight:800;padding:3px 10px;border-radius:4px;margin-top:6px;}

  /* PAYMENT METHOD TABS */
  .pay-tabs{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:20px;}
  @media(min-width:480px){.pay-tabs{grid-template-columns:repeat(4,1fr);}}
  .pay-tab{position:relative;padding:14px 10px;border-radius:var(--r-lg);border:1.5px solid var(--border);background:var(--surface);cursor:pointer;transition:all .15s;display:flex;flex-direction:column;align-items:center;gap:7px;font-family:var(--font);}
  .pay-tab:hover{border-color:var(--border-strong);background:var(--surface-2);}
  .pay-tab.active{border-color:var(--accent);background:var(--accent-light);box-shadow:var(--focus);}
  .pay-tab-icon{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;transition:background .15s;}
  .pay-tab.active .pay-tab-icon{background:rgba(26,79,214,.15);}
  .pay-tab-name{font-size:11px;font-weight:700;color:var(--text-2);text-align:center;line-height:1.3;}
  .pay-tab.active .pay-tab-name{color:var(--accent-text);}
  .pay-tab-check{position:absolute;top:7px;right:7px;width:16px;height:16px;background:var(--accent);border-radius:50%;display:flex;align-items:center;justify-content:center;}

  /* PAYMENT SUBPANEL */
  .payment-subpanel{animation:fadeUp .22s ease-out;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}

  /* UPI */
  .upi-mode-tabs{display:flex;gap:6px;margin-bottom:20px;background:var(--surface-2);border:1.5px solid var(--border);padding:4px;border-radius:var(--r-md);}
  .upi-mode-btn{flex:1;padding:9px 12px;border-radius:var(--r-sm);border:none;font-size:12px;font-weight:700;font-family:var(--font);cursor:pointer;background:transparent;color:var(--text-3);transition:all .15s;display:flex;align-items:center;justify-content:center;gap:6px;}
  .upi-mode-btn.active{background:var(--surface);color:var(--accent);box-shadow:var(--shadow-sm);border:1px solid var(--border);}

  /* QR */
  .qr-container{display:flex;flex-direction:column;align-items:center;}
  .qr-timer{background:var(--warning-light);color:var(--warning);border:1.5px solid var(--warning-border);font-size:12px;font-weight:700;padding:5px 12px;border-radius:20px;display:flex;align-items:center;gap:5px;margin-bottom:14px;}
  .qr-card{background:var(--surface);border:1.5px solid var(--border);border-radius:var(--r-xl);padding:22px;box-shadow:var(--shadow-md);max-width:260px;width:100%;margin-bottom:12px;display:flex;flex-direction:column;align-items:center;}
  .bhim-logo{font-size:15px;font-weight:900;letter-spacing:.1em;color:var(--text-1);margin-bottom:14px;display:flex;align-items:center;gap:5px;}
  .bhim-logo span:last-child{color:var(--accent);}
  .qr-frame{padding:12px;background:#fff;border-radius:var(--r-md);border:1.5px solid var(--border);margin-bottom:12px;}
  .qr-amount-pill{background:var(--accent-light);color:var(--accent);border:1.5px solid var(--accent-border);font-size:13px;font-weight:800;padding:5px 14px;border-radius:14px;margin-top:4px;}
  .qr-awaiting{display:flex;align-items:center;gap:7px;font-size:11px;font-weight:700;color:var(--success);margin-top:10px;}
  .pulse-dot{width:8px;height:8px;background:var(--success);border-radius:50%;animation:pulse 1.5s infinite;flex-shrink:0;}
  @keyframes pulse{0%,100%{transform:scale(.85);opacity:.6}50%{transform:scale(1.3);opacity:1}}
  .qr-hint{font-size:11.5px;color:var(--text-3);text-align:center;line-height:1.5;}
  .qr-apps{display:flex;gap:10px;justify-content:center;margin-top:12px;}
  .qr-app-pill{background:var(--surface-2);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:10.5px;font-weight:700;color:var(--text-3);}

  /* UPI ID */
  .upi-id-wrap{display:flex;flex-direction:column;gap:10px;}
  .field-label{display:block;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--text-3);margin-bottom:5px;}
  .input-row{display:flex;gap:8px;}
  .inp{flex:1;padding:10px 14px;border:1.5px solid var(--border);border-radius:var(--r-md);background:var(--bg);color:var(--text-1);font-size:13px;font-family:var(--font);outline:none;transition:border-color .15s,box-shadow .15s;}
  .inp:focus{border-color:var(--accent);box-shadow:var(--focus);}
  .inp::placeholder{color:var(--text-4);}
  .inp.error{border-color:var(--danger)!important;background:var(--danger-light)!important;}
  .inp.error:focus{box-shadow:0 0 0 3px rgba(225,29,72,.18)!important;}
  .verify-btn{padding:10px 16px;border-radius:var(--r-md);border:none;background:var(--accent);color:#fff;font-size:12px;font-weight:800;font-family:var(--font);cursor:pointer;transition:background .15s;display:flex;align-items:center;gap:6px;white-space:nowrap;}
  .verify-btn:hover:not(:disabled){background:var(--accent-hover);}
  .verify-btn:disabled{background:var(--surface-3);color:var(--text-3);cursor:not-allowed;}
  .verified-line{font-size:12px;color:var(--success);display:flex;align-items:center;gap:5px;font-weight:700;}
  .upi-hint-text{font-size:11.5px;color:var(--text-4);line-height:1.5;font-weight:500;}

  /* POPULAR UPI */
  .popular-upi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px;}
  .popular-upi-btn{padding:10px 8px;border:1.5px solid var(--border);border-radius:var(--r-md);background:var(--surface);cursor:pointer;font-family:var(--font);font-size:11px;font-weight:700;color:var(--text-2);transition:all .15s;display:flex;flex-direction:column;align-items:center;gap:5px;}
  .popular-upi-btn:hover{border-color:var(--border-strong);background:var(--surface-2);}
  .popular-upi-btn.active{border-color:var(--accent);background:var(--accent-light);color:var(--accent-text);}
  .upi-app-emoji{font-size:22px;line-height:1;}

  /* CARD */
  .card-preview-wrapper{perspective:1200px;margin-bottom:22px;display:flex;justify-content:center;}
  .card-preview{width:100%;max-width:320px;height:185px;border-radius:var(--r-xl);background:linear-gradient(135deg,#111927 0%,#0A1019 100%);box-shadow:var(--shadow-xl);padding:22px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.07);transition:transform .3s;}
  .card-preview::before{content:'';position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:radial-gradient(circle at 30% 40%,rgba(74,122,255,.12),transparent 55%);pointer-events:none;}
  .card-preview::after{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.15),transparent);}
  .card-chip{width:36px;height:27px;background:linear-gradient(135deg,#E5C14A 0%,#C9A32A 100%);border-radius:5px;border:1px solid rgba(255,255,255,.2);}
  .card-brand{font-size:14px;font-weight:900;font-style:italic;color:rgba(255,255,255,.75);letter-spacing:.02em;}
  .card-num{font-family:var(--mono);font-size:17px;letter-spacing:2.5px;color:#fff;margin:16px 0 8px;text-shadow:0 2px 6px rgba(0,0,0,.5);}
  .card-footer{display:flex;justify-content:space-between;align-items:flex-end;}
  .card-field-lbl{font-size:7px;text-transform:uppercase;letter-spacing:.1em;color:rgba(255,255,255,.4);margin-bottom:2px;}
  .card-field-val{font-size:11px;font-weight:700;font-family:var(--mono);text-transform:uppercase;letter-spacing:.03em;}
  .card-form{display:grid;gap:12px;}
  .form-row-2{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  .card-type-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:20px;font-size:10px;font-weight:800;letter-spacing:.04em;background:rgba(255,255,255,.1);color:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.15);}
  .saved-cards-section{margin-bottom:16px;}
  .saved-cards-label{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--text-4);margin-bottom:8px;}
  .saved-card-row{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:var(--r-md);border:1.5px solid var(--border);background:var(--surface);cursor:pointer;font-family:var(--font);margin-bottom:6px;transition:all .15s;}
  .saved-card-row:hover{border-color:var(--border-strong);background:var(--surface-2);}
  .saved-card-row.active{border-color:var(--accent);background:var(--accent-light);}
  .saved-card-icon{width:32px;height:22px;border-radius:4px;background:var(--surface-3);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:var(--text-3);flex-shrink:0;}
  .saved-card-num{font-size:13px;font-weight:700;font-family:var(--mono);color:var(--text-1);}
  .saved-card-exp{font-size:11px;color:var(--text-3);font-weight:600;}
  .or-divider{display:flex;align-items:center;gap:10px;margin:14px 0;}
  .or-divider::before,.or-divider::after{content:'';flex:1;height:1.5px;background:var(--border);}
  .or-divider span{font-size:11px;font-weight:700;color:var(--text-4);}
  .new-card-toggle{font-size:12px;font-weight:700;color:var(--accent);cursor:pointer;background:none;border:none;font-family:var(--font);display:flex;align-items:center;gap:5px;padding:0;margin-bottom:14px;}
  .new-card-toggle:hover{color:var(--accent-hover);}
  .secure-badges{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px;}
  .secure-badge{display:flex;align-items:center;gap:4px;font-size:10px;font-weight:700;color:var(--text-4);background:var(--surface-2);border:1px solid var(--border);border-radius:6px;padding:4px 8px;}

  /* NET BANKING */
  .banks-grid-top{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:14px;}
  @media(min-width:540px){.banks-grid-top{grid-template-columns:repeat(4,1fr);}}
  .bank-tile{padding:12px 10px;border-radius:var(--r-lg);border:1.5px solid var(--border);background:var(--surface);cursor:pointer;font-family:var(--font);font-size:11px;font-weight:700;color:var(--text-2);transition:all .15s;display:flex;flex-direction:column;align-items:center;gap:7px;text-align:center;}
  .bank-tile:hover{border-color:var(--border-strong);background:var(--surface-2);}
  .bank-tile.active{border-color:var(--accent);background:var(--accent-light);color:var(--accent-text);}
  .bank-logo{width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#fff;letter-spacing:.02em;flex-shrink:0;}
  .bank-name-short{font-size:10px;font-weight:800;color:inherit;}
  .other-banks-label{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--text-4);margin-bottom:8px;}
  .nb-select{width:100%;padding:10px 14px;border-radius:var(--r-md);border:1.5px solid var(--border);background:var(--bg);color:var(--text-1);font-size:13px;font-family:var(--font);outline:none;transition:border-color .15s,box-shadow .15s;-webkit-appearance:none;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238A8A84' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;padding-right:36px;}
  .nb-select:focus{border-color:var(--accent);box-shadow:var(--focus);}
  .nb-select.error{border-color:var(--danger)!important;}
  .nb-redirect-notice{background:var(--accent-light);border:1.5px solid var(--accent-border);border-radius:var(--r-md);padding:10px 12px;display:flex;align-items:flex-start;gap:8px;margin-top:12px;}
  .nb-redirect-text{font-size:11.5px;color:var(--accent-text);font-weight:600;line-height:1.5;}

  /* WALLETS */
  .wallets-section-label{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--text-4);margin-bottom:10px;}
  .wallets-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:16px;}
  @media(min-width:480px){.wallets-grid{grid-template-columns:repeat(2,1fr);}}
  .wallet-tile{padding:14px;border-radius:var(--r-lg);border:1.5px solid var(--border);background:var(--surface);cursor:pointer;font-family:var(--font);transition:all .15s;display:flex;align-items:center;gap:12px;}
  .wallet-tile:hover{border-color:var(--border-strong);background:var(--surface-2);transform:translateY(-1px);}
  .wallet-tile.active{border-color:var(--accent);background:var(--accent-light);box-shadow:var(--focus);}
  .wallet-emoji-wrap{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;background:var(--surface-2);border:1px solid var(--border);}
  .wallet-tile.active .wallet-emoji-wrap{background:rgba(26,79,214,.12);}
  .wallet-tile-name{font-size:13px;font-weight:700;color:var(--text-1);}
  .wallet-tile-sub{font-size:10.5px;color:var(--text-3);font-weight:600;margin-top:1px;}
  .wallet-tile.active .wallet-tile-name{color:var(--accent-text);}
  .wallet-radio{width:18px;height:18px;border-radius:50%;border:2px solid var(--border-strong);display:flex;align-items:center;justify-content:center;transition:border-color .15s;flex-shrink:0;margin-left:auto;}
  .wallet-tile.active .wallet-radio{border-color:var(--accent);}
  .wallet-radio-dot{width:8px;height:8px;border-radius:50%;background:var(--accent);opacity:0;transition:opacity .15s;}
  .wallet-tile.active .wallet-radio-dot{opacity:1;}
  .wallet-balance-section{background:var(--surface-2);border:1.5px solid var(--border);border-radius:var(--r-lg);padding:12px 14px;display:flex;align-items:center;justify-content:space-between;margin-top:12px;}
  .wallet-balance-label{font-size:11px;font-weight:600;color:var(--text-3);}
  .wallet-balance-value{font-size:15px;font-weight:900;color:var(--text-1);}
  .wallet-balance-low{color:var(--danger);}
  .wallet-topup-btn{font-size:11px;font-weight:800;color:var(--accent);background:none;border:1.5px solid var(--accent-border);border-radius:var(--r-sm);padding:4px 10px;cursor:pointer;font-family:var(--font);}
  .wallet-topup-btn:hover{background:var(--accent-light);}
  .wallet-emi-section{margin-top:16px;padding-top:16px;border-top:1.5px dashed var(--border);}
  .emi-label{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--text-4);margin-bottom:10px;}
  .emi-options{display:flex;flex-wrap:wrap;gap:7px;}
  .emi-pill{padding:6px 12px;border-radius:20px;border:1.5px solid var(--border);background:var(--surface);font-size:11px;font-weight:700;color:var(--text-2);cursor:pointer;font-family:var(--font);transition:all .15s;}
  .emi-pill:hover{border-color:var(--border-strong);background:var(--surface-2);}
  .emi-pill.active{border-color:var(--accent);background:var(--accent-light);color:var(--accent-text);}
  .emi-note{font-size:11px;color:var(--text-4);margin-top:8px;font-weight:500;line-height:1.5;}

  /* CHECKOUT HEADER */
  .checkout-hdr{background:var(--surface);border:1.5px solid var(--border);border-radius:var(--r-xl);padding:16px 18px;display:flex;justify-content:space-between;align-items:center;box-shadow:var(--shadow-sm);animation:fadeUp .22s ease-out;}
  .checkout-hdr-inner{display:flex;gap:14px;align-items:center;}
  .checkout-hdr-img{width:50px;height:50px;border-radius:9px;object-fit:cover;border:1.5px solid var(--border);}
  .checkout-hdr-title{font-size:14px;font-weight:800;color:var(--text-1);}
  .checkout-hdr-sub{font-size:12px;color:var(--text-3);margin-top:3px;font-weight:600;}
  .change-btn{background:var(--surface-2);border:1.5px solid var(--border);border-radius:var(--r-md);padding:8px 16px;font-size:12px;font-weight:700;color:var(--text-1);cursor:pointer;transition:all .15s;font-family:var(--font);white-space:nowrap;flex-shrink:0;}
  .change-btn:hover{background:var(--surface-3);border-color:var(--border-strong);}

  /* NOTICE */
  .notice{display:flex;align-items:flex-start;gap:14px;background:var(--warning-light);border:1.5px solid var(--warning-border);border-radius:var(--r-xl);padding:16px;margin-top:8px;}
  .notice-icon-wrap{width:38px;height:38px;background:rgba(160,92,0,.1);border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--warning);}
  .notice-title{font-size:13px;font-weight:800;color:var(--text-1);margin-bottom:4px;}
  .notice-body{font-size:12px;color:var(--text-2);line-height:1.65;}

  /* SIDEBAR */
  .info-block{background:var(--surface-2);border:1px solid var(--border);border-radius:var(--r-md);padding:12px;margin-bottom:12px;}
  .info-lbl{font-size:9px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:var(--text-4);margin-bottom:4px;}
  .info-name{font-size:13px;font-weight:700;color:var(--text-1);line-height:1.35;}
  .info-sub{font-size:11px;color:var(--text-3);margin-top:2px;font-weight:600;}
  .sum-row{display:flex;justify-content:space-between;align-items:center;font-size:13px;padding:5px 0;}
  .sum-lbl{color:var(--text-3);font-weight:600;}
  .sum-val{color:var(--text-1);font-weight:700;}
  .sum-total{display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1.5px solid var(--border);margin-top:8px;}
  .sum-total-lbl{font-size:15px;font-weight:800;color:var(--text-1);}
  .sum-total-val{font-size:22px;font-weight:900;color:var(--accent);letter-spacing:-.4px;}

  /* BUTTONS */
  .boost-btn{width:100%;padding:15px;border-radius:var(--r-md);border:none;font-family:var(--font);font-size:15px;font-weight:800;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:all .17s;background:linear-gradient(135deg,#1A4FD6 0%,#1033A0 100%);box-shadow:0 4px 20px rgba(26,79,214,.3);}
  .boost-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 28px rgba(26,79,214,.4);}
  .boost-btn:active:not(:disabled){transform:translateY(0);}
  .boost-btn:disabled{background:var(--surface-3);color:var(--text-4);box-shadow:none;cursor:not-allowed;}
  @media(prefers-color-scheme:dark){.boost-btn{background:linear-gradient(135deg,#4A7AFF 0%,#2550CC 100%);}}
  .outline-btn{width:100%;padding:12px;border-radius:var(--r-md);border:1.5px solid var(--border);background:transparent;font-family:var(--font);font-size:13px;font-weight:700;color:var(--text-2);cursor:pointer;transition:all .15s;display:flex;align-items:center;justify-content:center;gap:6px;margin-top:8px;}
  .outline-btn:hover{background:var(--surface-2);border-color:var(--border-strong);color:var(--text-1);}
  .secure-note{display:flex;align-items:center;justify-content:center;gap:6px;font-size:11px;color:var(--text-4);margin-top:10px;font-weight:600;}
  .benefit-row{display:flex;align-items:flex-start;gap:9px;font-size:13px;color:var(--text-2);padding:6px 0;line-height:1.5;font-weight:500;}

  /* SPINNER + PROCESSING */
  .spinner{width:18px;height:18px;border:2.5px solid rgba(255,255,255,.25);border-top-color:#fff;border-radius:50%;animation:spin .65s linear infinite;flex-shrink:0;}
  @keyframes spin{to{transform:rotate(360deg)}}
  .processing-step{font-size:12px;color:var(--text-3);font-weight:600;margin-top:10px;text-align:center;font-family:var(--font);display:flex;align-items:center;justify-content:center;gap:6px;}

  /* ERROR */
  .err-msg{color:var(--danger);font-size:11.5px;font-weight:700;margin-top:5px;display:flex;align-items:center;gap:5px;animation:fadeUp .15s ease-out;}

  /* EMPTY */
  .empty-state{padding:36px 20px;text-align:center;}
  .empty-icon{width:56px;height:56px;background:var(--surface-2);border:1.5px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;}
  .empty-text{font-size:13px;color:var(--text-3);line-height:1.6;}

  /* SUCCESS */
  .success-wrap{display:flex;align-items:center;justify-content:center;min-height:70vh;padding:24px;}
  .success-card{background:var(--surface);border:1.5px solid var(--border);border-radius:var(--r-2xl);padding:44px 36px;max-width:440px;width:100%;text-align:center;box-shadow:var(--shadow-xl);animation:scaleIn .28s cubic-bezier(.34,1.56,.64,1);}
  @keyframes scaleIn{from{opacity:0;transform:scale(.93) translateY(12px)}to{opacity:1;transform:scale(1) translateY(0)}}
  .success-icon{width:76px;height:76px;background:var(--success-light);border:2px solid var(--success-border);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 22px;}
  .success-title{font-size:26px;font-weight:900;color:var(--text-1);margin-bottom:10px;letter-spacing:-.4px;}
  .success-sub{font-size:14px;color:var(--text-3);margin-bottom:24px;line-height:1.65;}
  .success-details{background:var(--surface-2);border:1px solid var(--border);border-radius:var(--r-lg);padding:14px;margin-bottom:24px;text-align:left;}
  .success-row{display:flex;justify-content:space-between;padding:6px 0;font-size:13px;border-bottom:1px solid var(--border);}
  .success-row:last-child{border-bottom:none;}
  .success-row-lbl{color:var(--text-3);font-weight:600;}
  .success-row-val{font-weight:800;color:var(--text-1);}
  .success-btn{width:100%;padding:14px;border-radius:var(--r-md);border:none;font-family:var(--font);font-size:15px;font-weight:800;color:#fff;background:linear-gradient(135deg,#1A4FD6 0%,#1033A0 100%);cursor:pointer;box-shadow:0 4px 20px rgba(26,79,214,.3);transition:all .17s;display:flex;align-items:center;justify-content:center;gap:8px;}
  .success-btn:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(26,79,214,.4);}
  @media(prefers-color-scheme:dark){.success-btn{background:linear-gradient(135deg,#4A7AFF 0%,#2550CC 100%);}}
  .confetti{font-size:28px;margin-bottom:4px;}

  /* MISC */
  .txn-id{font-size:11px;font-family:var(--mono);color:var(--text-4);margin-top:6px;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;}
  .txn-id:hover{color:var(--text-3);}
  .copy-icon{opacity:.5;transition:opacity .15s;}
  .txn-id:hover .copy-icon{opacity:1;}
`;

/* ─── Data ─────────────────────────────────────────────────────────────── */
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
  { id: "upi", name: "UPI / QR", Icon: Smartphone },
  { id: "card", name: "Card", Icon: CreditCard },
  { id: "netbanking", name: "Net Banking", Icon: Building2 },
  { id: "wallet", name: "Wallets", Icon: Wallet },
];

const TOP_BANKS = [
  { id: "sbi", name: "State Bank of India", short: "SBI", color: "#003B6F" },
  { id: "hdfc", name: "HDFC Bank", short: "HDFC", color: "#004C8F" },
  { id: "icici", name: "ICICI Bank", short: "ICICI", color: "#B02A2A" },
  { id: "axis", name: "Axis Bank", short: "Axis", color: "#800000" },
];

const WALLETS = [
  {
    id: "paytm",
    name: "Paytm",
    sub: "Paytm Wallet",
    emoji: "🔵",
    balance: 1240,
  },
  {
    id: "phonepe",
    name: "PhonePe",
    sub: "PhonePe Wallet",
    emoji: "🟣",
    balance: 320,
  },
  {
    id: "gpay",
    name: "Google Pay",
    sub: "Google Pay Balance",
    emoji: "🔴",
    balance: 0,
  },
  {
    id: "amazon",
    name: "Amazon Pay",
    sub: "Amazon Pay Later",
    emoji: "🟡",
    balance: 2500,
  },
  {
    id: "airtel",
    name: "Airtel Money",
    sub: "Airtel Payments Bank",
    emoji: "⚫",
    balance: 750,
  },
  {
    id: "freecharge",
    name: "FreeCharge",
    sub: "FreeCharge Wallet",
    emoji: "🟢",
    balance: 180,
  },
];

const POPULAR_UPI_APPS = [
  { id: "gpay", name: "Google Pay", emoji: "🔵" },
  { id: "phonepe", name: "PhonePe", emoji: "🟣" },
  { id: "paytm", name: "Paytm", emoji: "🔴" },
  { id: "bhim", name: "BHIM", emoji: "🇮🇳" },
  { id: "cred", name: "CRED", emoji: "⚫" },
  { id: "amazon", name: "Amazon Pay", emoji: "🟡" },
];

const SAVED_CARDS = [
  {
    id: "sc1",
    last4: "4242",
    brand: "VISA",
    exp: "08/27",
    name: "Rajesh Sharma",
  },
  {
    id: "sc2",
    last4: "5678",
    brand: "MASTERCARD",
    exp: "03/26",
    name: "Rajesh Sharma",
  },
];

/* ─── Main Component ─────────────────────────────────────────────────── */
export default function BoostPage() {
  const [listing, setListing] = useState(null);
  const [plan, setPlan] = useState(null);
  const [payMethod, setPayMethod] = useState("upi");
  const [step, setStep] = useState("select");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [processingStep, setProcessingStep] = useState("");
  const [errors, setErrors] = useState({});
  const [copiedTxn, setCopiedTxn] = useState(false);

  // UPI state
  const [upiMode, setUpiMode] = useState("qr");
  const [upiId, setUpiId] = useState("");
  const [upiVerified, setUpiVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [qrTimer, setQrTimer] = useState(300);
  const [selectedUpiApp, setSelectedUpiApp] = useState(null);

  // Card state
  const [useNewCard, setUseNewCard] = useState(false);
  const [selectedSavedCard, setSelectedSavedCard] = useState("sc1");
  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });
  const [showCvv, setShowCvv] = useState(false);

  // Net banking state
  const [bank, setBank] = useState("");

  // Wallet state
  const [wallet, setWallet] = useState("");

  // EMI state
  const [emi, setEmi] = useState(null);

  // Transaction ID (generated on success)
  const [txnId] = useState(
    () => "TXN" + Math.random().toString(36).slice(2, 10).toUpperCase(),
  );

  useEffect(() => {
    if (payMethod !== "upi" || upiMode !== "qr") return;
    const t = setInterval(() => setQrTimer((s) => (s > 0 ? s - 1 : 300)), 1000);
    return () => clearInterval(t);
  }, [payMethod, upiMode]);

  const fmtTimer = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const fmtCardNum = (v) => {
    const d = v.replace(/\D/g, "").slice(0, 16);
    return (d.match(/.{1,4}/g) || []).join(" ");
  };
  const fmtExpiry = (v) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length <= 2 ? d : `${d.slice(0, 2)} / ${d.slice(2)}`;
  };
  const getCardBrand = (num) => {
    if (num.startsWith("4")) return "VISA";
    if (num.startsWith("5")) return "MASTERCARD";
    if (num.startsWith("6")) return "RUPAY";
    if (num.startsWith("3")) return "AMEX";
    return "";
  };

  const verifyUpi = () => {
    if (!upiId) return;
    setVerifying(true);
    setErrors((e) => ({ ...e, upiId: "" }));
    setTimeout(() => {
      setVerifying(false);
      if (upiId.includes("@")) {
        setUpiVerified(true);
      } else {
        setUpiVerified(false);
        setErrors((e) => ({
          ...e,
          upiId: "Invalid UPI ID format. Use name@bank",
        }));
      }
    }, 1000);
  };

  const validate = () => {
    const err = {};
    if (payMethod === "upi" && upiMode === "id") {
      if (!upiId.trim()) err.upiId = "UPI ID is required";
      else if (!upiId.includes("@"))
        err.upiId = "Enter a valid UPI ID (e.g. name@upi)";
      else if (!upiVerified) err.upiId = "Please verify your UPI ID first";
    }
    if (payMethod === "card" && (useNewCard || SAVED_CARDS.length === 0)) {
      const digits = card.number.replace(/\D/g, "");
      if (!card.number) err.cardNumber = "Card number is required";
      else if (digits.length !== 16)
        err.cardNumber = "Enter a valid 16-digit card number";
      if (!card.name.trim()) err.cardName = "Cardholder name is required";
      const m = card.expiry.match(/^(\d{2})\s*\/\s*(\d{2})$/);
      if (!card.expiry) err.expiry = "Expiry date is required";
      else if (!m) err.expiry = "Use MM / YY format";
      else {
        const [, mo, yr] = m;
        const now = new Date();
        const cm = now.getMonth() + 1;
        const cy = now.getFullYear() % 100;
        if (+mo < 1 || +mo > 12) err.expiry = "Invalid month";
        else if (+yr < cy || (+yr === cy && +mo < cm))
          err.expiry = "Card has expired";
      }
      if (!card.cvv) err.cvv = "CVV is required";
      else if (card.cvv.replace(/\D/g, "").length < 3)
        err.cvv = "CVV must be 3 digits";
    }
    if (payMethod === "netbanking" && !bank) err.bank = "Please select a bank";
    if (payMethod === "wallet" && !wallet)
      err.wallet = "Please select a wallet";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handlePay = async () => {
    if (!listing || !plan) return;
    if (payMethod === "upi" && upiMode === "qr") {
      /* QR path, no validate */
    } else {
      if (!validate()) return;
    }

    setProcessing(true);
    const steps = {
      upi: [
        "Initiating secure UPI request…",
        "Waiting for bank handshake…",
        "Verifying response…",
      ],
      card: [
        "Encrypting card details (AES-256)…",
        "Contacting issuer gateway…",
        `Authorising ₹${plan.price}…`,
      ],
      netbanking: [
        "Redirecting to Net Banking…",
        "Authenticating session token…",
        "Confirming ledger entry…",
      ],
      wallet: [
        "Connecting wallet gateway…",
        "Deducting wallet balance…",
        "Confirming payment token…",
      ],
    };
    for (const s of steps[payMethod] || []) {
      setProcessingStep(s);
      await new Promise((r) => setTimeout(r, 700 + Math.random() * 400));
    }
    setProcessing(false);
    setSuccess(true);
  };

  // ── Success screen ──────────────────────────────────────────────────────
  if (success)
    return (
      <>
        <style>{css}</style>
        <div className="success-wrap">
          <div className="success-card">
            <div className="confetti">🎉</div>
            <div className="success-icon">
              <CheckCircle2 size={36} style={{ color: "var(--success)" }} />
            </div>
            <h1 className="success-title">Boost Activated!</h1>
            <p className="success-sub">
              Your listing is now live at the top of search results. Expect a
              surge in views within the next few minutes.
            </p>
            <div className="success-details">
              {[
                ["Listing", listing?.title],
                ["Plan", plan?.name],
                ["Duration", plan?.dur],
                ["Estimated Reach", plan?.reach],
                ["Amount Paid", `₹${plan?.price}`],
                [
                  "Payment via",
                  PAY_METHODS.find((m) => m.id === payMethod)?.name,
                ],
              ].map(([l, v]) => (
                <div key={l} className="success-row">
                  <span className="success-row-lbl">{l}</span>
                  <span className="success-row-val">{v}</span>
                </div>
              ))}
            </div>
            <div
              className="txn-id"
              onClick={() => {
                navigator.clipboard?.writeText(txnId);
                setCopiedTxn(true);
                setTimeout(() => setCopiedTxn(false), 2000);
              }}
            >
              TXN ID: {txnId}
              {copiedTxn ? (
                <Check
                  size={11}
                  style={{ color: "var(--success)" }}
                  className="copy-icon"
                />
              ) : (
                <Copy size={11} className="copy-icon" />
              )}
            </div>
            <br />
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

  // ── Main page ───────────────────────────────────────────────────────────
  return (
    <>
      <style>{css}</style>
      <div className="page">
        {/* HERO */}
        <div className="hero">
          <div className="hero-texture" />
          <div className="hero-grid" />
          <div className="hero-inner">
            <div style={{ flex: 1 }}>
              <div className="hero-eyebrow">
                <Sparkles size={11} style={{ color: "#7EB5FF" }} /> Sponsored
                Boost — Sell Faster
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
                <Zap size={16} style={{ color: "#1A4FD6" }} /> Start Boosting
                Now <ArrowRight size={15} style={{ color: "#1A4FD6" }} />
              </a>
            </div>
            <div className="hero-stats">
              {[
                { v: "5×", l: "More Views", I: Eye },
                { v: "3×", l: "Faster Sale", I: TrendingUp },
                { v: "#1", l: "Top Result", I: Target },
                { v: "92%", l: "Success Rate", I: BarChart3 },
              ].map(({ v, l, I }) => (
                <div key={l} className="stat-tile">
                  <I
                    size={16}
                    style={{
                      color: "#7EB5FF",
                      margin: "0 auto 8px",
                      display: "block",
                    }}
                  />
                  <div className="stat-val">{v}</div>
                  <div className="stat-lbl">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* HOW IT WORKS */}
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
                I: Eye,
                title: "Select Listing",
                desc: "Choose which active listing you want to promote to the top.",
                bg: "var(--accent-light)",
                ic: "var(--accent)",
                active: step === "select",
              },
              {
                n: "2",
                I: Zap,
                title: "Choose Plan",
                desc: "Pick the boost duration and reach that fits your goals.",
                bg: "var(--pro-light)",
                ic: "var(--pro)",
                active: step === "select",
              },
              {
                n: "3",
                I: TrendingUp,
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
                  <s.I size={20} style={{ color: s.ic }} />
                </div>
                <div className="step-name">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* MAIN FLOW */}
        <div id="boost-flow" className="boost-layout">
          <div className="boost-main">
            {/* ── SELECT STEP ─────────────────────────────── */}
            {step === "select" && (
              <>
                {/* Step 1 – Listings */}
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
                              <Eye size={10} />
                              {l.views} views
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Step 2 – Plans */}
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

            {/* ── PAYMENT STEP ─────────────────────────────── */}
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

                {/* Step 3 – Payment */}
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
                    {/* Method tabs */}
                    <div className="pay-tabs">
                      {PAY_METHODS.map((m) => (
                        <button
                          key={m.id}
                          className={`pay-tab${payMethod === m.id ? " active" : ""}`}
                          onClick={() => {
                            setPayMethod(m.id);
                            setErrors({});
                          }}
                        >
                          {payMethod === m.id && (
                            <div className="pay-tab-check">
                              <CheckCircle2 size={9} color="#fff" />
                            </div>
                          )}
                          <div className="pay-tab-icon">
                            <m.Icon
                              size={18}
                              color={
                                payMethod === m.id
                                  ? "var(--accent)"
                                  : "var(--text-3)"
                              }
                            />
                          </div>
                          <span className="pay-tab-name">{m.name}</span>
                        </button>
                      ))}
                    </div>

                    {/* ── UPI ──────────────────────────────────── */}
                    {payMethod === "upi" && (
                      <div className="payment-subpanel">
                        <div className="upi-mode-tabs">
                          <button
                            className={`upi-mode-btn${upiMode === "qr" ? " active" : ""}`}
                            onClick={() => setUpiMode("qr")}
                          >
                            <Smartphone size={13} />
                            Scan QR Code
                          </button>
                          <button
                            className={`upi-mode-btn${upiMode === "id" ? " active" : ""}`}
                            onClick={() => setUpiMode("id")}
                          >
                            <Shield size={13} />
                            Enter UPI ID
                          </button>
                        </div>

                        {upiMode === "qr" && (
                          <div className="qr-container">
                            <div className="qr-timer">
                              <Clock size={12} /> QR expires in{" "}
                              {fmtTimer(qrTimer)}{" "}
                              <button
                                style={{
                                  marginLeft: 8,
                                  background: "none",
                                  border: "none",
                                  cursor: "pointer",
                                  color: "var(--warning)",
                                  fontWeight: 800,
                                  fontSize: 11,
                                  fontFamily: "var(--font)",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 3,
                                }}
                                onClick={() => setQrTimer(300)}
                              >
                                <RefreshCw size={10} /> Refresh
                              </button>
                            </div>
                            <div className="qr-card">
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
                              <div className="qr-awaiting">
                                <span className="pulse-dot" />
                                Awaiting payment…
                              </div>
                            </div>
                            <p className="qr-hint">Scan with any UPI app</p>
                            <div className="qr-apps">
                              {["Google Pay", "PhonePe", "Paytm", "BHIM"].map(
                                (a) => (
                                  <span key={a} className="qr-app-pill">
                                    {a}
                                  </span>
                                ),
                              )}
                            </div>
                            <button
                              style={{
                                marginTop: 16,
                                padding: "10px 20px",
                                borderRadius: "var(--r-md)",
                                border: "none",
                                background:
                                  "linear-gradient(135deg,#10B981,#059669)",
                                color: "#fff",
                                fontWeight: 800,
                                fontSize: 13,
                                fontFamily: "var(--font)",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: 7,
                                boxShadow: "0 4px 12px rgba(16,185,129,.25)",
                              }}
                              onClick={handlePay}
                            >
                              ⚡ Simulate QR Scan Success
                            </button>
                          </div>
                        )}

                        {upiMode === "id" && (
                          <div className="upi-id-wrap">
                            <div>
                              <label className="field-label">
                                Popular UPI Apps
                              </label>
                              <div className="popular-upi-grid">
                                {POPULAR_UPI_APPS.map((a) => (
                                  <button
                                    key={a.id}
                                    className={`popular-upi-btn${selectedUpiApp === a.id ? " active" : ""}`}
                                    onClick={() => setSelectedUpiApp(a.id)}
                                  >
                                    <span className="upi-app-emoji">
                                      {a.emoji}
                                    </span>
                                    <span>{a.name}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div>
                              <label className="field-label">
                                UPI ID / VPA
                              </label>
                              <div className="input-row">
                                <input
                                  className={`inp${errors.upiId ? " error" : ""}`}
                                  type="text"
                                  placeholder="yourname@ybl or 9876543210@upi"
                                  value={upiId}
                                  onChange={(e) => {
                                    setUpiId(e.target.value);
                                    setUpiVerified(false);
                                    setErrors((er) => ({ ...er, upiId: "" }));
                                  }}
                                />
                                <button
                                  className="verify-btn"
                                  disabled={!upiId || verifying}
                                  onClick={verifyUpi}
                                >
                                  {verifying
                                    ? "Checking…"
                                    : upiVerified
                                      ? "✓ Verified"
                                      : "Verify"}
                                </button>
                              </div>
                              {errors.upiId && (
                                <div className="err-msg">
                                  <AlertCircle size={12} />
                                  {errors.upiId}
                                </div>
                              )}
                              {upiVerified && (
                                <div
                                  className="verified-line"
                                  style={{ marginTop: 6 }}
                                >
                                  <CheckCircle2 size={13} />
                                  Verified: Rajesh Sharma (AutoHub Mumbai)
                                </div>
                              )}
                            </div>
                            <p className="upi-hint-text">
                              A collect request will be sent to your UPI app.
                              Open the app within 10 minutes to authorise.
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* ── CARD ─────────────────────────────────── */}
                    {payMethod === "card" && (
                      <div className="payment-subpanel">
                        {/* Live card preview */}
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
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "flex-end",
                                  gap: 4,
                                }}
                              >
                                {(useNewCard
                                  ? getCardBrand(card.number)
                                  : selectedSavedCard === "sc1"
                                    ? "VISA"
                                    : "MASTERCARD") && (
                                  <span className="card-type-badge">
                                    {useNewCard
                                      ? getCardBrand(card.number) || "CARD"
                                      : selectedSavedCard === "sc1"
                                        ? "VISA"
                                        : "MASTERCARD"}
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="card-num">
                              {useNewCard
                                ? card.number
                                  ? fmtCardNum(card.number)
                                  : "•••• •••• •••• ••••"
                                : `•••• •••• •••• ${SAVED_CARDS.find((c) => c.id === selectedSavedCard)?.last4 || "••••"}`}
                            </div>
                            <div className="card-footer">
                              <div>
                                <div className="card-field-lbl">
                                  Card Holder
                                </div>
                                <div className="card-field-val">
                                  {useNewCard
                                    ? card.name || "YOUR NAME"
                                    : SAVED_CARDS.find(
                                        (c) => c.id === selectedSavedCard,
                                      )?.name}
                                </div>
                              </div>
                              <div style={{ textAlign: "right" }}>
                                <div className="card-field-lbl">Expires</div>
                                <div className="card-field-val">
                                  {useNewCard
                                    ? fmtExpiry(card.expiry) || "MM / YY"
                                    : SAVED_CARDS.find(
                                        (c) => c.id === selectedSavedCard,
                                      )?.exp}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Saved cards */}
                        {!useNewCard && (
                          <>
                            <div className="saved-cards-section">
                              <div className="saved-cards-label">
                                Saved Cards
                              </div>
                              {SAVED_CARDS.map((sc) => (
                                <div
                                  key={sc.id}
                                  className={`saved-card-row${selectedSavedCard === sc.id ? " active" : ""}`}
                                  onClick={() => setSelectedSavedCard(sc.id)}
                                >
                                  <div className="saved-card-icon">
                                    {sc.brand === "VISA"
                                      ? "VISA"
                                      : sc.brand === "MASTERCARD"
                                        ? "MC"
                                        : "CARD"}
                                  </div>
                                  <div style={{ flex: 1 }}>
                                    <div className="saved-card-num">
                                      •••• {sc.last4}
                                    </div>
                                    <div className="saved-card-exp">
                                      {sc.brand} · Expires {sc.exp}
                                    </div>
                                  </div>
                                  {selectedSavedCard === sc.id && (
                                    <CheckCircle2
                                      size={16}
                                      style={{
                                        color: "var(--accent)",
                                        flexShrink: 0,
                                      }}
                                    />
                                  )}
                                </div>
                              ))}
                            </div>
                            {selectedSavedCard && (
                              <div>
                                <label className="field-label">
                                  CVV for selected card
                                </label>
                                <input
                                  className={`inp${errors.cvv ? " error" : ""}`}
                                  type="password"
                                  maxLength={3}
                                  placeholder="•••"
                                  value={card.cvv}
                                  onChange={(e) => {
                                    setCard({
                                      ...card,
                                      cvv: e.target.value.replace(/\D/g, ""),
                                    });
                                    setErrors((er) => ({ ...er, cvv: "" }));
                                  }}
                                  style={{ maxWidth: 100 }}
                                />
                                {errors.cvv && (
                                  <div className="err-msg">
                                    <AlertCircle size={12} />
                                    {errors.cvv}
                                  </div>
                                )}
                              </div>
                            )}
                            <div className="or-divider">
                              <span>or use a new card</span>
                            </div>
                            <button
                              className="new-card-toggle"
                              onClick={() => setUseNewCard(true)}
                            >
                              <CreditCard size={13} />
                              Add New Card <ChevronRight size={12} />
                            </button>
                          </>
                        )}

                        {/* New card form */}
                        {useNewCard && (
                          <>
                            {SAVED_CARDS.length > 0 && (
                              <>
                                <div className="or-divider">
                                  <span>new card details</span>
                                </div>
                                <button
                                  className="new-card-toggle"
                                  onClick={() => {
                                    setUseNewCard(false);
                                    setCard({
                                      number: "",
                                      name: "",
                                      expiry: "",
                                      cvv: "",
                                    });
                                  }}
                                >
                                  ← Use saved card
                                </button>
                              </>
                            )}
                            <div className="card-form">
                              <div>
                                <label className="field-label">
                                  Card Number
                                </label>
                                <input
                                  className={`inp${errors.cardNumber ? " error" : ""}`}
                                  type="text"
                                  maxLength={19}
                                  placeholder="4111 2222 3333 4444"
                                  value={fmtCardNum(card.number)}
                                  onChange={(e) => {
                                    setCard({
                                      ...card,
                                      number: e.target.value.replace(/\D/g, ""),
                                    });
                                    setErrors((er) => ({
                                      ...er,
                                      cardNumber: "",
                                    }));
                                  }}
                                />
                                {errors.cardNumber && (
                                  <div className="err-msg">
                                    <AlertCircle size={12} />
                                    {errors.cardNumber}
                                  </div>
                                )}
                              </div>
                              <div>
                                <label className="field-label">
                                  Cardholder Name
                                </label>
                                <input
                                  className={`inp${errors.cardName ? " error" : ""}`}
                                  type="text"
                                  placeholder="As printed on card"
                                  value={card.name}
                                  onChange={(e) => {
                                    setCard({ ...card, name: e.target.value });
                                    setErrors((er) => ({
                                      ...er,
                                      cardName: "",
                                    }));
                                  }}
                                />
                                {errors.cardName && (
                                  <div className="err-msg">
                                    <AlertCircle size={12} />
                                    {errors.cardName}
                                  </div>
                                )}
                              </div>
                              <div className="form-row-2">
                                <div>
                                  <label className="field-label">
                                    Expiry Date
                                  </label>
                                  <input
                                    className={`inp${errors.expiry ? " error" : ""}`}
                                    type="text"
                                    maxLength={7}
                                    placeholder="MM / YY"
                                    value={fmtExpiry(card.expiry)}
                                    onChange={(e) => {
                                      setCard({
                                        ...card,
                                        expiry: e.target.value.replace(
                                          /\D/g,
                                          "",
                                        ),
                                      });
                                      setErrors((er) => ({
                                        ...er,
                                        expiry: "",
                                      }));
                                    }}
                                  />
                                  {errors.expiry && (
                                    <div className="err-msg">
                                      <AlertCircle size={12} />
                                      {errors.expiry}
                                    </div>
                                  )}
                                </div>
                                <div>
                                  <label className="field-label">CVV</label>
                                  <div style={{ position: "relative" }}>
                                    <input
                                      className={`inp${errors.cvv ? " error" : ""}`}
                                      type={showCvv ? "text" : "password"}
                                      maxLength={4}
                                      placeholder="•••"
                                      value={card.cvv}
                                      onChange={(e) => {
                                        setCard({
                                          ...card,
                                          cvv: e.target.value.replace(
                                            /\D/g,
                                            "",
                                          ),
                                        });
                                        setErrors((er) => ({ ...er, cvv: "" }));
                                      }}
                                      style={{ paddingRight: 36 }}
                                    />
                                    <button
                                      onClick={() => setShowCvv((v) => !v)}
                                      style={{
                                        position: "absolute",
                                        right: 10,
                                        top: "50%",
                                        transform: "translateY(-50%)",
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        color: "var(--text-4)",
                                        display: "flex",
                                      }}
                                    >
                                      {showCvv ? (
                                        <Eye size={14} />
                                      ) : (
                                        <Eye size={14} />
                                      )}
                                    </button>
                                  </div>
                                  {errors.cvv && (
                                    <div className="err-msg">
                                      <AlertCircle size={12} />
                                      {errors.cvv}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </>
                        )}

                        {/* EMI section */}
                        {plan && plan.price >= 500 && (
                          <div className="wallet-emi-section">
                            <div className="emi-label">
                              EMI Options (No Cost EMI available)
                            </div>
                            <div className="emi-options">
                              {[
                                {
                                  m: 3,
                                  note:
                                    "₹" + Math.round(plan.price / 3) + "/mo",
                                },
                                {
                                  m: 6,
                                  note:
                                    "₹" + Math.round(plan.price / 6) + "/mo",
                                },
                                {
                                  m: 9,
                                  note:
                                    "₹" + Math.round(plan.price / 9) + "/mo",
                                },
                              ].map((e) => (
                                <button
                                  key={e.m}
                                  className={`emi-pill${emi === e.m ? " active" : ""}`}
                                  onClick={() =>
                                    setEmi(emi === e.m ? null : e.m)
                                  }
                                >
                                  {e.m} months · {e.note}
                                </button>
                              ))}
                            </div>
                            <p className="emi-note">
                              No cost EMI available on select cards. Interest
                              charged by bank is waived off as a discount on
                              listed price.
                            </p>
                          </div>
                        )}

                        {/* Security badges */}
                        <div className="secure-badges">
                          <div className="secure-badge">
                            <Shield size={11} />
                            256-bit SSL
                          </div>
                          <div className="secure-badge">
                            <Lock size={11} />
                            PCI DSS Compliant
                          </div>
                          <div className="secure-badge">
                            <CheckCircle2 size={11} />
                            3D Secure
                          </div>
                          <div className="secure-badge">
                            <Shield size={11} />
                            RBI Approved
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ── NET BANKING ──────────────────────────── */}
                    {payMethod === "netbanking" && (
                      <div className="payment-subpanel">
                        <div style={{ marginBottom: 10 }}>
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 800,
                              textTransform: "uppercase",
                              letterSpacing: ".06em",
                              color: "var(--text-4)",
                            }}
                          >
                            Popular Banks
                          </span>
                        </div>
                        <div className="banks-grid-top">
                          {TOP_BANKS.map((b) => (
                            <button
                              key={b.id}
                              className={`bank-tile${bank === b.id ? " active" : ""}`}
                              onClick={() => {
                                setBank(b.id);
                                setErrors((er) => ({ ...er, bank: "" }));
                              }}
                            >
                              <div
                                className="bank-logo"
                                style={{ background: b.color }}
                              >
                                {b.short}
                              </div>
                              <span className="bank-name-short">{b.name}</span>
                              {bank === b.id && (
                                <CheckCircle2
                                  size={13}
                                  style={{ color: "var(--accent)" }}
                                />
                              )}
                            </button>
                          ))}
                        </div>
                        <div className="other-banks-label">Other Banks</div>
                        <select
                          className={`nb-select${errors.bank ? " error" : ""}`}
                          value={
                            ["sbi", "hdfc", "icici", "axis"].includes(bank)
                              ? ""
                              : bank
                          }
                          onChange={(e) => {
                            setBank(e.target.value);
                            setErrors((er) => ({ ...er, bank: "" }));
                          }}
                        >
                          <option value="">— Select your bank —</option>
                          <optgroup label="Public Sector Banks">
                            <option value="pnb">Punjab National Bank</option>
                            <option value="bob">Bank of Baroda</option>
                            <option value="canara">Canara Bank</option>
                            <option value="union">Union Bank of India</option>
                            <option value="indian">Indian Bank</option>
                          </optgroup>
                          <optgroup label="Private Sector Banks">
                            <option value="kotak">Kotak Mahindra Bank</option>
                            <option value="indusind">IndusInd Bank</option>
                            <option value="yes">Yes Bank</option>
                            <option value="rbl">RBL Bank</option>
                            <option value="idfcfirst">IDFC First Bank</option>
                            <option value="federal">Federal Bank</option>
                            <option value="bandhan">Bandhan Bank</option>
                          </optgroup>
                          <optgroup label="Small Finance Banks">
                            <option value="au">AU Small Finance Bank</option>
                            <option value="equitas">
                              Equitas Small Finance Bank
                            </option>
                            <option value="jana">
                              Jana Small Finance Bank
                            </option>
                          </optgroup>
                        </select>
                        {errors.bank && (
                          <div className="err-msg" style={{ marginTop: 8 }}>
                            <AlertCircle size={12} />
                            {errors.bank}
                          </div>
                        )}
                        {bank && (
                          <div className="nb-redirect-notice">
                            <Info
                              size={14}
                              style={{
                                color: "var(--accent)",
                                flexShrink: 0,
                                marginTop: 1,
                              }}
                            />
                            <span className="nb-redirect-text">
                              You will be securely redirected to your bank's Net
                              Banking portal to complete the payment. Do not
                              close the browser window.
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* ── WALLETS ──────────────────────────────── */}
                    {payMethod === "wallet" && (
                      <div className="payment-subpanel">
                        <div className="wallets-section-label">
                          Choose Wallet
                        </div>
                        <div className="wallets-grid">
                          {WALLETS.map((w) => {
                            const insufficient =
                              plan && w.balance > 0 && w.balance < plan.price;
                            const empty = w.balance === 0;
                            return (
                              <div
                                key={w.id}
                                className={`wallet-tile${wallet === w.id ? " active" : ""}`}
                                onClick={() => {
                                  setWallet(w.id);
                                  setErrors((er) => ({ ...er, wallet: "" }));
                                }}
                              >
                                <div className="wallet-emoji-wrap">
                                  {w.emoji}
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                  <div className="wallet-tile-name">
                                    {w.name}
                                  </div>
                                  <div className="wallet-tile-sub">{w.sub}</div>
                                  {w.balance > 0 ? (
                                    <div
                                      style={{
                                        fontSize: 10,
                                        fontWeight: 700,
                                        marginTop: 2,
                                        color: insufficient
                                          ? "var(--danger)"
                                          : "var(--success)",
                                      }}
                                    >
                                      ₹{w.balance.toLocaleString("en-IN")}{" "}
                                      {insufficient
                                        ? "(Low balance)"
                                        : "available"}
                                    </div>
                                  ) : (
                                    <div
                                      style={{
                                        fontSize: 10,
                                        fontWeight: 700,
                                        marginTop: 2,
                                        color: "var(--text-4)",
                                      }}
                                    >
                                      Link wallet to check balance
                                    </div>
                                  )}
                                </div>
                                <div className="wallet-radio">
                                  <div className="wallet-radio-dot" />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        {errors.wallet && (
                          <div className="err-msg">
                            <AlertCircle size={12} />
                            {errors.wallet}
                          </div>
                        )}

                        {wallet &&
                          (() => {
                            const sel = WALLETS.find((w) => w.id === wallet);
                            if (!sel) return null;
                            const insufficient =
                              plan &&
                              sel.balance > 0 &&
                              sel.balance < plan.price;
                            return (
                              <div className="wallet-balance-section">
                                <div>
                                  <div className="wallet-balance-label">
                                    {sel.name} Balance
                                  </div>
                                  <div
                                    className={`wallet-balance-value${insufficient ? " wallet-balance-low" : ""}`}
                                  >
                                    {sel.balance === 0
                                      ? "Not linked"
                                      : `₹${sel.balance.toLocaleString("en-IN")}`}
                                  </div>
                                </div>
                                {(insufficient || sel.balance === 0) && (
                                  <button className="wallet-topup-btn">
                                    + Add Money
                                  </button>
                                )}
                              </div>
                            );
                          })()}

                        {/* EMI via wallet */}
                        {plan && plan.price >= 500 && wallet && (
                          <div className="wallet-emi-section">
                            <div className="emi-label">Pay Later / EMI</div>
                            <div className="emi-options">
                              {["Pay Later", "3 Months", "6 Months"].map(
                                (o) => (
                                  <button
                                    key={o}
                                    className={`emi-pill${emi === o ? " active" : ""}`}
                                    onClick={() => setEmi(emi === o ? null : o)}
                                  >
                                    {o}
                                  </button>
                                ),
                              )}
                            </div>
                            <p className="emi-note">
                              EMI availability depends on your wallet provider's
                              credit eligibility. Zero-cost EMI available for
                              select users.
                            </p>
                          </div>
                        )}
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
                  payments are final once a boost is activated. By continuing,
                  you agree to our Boost Terms of Service.
                </div>
              </div>
            </div>
          </div>

          {/* ── SIDEBAR ──────────────────────────────────────── */}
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
                        {emi && (
                          <div className="sum-row">
                            <span className="sum-lbl">EMI</span>
                            <span
                              className="sum-val"
                              style={{ color: "var(--success)" }}
                            >
                              {emi} plan
                            </span>
                          </div>
                        )}
                        <div className="sum-row">
                          <span className="sum-lbl">Service fee</span>
                          <span
                            className="sum-val"
                            style={{ color: "var(--success)" }}
                          >
                            Free
                          </span>
                        </div>
                        <div className="sum-row">
                          <span className="sum-lbl">GST (18%)</span>
                          <span
                            className="sum-val"
                            style={{ color: "var(--text-3)" }}
                          >
                            Incl.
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
                                <div className="spinner" />
                                Processing…
                              </>
                            ) : (
                              <>
                                <Lock size={15} />
                                Pay ₹{plan?.price} & Activate
                              </>
                            )}
                          </button>
                          {processing && processingStep && (
                            <div className="processing-step">
                              <span className="pulse-dot" />
                              {processingStep}
                            </div>
                          )}
                          <button
                            className="outline-btn"
                            disabled={processing}
                            onClick={() => setStep("select")}
                          >
                            ← Change Selection
                          </button>
                          <div className="secure-note">
                            <Shield size={11} />
                            Secured via{" "}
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
                    "Analytics dashboard during boost period",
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
