"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Lock,
  User,
  Phone,
  ArrowRight,
  Check,
  Zap,
  Shield,
  TrendingUp,
  Star,
} from "lucide-react";
import Button from "../../components/Button";
import { useAuthContext } from "../../context/AuthContext";

/* Shared CSS — same token system as LoginPage, BoostPage, Dashboard, etc. */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');

  :root {
    --bg:            #ffffffff;
    --surface:       #FAFAF8;
    --surface-2:     #F2F1EB;
    --surface-3:     #E8E7E0;
    --border:        #D4D3CC;
    --border-strong: #ADACA5;
    --text-1:        #0E0E0C;
    --text-2:        #2A2A27;
    --text-3:        #5A5A55;
    --text-4:        #8A8A84;
    --accent:        #1A4FD6;
    --accent-hover:  #1540B8;
    --accent-light:  #EBF0FF;
    --accent-border: #A8BFFF;
    --accent-text:   #0A2E8A;
    --success:       #0D7A3E;
    --success-light: #E8F9EF;
    --success-border:#7BCFA2;
    --danger:        #C01A1A;
    --danger-light:  #FFF0F0;
    --danger-border: #F5A8A8;
    --warning:       #A05C00;
    --warning-light: #FFF7E6;
    --warning-border:#F5C97A;
    --shadow-sm: 0 1px 4px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.05);
    --shadow-md: 0 4px 16px rgba(0,0,0,.10), 0 2px 4px rgba(0,0,0,.06);
    --shadow-lg: 0 12px 40px rgba(0,0,0,.13), 0 4px 8px rgba(0,0,0,.06);
    --shadow-xl: 0 24px 64px rgba(0,0,0,.15), 0 8px 16px rgba(0,0,0,.08);
    --r-sm: 6px; --r-md: 10px; --r-lg: 14px; --r-xl: 18px; --r-2xl: 24px;
    --font:      'Outfit', system-ui, sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
    --focus: 0 0 0 3px rgba(26,79,214,.22);
    --focus-err: 0 0 0 3px rgba(192,26,26,.18);
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --bg:            #101010;
      --surface:       #1A1A18;
      --surface-2:     #222220;
      --surface-3:     #2C2C2A;
      --border:        #333330;
      --border-strong: #4A4A46;
      --text-1:        #F5F5F2;
      --text-2:        #DDDDD8;
      --text-3:        #A0A09A;
      --text-4:        #6A6A64;
      --accent:        #4A7AFF;
      --accent-hover:  #5F8DFF;
      --accent-light:  #0D1A3A;
      --accent-border: #1E3A7A;
      --accent-text:   #AABFFF;
      --success:       #2CC76A;
      --success-light: #041A0C;
      --success-border:#0A5A28;
      --danger:        #FF5A5A;
      --danger-light:  #1A0404;
      --danger-border: #7A1A1A;
      --warning:       #F5AA30;
      --warning-light: #1A1000;
      --warning-border:#6A4000;
      --shadow-sm: 0 1px 4px rgba(0,0,0,.5);
      --shadow-md: 0 4px 16px rgba(0,0,0,.55);
      --shadow-lg: 0 12px 40px rgba(0,0,0,.6);
      --shadow-xl: 0 24px 64px rgba(0,0,0,.7);
    }
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: var(--font); background: var(--bg); color: var(--text-1); -webkit-font-smoothing: antialiased; }

  .auth-page {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    padding: 32px 20px; background: var(--bg); position: relative;
  }
  .auth-page::before {
    content: ''; position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image:
      radial-gradient(circle at 15% 25%, rgba(26,79,214,.05) 0%, transparent 50%),
      radial-gradient(circle at 85% 75%, rgba(94,43,172,.04) 0%, transparent 50%);
  }

  .auth-inner { position: relative; z-index: 1; width: 100%; max-width: 460px; animation: authIn .35s cubic-bezier(.34,1.56,.64,1); }
  .auth-inner.wide { max-width: 900px; }
  @keyframes authIn { from { opacity:0; transform:translateY(16px) scale(.97); } to { opacity:1; transform:translateY(0) scale(1); } }

  /* Card */
  .auth-card {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: var(--r-2xl); padding: 36px 32px; box-shadow: var(--shadow-xl);
  }
  @media (max-width: 480px) { .auth-card { padding: 28px 22px; } }

  /* Logo */
  .auth-logo-wrap { text-align: center; margin-bottom: 26px; }
  .auth-logo {
    width: 58px; height: 58px; background: linear-gradient(135deg, #1A4FD6, #5E2BAC);
    border-radius: 18px; display: flex; align-items: center; justify-content: center;
    margin: 0 auto 14px; box-shadow: 0 8px 24px rgba(26,79,214,.32);
    position: relative; overflow: hidden;
  }
  .auth-logo::after { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,.15),transparent); }
  .auth-logo-letter { font-size: 26px; font-weight: 900; color: #fff; position: relative; z-index: 1; }
  .auth-title { font-size: 22px; font-weight: 900; color: var(--text-1); letter-spacing: -.4px; margin-bottom: 4px; }
  .auth-subtitle { font-size: 13px; color: var(--text-3); font-weight: 500; }

  /* Hidden logo shown on mobile */
  .auth-mobile-header { display: block; }
  @media (min-width: 720px) { .auth-mobile-header { display: none; } }

  /* Form */
  .auth-label { display: block; font-size: 10px; font-weight: 800; color: var(--text-3); letter-spacing: .07em; text-transform: uppercase; margin-bottom: 5px; }
  .auth-field-group { margin-bottom: 16px; }
  .auth-label-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 5px; }

  .auth-input-wrap { position: relative; }
  .auth-input-icon { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: var(--text-4); pointer-events: none; }

  .auth-input {
    width: 100%; padding: 11px 14px 11px 40px;
    border: 1.5px solid var(--border); border-radius: var(--r-md);
    background: var(--bg); color: var(--text-1);
    font-size: 14px; font-family: var(--font); outline: none;
    transition: border-color .15s, box-shadow .15s;
  }
  .auth-input::placeholder { color: var(--text-4); }
  .auth-input:focus { border-color: var(--accent); box-shadow: var(--focus); }
  .auth-input.error { border-color: var(--danger); box-shadow: var(--focus-err); }
  .auth-input.pr { padding-right: 44px; }
  @media (prefers-color-scheme: dark) { .auth-input { background: var(--surface-2); } }

  .auth-eye-btn { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); border: none; background: none; cursor: pointer; color: var(--text-4); display: flex; padding: 2px; transition: color .15s; }
  .auth-eye-btn:hover { color: var(--text-1); }

  .auth-phone-row { display: flex; gap: 8px; }
  .auth-country-code { display: flex; align-items: center; gap: 7px; padding: 11px 13px; border: 1.5px solid var(--border); border-radius: var(--r-md); background: var(--surface-2); flex-shrink: 0; font-size: 13px; font-weight: 700; color: var(--text-2); }

  /* Strength bars */
  .strength-wrap { margin-top: 7px; }
  .strength-bars { display: flex; gap: 4px; }
  .strength-bar { height: 3px; flex: 1; border-radius: 2px; background: var(--surface-3); transition: background .22s; }
  .strength-bar.weak   { background: var(--danger); }
  .strength-bar.medium { background: var(--warning); }
  .strength-bar.strong { background: var(--success); }
  .strength-label { font-size: 10px; font-weight: 700; margin-top: 4px; font-family: var(--font-mono); }
  .strength-label.weak   { color: var(--danger); }
  .strength-label.medium { color: var(--warning); }
  .strength-label.strong { color: var(--success); }

  /* Checkbox */
  .auth-checkbox-wrap { display: flex; align-items: flex-start; gap: 10px; cursor: pointer; }
  .auth-checkbox-box {
    width: 20px; height: 20px; flex-shrink: 0; margin-top: 1px;
    border-radius: var(--r-sm); border: 1.5px solid var(--border-strong);
    background: var(--surface); display: flex; align-items: center; justify-content: center;
    transition: all .15s;
  }
  .auth-checkbox-box.checked { background: var(--accent); border-color: var(--accent); }
  .auth-checkbox-text { font-size: 12px; color: var(--text-3); line-height: 1.65; font-weight: 500; }
  .auth-checkbox-text a { color: var(--accent); font-weight: 700; text-decoration: none; }
  .auth-checkbox-text a:hover { text-decoration: underline; }

  /* Error banner */
  .auth-error-banner { background: var(--danger-light); border: 1.5px solid var(--danger-border); border-radius: var(--r-md); padding: 11px 14px; font-size: 13px; color: var(--danger); font-weight: 600; margin-bottom: 16px; line-height: 1.5; }

  /* Submit */
  .auth-submit {
    width: 100%; padding: 14px;
    background: linear-gradient(135deg, var(--accent), var(--accent-hover));
    color: #fff; border: none; border-radius: var(--r-md);
    font-family: var(--font); font-size: 15px; font-weight: 800;
    cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
    transition: all .17s; box-shadow: 0 4px 18px rgba(26,79,214,.3); margin-top: 20px;
  }
  .auth-submit:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 7px 26px rgba(26,79,214,.4); }
  .auth-submit:disabled { background: var(--surface-3); color: var(--text-4); box-shadow: none; cursor: not-allowed; }
  @media (prefers-color-scheme: dark) { .auth-submit { background: linear-gradient(135deg, #4A7AFF, #2550CC); } }
  .auth-spinner { width: 18px; height: 18px; border: 2.5px solid rgba(255,255,255,.25); border-top-color: #fff; border-radius: 50%; animation: spin .65s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* Footer link */
  .auth-footer-link { text-align: center; font-size: 13px; color: var(--text-3); margin-top: 20px; font-weight: 500; }
  .auth-footer-link a { color: var(--accent); font-weight: 800; text-decoration: none; }
  .auth-footer-link a:hover { text-decoration: underline; }

  /* ══ SIGNUP TWO-COL LAYOUT ══ */
  .signup-grid { display: grid; grid-template-columns: 1fr; gap: 0; align-items: stretch; }
  @media (min-width: 720px) { .signup-grid { grid-template-columns: 5fr 6fr; gap: 40px; } }

  .signup-perks { display: none; }
  @media (min-width: 720px) { .signup-perks { display: flex; flex-direction: column; justify-content: center; } }

  .perks-title { font-size: 30px; font-weight: 900; color: var(--text-1); line-height: 1.15; letter-spacing: -.5px; margin-bottom: 10px; }
  .perks-title-accent { color: var(--accent); }
  .perks-sub { font-size: 14px; color: var(--text-3); line-height: 1.72; margin-bottom: 24px; font-weight: 500; }

  /* Stats strip */
  .perks-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 24px; }
  .perks-stat { background: var(--surface); border: 1.5px solid var(--border); border-radius: var(--r-lg); padding: 14px 10px; text-align: center; box-shadow: var(--shadow-sm); }
  .perks-stat-val { font-size: 20px; font-weight: 900; color: var(--text-1); letter-spacing: -.3px; }
  .perks-stat-lbl { font-size: 9px; color: var(--text-4); font-weight: 700; margin-top: 3px; text-transform: uppercase; letter-spacing: .05em; }

  .perk-row { display: flex; align-items: center; gap: 12px; margin-bottom: 13px; }
  .perk-icon { width: 32px; height: 32px; border-radius: 10px; background: var(--success-light); border: 1.5px solid var(--success-border); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .perk-text { font-size: 13px; font-weight: 700; color: var(--text-2); }

  /* Promo tile with grid texture */
  .promo-tile {
    background: #0A1F5C; border-radius: var(--r-xl); padding: 22px 20px;
    position: relative; overflow: hidden; margin-top: 22px; box-shadow: var(--shadow-lg);
  }
  @media (prefers-color-scheme: dark) { .promo-tile { background: #060F2E; } }
  .promo-tile::before {
    content: ''; position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px);
    background-size: 32px 32px;
  }
  .promo-tile::after {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(circle at 80% 20%, rgba(74,122,255,.22), transparent 55%);
  }
  .promo-tile-inner { position: relative; z-index: 1; }
  .promo-badge {
    display: inline-flex; align-items: center; gap: 5px;
    background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.2);
    border-radius: 20px; padding: 4px 12px; margin-bottom: 10px;
    font-size: 11px; font-weight: 700; color: rgba(255,255,255,.9);
  }
  .promo-title { font-size: 14px; font-weight: 800; color: #fff; margin-bottom: 5px; }
  .promo-sub { font-size: 12px; color: rgba(255,255,255,.6); line-height: 1.65; font-weight: 500; }

  /* Divider inside card */
  .auth-divider { height: 1.5px; background: var(--border); margin: 18px 0; }
`;

const PERKS = [
  { Icon: Zap, text: "Post listings for free" },
  { Icon: TrendingUp, text: "Reach buyers across India" },
  { Icon: Shield, text: "Get verified seller badge" },
  { Icon: Star, text: "Manage all from dashboard" },
];

function getStrength(pw) {
  if (!pw) return 0;
  if (pw.length < 4) return 1;
  if (pw.length < 8) return 2;
  return 4;
}

export default function SignupPage() {
  const { signup } = useAuthContext();
  const [form, setForm] = useState({ name: "", phone: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [agreed, setAgreed] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const strength = getStrength(form.password);
  const strengthLabel =
    strength === 0
      ? ""
      : strength === 1
        ? "Too short"
        : strength === 2
          ? "Weak"
          : "Strong";
  const strengthCls =
    strength === 0
      ? ""
      : strength <= 2
        ? strength === 1
          ? "weak"
          : "medium"
        : "strong";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) {
      setError("Please accept the Terms of Service to continue.");
      return;
    }
    if (!form.name || !form.phone || !form.password) {
      setError("Please fill all required fields.");
      return;
    }
    setError("");
    setLoading(true);
    const phone = form.phone.startsWith("+") ? form.phone : `+91${form.phone}`;
    const result = await signup({
      name: form.name,
      phone,
      password: form.password,
    });
    setLoading(false);
    if (result.success) window.location.href = "/dashboard";
    else
      setError(
        result.error || "Something went wrong. Please check your details.",
      );
  };

  return (
    <>
      <style>{css}</style>
      <div className="auth-page">
        <div className="auth-inner wide">
          <div className="signup-grid">
            {/* ════ LEFT PERKS PANEL ════ */}
            <div className="signup-perks">
              <div>
                <h2 className="perks-title">
                  Start Selling &amp;
                  <br />
                  <span className="perks-title-accent">Finding Services</span>
                </h2>
                <p className="perks-sub">
                  Join 50,000+ users who trust GharSeDeal to connect with
                  buyers, find service providers, and grow their business across
                  India.
                </p>

                {/* Stats */}
                <div className="perks-stats">
                  {[
                    ["50K+", "Users"],
                    ["28+", "Cities"],
                    ["200K+", "Impressions"],
                  ].map(([v, l]) => (
                    <div key={l} className="perks-stat">
                      <div className="perks-stat-val">{v}</div>
                      <div className="perks-stat-lbl">{l}</div>
                    </div>
                  ))}
                </div>

                {/* Perk rows */}
                {PERKS.map(({ Icon, text }) => (
                  <div key={text} className="perk-row">
                    <div className="perk-icon">
                      <Icon size={15} style={{ color: "var(--success)" }} />
                    </div>
                    <span className="perk-text">{text}</span>
                  </div>
                ))}

                {/* Promo tile */}
                <div className="promo-tile">
                  <div className="promo-tile-inner">
                    <div className="promo-badge">
                      <Zap size={10} /> Free to join
                    </div>
                    <div className="promo-title">
                      Free to join, free to list!
                    </div>
                    <div className="promo-sub">
                      No hidden fees. Post your first listing today and reach
                      thousands of active buyers.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ════ RIGHT FORM CARD ════ */}
            <div className="auth-card">
              {/* Mobile-only logo */}
              <div className="auth-mobile-header">
                <div className="auth-logo-wrap">
                  <div className="auth-logo">
                    <span className="auth-logo-letter">G</span>
                  </div>
                  <h1 className="auth-title">Create Account</h1>
                  <p className="auth-subtitle">
                    Free to join. Takes under a minute.
                  </p>
                </div>
              </div>

              {/* Desktop heading inside card */}
              <div style={{ display: "none" }} className="signup-desktop-hdr">
                <h2
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    color: "var(--text-1)",
                    letterSpacing: "-.4px",
                    marginBottom: 5,
                  }}
                >
                  Create your account
                </h2>
                <p
                  style={{
                    fontSize: 13,
                    color: "var(--text-3)",
                    fontWeight: 500,
                    marginBottom: 22,
                  }}
                >
                  It's free and takes less than a minute
                </p>
              </div>
              {/* Show desktop hdr on large screens via a small inline override */}
              <style>{`@media(min-width:720px){.signup-desktop-hdr{display:block!important}}`}</style>

              <form onSubmit={handleSubmit}>
                {/* Name */}
                <div className="auth-field-group">
                  <label className="auth-label">Full Name *</label>
                  <div className="auth-input-wrap">
                    <div className="auth-input-icon">
                      <User size={15} />
                    </div>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Your full name"
                      className="auth-input"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="auth-field-group">
                  <label className="auth-label">Phone Number *</label>
                  <div className="auth-phone-row">
                    <div className="auth-country-code">🇮🇳 +91</div>
                    <div className="auth-input-wrap" style={{ flex: 1 }}>
                      <div className="auth-input-icon">
                        <Phone size={15} />
                      </div>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="9876543210"
                        className="auth-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Password */}
                <div className="auth-field-group">
                  <label className="auth-label">Password *</label>
                  <div className="auth-input-wrap">
                    <div className="auth-input-icon">
                      <Lock size={15} />
                    </div>
                    <input
                      type={showPass ? "text" : "password"}
                      value={form.password}
                      onChange={(e) => update("password", e.target.value)}
                      placeholder="Min. 8 characters"
                      className="auth-input pr"
                    />
                    <button
                      type="button"
                      className="auth-eye-btn"
                      onClick={() => setShowPass(!showPass)}
                    >
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {form.password && (
                    <div className="strength-wrap">
                      <div className="strength-bars">
                        {[0, 1, 2, 3].map((i) => {
                          const active = strength > 0 && i < strength;
                          const cls = active ? strengthCls : "";
                          return (
                            <div
                              key={i}
                              className={`strength-bar${active ? " " + cls : ""}`}
                            />
                          );
                        })}
                      </div>
                      {strengthLabel && (
                        <div className={`strength-label ${strengthCls}`}>
                          {strengthLabel}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Terms */}
                <div className="auth-field-group">
                  <div
                    className="auth-checkbox-wrap"
                    onClick={() => setAgreed(!agreed)}
                  >
                    <div
                      className={`auth-checkbox-box${agreed ? " checked" : ""}`}
                    >
                      {agreed && (
                        <Check size={11} color="#fff" strokeWidth={3} />
                      )}
                    </div>
                    <span className="auth-checkbox-text">
                      I agree to GharSeDeal's{" "}
                      <Link href="/terms" onClick={(e) => e.stopPropagation()}>
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Privacy Policy
                      </Link>
                    </span>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="auth-error-banner" role="alert">
                    ⚠ {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className="auth-submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="auth-spinner" /> Creating account…
                    </>
                  ) : (
                    <>
                      Create Free Account <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>

              <p className="auth-footer-link">
                Already have an account? <Link href="/login">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
