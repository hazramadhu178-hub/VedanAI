import React, { useState } from 'react';
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';
import '../admin.css';
import forestIllustration from '../assets/login-forest.jpg';
import { login } from './authService';

const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!email.trim()) e.email = 'Email is required.';
    else if (!isValidEmail(email)) e.email = 'Please enter a valid email address.';
    if (!password) e.password = 'Password is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setFormError('');
    if (!validate()) return;
    setLoading(true);
    try {
      const token = await login(email, password);
      onLogin(token, remember);
    } catch (err) {
      setFormError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full h-[42px] px-3.5 rounded-[8px] border bg-white text-[13.5px] text-[#2f3b4c] placeholder-[#b4bec6] outline-none transition-all ${
      errors[field]
        ? 'border-[#e5484d] focus:ring-[3px] focus:ring-[#e5484d]/15'
        : 'border-[#dde4e8] focus:border-[#2f6f6a] focus:ring-[3px] focus:ring-[#2f6f6a]/15'
    }`;

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4 py-8 sm:p-8 relative overflow-hidden bg-[#e4f2f0]"
      style={{ fontFamily: "'Poppins', system-ui, sans-serif" }}
    >
      {/* Decorative background circles */}
      <div className="pointer-events-none absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-[#d2ebe7]" />
      <div className="pointer-events-none absolute -bottom-48 -right-40 w-[600px] h-[600px] rounded-full bg-[#d6ece9]" />

      {/* Card */}
      <div className="relative w-full max-w-[1040px] rounded-[34px] bg-[#f4faf9] p-2.5 sm:p-3.5 shadow-[0_30px_80px_-20px_rgba(31,79,74,0.35)] ring-1 ring-[#cfe5e1]">
        <div className="rounded-[26px] bg-white overflow-hidden grid md:grid-cols-2 min-h-[600px]">

          {/* Illustration */}
          <div className="order-2 md:order-1 flex items-end md:items-center justify-center px-6 pb-6 md:p-10 bg-white">
            <img
              src={forestIllustration}
              alt="Forest illustration"
              className="w-full max-w-[300px] md:max-w-[400px] max-h-[300px] md:max-h-[540px] object-contain select-none"
              draggable={false}
            />
          </div>

          {/* Login form */}
          <div className="order-1 md:order-2 flex items-center justify-center px-6 sm:px-10 pt-10 pb-6 md:py-12">
            <div className="w-full max-w-[330px]">
              <h1 className="text-center text-[30px] font-medium tracking-[0.01em] text-[#2f3b4c]">
                Admin Login
              </h1>
              <p className="mt-1.5 text-center text-[12.5px] text-[#8a96a3]">
                VedanAI Admin Panel
              </p>

              {formError && (
                <div className="mt-5 flex items-center gap-2 px-3 py-2.5 rounded-[8px] bg-[#fdeeee] text-[#c4373c] text-[12.5px]">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label className="block text-[12px] text-[#6f7c88] mb-1.5">Email address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className={inputClass('email')}
                  />
                  {errors.email && (
                    <p className="mt-1 text-[11.5px] text-[#e5484d]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[12px] text-[#6f7c88] mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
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
                  {errors.password && (
                    <p className="mt-1 text-[11.5px] text-[#e5484d]">{errors.password}</p>
                  )}
                </div>

                <label className="flex items-center gap-2 text-[12px] text-[#6f7c88] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-3.5 h-3.5 accent-[#2f3b4c] cursor-pointer"
                  />
                  Keep me logged in
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-[44px] mt-1 rounded-[8px] bg-[#2f3b4c] hover:bg-[#232d3b] disabled:opacity-80 disabled:cursor-wait text-white text-[14px] font-medium tracking-wide shadow-[0_8px_18px_-8px_rgba(47,59,76,0.7)] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  Log in
                </button>
              </form>

              <p className="mt-6 text-center text-[11px] text-[#a3afb8]">
                Contact your administrator for access.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
