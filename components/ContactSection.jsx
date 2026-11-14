'use client';

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  RotateCw, 
  CheckCircle2, 
  Send,
  ChevronDown, 
  ShieldCheck, 
  Clock, 
  Award,
  AlertCircle
} from 'lucide-react';

const COUNTRY_CODES = [
  { code: '+91', flag: '🇮🇳', label: 'India' },
  { code: '+1', flag: '🇺🇸', label: 'USA' },
  { code: '+44', flag: '🇬🇧', label: 'UK' },
  { code: '+971', flag: '🇦🇪', label: 'UAE' },
  { code: '+1', flag: '🇨🇦', label: 'Canada' },
  { code: '+61', flag: '🇦🇺', label: 'Australia' },
];

const SERVICES_OPTIONS = [
  'Custom Software Engineering',
  'AI & Generative AI Solutions',
  'Web Application Development',
  'Mobile App Development (iOS & Android)',
  'Cloud Infrastructure & DevOps',
  'Dedicated Development Team'
];

const BUDGET_OPTIONS = [
  'Under ₹50,000',
  '₹50,000 - ₹2,00,000',
  '₹2,00,000 - ₹5,00,000',
  '₹5,00,000+',
  'Custom Amount'
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    countryCode: '+91',
    phone: '',
    service: '',
    budget: '',
    customBudget: '',
    message: '',
    captchaInput: '',
  });

  const [captcha, setCaptcha] = useState({ num1: 5, num2: 4 });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaError, setCaptchaError] = useState(false);
  const [phoneError, setPhoneError] = useState('');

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
    if (name === 'phone') {
      // Strictly numeric only, max 10 digits
      const cleaned = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: cleaned }));
      if (cleaned.length === 10) {
        setPhoneError('');
      }
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'captchaInput') setCaptchaError(false);
  };

  const handlePhoneBlur = () => {
    if (formData.phone && formData.phone.length !== 10) {
      setPhoneError('Please enter a valid 10-digit phone number.');
    } else {
      setPhoneError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate 10-digit phone number
    if (formData.phone.length !== 10) {
      setPhoneError('Please enter a valid 10-digit phone number.');
      return;
    }

    const expectedAnswer = captcha.num1 + captcha.num2;
    if (parseInt(formData.captchaInput, 10) !== expectedAnswer) {
      setCaptchaError(true);
      return;
    }

    setPhoneError('');
    setIsSubmitting(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const response = await fetch(`${apiUrl}/public/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          countryCode: formData.countryCode,
          phone: formData.phone,
          service: formData.service || undefined,
          budget: formData.budget === 'Custom Amount' ? formData.customBudget : formData.budget || undefined,
          customBudget: formData.budget === 'Custom Amount' ? formData.customBudget : undefined,
          message: formData.message,
          sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/contact',
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Submission failed');
      }

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          fullName: '',
          email: '',
          countryCode: '+91',
          phone: '',
          service: '',
          budget: '',
          customBudget: '',
          message: '',
          captchaInput: '',
        });
        generateCaptcha();
      }, 5000);
    } catch (err) {
      alert('Unable to submit enquiry: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      id="contact-section"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-10 bg-[#090A0D] text-slate-100 overflow-hidden border-t border-[rgba(200,205,212,0.1)]"
    >
      {/* Background Subtle Sheen Glow */}
      <div className="absolute inset-0 pointer-events-none select-none -z-0" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-gradient-to-r from-[rgba(200,205,212,0.08)] via-[rgba(240,235,225,0.04)] to-transparent blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Master Card Container */}
        <div className="relative rounded-3xl sm:rounded-[32px] bg-[#111318]/90 backdrop-blur-xl border border-[rgba(200,205,212,0.12)] shadow-[0_25px_70px_rgba(0,0,0,0.7)] p-6 sm:p-10 lg:p-12 overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* ===================================================
                LEFT COLUMN: GET IN TOUCH & OFFICE LOCATIONS
               =================================================== */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8">
              <div>
                {/* Header */}
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-6">
                  <span>Get in </span>
                  <span className="text-gradient-silver">Touch</span>
                </h2>

                {/* Subheading */}
                <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                  <span>Our Global Offices</span>
                </h3>

                {/* ADMISSIONS & OFFICE DETAILS */}
                <div className="space-y-4 mb-8">
                  
                  <div className="p-5 rounded-2xl bg-[#090A0D]/70 border border-[rgba(200,205,212,0.08)] shadow-sm space-y-3.5">
                    <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest pb-2 border-b border-white/[0.08]">
                      ADMISSIONS &amp; OFFICE
                    </h4>

                    {/* Email */}
                    <div className="flex items-center gap-3 text-xs sm:text-sm">
                      <Mail className="w-4 h-4 text-[#C8CDD4] shrink-0" />
                      <a 
                        href="mailto:emperorsmartsolutions@gmail.com" 
                        className="font-bold text-slate-200 hover:text-white transition-colors break-all"
                      >
                        emperorsmartsolutions@gmail.com
                      </a>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center gap-3 text-xs sm:text-sm">
                      <Phone className="w-4 h-4 text-[#C8CDD4] shrink-0" />
                      <a 
                        href="tel:+916359120081" 
                        className="font-bold text-slate-200 hover:text-white transition-colors"
                      >
                        +91 63591 20081
                      </a>
                    </div>

                    {/* WhatsApp */}
                    <div className="flex items-center gap-3 text-xs sm:text-sm">
                      <a 
                        href="https://wa.me/916359120081" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 font-bold text-slate-200 hover:text-emerald-400 transition-colors"
                      >
                        <svg className="w-4 h-4 fill-emerald-500 shrink-0" viewBox="0 0 24 24">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                        </svg>
                        <span>+91 63591 20081</span>
                      </a>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-3 text-xs sm:text-sm pt-1">
                      <MapPin className="w-4 h-4 text-[#C8CDD4] shrink-0 mt-0.5" />
                      <p className="font-medium text-slate-300 leading-relaxed">
                        202, Shitiratna Complex, Panchvati,<br />
                        Navrangpura, Ahmedabad - 380009,<br />
                        Gujarat, India
                      </p>
                    </div>

                  </div>

                  {/* Business Hours / Office Time Card */}
                  <div className="p-4 rounded-2xl bg-[#090A0D]/70 border border-[rgba(200,205,212,0.08)] shadow-sm space-y-2.5">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-white uppercase tracking-wider pb-2 border-b border-white/[0.08]">
                      <Clock className="w-4 h-4 text-[#C8CDD4] shrink-0" />
                      <span>Business Hours</span>
                    </div>
                    <div className="space-y-1.5 text-xs text-slate-300 font-medium">
                      <div className="flex justify-between items-center">
                        <span className="text-[#89919D]">Monday - Saturday:</span>
                        <span className="font-bold text-white">10:00 AM - 7:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#89919D]">Sunday:</span>
                        <span className="font-bold text-rose-400">Closed</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Reach Us Email List */}
                <div className="pt-6 border-t border-[rgba(200,205,212,0.1)] space-y-2.5">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#C8CDD4] mb-3">
                    Direct Email Contacts
                  </h4>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-white w-16 shrink-0">General:</span>
                    <a href="mailto:contact@emperorsmartsolutions.com" className="text-slate-300 hover:text-white font-medium transition-colors truncate">
                      contact@emperorsmartsolutions.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-white w-16 shrink-0">Sales:</span>
                    <a href="mailto:sales@emperorsmartsolutions.com" className="text-slate-300 hover:text-white font-medium transition-colors truncate">
                      sales@emperorsmartsolutions.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-white w-16 shrink-0">Careers:</span>
                    <a href="mailto:careers@emperorsmartsolutions.com" className="text-slate-300 hover:text-white font-medium transition-colors truncate">
                      careers@emperorsmartsolutions.com
                    </a>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="pt-6 border-t border-[rgba(200,205,212,0.1)] grid grid-cols-3 gap-3 text-center">
                  <div className="p-2.5 rounded-xl bg-[#090A0D]/70 border border-[rgba(200,205,212,0.08)] flex flex-col items-center">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 mb-1" />
                    <span className="text-[10px] font-bold text-white">100% NDA</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#090A0D]/70 border border-[rgba(200,205,212,0.08)] flex flex-col items-center">
                    <Clock className="w-4 h-4 text-[#C8CDD4] mb-1" />
                    <span className="text-[10px] font-bold text-white">24h Response</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#090A0D]/70 border border-[rgba(200,205,212,0.08)] flex flex-col items-center">
                    <Award className="w-4 h-4 text-[#C8CDD4] mb-1" />
                    <span className="text-[10px] font-bold text-white">ISO Certified</span>
                  </div>
                </div>

              </div>
            </div>

            {/* ===================================================
                RIGHT COLUMN: FILL THE FORM
               =================================================== */}
            <div className="lg:col-span-7">
              <div className="bg-[#090A0D]/70 rounded-2xl border border-[rgba(200,205,212,0.08)] p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-black text-white mb-6">
                  Fill the Form
                </h3>

                {isSubmitted ? (
                  <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center flex flex-col items-center justify-center min-h-[320px]">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mb-3 animate-bounce" />
                    <h4 className="text-lg font-bold text-white mb-1">Message Received!</h4>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-sm">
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
                        className="w-full h-12 px-4 rounded-xl bg-[#111318] border border-[rgba(200,205,212,0.12)] text-white placeholder:text-[#89919D] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#C8CDD4]/30 focus:border-[#C8CDD4] transition-all"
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
                        placeholder="Work Email *"
                        className="w-full h-12 px-4 rounded-xl bg-[#111318] border border-[rgba(200,205,212,0.12)] text-white placeholder:text-[#89919D] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#C8CDD4]/30 focus:border-[#C8CDD4] transition-all"
                      />
                    </div>

                    {/* Phone Number Input with Flag & Country Code (Strictly 10 Digits) */}
                    <div>
                      <div className={`flex rounded-xl bg-[#111318] border overflow-hidden transition-all ${
                        phoneError 
                          ? 'border-rose-400 focus-within:ring-2 focus-within:ring-rose-400/30' 
                          : 'border-[rgba(200,205,212,0.12)] focus-within:ring-2 focus-within:ring-[#C8CDD4]/30 focus-within:border-[#C8CDD4]'
                      }`}>
                        <div className="relative flex items-center bg-[#090A0D] border-r border-[rgba(200,205,212,0.12)] px-3 cursor-pointer">
                          <select
                            name="countryCode"
                            value={formData.countryCode}
                            onChange={handleChange}
                            className="appearance-none bg-transparent text-xs font-bold text-slate-200 pr-5 cursor-pointer focus:outline-none"
                          >
                            {COUNTRY_CODES.map((item, idx) => (
                              <option key={`${item.code}-${idx}`} value={item.code} className="bg-[#090A0D] text-white">
                                {item.flag} {item.code}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-3 h-3 text-[#89919D] absolute right-1.5 pointer-events-none" />
                        </div>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handlePhoneBlur}
                          maxLength={10}
                          placeholder="Phone Number * (10 Digits)"
                          className="flex-1 h-12 px-4 text-white placeholder:text-[#89919D] text-xs sm:text-sm bg-transparent focus:outline-none"
                        />
                      </div>
                      {phoneError && (
                        <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {phoneError}
                        </p>
                      )}
                    </div>

                    {/* Service & Budget Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Service Dropdown */}
                      <div className="relative">
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full h-12 px-4 pr-8 rounded-xl bg-[#111318] border border-[rgba(200,205,212,0.12)] text-slate-200 text-xs sm:text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#C8CDD4]/30 focus:border-[#C8CDD4] transition-all cursor-pointer"
                        >
                          <option value="" className="bg-[#090A0D] text-[#89919D]">Select Service Needed</option>
                          {SERVICES_OPTIONS.map((svc, i) => (
                            <option key={i} value={svc} className="bg-[#090A0D] text-white">{svc}</option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#89919D] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>

                      {/* Budget Dropdown & Custom Input */}
                      <div className="space-y-2">
                        <div className="relative">
                          <select
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className="w-full h-12 px-4 pr-8 rounded-xl bg-[#111318] border border-[rgba(200,205,212,0.12)] text-slate-200 text-xs sm:text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#C8CDD4]/30 focus:border-[#C8CDD4] transition-all cursor-pointer"
                          >
                            <option value="" className="bg-[#090A0D] text-[#89919D]">Project Budget</option>
                            {BUDGET_OPTIONS.map((bg, i) => (
                              <option key={i} value={bg} className="bg-[#090A0D] text-white">{bg}</option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-[#89919D] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>

                        {formData.budget === 'Custom Amount' && (
                          <div className="relative animate-fadeIn">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-xs sm:text-sm text-[#C8CDD4]">₹</span>
                            <input
                              type="text"
                              name="customBudget"
                              value={formData.customBudget || ''}
                              onChange={handleChange}
                              placeholder="Enter custom amount (e.g. 1,50,000) *"
                              required={formData.budget === 'Custom Amount'}
                              className="w-full h-11 pl-8 pr-4 rounded-xl bg-[#111318] border border-[rgba(200,205,212,0.15)] text-white placeholder:text-[#89919D] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#C8CDD4]/30 focus:border-[#C8CDD4] transition-all font-semibold"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Message Textarea */}
                    <div>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Project Details / Message *"
                        required
                        className="w-full p-4 rounded-xl bg-[#111318] border border-[rgba(200,205,212,0.12)] text-white placeholder:text-[#89919D] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#C8CDD4]/30 focus:border-[#C8CDD4] transition-all resize-none"
                      />
                    </div>

                    {/* Math Captcha & Submit Row */}
                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {/* Captcha Box */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-300 select-none whitespace-nowrap font-mono">
                          What is {captcha.num1} + {captcha.num2} ?
                        </span>
                        <button
                          type="button"
                          onClick={generateCaptcha}
                          aria-label="Refresh captcha"
                          className="p-1.5 text-[#89919D] hover:text-white rounded-lg hover:bg-white/10 transition-colors"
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
                          className={`w-20 h-10 px-3 text-center rounded-xl bg-[#111318] border ${
                            captchaError ? 'border-red-500 ring-1 ring-red-400' : 'border-[rgba(200,205,212,0.12)]'
                          } text-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#C8CDD4]/30 transition-all font-mono`}
                        />
                      </div>

                      {/* Submit Button */}
                      <div>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="btn-unified-gradient inline-flex items-center justify-center px-8 py-3.5 rounded-full text-[#090A0D] text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-70"
                        >
                          {isSubmitting ? (
                            <span className="flex items-center gap-2">
                              <RotateCw className="w-4 h-4 animate-spin" />
                              <span>Submitting...</span>
                            </span>
                          ) : (
                            <span className="flex items-center gap-2">
                              <span>Send Message</span>
                              <Send className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </button>
                      </div>
                    </div>
                    {captchaError && (
                      <p className="text-[11px] text-red-400 font-bold">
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
