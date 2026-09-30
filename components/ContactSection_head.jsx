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

