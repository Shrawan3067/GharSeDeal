"use client";
import { useState, useEffect, useMemo } from "react";
import {
  Heart,
  X,
  Eye,
  Phone,
  MapPin,
  Calendar,
  Filter,
  Search,
  Grid,
  List,
  ChevronDown,
  Check,
  Trash2,
  Share2,
  ExternalLink,
  Clock,
  TrendingUp,
  TrendingDown,
  Bookmark,
  MessageSquare,
  Copy,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  StickyNote,
  Sparkles,
  Zap,
  MoreHorizontal,
  RefreshCw,
  Bell,
  BellOff,
  Tag,
  Star,
  Plus,
} from "lucide-react";
import { MOCK_USERS } from "../../lib/mockData";
import Button from "../../components/Button";
import Modal from "../../components/Modal";
import Link from "next/link";
import Image from "next/image";
import { useSavedListings } from "../../context/SavedListingsContext";

/* ═══════════════════════════════════════════
   DESIGN TOKENS — unified with BoostPage system
═══════════════════════════════════════════ */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');

  :root {
    --bg:            #F0EFE9;
    --surface:       #FAFAF8;
    --surface-2:     #F2F1EB;
    --surface-3:     #E8E7E0;
    --surface-4:     #DDDCD5;
    --border:        #D4D3CC;
    --border-strong: #ADACA5;
    --text-1:        #0E0E0C;
    --text-2:        #2A2A27;
    --text-3:        #5A5A55;
    --text-4:        #8A8A84;
    --accent:        #1A4FD6;
    --accent-hover:  #1540B8;
    --accent-light:  #EBF0FF;
    --accent-mid:    #4A7AFF;
    --accent-border: #A8BFFF;
    --accent-text:   #0A2E8A;
    --rose:          #BE1A5A;
    --rose-light:    #FFF0F5;
    --rose-border:   #F9A8C8;
    --rose-text:     #7A0030;
    --orange:        #C94F0A;
    --orange-light:  #FFF2EB;
    --orange-border: #F9B48A;
    --amber:         #A05C00;
    --amber-light:   #FFF7E6;
    --amber-border:  #F5C97A;
    --amber-text:    #5A3000;
    --success:       #0D7A3E;
    --success-light: #E8F9EF;
    --success-border:#7BCFA2;
    --danger:        #C01A1A;
    --danger-light:  #FFF0F0;
    --danger-border: #F5A8A8;
    --purple:        #5E2BAC;
    --purple-light:  #F4EFFF;
    --purple-border: #C4A8F5;
    --shadow-xs: 0 1px 2px rgba(0,0,0,.06);
    --shadow-sm: 0 1px 4px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.05);
    --shadow-md: 0 4px 16px rgba(0,0,0,.10), 0 2px 4px rgba(0,0,0,.06);
    --shadow-lg: 0 12px 40px rgba(0,0,0,.13), 0 4px 8px rgba(0,0,0,.06);
    --shadow-xl: 0 24px 64px rgba(0,0,0,.15), 0 8px 16px rgba(0,0,0,.08);
    --r-sm:  6px;
    --r-md:  10px;
    --r-lg:  14px;
    --r-xl:  18px;
    --r-2xl: 24px;
    --font:      'Outfit', system-ui, sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
    --focus:     0 0 0 3px rgba(26,79,214,.22);
    --focus-rose:0 0 0 3px rgba(190,26,90,.20);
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
      --rose:          #FF6FA8;
      --rose-light:    #1F0510;
      --rose-border:   #7A1535;
      --rose-text:     #FFB0CF;
      --orange:        #FF7B3A;
      --orange-light:  #1F0F04;
      --orange-border: #7A3010;
      --amber:         #F5AA30;
      --amber-light:   #1A1000;
      --amber-border:  #6A4000;
      --amber-text:    #FFCC88;
      --success:       #2CC76A;
      --success-light: #041A0C;
      --success-border:#0A5A28;
      --danger:        #FF5A5A;
      --danger-light:  #1A0404;
      --danger-border: #7A1A1A;
      --purple:        #9F6EFF;
      --purple-light:  #120A28;
      --purple-border: #4A2880;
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

  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  /* ══════════════ HERO BANNER ══════════════ */
  .sp-hero {
    border-radius: var(--r-2xl);
    background: #0A1F5C;
    padding: 0;
    overflow: hidden;
    margin-bottom: 22px;
    position: relative;
    box-shadow: var(--shadow-xl);
  }
  @media (prefers-color-scheme: dark) {
    .sp-hero { background: #060F2E; }
  }

  /* Grid-line texture — same pattern as BoostPage */
  .sp-hero-grid {
    position: absolute; inset: 0; pointer-events: none;
    background-image:
      linear-gradient(rgba(255,255,255,.030) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.030) 1px, transparent 1px);
    background-size: 48px 48px;
  }

  /* Radial glows */
  .sp-hero-glows {
    position: absolute; inset: 0; pointer-events: none;
    background-image:
      radial-gradient(circle at 15% 55%, rgba(74,122,255,.18) 0%, transparent 48%),
      radial-gradient(circle at 80% 18%, rgba(159,110,255,.15) 0%, transparent 44%),
      radial-gradient(circle at 58% 88%, rgba(26,79,214,.12) 0%, transparent 40%);
  }

  .sp-hero-inner {
    position: relative; z-index: 1;
    padding: 36px 36px 32px;
  }
  @media (max-width: 640px) { .sp-hero-inner { padding: 24px 22px 22px; } }

  .sp-hero-eyebrow {
    display: inline-flex; align-items: center; gap: 7px;
    background: rgba(255,255,255,.10);
    border: 1px solid rgba(255,255,255,.18);
    border-radius: 20px; padding: 6px 14px; margin-bottom: 18px;
    font-size: 11px; font-weight: 700; color: rgba(255,255,255,.85);
    letter-spacing: .07em; text-transform: uppercase;
  }

  .sp-hero-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 24px; gap: 16px; }

  .sp-hero-title-wrap { display: flex; align-items: center; gap: 14px; }
  .sp-hero-icon {
    width: 48px; height: 48px; border-radius: 14px;
    background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.2);
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .sp-hero-title { font-size: clamp(20px, 3vw, 28px); font-weight: 900; color: #fff; letter-spacing: -.4px; line-height: 1.1; }
  .sp-hero-sub { font-size: 12px; color: rgba(255,255,255,.55); font-weight: 500; margin-top: 3px; }

  /* Stat tiles */
  .sp-stats-grid {
    display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;
  }
  @media (min-width: 480px) { .sp-stats-grid { grid-template-columns: repeat(4, 1fr); } }

  .sp-stat-tile {
    background: rgba(255,255,255,.09);
    border: 1px solid rgba(255,255,255,.13);
    border-radius: var(--r-lg); padding: 16px 12px; text-align: center;
    backdrop-filter: blur(8px); transition: background .15s;
  }
  .sp-stat-tile:hover { background: rgba(255,255,255,.15); }
  .sp-stat-val { font-size: 24px; font-weight: 900; color: #fff; letter-spacing: -.4px; line-height: 1; display: flex; align-items: center; justify-content: center; gap: 5px; }
  .sp-stat-lbl { font-size: 10px; color: rgba(255,255,255,.52); font-weight: 700; margin-top: 5px; letter-spacing: .05em; text-transform: uppercase; }

  /* ══════════════ CATEGORY PILLS ══════════════ */
  .sp-pills-row {
    display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px;
    margin-bottom: 18px; scrollbar-width: none;
  }
  .sp-pills-row::-webkit-scrollbar { display: none; }

  .sp-pill {
    display: flex; align-items: center; gap: 7px;
    padding: 9px 16px; border-radius: var(--r-xl);
    font-size: 12px; font-weight: 700; white-space: nowrap;
    cursor: pointer; border: 1.5px solid var(--border);
    background: var(--surface); color: var(--text-2);
    transition: all .15s; font-family: var(--font);
  }
  .sp-pill:hover { border-color: var(--border-strong); background: var(--surface-2); color: var(--text-1); }
  .sp-pill.active {
    background: linear-gradient(135deg, #1A4FD6, #1033A0);
    color: #fff; border-color: transparent;
    box-shadow: 0 4px 14px rgba(26,79,214,.35);
  }
  @media (prefers-color-scheme: dark) {
    .sp-pill.active { background: linear-gradient(135deg, #4A7AFF, #2550CC); }
  }
  .sp-pill-count {
    font-size: 10px; font-weight: 800; padding: 2px 7px;
    border-radius: 10px; font-family: var(--font-mono);
  }
  .sp-pill.active .sp-pill-count { background: rgba(255,255,255,.2); color: #fff; }
  .sp-pill:not(.active) .sp-pill-count { background: var(--surface-3); color: var(--text-3); }

  /* ══════════════ TOOLBAR ══════════════ */
  .sp-toolbar {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-xl); padding: 14px 16px;
    margin-bottom: 16px; box-shadow: var(--shadow-sm);
    display: flex; flex-direction: column; gap: 10px;
  }
  @media (min-width: 540px) { .sp-toolbar { flex-direction: row; align-items: center; } }

  .sp-search-wrap { position: relative; flex: 1; }
  .sp-search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-4); pointer-events: none; }
  .sp-search {
    width: 100%; padding: 10px 38px; border: 1.5px solid var(--border);
    border-radius: var(--r-md); font-size: 13px;
    background: var(--bg); color: var(--text-1);
    font-family: var(--font); outline: none; transition: border-color .15s, box-shadow .15s;
  }
  .sp-search::placeholder { color: var(--text-4); }
  .sp-search:focus { border-color: var(--accent); box-shadow: var(--focus); }
  .sp-search-clear { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); border: none; background: none; cursor: pointer; color: var(--text-4); display: flex; padding: 2px; }
  .sp-search-clear:hover { color: var(--text-1); }

  .sp-controls { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

  .sp-sort-btn {
    display: flex; align-items: center; gap: 7px;
    background: var(--surface-2); border: 1.5px solid var(--border);
    border-radius: var(--r-md); padding: 9px 14px;
    font-size: 12px; font-weight: 700; color: var(--text-2);
    cursor: pointer; transition: all .15s; font-family: var(--font);
    white-space: nowrap;
  }
  .sp-sort-btn:hover { border-color: var(--border-strong); color: var(--text-1); }

  .sp-view-toggle {
    display: flex; align-items: center;
    background: var(--surface-2); border: 1.5px solid var(--border);
    border-radius: var(--r-md); overflow: hidden;
  }
  .sp-view-btn {
    padding: 9px 12px; border: none; background: transparent;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: all .15s; color: var(--text-3);
  }
  .sp-view-btn:hover { color: var(--text-1); }
  .sp-view-btn.active { background: #1A4FD6; color: #fff; }
  @media (prefers-color-scheme: dark) {
    .sp-view-btn.active { background: #4A7AFF; }
  }

  /* Sort dropdown */
  .sp-dropdown {
    position: absolute; right: 0; top: calc(100% + 6px);
    width: 210px; background: var(--surface);
    border-radius: var(--r-lg); box-shadow: var(--shadow-lg);
    border: 1.5px solid var(--border); padding: 6px 0; z-index: 200;
    animation: spFadeUp .18s ease;
  }
  @keyframes spFadeUp { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
  .sp-dropdown-btn {
    width: 100%; display: flex; align-items: center; gap: 10px;
    padding: 10px 16px; border: none; background: none;
    cursor: pointer; font-size: 13px; font-family: var(--font);
    color: var(--text-2); text-align: left; transition: background .1s;
  }
  .sp-dropdown-btn:hover { background: var(--surface-2); }
  .sp-dropdown-btn.active { background: var(--accent-light); color: var(--accent-text); font-weight: 700; }

  /* ══════════════ BULK ACTIONS ══════════════ */
  .sp-bulk {
    background: var(--amber-light); border: 1.5px solid var(--amber-border);
    border-radius: var(--r-xl); padding: 14px 16px;
    margin-bottom: 16px; display: flex; align-items: center;
    justify-content: space-between; gap: 12px;
    animation: spFadeUp .2s ease;
  }
  .sp-bulk-left { display: flex; align-items: center; gap: 12px; }
  .sp-bulk-icon {
    width: 34px; height: 34px; background: var(--amber-border);
    border-radius: 10px; display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; color: var(--amber-text);
  }
  .sp-bulk-count { font-size: 13px; font-weight: 800; color: var(--amber-text); }
  .sp-bulk-select-all { font-size: 11px; color: var(--amber); font-weight: 700; margin-left: 6px; cursor: pointer; background: none; border: none; font-family: var(--font); }
  .sp-bulk-select-all:hover { text-decoration: underline; }
  .sp-bulk-right { display: flex; gap: 8px; }
  .sp-bulk-delete {
    display: flex; align-items: center; gap: 6px;
    padding: 8px 14px; border-radius: var(--r-md); border: none;
    background: var(--danger); color: #fff; font-size: 12px; font-weight: 800;
    cursor: pointer; transition: background .15s; font-family: var(--font);
  }
  .sp-bulk-delete:hover { background: #A01010; }
  .sp-bulk-cancel {
    padding: 8px 14px; border-radius: var(--r-md);
    border: 1.5px solid var(--amber-border); background: var(--surface);
    font-size: 12px; font-weight: 700; color: var(--amber-text);
    cursor: pointer; transition: all .15s; font-family: var(--font);
  }
  .sp-bulk-cancel:hover { background: var(--surface-2); }

  /* ══════════════ RESULTS ROW ══════════════ */
  .sp-results-row {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 14px;
  }
  .sp-results-count { font-size: 12px; color: var(--text-3); font-weight: 600; }
  .sp-results-count strong { color: var(--text-1); font-weight: 800; }
  .sp-results-accent { color: var(--accent); font-weight: 700; }
  .sp-results-actions { display: flex; align-items: center; gap: 10px; }
  .sp-text-btn {
    font-size: 12px; font-weight: 700; color: var(--text-3);
    background: none; border: none; cursor: pointer; font-family: var(--font);
    display: flex; align-items: center; gap: 4px; transition: color .15s;
  }
  .sp-text-btn:hover { color: var(--text-1); }
  .sp-text-btn.accent { color: var(--accent); }
  .sp-text-btn.accent:hover { color: var(--accent-hover); }

  /* ══════════════ GRID / LIST CONTAINERS ══════════════ */
  .sp-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 14px; }
  @media (min-width: 540px) { .sp-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .sp-grid { grid-template-columns: repeat(3, 1fr); } }

  .sp-list { display: flex; flex-direction: column; gap: 10px; }

  /* ══════════════ LISTING CARD (shared shell) ══════════════ */
  .sp-card {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-xl); overflow: hidden; box-shadow: var(--shadow-sm);
    transition: transform .2s, box-shadow .2s, border-color .2s, opacity .3s;
    position: relative;
  }
  .sp-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }
  .sp-card.selected { border-color: var(--accent); box-shadow: var(--focus); }
  .sp-card.unavailable { opacity: .65; }
  .sp-card.deleting { opacity: 0; transform: scale(.95) translateX(-12px); }

  /* Checkbox */
  .sp-checkbox {
    position: absolute; top: 12px; left: 12px; z-index: 10;
    width: 24px; height: 24px; border-radius: 7px; border: 2px solid rgba(255,255,255,.7);
    background: rgba(255,255,255,.85); display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: all .15s; backdrop-filter: blur(4px);
    opacity: 0;
  }
  .sp-card:hover .sp-checkbox, .sp-checkbox.checked { opacity: 1; }
  .sp-checkbox.checked { background: var(--accent); border-color: var(--accent); }

  /* Image area */
  .sp-img-wrap { position: relative; overflow: hidden; background: var(--surface-2); }
  .sp-img-wrap.grid-img { aspect-ratio: 4/3; }
  .sp-img-wrap.list-img { width: 144px; flex-shrink: 0; }
  @media (min-width: 540px) { .sp-img-wrap.list-img { width: 176px; } }

  .sp-img { width: 100%; height: 100%; object-fit: cover; transition: transform .4s, opacity .4s; }
  .sp-img.loaded { opacity: 1; }
  .sp-img:not(.loaded) { opacity: 0; }
  .sp-card:hover .sp-img { transform: scale(1.05); }

  .sp-img-skeleton { position: absolute; inset: 0; background: var(--surface-3); animation: spPulse 1.6s ease infinite; }
  @keyframes spPulse { 0%,100%{opacity:1} 50%{opacity:.5} }

  /* Image badges */
  .sp-img-badges { position: absolute; top: 10px; right: 10px; display: flex; flex-direction: column; gap: 5px; }
  .sp-badge {
    font-size: 10px; font-weight: 800; padding: 3px 9px; border-radius: 20px;
    display: flex; align-items: center; gap: 4px; backdrop-filter: blur(6px);
    white-space: nowrap; box-shadow: 0 2px 6px rgba(0,0,0,.2);
  }
  .sp-badge-boost  { background: rgba(201,79,10,.92); color: #fff; }
  .sp-badge-unavail{ background: rgba(30,30,28,.85); color: rgba(255,255,255,.9); }
  .sp-price-change { position: absolute; bottom: 10px; left: 10px; }
  .sp-badge-drop   { background: rgba(13,122,62,.9); color: #fff; }
  .sp-badge-rise   { background: rgba(192,26,26,.9); color: #fff; }

  /* Hover quick actions */
  .sp-img-actions {
    position: absolute; bottom: 10px; right: 10px;
    display: flex; gap: 6px;
    opacity: 0; transform: translateY(6px); transition: all .2s;
  }
  .sp-card:hover .sp-img-actions { opacity: 1; transform: translateY(0); }
  .sp-img-action-btn {
    width: 32px; height: 32px; border-radius: 9px;
    background: rgba(255,255,255,.92); border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background .15s; box-shadow: 0 2px 8px rgba(0,0,0,.15);
    color: var(--text-2);
  }
  .sp-img-action-btn:hover { background: #fff; color: var(--text-1); }

  /* Image overlay on hover */
  .sp-img-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,.28), transparent);
    opacity: 0; transition: opacity .2s;
  }
  .sp-card:hover .sp-img-overlay { opacity: 1; }

  /* ══════════════ CARD BODY ══════════════ */
  .sp-card-body { padding: 16px; }

  .sp-card-meta-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
  .sp-cat-tag {
    font-size: 10px; font-weight: 800; text-transform: uppercase;
    letter-spacing: .06em; padding: 3px 9px; border-radius: 5px;
    background: var(--accent-light); color: var(--accent-text);
    border: 1px solid var(--accent-border);
  }
  .sp-saved-when {
    font-size: 10px; color: var(--text-4); font-weight: 600;
    display: flex; align-items: center; gap: 4px; font-family: var(--font-mono);
  }

  .sp-card-title {
    font-size: 13px; font-weight: 800; color: var(--text-1);
    line-height: 1.4; margin-bottom: 8px;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    transition: color .15s;
  }
  .sp-card:hover .sp-card-title { color: var(--accent); }
  .sp-card-title.single-line { -webkit-line-clamp: 1; }

  .sp-price-row { display: flex; align-items: baseline; gap: 5px; margin-bottom: 10px; }
  .sp-price { font-size: 18px; font-weight: 900; color: var(--text-1); letter-spacing: -.4px; }
  .sp-price-type { font-size: 11px; color: var(--text-4); font-weight: 600; }

  .sp-meta-chips { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 10px; }
  .sp-chip { font-size: 11px; color: var(--text-3); font-weight: 600; display: flex; align-items: center; gap: 4px; }

  /* Saved note */
  .sp-note {
    background: var(--amber-light); border: 1.5px solid var(--amber-border);
    border-radius: var(--r-md); padding: 9px 11px; margin-bottom: 10px;
    display: flex; align-items: flex-start; gap: 7px;
  }
  .sp-note-text { font-size: 11px; color: var(--amber-text); font-style: italic; line-height: 1.55; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }

  /* Tags */
  .sp-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 10px; }
  .sp-tag { font-size: 10px; background: var(--surface-2); color: var(--text-3); border: 1px solid var(--border); padding: 2px 8px; border-radius: var(--r-sm); font-weight: 600; }

  /* Price alert pill */
  .sp-alert-pill {
    font-size: 10px; font-weight: 700; color: var(--accent-text);
    background: var(--accent-light); border: 1px solid var(--accent-border);
    padding: 2px 8px; border-radius: 10px; display: inline-flex; align-items: center; gap: 4px;
    font-family: var(--font-mono);
  }

  /* Card footer */
  .sp-card-footer {
    display: flex; align-items: center; gap: 8px;
    padding-top: 12px; border-top: 1.5px solid var(--border); margin-top: 4px;
  }
  .sp-view-btn-card {
    flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px;
    background: linear-gradient(135deg, #1A4FD6 0%, #1033A0 100%);
    color: #fff; border: none; border-radius: var(--r-md);
    padding: 10px; font-size: 12px; font-weight: 800;
    cursor: pointer; transition: all .15s; font-family: var(--font);
    box-shadow: 0 4px 14px rgba(26,79,214,.3); text-decoration: none;
  }
  .sp-view-btn-card:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(26,79,214,.4); }
  @media (prefers-color-scheme: dark) {
    .sp-view-btn-card { background: linear-gradient(135deg, #4A7AFF 0%, #2550CC 100%); }
  }
  .sp-icon-btn {
    width: 38px; height: 38px; border-radius: var(--r-md);
    border: 1.5px solid var(--border); background: var(--surface-2);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: all .15s; color: var(--text-3);
  }
  .sp-icon-btn:hover { border-color: var(--danger-border); background: var(--danger-light); color: var(--danger); }
  .sp-icon-btn.share:hover { border-color: var(--accent-border); background: var(--accent-light); color: var(--accent); }

  /* ══════════════ LIST CARD SPECIFICS ══════════════ */
  .sp-list-card-inner { display: flex; align-items: stretch; }
  .sp-list-content {
    flex: 1; padding: 14px 16px; min-width: 0;
    display: flex; flex-direction: column; gap: 4px;
  }
  .sp-list-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
  .sp-list-border { border-right: 1.5px solid var(--border); }

  /* Kebab menu */
  .sp-kebab-btn {
    padding: 6px 8px; border-radius: var(--r-sm); border: none;
    background: transparent; cursor: pointer; color: var(--text-3);
    display: flex; align-items: center; transition: all .15s;
  }
  .sp-kebab-btn:hover { background: var(--surface-2); color: var(--text-1); }
  .sp-kebab-menu {
    position: absolute; right: 0; top: calc(100% + 4px);
    width: 170px; background: var(--surface);
    border-radius: var(--r-lg); box-shadow: var(--shadow-lg);
    border: 1.5px solid var(--border); padding: 6px 0; z-index: 200;
    animation: spFadeUp .15s ease;
  }
  .sp-kebab-item {
    width: 100%; display: flex; align-items: center; gap: 9px;
    padding: 9px 14px; border: none; background: none;
    cursor: pointer; font-size: 12px; font-weight: 600;
    color: var(--text-2); text-align: left; font-family: var(--font); transition: background .1s;
  }
  .sp-kebab-item:hover { background: var(--surface-2); }
  .sp-kebab-item.danger { color: var(--danger); }
  .sp-kebab-item.danger:hover { background: var(--danger-light); }
  .sp-kebab-divider { height: 1px; background: var(--border); margin: 4px 0; }

  /* ══════════════ LIST CARD FOOTER ══════════════ */
  .sp-list-footer { display: flex; align-items: center; gap: 7px; margin-top: auto; padding-top: 8px; }
  .sp-list-view-btn {
    display: flex; align-items: center; gap: 5px;
    background: linear-gradient(135deg, #1A4FD6 0%, #1033A0 100%);
    color: #fff; border: none; border-radius: var(--r-md);
    padding: 8px 16px; font-size: 12px; font-weight: 800;
    cursor: pointer; transition: all .15s; font-family: var(--font);
    text-decoration: none; box-shadow: 0 3px 10px rgba(26,79,214,.25);
  }
  .sp-list-view-btn:hover { transform: translateY(-1px); box-shadow: 0 5px 16px rgba(26,79,214,.35); }
  @media (prefers-color-scheme: dark) {
    .sp-list-view-btn { background: linear-gradient(135deg, #4A7AFF 0%, #2550CC 100%); }
  }
  .sp-list-icon-btn {
    width: 34px; height: 34px; border-radius: var(--r-md);
    border: 1.5px solid var(--border); background: var(--surface-2);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: all .15s; color: var(--text-3);
  }
  .sp-list-icon-btn:hover { border-color: var(--danger-border); background: var(--danger-light); color: var(--danger); }
  .sp-list-icon-btn.share:hover { border-color: var(--accent-border); background: var(--accent-light); color: var(--accent); }

  /* ══════════════ EMPTY STATE ══════════════ */
  .sp-empty {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-2xl); padding: 72px 32px;
    text-align: center; box-shadow: var(--shadow-sm);
  }
  .sp-empty-icon-wrap { position: relative; width: 96px; height: 96px; margin: 0 auto 22px; }
  .sp-empty-icon-bg { position: absolute; inset: 0; background: var(--accent-light); border-radius: 28px; transform: rotate(6deg); }
  .sp-empty-icon-card {
    position: relative; width: 96px; height: 96px;
    background: var(--surface); border: 1.5px solid var(--accent-border);
    border-radius: 24px; display: flex; align-items: center; justify-content: center;
  }
  .sp-empty-title { font-size: 20px; font-weight: 900; color: var(--text-1); margin-bottom: 8px; }
  .sp-empty-sub { font-size: 13px; color: var(--text-3); line-height: 1.7; margin-bottom: 24px; max-width: 360px; margin-left: auto; margin-right: auto; }
  .sp-empty-search-icon { position: relative; }

  .sp-empty-no-results-icon {
    width: 64px; height: 64px; background: var(--surface-2); border: 1.5px solid var(--border);
    border-radius: 20px; display: flex; align-items: center; justify-content: center;
    margin: 0 auto 16px;
  }
  .sp-empty-reset-btn {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 13px; font-weight: 800; color: var(--accent-text);
    background: var(--accent-light); border: 1.5px solid var(--accent-border);
    border-radius: var(--r-md); padding: 9px 18px; cursor: pointer;
    transition: all .15s; font-family: var(--font);
  }
  .sp-empty-reset-btn:hover { background: var(--accent-border); }

  /* ══════════════ MODALS ══════════════ */
  .sp-modal-icon {
    width: 60px; height: 60px; border-radius: 18px;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 16px;
  }
  .sp-modal-title { font-size: 19px; font-weight: 900; color: var(--text-1); margin-bottom: 6px; text-align: center; }
  .sp-modal-sub { font-size: 13px; color: var(--text-3); text-align: center; line-height: 1.6; margin-bottom: 22px; }
  .sp-modal-sub strong { color: var(--text-1); font-weight: 800; }

  .sp-modal-btns { display: flex; gap: 10px; }
  .sp-modal-cancel {
    flex: 1; padding: 13px; border: 1.5px solid var(--border);
    border-radius: var(--r-md); font-family: var(--font); font-size: 13px;
    font-weight: 800; color: var(--text-2); background: var(--surface-2);
    cursor: pointer; transition: all .15s;
  }
  .sp-modal-cancel:hover { background: var(--surface-3); border-color: var(--border-strong); }
  .sp-modal-delete {
    flex: 1; padding: 13px; border: none;
    border-radius: var(--r-md); font-family: var(--font); font-size: 13px;
    font-weight: 800; color: #fff;
    background: linear-gradient(135deg, var(--danger), #A01010);
    cursor: pointer; transition: all .15s;
    box-shadow: 0 4px 14px rgba(192,26,26,.3);
  }
  .sp-modal-delete:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(192,26,26,.4); }

  /* Share modal */
  .sp-share-preview {
    display: flex; align-items: center; gap: 12px;
    background: var(--surface-2); border: 1.5px solid var(--border);
    border-radius: var(--r-lg); padding: 12px; margin-bottom: 16px;
  }
  .sp-share-thumb { width: 56px; height: 56px; border-radius: 10px; object-fit: cover; border: 1.5px solid var(--border); flex-shrink: 0; }
  .sp-copy-row {
    display: flex; align-items: center; gap: 8px;
    background: var(--surface-2); border: 1.5px solid var(--border);
    border-radius: var(--r-md); padding: 10px 12px; margin-bottom: 12px;
  }
  .sp-copy-url { flex: 1; font-size: 11px; color: var(--text-3); font-family: var(--font-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sp-copy-btn {
    display: flex; align-items: center; gap: 5px;
    padding: 7px 14px; border-radius: var(--r-sm); border: none;
    font-size: 12px; font-weight: 800; cursor: pointer; transition: all .15s; font-family: var(--font);
  }
  .sp-copy-btn.idle { background: var(--accent); color: #fff; }
  .sp-copy-btn.copied { background: var(--success); color: #fff; }
  .sp-share-via-btn {
    width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
    padding: 13px; border: none; border-radius: var(--r-md);
    background: linear-gradient(135deg, var(--accent), var(--accent-hover));
    color: #fff; font-size: 13px; font-weight: 800;
    cursor: pointer; transition: all .15s; font-family: var(--font);
    box-shadow: 0 4px 14px rgba(26,79,214,.28);
  }
  .sp-share-via-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(26,79,214,.38); }
  @media (prefers-color-scheme: dark) {
    .sp-share-via-btn { background: linear-gradient(135deg, #4A7AFF, #2550CC); }
  }

  /* Note modal */
  .sp-note-textarea {
    width: 100%; padding: 13px 14px;
    border: 1.5px solid var(--border); border-radius: var(--r-md);
    background: var(--bg); color: var(--text-1);
    font-size: 13px; font-family: var(--font); resize: vertical; min-height: 110px;
    outline: none; transition: border-color .15s, box-shadow .15s; line-height: 1.6;
  }
  .sp-note-textarea::placeholder { color: var(--text-4); }
  .sp-note-textarea:focus { border-color: var(--amber); box-shadow: 0 0 0 3px rgba(160,92,0,.18); }
  .sp-note-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
  .sp-char-count { font-size: 11px; color: var(--text-4); font-family: var(--font-mono); }
  .sp-char-count.warn { color: var(--amber); font-weight: 700; }
  .sp-note-btns { display: flex; gap: 8px; }
  .sp-note-cancel {
    padding: 9px 16px; border: 1.5px solid var(--border); border-radius: var(--r-md);
    font-size: 12px; font-weight: 700; color: var(--text-2); background: var(--surface-2);
    cursor: pointer; transition: all .15s; font-family: var(--font);
  }
  .sp-note-cancel:hover { background: var(--surface-3); }
  .sp-note-save {
    padding: 9px 20px; border: none; border-radius: var(--r-md);
    font-size: 12px; font-weight: 800; color: #fff;
    background: linear-gradient(135deg, var(--amber), #7A4400);
    cursor: pointer; transition: all .15s; font-family: var(--font);
    box-shadow: 0 3px 10px rgba(160,92,0,.25);
  }
  .sp-note-save:hover { transform: translateY(-1px); box-shadow: 0 5px 16px rgba(160,92,0,.35); }
`;

/* ═══════════ CONSTANTS ═══════════ */
const CATEGORIES = [
  { id: "all", label: "All", getCount: (l) => l.length },
  {
    id: "services",
    label: "Services",
    getCount: (l) => l.filter((x) => x.category === "services").length,
  },
  {
    id: "real-estate",
    label: "Real Estate",
    getCount: (l) => l.filter((x) => x.category === "real-estate").length,
  },
  {
    id: "jobs",
    label: "Jobs",
    getCount: (l) => l.filter((x) => x.category === "jobs").length,
  },
  {
    id: "vehicles",
    label: "Vehicles",
    getCount: (l) => l.filter((x) => x.category === "vehicles").length,
  },
  {
    id: "buy-sell",
    label: "Buy & Sell",
    getCount: (l) => l.filter((x) => x.category === "buy-sell").length,
  },
];

const SORT_OPTIONS = [
  { id: "saved-desc", label: "Recently Saved", Icon: Clock },
  { id: "saved-asc", label: "Oldest Saved", Icon: Calendar },
  { id: "price-low", label: "Price: Low to High", Icon: TrendingUp },
  { id: "price-high", label: "Price: High to Low", Icon: TrendingDown },
  { id: "views-desc", label: "Most Viewed", Icon: Eye },
];

function timeSince(date) {
  const d = Math.floor((Date.now() - new Date(date)) / 86400000);
  if (d === 0) return "Today";
  if (d === 1) return "Yesterday";
  if (d < 7) return `${d} days ago`;
  return `${Math.floor(d / 7)} weeks ago`;
}

/* ═══════════ CARD COMPONENT ═══════════ */
function SavedListingCard({
  listing,
  viewMode,
  isSelected,
  onSelect,
  onDelete,
  onShare,
  onNote,
  isDeleting,
}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const PriceChangeBadge = () => {
    if (!listing.priceChange || listing.priceChange === 0) return null;
    const drop = listing.priceChange < 0;
    return (
      <div className="sp-price-change">
        <span
          className={`sp-badge ${drop ? "sp-badge-drop" : "sp-badge-rise"}`}
        >
          {drop ? <TrendingDown size={10} /> : <TrendingUp size={10} />}
          {listing.priceChange > 0 ? "+" : ""}
          {listing.priceChange}%
        </span>
      </div>
    );
  };

  /* ── GRID VIEW ── */
  if (viewMode === "grid") {
    return (
      <div
        className={`sp-card${isSelected ? " selected" : ""}${!listing.isAvailable ? " unavailable" : ""}${isDeleting ? " deleting" : ""}`}
      >
        {/* Checkbox */}
        <div
          className={`sp-checkbox${isSelected ? " checked" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(listing.id);
          }}
        >
          {isSelected && <Check size={12} color="#fff" strokeWidth={3} />}
        </div>

        {/* Image */}
        <div className="sp-img-wrap grid-img">
          {!imgLoaded && <div className="sp-img-skeleton" />}
          <img
            src={listing.images?.[0]}
            alt={listing.title}
            className={`sp-img${imgLoaded ? " loaded" : ""}`}
            onLoad={() => setImgLoaded(true)}
          />
          <div className="sp-img-overlay" />

          <div className="sp-img-badges">
            {listing.boosted && (
              <span className="sp-badge sp-badge-boost">
                <Zap size={9} /> Boosted
              </span>
            )}
            {!listing.isAvailable && (
              <span className="sp-badge sp-badge-unavail">Unavailable</span>
            )}
          </div>

          <PriceChangeBadge />

          <div className="sp-img-actions">
            <button
              className="sp-img-action-btn"
              onClick={(e) => {
                e.stopPropagation();
                onShare(listing);
              }}
              title="Share"
            >
              <Share2 size={13} />
            </button>
            <button
              className="sp-img-action-btn"
              onClick={(e) => {
                e.stopPropagation();
                onNote(listing);
              }}
              title="Note"
            >
              <StickyNote size={13} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="sp-card-body">
          <div className="sp-card-meta-row">
            <span className="sp-cat-tag">
              {listing.category?.replace("-", " ")}
            </span>
            <span className="sp-saved-when">
              <Bookmark size={9} style={{ color: "var(--accent)" }} />
              {timeSince(listing.savedDate)}
            </span>
          </div>

          <h3 className="sp-card-title">{listing.title}</h3>

          <div className="sp-price-row">
            <span className="sp-price">
              ₹ {listing.price?.toLocaleString()}
            </span>
            {listing.priceType && listing.priceType !== "fixed" && (
              <span className="sp-price-type">/{listing.priceType}</span>
            )}
          </div>

          <div className="sp-meta-chips">
            <span className="sp-chip">
              <MapPin size={11} style={{ color: "var(--accent)" }} />
              {listing.city}
            </span>
            <span className="sp-chip">
              <Eye size={11} style={{ color: "var(--accent)" }} />
              {listing.views}
            </span>
            {listing.sellerRating && (
              <span className="sp-chip">
                <Star size={11} style={{ fill: "#F59E0B", color: "#F59E0B" }} />
                {listing.sellerRating}
              </span>
            )}
          </div>

          {listing.priceAlert && (
            <div style={{ marginBottom: 8 }}>
              <span className="sp-alert-pill">
                <Bell size={9} /> Alert on
              </span>
            </div>
          )}

          {listing.savedNote && (
            <div className="sp-note">
              <StickyNote
                size={12}
                style={{ color: "var(--amber)", flexShrink: 0, marginTop: 1 }}
              />
              <p className="sp-note-text">"{listing.savedNote}"</p>
            </div>
          )}

          {listing.tags?.length > 0 && (
            <div className="sp-tags">
              {listing.tags.slice(0, 3).map((t, i) => (
                <span key={i} className="sp-tag">
                  {t}
                </span>
              ))}
              {listing.tags.length > 3 && (
                <span
                  style={{
                    fontSize: 10,
                    color: "var(--text-4)",
                    alignSelf: "center",
                  }}
                >
                  +{listing.tags.length - 3}
                </span>
              )}
            </div>
          )}

          <div className="sp-card-footer">
            <Link
              href={`/listing/${listing.id}`}
              style={{ flex: 1, textDecoration: "none" }}
            >
              <button className="sp-view-btn-card" style={{ width: "100%" }}>
                <Eye size={13} /> View Details
              </button>
            </Link>
            <button
              className="sp-icon-btn"
              onClick={() => onDelete(listing)}
              title="Unsave"
            >
              <Heart
                size={14}
                style={{ fill: "var(--rose)", color: "var(--rose)" }}
              />
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── LIST VIEW ── */
  return (
    <div
      className={`sp-card${isSelected ? " selected" : ""}${!listing.isAvailable ? " unavailable" : ""}${isDeleting ? " deleting" : ""}`}
    >
      <div className="sp-list-card-inner">
        {/* Thumbnail */}
        <div
          className="sp-img-wrap list-img sp-list-border"
          style={{ position: "relative" }}
        >
          <div
            className={`sp-checkbox${isSelected ? " checked" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(listing.id);
            }}
          >
            {isSelected && <Check size={10} color="#fff" strokeWidth={3} />}
          </div>
          <img
            src={listing.images?.[0]}
            alt={listing.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {!listing.isAvailable && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                className="sp-badge sp-badge-unavail"
                style={{ fontSize: 9 }}
              >
                UNAVAILABLE
              </span>
            </div>
          )}
          {listing.priceChange !== 0 && <PriceChangeBadge />}
          {listing.boosted && (
            <div style={{ position: "absolute", top: 8, right: 8 }}>
              <span className="sp-badge sp-badge-boost" style={{ fontSize: 9 }}>
                <Zap size={8} /> BOOST
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="sp-list-content">
          <div className="sp-list-top">
            <div style={{ minWidth: 0, flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 4,
                }}
              >
                <span className="sp-cat-tag">
                  {listing.category?.replace("-", " ")}
                </span>
                <span className="sp-saved-when">
                  <Bookmark size={8} style={{ color: "var(--accent)" }} />
                  {timeSince(listing.savedDate)}
                </span>
              </div>
              <h3 className="sp-card-title single-line">{listing.title}</h3>
            </div>

            {/* Kebab */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <button
                className="sp-kebab-btn"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <MoreHorizontal size={16} />
              </button>
              {menuOpen && (
                <>
                  <div
                    style={{ position: "fixed", inset: 0, zIndex: 199 }}
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="sp-kebab-menu">
                    <Link
                      href={`/listing/${listing.id}`}
                      style={{ textDecoration: "none" }}
                    >
                      <button
                        className="sp-kebab-item"
                        onClick={() => setMenuOpen(false)}
                      >
                        <ExternalLink size={12} /> View Listing
                      </button>
                    </Link>
                    <button
                      className="sp-kebab-item"
                      onClick={() => {
                        setMenuOpen(false);
                        onShare(listing);
                      }}
                    >
                      <Share2 size={12} /> Share
                    </button>
                    <button
                      className="sp-kebab-item"
                      onClick={() => {
                        setMenuOpen(false);
                        onNote(listing);
                      }}
                    >
                      <StickyNote size={12} /> Add Note
                    </button>
                    <div className="sp-kebab-divider" />
                    <button
                      className="sp-kebab-item danger"
                      onClick={() => {
                        setMenuOpen(false);
                        onDelete(listing);
                      }}
                    >
                      <X size={12} /> Unsave
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="sp-price-row">
            <span className="sp-price" style={{ fontSize: 16 }}>
              ₹ {listing.price?.toLocaleString()}
            </span>
            {listing.priceType && listing.priceType !== "fixed" && (
              <span className="sp-price-type">/{listing.priceType}</span>
            )}
          </div>

          <div className="sp-meta-chips">
            <span className="sp-chip">
              <MapPin size={11} style={{ color: "var(--accent)" }} />
              {listing.city}
            </span>
            <span className="sp-chip">
              <Eye size={11} style={{ color: "var(--accent)" }} />
              {listing.views}
            </span>
            {listing.sellerRating && (
              <span className="sp-chip">
                <Star size={11} style={{ fill: "#F59E0B", color: "#F59E0B" }} />
                {listing.sellerRating}
              </span>
            )}
            {listing.priceAlert && (
              <span className="sp-alert-pill">
                <Bell size={9} /> Alert on
              </span>
            )}
          </div>

          {listing.savedNote && (
            <div
              className="sp-note"
              style={{ display: "inline-flex", maxWidth: "100%" }}
            >
              <StickyNote
                size={10}
                style={{ color: "var(--amber)", flexShrink: 0 }}
              />
              <p className="sp-note-text" style={{ WebkitLineClamp: 1 }}>
                "{listing.savedNote}"
              </p>
            </div>
          )}

          <div className="sp-list-footer">
            <Link
              href={`/listing/${listing.id}`}
              style={{ textDecoration: "none" }}
            >
              <button className="sp-list-view-btn">
                <Eye size={12} /> View
              </button>
            </Link>
            <button
              className="sp-list-icon-btn share"
              onClick={() => onShare(listing)}
              title="Share"
            >
              <Share2 size={12} />
            </button>
            <button
              className="sp-list-icon-btn"
              onClick={() => onDelete(listing)}
              title="Unsave"
            >
              <Heart
                size={12}
                style={{ fill: "var(--rose)", color: "var(--rose)" }}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════ MAIN PAGE ═══════════ */
export default function SavedPage() {
  const {
    savedListings,
    removeSavedListing,
    updateSavedNote,
    togglePriceAlert,
  } = useSavedListings();

  const [viewMode, setViewMode] = useState("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("saved-desc");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);
  const [shareModal, setShareModal] = useState(null);
  const [noteModal, setNoteModal] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [showSortDrop, setShowSortDrop] = useState(false);
  const [copied, setCopied] = useState(false);
  const [deleteAnimation, setDeleteAnimation] = useState(null);

  const filtered = useMemo(
    () =>
      savedListings
        .filter((l) => {
          const q = searchQuery.toLowerCase();
          return (
            (l.title.toLowerCase().includes(q) ||
              l.description?.toLowerCase().includes(q)) &&
            (selectedCategory === "all" || l.category === selectedCategory)
          );
        })
        .sort((a, b) => {
          switch (sortBy) {
            case "saved-desc":
              return new Date(b.savedDate) - new Date(a.savedDate);
            case "saved-asc":
              return new Date(a.savedDate) - new Date(b.savedDate);
            case "price-low":
              return (a.price || 0) - (b.price || 0);
            case "price-high":
              return (b.price || 0) - (a.price || 0);
            case "views-desc":
              return (b.views || 0) - (a.views || 0);
            default:
              return 0;
          }
        }),
    [savedListings, searchQuery, selectedCategory, sortBy],
  );

  const stats = useMemo(
    () => ({
      priceDrops: savedListings.filter((l) => l.priceChange < 0).length,
      withAlerts: savedListings.filter((l) => l.priceAlert).length,
      unavailable: savedListings.filter((l) => !l.isAvailable).length,
    }),
    [savedListings],
  );

  const handleSelect = (id) => {
    const s = new Set(selectedItems);
    s.has(id) ? s.delete(id) : s.add(id);
    setSelectedItems(s);
    setShowBulkActions(s.size > 0);
  };
  const handleSelectAll = () => {
    if (selectedItems.size === filtered.length) {
      setSelectedItems(new Set());
      setShowBulkActions(false);
    } else {
      setSelectedItems(new Set(filtered.map((l) => l.id)));
      setShowBulkActions(true);
    }
  };
  const handleBulkDelete = () => {
    selectedItems.forEach((id) => removeSavedListing(id));
    setSelectedItems(new Set());
    setShowBulkActions(false);
    setDeleteModal(null);
  };
  const handleSingleDelete = (id) => {
    setDeleteAnimation(id);
    setTimeout(() => {
      removeSavedListing(id);
      setDeleteModal(null);
      setDeleteAnimation(null);
    }, 300);
  };
  const handleSaveNote = (id) => {
    updateSavedNote(id, noteText);
    setNoteModal(null);
    setNoteText("");
  };
  const handleCopyLink = (listing) => {
    navigator.clipboard.writeText(
      `${window.location.origin}/listing/${listing.id}`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };
  const handleShare = (listing) => {
    if (navigator.share) {
      navigator.share({
        title: listing.title,
        text: listing.description,
        url: `${window.location.origin}/listing/${listing.id}`,
      });
    } else handleCopyLink(listing);
    setShareModal(null);
  };

  const activeSortLabel =
    SORT_OPTIONS.find((o) => o.id === sortBy)?.label || "Sort";

  return (
    <>
      <style>{css}</style>
      <div
        style={{ flex: 1, minWidth: 0, overflow: "hidden", paddingBottom: 40 }}
      >
        {/* ════════════ HERO ════════════ */}
        <div className="sp-hero">
          <div className="sp-hero-grid" />
          <div className="sp-hero-glows" />
          <div className="sp-hero-inner">
            <div className="sp-hero-eyebrow">
              <Heart
                size={11}
                style={{
                  fill: "rgba(255,255,255,.7)",
                  color: "rgba(255,255,255,.7)",
                }}
              />
              Your Curated Collection
            </div>
            <div className="sp-hero-top">
              <div className="sp-hero-title-wrap">
                <div className="sp-hero-icon">
                  <Heart size={22} style={{ fill: "#fff", color: "#fff" }} />
                </div>
                <div>
                  <div className="sp-hero-title">Saved Listings</div>
                  <div className="sp-hero-sub">
                    Everything you've bookmarked, in one place
                  </div>
                </div>
              </div>
            </div>

            <div className="sp-stats-grid">
              {[
                { val: savedListings.length, lbl: "Total Saved", extra: null },
                {
                  val: stats.priceDrops,
                  lbl: "Price Drops",
                  extra:
                    stats.priceDrops > 0 ? (
                      <TrendingDown size={14} style={{ color: "#86efac" }} />
                    ) : null,
                },
                { val: stats.withAlerts, lbl: "Alerts Active", extra: null },
                { val: stats.unavailable, lbl: "Unavailable", extra: null },
              ].map(({ val, lbl, extra }) => (
                <div key={lbl} className="sp-stat-tile">
                  <div className="sp-stat-val">
                    {val}
                    {extra}
                  </div>
                  <div className="sp-stat-lbl">{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ════════════ CATEGORY PILLS ════════════ */}
        <div className="sp-pills-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`sp-pill${selectedCategory === cat.id ? " active" : ""}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
              <span className="sp-pill-count">
                {cat.getCount(savedListings)}
              </span>
            </button>
          ))}
        </div>

        {/* ════════════ TOOLBAR ════════════ */}
        <div className="sp-toolbar">
          <div className="sp-search-wrap">
            <div className="sp-search-icon">
              <Search size={15} />
            </div>
            <input
              className="sp-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your saved listings…"
            />
            {searchQuery && (
              <button
                className="sp-search-clear"
                onClick={() => setSearchQuery("")}
              >
                <X size={13} />
              </button>
            )}
          </div>

          <div className="sp-controls">
            {/* Sort */}
            <div style={{ position: "relative" }}>
              <button
                className="sp-sort-btn"
                onClick={() => setShowSortDrop(!showSortDrop)}
              >
                <Filter size={13} />{" "}
                <span
                  style={{
                    display: "none",
                    ...(typeof window !== "undefined" &&
                    window.innerWidth >= 480
                      ? { display: "inline" }
                      : {}),
                  }}
                >
                  {activeSortLabel}
                </span>
                <ChevronDown
                  size={13}
                  style={{
                    transform: showSortDrop ? "rotate(180deg)" : "none",
                    transition: "transform .2s",
                  }}
                />
              </button>
              {showSortDrop && (
                <>
                  <div
                    style={{ position: "fixed", inset: 0, zIndex: 199 }}
                    onClick={() => setShowSortDrop(false)}
                  />
                  <div className="sp-dropdown">
                    {SORT_OPTIONS.map((o) => (
                      <button
                        key={o.id}
                        className={`sp-dropdown-btn${sortBy === o.id ? " active" : ""}`}
                        onClick={() => {
                          setSortBy(o.id);
                          setShowSortDrop(false);
                        }}
                      >
                        <o.Icon size={13} /> {o.label}
                        {sortBy === o.id && (
                          <Check
                            size={12}
                            style={{
                              marginLeft: "auto",
                              color: "var(--accent)",
                            }}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* View toggle */}
            <div className="sp-view-toggle">
              <button
                className={`sp-view-btn${viewMode === "grid" ? " active" : ""}`}
                onClick={() => setViewMode("grid")}
              >
                <Grid size={14} />
              </button>
              <button
                className={`sp-view-btn${viewMode === "list" ? " active" : ""}`}
                onClick={() => setViewMode("list")}
              >
                <List size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* ════════════ BULK ACTIONS ════════════ */}
        {showBulkActions && (
          <div className="sp-bulk">
            <div className="sp-bulk-left">
              <div className="sp-bulk-icon">
                <CheckCircle2 size={16} />
              </div>
              <div>
                <span className="sp-bulk-count">
                  {selectedItems.size} selected
                </span>
                <button
                  className="sp-bulk-select-all"
                  onClick={handleSelectAll}
                >
                  {selectedItems.size === filtered.length
                    ? "Deselect all"
                    : "Select all"}
                </button>
              </div>
            </div>
            <div className="sp-bulk-right">
              <button
                className="sp-bulk-delete"
                onClick={() => setDeleteModal("bulk")}
              >
                <Trash2 size={12} /> Remove
              </button>
              <button
                className="sp-bulk-cancel"
                onClick={() => {
                  setSelectedItems(new Set());
                  setShowBulkActions(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ════════════ RESULTS ROW ════════════ */}
        <div className="sp-results-row">
          <p className="sp-results-count">
            Showing <strong>{filtered.length}</strong> listing
            {filtered.length !== 1 ? "s" : ""}
            {selectedCategory !== "all" && (
              <span className="sp-results-accent">
                {" "}
                · {CATEGORIES.find((c) => c.id === selectedCategory)?.label}
              </span>
            )}
          </p>
          <div className="sp-results-actions">
            {searchQuery && (
              <button
                className="sp-text-btn accent"
                onClick={() => setSearchQuery("")}
              >
                <RefreshCw size={11} /> Clear
              </button>
            )}
            {filtered.length > 0 && (
              <button className="sp-text-btn" onClick={handleSelectAll}>
                {selectedItems.size === filtered.length
                  ? "Deselect all"
                  : "Select all"}
              </button>
            )}
          </div>
        </div>

        {/* ════════════ LISTINGS ════════════ */}
        {filtered.length > 0 ? (
          <div className={viewMode === "grid" ? "sp-grid" : "sp-list"}>
            {filtered.map((listing) => (
              <SavedListingCard
                key={listing.id}
                listing={listing}
                viewMode={viewMode}
                isSelected={selectedItems.has(listing.id)}
                isDeleting={deleteAnimation === listing.id}
                onSelect={handleSelect}
                onDelete={(l) => setDeleteModal(l)}
                onShare={(l) => setShareModal(l)}
                onNote={(l) => {
                  setNoteModal(l);
                  setNoteText(l.savedNote || "");
                }}
              />
            ))}
          </div>
        ) : (
          <div className="sp-empty">
            {searchQuery || selectedCategory !== "all" ? (
              <>
                <div className="sp-empty-no-results-icon">
                  <Search size={26} style={{ color: "var(--border-strong)" }} />
                </div>
                <h3 className="sp-empty-title">No results found</h3>
                <p className="sp-empty-sub">
                  Try different keywords or change the category filter
                </p>
                <button
                  className="sp-empty-reset-btn"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                >
                  <RefreshCw size={13} /> Reset filters
                </button>
              </>
            ) : (
              <>
                <div className="sp-empty-icon-wrap">
                  <div className="sp-empty-icon-bg" />
                  <div className="sp-empty-icon-card">
                    <Heart
                      size={42}
                      style={{ color: "var(--rose)" }}
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <h3 className="sp-empty-title">No saved listings yet</h3>
                <p className="sp-empty-sub">
                  Browse listings and tap the{" "}
                  <Heart
                    size={12}
                    style={{
                      display: "inline",
                      color: "var(--rose)",
                      fill: "var(--rose)",
                    }}
                  />{" "}
                  icon to save your favourites. They'll appear here for easy
                  access.
                </p>
                <Link href="/services/all">
                  <Button
                    variant="primary"
                    size="lg"
                    icon={<Search size={16} />}
                  >
                    Browse Listings
                  </Button>
                </Link>
              </>
            )}
          </div>
        )}

        {/* ════════════ DELETE MODAL ════════════ */}
        <Modal
          isOpen={!!deleteModal}
          onClose={() => setDeleteModal(null)}
          title=""
        >
          {deleteModal === "bulk" ? (
            <div style={{ textAlign: "center" }}>
              <div
                className="sp-modal-icon"
                style={{
                  background: "var(--danger-light)",
                  border: "1.5px solid var(--danger-border)",
                }}
              >
                <Trash2 size={26} style={{ color: "var(--danger)" }} />
              </div>
              <div className="sp-modal-title">
                Remove {selectedItems.size} listing
                {selectedItems.size > 1 ? "s" : ""}?
              </div>
              <div className="sp-modal-sub">
                These listings will be removed from your saved collection. You
                can always save them again later.
              </div>
              <div className="sp-modal-btns">
                <button
                  className="sp-modal-cancel"
                  onClick={() => setDeleteModal(null)}
                >
                  Keep Them
                </button>
                <button className="sp-modal-delete" onClick={handleBulkDelete}>
                  Remove All
                </button>
              </div>
            </div>
          ) : deleteModal ? (
            <div style={{ textAlign: "center" }}>
              <div
                className="sp-modal-icon"
                style={{
                  background: "var(--rose-light)",
                  border: "1.5px solid var(--rose-border)",
                }}
              >
                <Heart
                  size={26}
                  style={{ color: "var(--rose)" }}
                  strokeWidth={1.5}
                />
              </div>
              <div className="sp-modal-title">Unsave Listing?</div>
              <div className="sp-modal-sub">
                Remove "<strong>{deleteModal?.title}</strong>" from saved?
                <br />
                You can always save it again from the listing page.
              </div>
              <div className="sp-modal-btns">
                <button
                  className="sp-modal-cancel"
                  onClick={() => setDeleteModal(null)}
                >
                  Keep
                </button>
                <button
                  className="sp-modal-delete"
                  onClick={() => handleSingleDelete(deleteModal.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ) : null}
        </Modal>

        {/* ════════════ SHARE MODAL ════════════ */}
        <Modal
          isOpen={!!shareModal}
          onClose={() => setShareModal(null)}
          title=""
        >
          {shareModal && (
            <div>
              <div
                className="sp-modal-icon"
                style={{
                  background: "var(--accent-light)",
                  border: "1.5px solid var(--accent-border)",
                }}
              >
                <Share2 size={26} style={{ color: "var(--accent)" }} />
              </div>
              <div className="sp-modal-title">Share Listing</div>
              <p
                style={{
                  fontSize: 12,
                  color: "var(--text-4)",
                  textAlign: "center",
                  marginBottom: 16,
                  fontWeight: 600,
                }}
              >
                Share "{shareModal.title}"
              </p>

              <div className="sp-share-preview">
                <img
                  className="sp-share-thumb"
                  src={shareModal.images?.[0]}
                  alt=""
                />
                <div style={{ minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      color: "var(--text-1)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      marginBottom: 3,
                    }}
                  >
                    {shareModal.title}
                  </p>
                  <p
                    style={{
                      fontSize: 15,
                      fontWeight: 900,
                      color: "var(--text-1)",
                    }}
                  >
                    ₹ {shareModal.price?.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="sp-copy-row">
                <span className="sp-copy-url">
                  {typeof window !== "undefined"
                    ? `${window.location.origin}/listing/${shareModal.id}`
                    : ""}
                </span>
                <button
                  className={`sp-copy-btn${copied ? " copied" : " idle"}`}
                  onClick={() => handleCopyLink(shareModal)}
                >
                  {copied ? (
                    <>
                      <Check size={12} /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={12} /> Copy
                    </>
                  )}
                </button>
              </div>

              <button
                className="sp-share-via-btn"
                onClick={() => handleShare(shareModal)}
              >
                <Share2 size={15} /> Share via…
              </button>
            </div>
          )}
        </Modal>

        {/* ════════════ NOTE MODAL ════════════ */}
        <Modal isOpen={!!noteModal} onClose={() => setNoteModal(null)} title="">
          {noteModal && (
            <div>
              <div
                className="sp-modal-icon"
                style={{
                  background: "var(--amber-light)",
                  border: "1.5px solid var(--amber-border)",
                }}
              >
                <StickyNote size={26} style={{ color: "var(--amber)" }} />
              </div>
              <div className="sp-modal-title">
                {noteModal.savedNote ? "Edit Note" : "Add Note"}
              </div>
              <p
                style={{
                  fontSize: 12,
                  color: "var(--text-4)",
                  textAlign: "center",
                  marginBottom: 16,
                  fontWeight: 600,
                }}
              >
                Personal note for "{noteModal.title}"
              </p>

              <textarea
                className="sp-note-textarea"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Why did you save this? Any reminders?"
                maxLength={200}
                autoFocus
              />

              <div className="sp-note-footer">
                <span
                  className={`sp-char-count${noteText.length > 180 ? " warn" : ""}`}
                >
                  {noteText.length}/200
                </span>
                <div className="sp-note-btns">
                  <button
                    className="sp-note-cancel"
                    onClick={() => setNoteModal(null)}
                  >
                    Cancel
                  </button>
                  <button
                    className="sp-note-save"
                    onClick={() => handleSaveNote(noteModal.id)}
                  >
                    Save Note
                  </button>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </>
  );
}
