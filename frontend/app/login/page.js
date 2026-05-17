"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Lock, ArrowRight, Phone } from "lucide-react";
import Button from "../../components/Button";
import { isValidIndianPhone, minLength } from "../../lib/utils/validation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ phone: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const update = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    // Clear field error on change
    setFieldErrors((prev) => ({ ...prev, [k]: "" }));
  };

  const validate = () => {
    const errors = {};
    if (!form.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!isValidIndianPhone(form.phone)) {
      errors.phone = "Enter a valid Indian phone number (98XXXXXXXX)";
    }
    if (!form.password.trim()) {
      errors.password = "Password is required";
    } else if (!minLength(form.password, 4)) {
      errors.password = "Password must be at least 4 characters";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validate()) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    // Mock: accept any credentials
    if (form.phone && form.password) {
      if (typeof window !== "undefined")
        localStorage.setItem("gharsedeal_token", "mock_token");
      router.push("/dashboard");
    } else {
      setError("Please enter your phone number and password.");
    }
  };

  return (
    <div className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-card-hover border border-border/50 p-8 animate-fade-in">
          {/* Logo */}
          <div className="text-center mb-7">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <span className="text-blue-600 font-black text-2xl">G</span>
            </div>
            <h1 className="text-2xl font-black text-primary">Welcome back</h1>
            <p className="text-sm text-muted mt-1">
              Login to your GharSeDeal account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="login-phone"
                className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5"
              >
                Phone Number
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
                    id="login-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="9876543210"
                    autoComplete="tel"
                    aria-invalid={!!fieldErrors.phone}
                    aria-describedby={
                      fieldErrors.phone ? "phone-error" : undefined
                    }
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl text-sm focus:border-blue-600 transition-colors outline-none bg-background ${
                      fieldErrors.phone ? "border-red-400" : "border-border"
                    }`}
                  />
                </div>
              </div>
              {fieldErrors.phone && (
                <p
                  id="phone-error"
                  className="text-xs text-red-500 mt-1.5"
                  role="alert"
                >
                  {fieldErrors.phone}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="text-xs font-bold text-muted uppercase tracking-wide"
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-blue-600 font-semibold hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="login-password"
                  type={showPass ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  placeholder="Your password"
                  autoComplete="current-password"
                  aria-invalid={!!fieldErrors.password}
                  aria-describedby={
                    fieldErrors.password ? "password-error" : undefined
                  }
                  className={`w-full pl-10 pr-11 py-3 border-2 rounded-xl text-sm focus:border-blue-600 transition-colors outline-none bg-background ${
                    fieldErrors.password ? "border-red-400" : "border-border"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-secondary transition-colors"
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {fieldErrors.password && (
                <p
                  id="password-error"
                  className="text-xs text-red-500 mt-1.5"
                  role="alert"
                >
                  {fieldErrors.password}
                </p>
              )}
            </div>

            {error && (
              <div
                className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-danger"
                role="alert"
              >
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
              Login
            </Button>
          </form>

          {/* Sign up link */}
          <p className="text-center text-sm text-muted mt-6">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-blue-600 font-bold hover:underline"
            >
              Sign up free
            </Link>
          </p>
        </div>

        {/* Demo hint */}
        <div className="mt-4 text-center text-xs text-muted bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
          💡 Demo: Enter any phone number + password to login
        </div>
      </div>
    </div>
  );
}
