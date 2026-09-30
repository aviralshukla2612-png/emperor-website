'use client';

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  RotateCw, 
  CheckCircle2, 
  Sparkles, 
  Send,
  Building2,
  Globe2,
  ChevronDown
} from 'lucide-react';
import AnimatedButton from './ui/AnimatedButton';

const COUNTRY_CODES = [
  { code: '+1', flag: '🇺🇸', label: 'USA' },
  { code: '+91', flag: '🇮🇳', label: 'India' },
  { code: '+44', flag: '🇬🇧', label: 'UK' },
  { code: '+971', flag: '🇦🇪', label: 'UAE' },
  { code: '+1', flag: '🇨🇦', label: 'Canada' },
  { code: '+61', flag: '🇦🇺', label: 'Australia' },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    countryCode: '+1',
    phone: '',
    message: '',
    captchaInput: '',
  });

  const [captcha, setCaptcha] = useState({ num1: 5, num2: 4 });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaError, setCaptchaError] = useState(false);

  // Generate new math captcha
  const generateCaptcha = () => {
    const n1 = Math.floor(Math.random() * 8) + 2;
    const n2 = Math.floor(Math.random() * 7) + 1;
    setCaptcha({ num1: n1, num2: n2 });
    setFormData((prev) => ({ ...prev, captchaInput: '' }));
    setCaptchaError(false);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'captchaInput') setCaptchaError(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const expectedAnswer = captcha.num1 + captcha.num2;
    if (parseInt(formData.captchaInput, 10) !== expectedAnswer) {
      setCaptchaError(true);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          fullName: '',
          email: '',
          countryCode: '+1',
          phone: '',
          message: '',
          captchaInput: '',
        });
        generateCaptcha();
      }, 4000);
    }, 1200);
  };

  return (
    <section 
      id="contact-section"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-[#ffffff] overflow-hidden border-t border-slate-200"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none select-none -z-0" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-gradient-to-b from-slate-200/50 via-white/40 to-transparent blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Main Master Card Container with Frosted Glass & Background Ribbon Waves */}
        <div className="relative rounded-3xl sm:rounded-[32px] bg-white/90 border border-slate-200/90 shadow-[0_20px_60px_rgba(15,23,42,0.06),0_1px_3px_rgba(0,0,0,0.03)] backdrop-blur-2xl p-6 sm:p-10 lg:p-12 overflow-hidden">
          
          {/* ===================================================
              DELICATE BACKGROUND SPIRAL & WAVE CONTOUR LINES
             =================================================== */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-35" aria-hidden="true">
            <svg 
              className="absolute -right-20 -bottom-20 w-[650px] sm:w-[850px] h-[650px] sm:h-[850px]" 
              viewBox="0 0 800 800" 
              fill="none"
            >
              <defs>
                <linearGradient id="silverWave" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#cbd5e1" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              {Array.from({ length: 18 }).map((_, i) => (
                <path
                  key={i}
                  d={`M${-50 + i * 40} ${850 - i * 20} C${200 + i * 30} ${500 - i * 35}, ${500 - i * 20} ${400 - i * 25}, ${850 + i * 20} ${100 + i * 30}`}
                  stroke="url(#silverWave)"
                  strokeWidth="1"
                  fill="none"
                />
              ))}
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* ===================================================
                LEFT COLUMN: GET IN TOUCH & OFFICE LOCATIONS
               =================================================== */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                {/* Header */}
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 mb-6">
                  Get in Touch
                </h2>

                {/* Our Offices Subheading */}
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
                  <span>Our Offices</span>
                </h3>

                {/* Offices Grid: USA & India */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
                  
                  {/* 1. USA Office */}
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-base">🇺🇸</span>
                      <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wide">USA</h4>
                    </div>
                    <p className="text-xs sm:text-[12.5px] text-slate-600 leading-relaxed font-normal mb-2.5">
                      5002 Spring Crest Terrace,<br />
                      Fremont, CA 94536, USA
                    </p>
                    <a 
                      href="tel:+14084003737"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>USA : +1 408-400-3737</span>
                    </a>
                  </div>

                  {/* 2. India Office */}
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-base">🇮🇳</span>
                      <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wide">India</h4>
                    </div>
                    <p className="text-xs sm:text-[12.5px] text-slate-600 leading-relaxed font-normal mb-2.5">
                      G Block, Mondeal Retail Park, Near Iscon Mega Mall, Sarkhej-Gandhinagar Highway, Ahmedabad, Gujarat – 380054
                    </p>
                    <a 
                      href="tel:+917575000269"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>India : +91-7575000269</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Reach Us Email List */}
              <div className="pt-6 border-t border-slate-200/80">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950 mb-3">
                  Reach Us
                </h4>
                <div className="space-y-2 text-xs sm:text-[13px]">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-slate-900 w-16 shrink-0">General:</span>
                    <a 
                      href="mailto:contact@emperorsmartsolutions.com" 
                      className="text-slate-600 hover:text-blue-600 font-medium transition-colors truncate"
                    >
                      contact@emperorsmartsolutions.com
                    </a>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-slate-900 w-16 shrink-0">Sales:</span>
                    <a 
                      href="mailto:sales@emperorsmartsolutions.com" 
                      className="text-slate-600 hover:text-blue-600 font-medium transition-colors truncate"
                    >
                      sales@emperorsmartsolutions.com
                    </a>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-slate-900 w-16 shrink-0">Careers:</span>
                    <a 
                      href="mailto:careers@emperorsmartsolutions.com" 
                      className="text-slate-600 hover:text-blue-600 font-medium transition-colors truncate"
                    >
                      careers@emperorsmartsolutions.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* ===================================================
                RIGHT COLUMN: FILL THE FORM
               =================================================== */}
            <div className="lg:col-span-7">
              <div className="bg-slate-50/70 sm:bg-transparent rounded-2xl p-4 sm:p-0">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mb-5">
                  Fill the form
                </h3>

                {isSubmitted ? (
                  <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center flex flex-col items-center justify-center min-h-[300px]">
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-3 animate-bounce" />
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Message Received!</h4>
                    <p className="text-sm text-slate-600 max-w-sm">
                      Thank you for contacting Emperor Smart Solutions. Our technology specialists will get in touch with you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name Input */}
                    <div>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Full Name *"
                        className="w-full h-12 px-4 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-all shadow-2xs"
                      />
                    </div>

                    {/* Email Input */}
                    <div>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email *"
                        className="w-full h-12 px-4 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-all shadow-2xs"
                      />
                    </div>

                    {/* Phone Number Input with Flag & Country Code */}
                    <div className="flex rounded-xl bg-white border border-slate-200 overflow-hidden shadow-2xs focus-within:ring-2 focus-within:ring-slate-900/10 focus-within:border-slate-800 transition-all">
                      <div className="relative flex items-center bg-slate-50 border-r border-slate-200 px-3 cursor-pointer">
                        <select
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className="appearance-none bg-transparent text-xs font-semibold text-slate-800 pr-5 cursor-pointer focus:outline-none"
                        >
                          {COUNTRY_CODES.map((item, idx) => (
                            <option key={`${item.code}-${idx}`} value={item.code}>
                              {item.flag} {item.code}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-3 h-3 text-slate-500 absolute right-1.5 pointer-events-none" />
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone Number *"
                        className="flex-1 h-12 px-4 text-slate-900 placeholder:text-slate-400 text-sm bg-transparent focus:outline-none"
                      />
                    </div>

                    {/* Message Textarea */}
                    <div>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Message"
                        className="w-full p-4 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-all shadow-2xs resize-none"
                      />
                    </div>

                    {/* Math Captcha & Submit Row */}
                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {/* Captcha Box */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-slate-700 select-none whitespace-nowrap">
                          What is {captcha.num1} + {captcha.num2} ?
                        </span>
                        <button
                          type="button"
                          onClick={generateCaptcha}
                          aria-label="Refresh captcha"
                          className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                        </button>
                        <input
                          type="text"
                          name="captchaInput"
                          required
                          value={formData.captchaInput}
                          onChange={handleChange}
                          placeholder="Answer"
                          className={`w-20 h-10 px-3 text-center rounded-xl bg-white border ${
                            captchaError ? 'border-red-500 ring-1 ring-red-400' : 'border-slate-200'
                          } text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition-all`}
                        />
                      </div>

                      {/* Submit Button with Gradient / Liquid Sweep */}
                      <div>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="relative inline-flex items-center justify-center h-11 px-8 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900 hover:from-blue-700 hover:to-black text-white text-sm font-bold shadow-[0_4px_15px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer disabled:opacity-70 overflow-hidden group"
                        >
                          {/* Liquid light sheen sweep */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                          
                          <span className="relative z-10 flex items-center gap-2">
                            {isSubmitting ? (
                              <>
                                <RotateCw className="w-4 h-4 animate-spin" />
                                <span>Submitting...</span>
                              </>
                            ) : (
                              <>
                                <span>Submit</span>
                                <Send className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                              </>
                            )}
                          </span>
                        </button>
                      </div>
                    </div>
                    {captchaError && (
                      <p className="text-[11px] text-red-500 font-medium">
                        Incorrect math answer. Please try again.
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
