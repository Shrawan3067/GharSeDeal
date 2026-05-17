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
} from "lucide-react";
import Button from "../../components/Button";

const PERKS = [
  "Post listings for free",
  "Reach buyers across India",
  "Get verified seller badge",
  "Manage all from dashboard",
];

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", phone: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [agreed, setAgreed] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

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
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    if (typeof window !== "undefined")
      localStorage.setItem("gharsedeal_token", "mock_token");
    window.location.href = "/dashboard";
  };

  return (
    <div className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left: perks */}
        <div className="hidden lg:block">
          <h2 className="text-3xl font-black text-primary mb-2">
            Start Selling &<br />
            <span className="text-blue-600">Finding Services</span>
          </h2>
          <p className="text-muted text-sm mb-8 leading-relaxed">
            Join 50,000+ users who trust GharSeDeal to connect with buyers, find
            service providers, and grow their business in India.
          </p>

          <div className="space-y-3 mb-8">
            {PERKS.map((perk) => (
              <div key={perk} className="flex items-center gap-3">
                <div className="w-7 h-7 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check size={14} className="text-success" />
                </div>
                <span className="text-sm font-medium text-secondary">
                  {perk}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl p-5">
            <p className="text-sm font-bold mb-1">
              🎉 Free to join, free to list!
            </p>
            <p className="text-xs text-white/70">
              No hidden fees. Post your first listing today and reach thousands
              of buyers.
            </p>
          </div>
        </div>

        {/* Right: form */}
        <div className="bg-white rounded-3xl shadow-card-hover border border-border/50 p-8 animate-fade-in">
          <div className="text-center mb-7 lg:hidden">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-blue-600 font-black text-xl">S</span>
            </div>
            <h1 className="text-xl font-black text-primary">Create Account</h1>
          </div>
          <h2 className="text-xl font-black text-primary mb-1 hidden lg:block">
            Create your account
          </h2>
          <p className="text-sm text-muted mb-6 hidden lg:block">
            It's free and takes less than a minute
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                Full Name *
              </label>
              <div className="relative">
                <User
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Your full name"
                  className="w-full pl-10 pr-4 py-3 border-2 border-border rounded-xl text-sm focus:border-blue-600 transition-colors outline-none bg-background"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                Phone Number *
              </label>
              <div className="flex gap-2">
                {/* Country Code Selector */}
                <div className="flex items-center gap-2 px-3 py-3 border-2 border-border rounded-xl bg-background">
                  <span className="text-sm">🇮🇳</span>
                  <span className="text-sm font-semibold text-primary">
                    +91
                  </span>
                </div>
                {/* Phone Input */}
                <div className="relative flex-1">
                  <Phone
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="9876543210"
                    className="w-full pl-10 pr-4 py-3 border-2 border-border rounded-xl text-sm focus:border-blue-600 transition-colors outline-none bg-background"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                Password *
              </label>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type={showPass ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  placeholder="Min. 8 characters"
                  className="w-full pl-10 pr-11 py-3 border-2 border-border rounded-xl text-sm focus:border-blue-600 transition-colors outline-none bg-background"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {form.password && (
                <div className="flex gap-1 mt-1.5">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        form.password.length > i * 2
                          ? form.password.length >= 8
                            ? "bg-success"
                            : "bg-amber-400"
                          : "bg-gray-100"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Terms */}
            <label className="flex items-start gap-3 cursor-pointer">
              <div
                onClick={() => setAgreed(!agreed)}
                className={`w-5 h-5 flex-shrink-0 mt-0.5 rounded border-2 flex items-center justify-center transition-all ${
                  agreed
                    ? "bg-primary border-primary"
                    : "border-border hover:border-primary"
                }`}
              >
                {agreed && <Check size={12} className="text-white" />}
              </div>
              <span className="text-xs text-muted leading-relaxed">
                I agree to GharSeDeal's{" "}
                <Link href="/terms" className="text-blue-600 font-semibold">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-blue-600 font-semibold">
                  Privacy Policy
                </Link>
              </span>
            </label>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-danger">
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              fullWidth
              size="lg"
              loading={loading}
              icon={<ArrowRight size={16} />}
            >
              Create Free Account
            </Button>
          </form>

          <p className="text-center text-sm text-muted mt-5">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-blue-600 font-bold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
