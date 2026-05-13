'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Phone, CheckCircle, Mail } from 'lucide-react';
import Button from '../../components/Button';

export default function ForgotPasswordPage() {
  const [form, setForm] = useState({ phone: '', otp: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(1); // 1: enter phone, 2: verification, 3: success
  const inputRefs = useRef([]);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  // Handle OTP input
  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    
    // Only allow numbers
    if (!/^\d*$/.test(value)) return;
    
    // Update the OTP string
    const newOtp = form.otp.split('');
    newOtp[index] = value;
    const updatedOtp = newOtp.join('');
    setForm(prev => ({ ...prev, otp: updatedOtp }));
    
    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle key press for navigation
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !form.otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle paste for OTP
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pastedData) {
      setForm(prev => ({ ...prev, otp: pastedData }));
      // Focus the last filled input
      const lastIndex = Math.min(pastedData.length - 1, 5);
      inputRefs.current[lastIndex]?.focus();
    }
  };

  // Focus first input when step changes to 2
  useEffect(() => {
    if (step === 2) {
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    }
  }, [step]);

  // Update input values when OTP changes
  useEffect(() => {
    if (step === 2) {
      form.otp.split('').forEach((digit, index) => {
        if (inputRefs.current[index]) {
          inputRefs.current[index].value = digit;
        }
      });
    }
  }, [form.otp, step]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    if (step === 1) {
      // Send OTP
      await new Promise((r) => setTimeout(r, 1500));
      setLoading(false);
      if (form.phone) {
        setStep(2);
      } else {
        setError('Please enter your phone number.');
      }
    } else if (step === 2) {
      // Verify OTP (mock: always success)
      await new Promise((r) => setTimeout(r, 1000));
      setLoading(false);
      setStep(3);
      setSuccess(true);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    // Mock: show success message
    alert('OTP resent successfully!');
  };

  return (
    <div className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-card-hover border border-border/50 p-8 animate-fade-in">
          {/* Logo */}
          <div className="text-center mb-7">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <span className="text-accent font-black text-2xl">S</span>
            </div>
            <h1 className="text-2xl font-black text-primary">
              {step === 1 && 'Reset Password'}
              {step === 2 && 'Verify OTP'}
              {step === 3 && 'Password Reset!'}
            </h1>
            <p className="text-sm text-muted mt-1">
              {step === 1 && 'Enter your phone number to receive reset code'}
              {step === 2 && 'Enter the 6-digit code sent to your phone'}
              {step === 3 && 'Your password has been reset successfully'}
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-6">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step >= stepNum 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  {step > stepNum ? <CheckCircle size={14} /> : stepNum}
                </div>
                {stepNum < 3 && (
                  <div className={`w-12 h-0.5 mx-2 transition-all ${
                    step > stepNum ? 'bg-primary' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Enter Phone */}
          {step === 1 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">Phone Number</label>
                <div className="flex gap-2">
                  {/* Country Code Selector */}
                  <div className="flex items-center gap-2 px-3 py-3 border-2 border-border rounded-xl bg-background">
                    <span className="text-sm">🇳🇵</span>
                    <span className="text-sm font-semibold text-primary">+977</span>
                  </div>
                  {/* Phone Input */}
                  <div className="relative flex-1">
                    <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="w-full pl-10 pr-4 py-3 border-2 border-border rounded-xl text-sm focus:border-accent transition-colors outline-none bg-background"
                    />
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-danger">
                  {error}
                </div>
              )}

              <Button type="submit" variant="primary" fullWidth size="lg" loading={loading} icon={<ArrowRight size={16} />}>
                Send Reset Code
              </Button>
            </form>
          )}

          {/* Step 2: Verify OTP */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">Enter 6-Digit Code</label>
                <div className="flex gap-2 justify-center" onPaste={handlePaste}>
                  {[...Array(6)].map((_, i) => (
                    <input
                      key={i}
                      ref={(el) => (inputRefs.current[i] = el)}
                      type="text"
                      maxLength={1}
                      inputMode="numeric"
                      pattern="[0-9]"
                      className="w-12 h-12 text-center border-2 border-border rounded-xl text-lg font-bold focus:border-accent transition-colors outline-none bg-background"
                      placeholder="0"
                      onChange={(e) => handleOtpChange(e, i)}
                      onKeyDown={(e) => handleKeyDown(e, i)}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted text-center mt-2">
                  Code sent to +977 {form.phone}
                </p>
                <p className="text-xs text-accent text-center mt-1">
                  💡 You can paste the entire code at once
                </p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-danger">
                  {error}
                </div>
              )}

              <Button type="submit" variant="primary" fullWidth size="lg" loading={loading} icon={<CheckCircle size={16} />}>
                Verify Code
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={loading}
                  className="text-xs text-accent font-semibold hover:underline disabled:opacity-50"
                >
                  Resend Code
                </button>
              </div>
            </form>
          )}

          {/* Step 3: Success */}
          {step === 3 && (
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle size={40} className="text-success" />
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                <p className="text-sm text-success font-semibold">
                  New password has been sent to your phone via SMS
                </p>
              </div>

              <Link href="/login">
                <Button variant="primary" fullWidth size="lg" icon={<ArrowRight size={16} />}>
                  Back to Login
                </Button>
              </Link>
            </div>
          )}

          {/* Back to Login */}
          {step !== 3 && (
            <div className="text-center mt-6">
              <Link href="/login" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors">
                <ArrowLeft size={14} />
                Back to Login
              </Link>
            </div>
          )}
        </div>

        {/* Demo hint */}
        {step === 1 && (
          <div className="mt-4 text-center text-xs text-muted bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
            💡 Demo: Enter any phone number to receive reset code
          </div>
        )}
        {step === 2 && (
          <div className="mt-4 text-center text-xs text-muted bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
            💡 Demo: Enter any 6-digit code to verify
          </div>
        )}
      </div>
    </div>
  );
}
