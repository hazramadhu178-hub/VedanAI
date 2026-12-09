import React, { useState } from 'react';
import { Eye, EyeOff, Loader2, AlertCircle, CheckCircle2, ArrowLeft } from 'lucide-react';
import '../admin.css';
import forestIllustration from '../assets/login-forest.jpg';
import {
  DEMO_EMAIL,
  DEMO_PASSWORD,
  login,
  register,
  requestPasswordReset,
  loginWithProvider,
} from './authService';
const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" className="w-[22px] h-[22px]" aria-hidden="true">
    <path
      fill="#FFC107"
      d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"
    />
    <path
      fill="#FF3D00"
      d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"
    />
    <path
      fill="#1976D2"
      d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"
    />
  </svg>
);
const OfficeIcon = () => (
  <svg viewBox="0 0 48 48" className="w-[21px] h-[21px]" aria-hidden="true">
    <path fill="#EB3C00" d="M30 4 8 11.5v25L30 44l10-3.2V7.2L30 4zm0 34.5-16-4.9V13.6L30 9v29.5z" />
    <path fill="#EB3C00" d="M30 9 14 13.6v20l16 4.9z" opacity=".35" />
  </svg>
);
export const LoginPage = ({ onLogin }) => {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(null);
  const switchMode = (m) => {
    setMode(m);
    setErrors({});
    setFormError('');
    setSuccess('');
    setPassword('');
  };
  const fillDemo = () => {
    setMode('login');
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setErrors({});
    setFormError('');
    setSuccess('');
  };
  const validate = () => {
    const e = {};
    if (mode === 'register' && name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!email.trim()) e.email = 'Email is required.';
    else if (!isValidEmail(email)) e.email = 'Please enter a valid email address.';
    if (mode !== 'recover') {
      if (!password) e.password = 'Password is required.';
      else if (password.length < 6) e.password = 'At least 6 characters.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setFormError('');
    setSuccess('');
    if (!validate()) return;
    setLoading('form');
    try {
      if (mode === 'login') {
        const ok = await login(email, password);
        setLoading(null);
        if (ok) onLogin(remember);
        else setFormError('Incorrect e-mail or password.');
      } else if (mode === 'register') {
        await register({ name: name.trim(), email: email.trim(), password });
        setLoading(null);
        onLogin(true);
      } else {
        await requestPasswordReset(email.trim());
        setLoading(null);
        setSuccess(`We sent a reset link to ${email.trim()}.`);
      }
    } catch (err) {
      setLoading(null);
      setFormError(
        err instanceof Error && err.message ? err.message : 'Something went wrong. Please try again.'
      );
    }
  };
  const handleSocial = async (provider) => {
    setFormError('');
    setLoading(provider);
    try {
      await loginWithProvider(provider);
      setLoading(null);
      onLogin(remember);
    } catch (err) {
      setLoading(null);
      setFormError(
        err instanceof Error && err.message ? err.message : 'Social sign-in failed. Please try again.'
      );
    }
  };
  const inputClass = (field) =>
    `w-full h-[42px] px-3.5 rounded-[8px] border bg-white text-[13.5px] text-[#2f3b4c] placeholder-[#b4bec6] outline-none transition-all ${
      errors[field]
        ? 'border-[#e5484d] focus:ring-[3px] focus:ring-[#e5484d]/15'
        : 'border-[#dde4e8] focus:border-[#2f6f6a] focus:ring-[3px] focus:ring-[#2f6f6a]/15'
    }`;
  const FieldError = ({ field }) =>
    errors[field] ? <p className="mt-1 text-[11.5px] text-[#e5484d]">{errors[field]}</p> : null;
  const heading = mode === 'login' ? 'Log in' : mode === 'register' ? 'Sign up' : 'Reset password';
  const cta = mode === 'login' ? 'Log in' : mode === 'register' ? 'Create account' : 'Send reset link';
  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4 py-8 sm:p-8 relative overflow-hidden bg-[#e4f2f0]"
      style={{ fontFamily: "'Poppins', system-ui, sans-serif" }}
    >
      {/* Soft decorative background shapes */}
      <div className="pointer-events-none absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-[#d2ebe7]" />
      <div className="pointer-events-none absolute -bottom-48 -right-40 w-[600px] h-[600px] rounded-full bg-[#d6ece9]" />
      <div className="pointer-events-none absolute top-1/2 right-[8%] w-24 h-24 rounded-full border-[10px] border-white/50" />

      {/* Tablet-like card */}
      <div className="relative w-full max-w-[1040px] rounded-[34px] bg-[#f4faf9] p-2.5 sm:p-3.5 shadow-[0_30px_80px_-20px_rgba(31,79,74,0.35)] ring-1 ring-[#cfe5e1]">
        <div className="rounded-[26px] bg-white overflow-hidden grid md:grid-cols-2 min-h-[600px]">
          {/* Illustration */}
          <div className="order-2 md:order-1 flex items-end md:items-center justify-center px-6 pb-6 md:p-10 bg-white">
            <img
              src={forestIllustration}
              alt="Teal forest illustration with a white rabbit beside a waterfall"
              className="w-full max-w-[300px] md:max-w-[400px] max-h-[300px] md:max-h-[540px] object-contain select-none"
              draggable={false}
            />
          </div>

          {/* Form */}
          <div className="order-1 md:order-2 flex items-center justify-center px-6 sm:px-10 pt-10 pb-6 md:py-12">
            <div className="w-full max-w-[330px]">
              <h1 className="text-center text-[30px] font-medium tracking-[0.01em] text-[#2f3b4c]">
                {heading}
              </h1>
              {mode === 'recover' && (
                <p className="mt-1.5 text-center text-[12.5px] text-[#8a96a3]">
                  Enter your e-mail and we&apos;ll send you a reset link.
                </p>
              )}

              <div className="mt-7 space-y-3">
                {formError && (
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-[8px] bg-[#fdeeee] text-[#c4373c] text-[12.5px]">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}
                {success && (
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-[8px] bg-[#e7f6f1] text-[#23775f] text-[12.5px]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{success}</span>
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-2 space-y-4">
                {mode === 'register' && (
                  <div>
                    <label className="block text-[12px] text-[#6f7c88] mb-1.5">Full name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      className={inputClass('name')}
                    />
                    <FieldError field="name" />
                  </div>
                )}

                <div>
                  <label className="block text-[12px] text-[#6f7c88] mb-1.5">
                    {mode === 'login' ? 'Login with e-mail address' : 'E-mail address'}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className={inputClass('email')}
                  />
                  <FieldError field="email" />
                </div>

                {mode !== 'recover' && (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-[12px] text-[#6f7c88]">Password</label>
                      {mode === 'login' && (
                        <button
                          type="button"
                          onClick={() => switchMode('recover')}
                          className="text-[11.5px] text-[#2f6f6a] hover:underline cursor-pointer"
                        >
                          Forgot?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                        className={`${inputClass('password')} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a3afb8] hover:text-[#2f3b4c] cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <FieldError field="password" />
                  </div>
                )}

                {mode === 'login' && (
                  <label className="flex items-center gap-2 text-[12px] text-[#6f7c88] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="w-3.5 h-3.5 accent-[#2f3b4c] cursor-pointer"
                    />
                    Keep me logged in
                  </label>
                )}

                <button
                  type="submit"
                  disabled={loading !== null}
                  className="w-full h-[44px] mt-1 rounded-[8px] bg-[#2f3b4c] hover:bg-[#232d3b] disabled:opacity-80 disabled:cursor-wait text-white text-[14px] font-medium tracking-wide shadow-[0_8px_18px_-8px_rgba(47,59,76,0.7)] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading === 'form' && <Loader2 className="w-4 h-4 animate-spin" />}
                  {cta}
                </button>
              </form>

              {mode !== 'recover' ? (
                <>
                  <div className="my-5 text-center text-[12px] text-[#a3afb8]">or</div>

                  <div className="flex items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleSocial('google')}
                      disabled={loading !== null}
                      title="Continue with Google"
                      aria-label="Continue with Google"
                      className="w-11 h-11 rounded-full bg-white border border-[#e6ecef] shadow-[0_4px_12px_-4px_rgba(31,79,74,0.18)] hover:shadow-[0_6px_16px_-4px_rgba(31,79,74,0.28)] hover:-translate-y-[1px] flex items-center justify-center transition-all disabled:opacity-70 cursor-pointer"
                    >
                      {loading === 'google' ? (
                        <Loader2 className="w-4 h-4 animate-spin text-[#6f7c88]" />
                      ) : (
                        <GoogleIcon />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSocial('office')}
                      disabled={loading !== null}
                      title="Continue with Microsoft Office"
                      aria-label="Continue with Microsoft Office"
                      className="w-11 h-11 rounded-full bg-white border border-[#e6ecef] shadow-[0_4px_12px_-4px_rgba(31,79,74,0.18)] hover:shadow-[0_6px_16px_-4px_rgba(31,79,74,0.28)] hover:-translate-y-[1px] flex items-center justify-center transition-all disabled:opacity-70 cursor-pointer"
                    >
                      {loading === 'office' ? (
                        <Loader2 className="w-4 h-4 animate-spin text-[#6f7c88]" />
                      ) : (
                        <OfficeIcon />
                      )}
                    </button>
                  </div>

                  <p className="mt-6 text-center text-[12px] text-[#8a96a3]">
                    {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                    <button
                      type="button"
                      onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
                      className="text-[#2f6f6a] font-medium hover:underline cursor-pointer"
                    >
                      {mode === 'login' ? 'Sign up' : 'Log in'}
                    </button>
                  </p>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="mt-6 mx-auto flex items-center gap-1.5 text-[12.5px] text-[#2f6f6a] hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to log in
                </button>
              )}

              {mode === 'login' && (
                <button
                  type="button"
                  onClick={fillDemo}
                  className="mt-6 w-full text-center text-[11px] text-[#a3afb8] hover:text-[#2f6f6a] transition-colors cursor-pointer"
                >
                  Demo: <span className="font-medium">{DEMO_EMAIL}</span> / {DEMO_PASSWORD}{' '}
                  <span className="underline">(click to fill)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
