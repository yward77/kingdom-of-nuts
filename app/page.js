"use client";

import React, { useState, useEffect, useRef } from 'react';
import {
  Crown,
  Sparkles,
  Flame,
  ShieldCheck,
  MapPin,
  Clock,
  Menu,
  X,
  Award,
  Gem,
  Star,
  ChevronDown,
  PhoneCall,
  HeartHandshake,
  ArrowUpLeft,
  CheckCircle2
} from 'lucide-react';

// ============================================================================
// بيانات الهوية والروابط الرسمية لمحمصة مملكة المكسرات
// ============================================================================
const BRAND_CONFIG = {
  name: 'مملكة المكسرات',
  englishName: 'KINGDOM OF NUTS',
  phoneDisplay: '+963 996 943 294',
  phoneHref: 'tel:+963996943294',
  whatsappUrl: 'https://wa.me/963996943294',
  facebookUrl: 'https://www.facebook.com/share/1E7WaYe51V/',
  instagramUrl: 'https://www.instagram.com/king.domofnuts?evlk=MW4yYXZ2bGJxMnhpcA==',
  location: 'دمشق -مزة الشيخ سعد_سوق الخضرا جوار الكنيسة',
  workingHours: 'يومياً من 8:00 صباحاً حتى 12:00 مساءً'
};

// ============================================================================
// التشكيلة الملكية المختارة (عرض تعريفي بدون أسعار أو متجر)
// ============================================================================
const ROYAL_SHOWCASE = [
  {
    id: 'pistachio',
    title: 'فستق حلبي ملكي',
    badge: 'الأكثر تميزاً',
    origin: 'محاصيل مختارة بعناية فائقة',
    roastStyle: 'تحميص خفيف متوازن يحفظ النكهة واللون',
    illustration: 'pistachio',
    description:
      'حبات فستق ممتلئة ذات قلب أخضر زاهٍ وقرمشة ناعمة، تُحمّص بدقة لإبراز حلاوتها الطبيعية وعطرها الأصيل.'
  },
  {
    id: 'cashew',
    title: 'كاجو فاخر محمص',
    badge: 'قرمشة ذهبية',
    origin: 'نخب أول عالمي مختار',
    roastStyle: 'تحميص ذهبي هادئ مع لمسة خفيفة',
    illustration: 'cashew',
    description:
      'حبات كاجو كاملة وكبيرة بقوام كريمي وقرمشة متقنة تجعلها الخيار المثالي لمجالس الضيافة الراقية.'
  },
  {
    id: 'almond',
    title: 'لوز محمص على أصوله',
    badge: 'أصالة شرقية',
    origin: 'محاصيل لوز منتقاة يدوياً',
    roastStyle: 'تحميص حراري مدروس يحفظ الزيوت الطبيعية',
    illustration: 'almond',
    description:
      'لوز كامل الحبة يجمع بين الغنى الغذائي والقرمشة الواضحة، محمّص بعناية ليمنحكم مذاقاً دافئاً متكاملاً.'
  },
  {
    id: 'walnut',
    title: 'جوز قلب أبيض فاخر',
    badge: 'نقاء عالٍ',
    origin: 'منتقى بعناية من أنقى المحاصيل',
    roastStyle: 'تحميص لطيف يحافظ على الطراوة والنكهة',
    illustration: 'walnut',
    description:
      'أنصاف جوز كاملة بلون فاتح وقوام غني، مثالية للتقديم الفاخر والضيافة المميزة في المناسبات.'
  },
  {
    id: 'hazelnut',
    title: 'بندق محمص عطري',
    badge: 'عبير خاص',
    origin: 'حبات بندق مستديرة مختارة',
    roastStyle: 'تحميص متقن يوقظ العبير الطبيعي',
    illustration: 'hazelnut',
    description:
      'بندق محمّص بدرجة تمنحه قشرة ذهبية مقرمشة وقلباً غنياً بنكهة عطرية محببة للكبار والصغار.'
  },
  {
    id: 'royal-mix',
    title: 'تشكيلة المملكة الخاصة',
    badge: 'توليفة ملكية',
    origin: 'مزيج متناغم من نخبة المكسرات',
    roastStyle: 'كل صنف يُحمّص على حدة ثم يُمزج بإتقان',
    illustration: 'mix',
    description:
      'توليفة متوازنة تجمع أرقى أصناف المكسرات المحمصة بعناية لتمنح مائدة الضيافة تنوعاً وفخامة لا تُضاهى.'
  }
];

// ============================================================================
// مراحل التحميص والجودة
// ============================================================================
const ROASTING_STEPS = [
  {
    step: '01',
    title: 'انتقاء المحصول',
    desc: 'نختار أفضل الحبات من حيث الحجم، النقاء، والامتلاء وفق معايير جودة صارمة.'
  },
  {
    step: '02',
    title: 'الفرز والتجهيز',
    desc: 'نخضع المحصول لفرز دقيق لضمان تجانس الحبات وتهيئتها لمرحلة التحميص.'
  },
  {
    step: '03',
    title: 'التحميص اليومي',
    desc: 'نحمص يومياً بدرجات حرارة مضبوطة تحفظ الزيوت الطبيعية وتمنح القرمشة المثالية.'
  },
  {
    step: '04',
    title: 'التبريد والحفظ',
    desc: 'نُبرّد المكسرات بهدوء ونحفظها بعناية لتبقى طازجة بعطرها الأصيل حتى لحظة التقديم.'
  }
];

// ============================================================================
// مكون الشعار الرسمي (يستخدم /logo.jpeg من مجلد public مباشرة مع بديل آمن)
// ============================================================================
const RoyalBrandLogo = ({ size = 'sm', className = '' }) => {
  const [imgError, setImgError] = useState(false);

  const dimensions =
    size === 'hero'
      ? 'w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72'
      : size === 'md'
      ? 'w-20 h-20 sm:w-24 sm:h-24'
      : 'w-12 h-12 sm:w-14 sm:h-14';

  return (
    <div
      className={`relative rounded-full overflow-hidden bg-[#060504] border-2 border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.4)] flex items-center justify-center shrink-0 ${dimensions} ${className}`}
    >
      {!imgError ? (
        <img
          src="/logo.jpeg"
          alt="شعار مملكة المكسرات"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-[#F5D77F] p-2 text-center">
          <Crown className="w-7 h-7 sm:w-9 sm:h-9 mb-1" />
          <span className="font-amiri font-bold text-xs sm:text-sm leading-tight">مملكة المكسرات</span>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// رسومات فنية ذهبية للأصناف (SVG Illustrations)
// ============================================================================
const NutArtIllustration = ({ type }) => {
  switch (type) {
    case 'pistachio':
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <defs>
            <linearGradient id="goldShell" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF3C4" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#8C6214" />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="52" rx="26" ry="34" fill="url(#goldShell)" />
          <ellipse cx="50" cy="52" rx="13" ry="25" fill="#4E7A34" />
          <path d="M50 18 C38 35, 38 68, 50 86" stroke="#080705" strokeWidth="2.5" fill="none" />
        </svg>
      );
    case 'cashew':
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <defs>
            <linearGradient id="cashewGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF3C4" />
              <stop offset="60%" stopColor="#E2B857" />
              <stop offset="100%" stopColor="#9E7119" />
            </linearGradient>
          </defs>
          <path
            d="M32 25 C60 15, 82 38, 72 66 C64 86, 40 88, 34 72 C30 60, 48 56, 48 44 C48 34, 24 34, 32 25 Z"
            fill="url(#cashewGrad)"
          />
        </svg>
      );
    case 'almond':
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <defs>
            <linearGradient id="almondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5D77F" />
              <stop offset="55%" stopColor="#B8860B" />
              <stop offset="100%" stopColor="#6E4B09" />
            </linearGradient>
          </defs>
          <path d="M50 14 C72 34, 76 66, 50 86 C24 66, 28 34, 50 14 Z" fill="url(#almondGrad)" />
          <path d="M50 24 L50 76 M42 36 L42 66 M58 36 L58 66" stroke="#4A3205" strokeWidth="1.5" opacity="0.6" />
        </svg>
      );
    case 'walnut':
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <defs>
            <linearGradient id="walnutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF3C4" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#8A6316" />
            </linearGradient>
          </defs>
          <path
            d="M48 22 C30 20, 20 35, 25 50 C20 65, 30 80, 48 78 L48 22 Z M52 22 C70 20, 80 35, 75 50 C80 65, 70 80, 52 78 L52 22 Z"
            fill="url(#walnutGrad)"
          />
        </svg>
      );
    case 'hazelnut':
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <defs>
            <radialGradient id="hazelGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFF3C4" />
              <stop offset="55%" stopColor="#C59B27" />
              <stop offset="100%" stopColor="#6E4D0D" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="54" r="28" fill="url(#hazelGrad)" />
          <path d="M36 30 Q50 20 64 30" stroke="#FFF3C4" strokeWidth="3" fill="none" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <circle cx="38" cy="44" r="16" fill="#D4AF37" />
          <circle cx="64" cy="46" r="15" fill="#F5D77F" />
          <circle cx="50" cy="66" r="17" fill="#AA771C" />
          <path d="M38 18 L44 26 L50 16 L56 26 L62 18" stroke="#FFF3C4" strokeWidth="2.5" fill="none" />
        </svg>
      );
  }
};

// ============================================================================
// مكون التحريك التدريجي عند التمرير (Reveal On Scroll)
// ============================================================================
const RevealOnScroll = ({ children, delay = 0, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
};

// ============================================================================
// أزرار التواصل الاجتماعي (واتساب، فيسبوك، إنستغرام) بتجاوب تام وبروز بصري واضح
// ============================================================================
const SocialActionButtons = ({ compact = false }) => {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 w-full ${
        compact ? 'max-w-2xl' : 'max-w-2xl'
      }`}
    >
      {/* زر واتساب */}
      <a
        href={BRAND_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        className="group relative overflow-hidden flex items-center justify-center gap-3 px-5 py-4 sm:py-4.5 rounded-2xl bg-gradient-to-r from-[#25D366] via-[#20BD5A] to-[#128C7E] border-2 border-[#FFF3C4]/80 text-white font-extrabold text-base sm:text-lg shadow-[0_10px_30px_rgba(37,211,102,0.35)] hover:shadow-[0_14px_38px_rgba(37,211,102,0.55)] hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98]"
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
        <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zM12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2.546 20.2a1 1 0 001.254 1.254l3.032-.892A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
          </svg>
        </span>
        <span>واتساب</span>
      </a>

      {/* زر فيسبوك */}
      <a
        href={BRAND_CONFIG.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تابعنا على فيسبوك"
        className="group relative overflow-hidden flex items-center justify-center gap-3 px-5 py-4 sm:py-4.5 rounded-2xl bg-gradient-to-r from-[#1877F2] to-[#0D5AC1] border-2 border-[#D4AF37]/85 text-white font-extrabold text-base sm:text-lg shadow-[0_10px_28px_rgba(24,119,242,0.32)] hover:shadow-[0_14px_36px_rgba(24,119,242,0.5)] hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98]"
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 fill-current transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24">
            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
          </svg>
        </span>
        <span>فيسبوك</span>
      </a>

      {/* زر إنستغرام */}
      <a
        href={BRAND_CONFIG.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تابعنا على إنستغرام"
        className="group relative overflow-hidden flex items-center justify-center gap-3 px-5 py-4 sm:py-4.5 rounded-2xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] border-2 border-[#D4AF37]/85 text-white font-extrabold text-base sm:text-lg shadow-[0_10px_28px_rgba(225,48,108,0.32)] hover:shadow-[0_14px_36px_rgba(225,48,108,0.5)] hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98]"
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 fill-current transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        </span>
        <span>إنستغرام</span>
      </a>
    </div>
  );
};

// ============================================================================
// المكون الرئيسي للتطبيق: مملكة المكسرات
// ============================================================================
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // مراقبة التمرير لإضافة خلفية زجاجية داكنة لشريط التنقل
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // إغلاق قائمة الموبايل تلقائياً عند تكبير الشاشة إلى وضع سطح المكتب
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { label: 'الرئيسية', href: '#hero' },
    { label: 'قصتنا وفن التحميص', href: '#story' },
    { label: 'تشكيلتنا الفاخرة', href: '#collection' },
    { label: 'مراحل الجودة', href: '#process' },
    { label: 'تواصل معنا', href: '#contact' }
  ];

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full overflow-x-hidden bg-[#060606] text-[#F5EFE6] font-cairo selection:bg-[#D4AF37] selection:text-[#060606]"
    >
      {/* خطوط Google Fonts وحركات CSS المخصصة للأنيميشن الملكي */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@300;400;500;600;700;800&display=swap');

        .font-cairo { font-family: 'Cairo', sans-serif; }
        .font-amiri { font-family: 'Amiri', serif; }

        html { scroll-behavior: smooth; }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes spinReverseSlow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes floatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes goldShimmer {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }

        @keyframes marqueeRTL {
          0% { transform: translateX(0%); }
          100% { transform: translateX(50%); }
        }

        @keyframes particleFloat {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.25; }
          50% { transform: translateY(-18px) scale(1.25); opacity: 0.85; }
        }

        .animate-spin-slow {
          animation: spinSlow 28s linear infinite;
        }
        .animate-spin-reverse-slow {
          animation: spinReverseSlow 22s linear infinite;
        }
        .animate-float-gentle {
          animation: floatGentle 5.5s ease-in-out infinite;
        }
        .animate-gold-shimmer {
          background-size: 200% auto;
          animation: goldShimmer 6s linear infinite;
        }
        .animate-marquee-rtl {
          animation: marqueeRTL 26s linear infinite;
        }
        .animate-particle {
          animation: particleFloat 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-spin-slow,
          .animate-spin-reverse-slow,
          .animate-float-gentle,
          .animate-gold-shimmer,
          .animate-marquee-rtl,
          .animate-particle {
            animation: none !important;
          }
        }
      `}</style>

      {/* ====================================================================
          1. شريط التنقل العلوي المتجاوب (Responsive Navbar)
      ==================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? 'bg-[#060504]/95 backdrop-blur-xl border-b border-[#D4AF37]/25 py-2.5 sm:py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* الشعار واسم المحمصة */}
          <a href="#hero" className="flex items-center gap-3 sm:gap-3.5 group shrink-0">
            <RoyalBrandLogo size="sm" className="group-hover:border-[#FFF3C4] transition-colors" />
            <div className="flex flex-col">
              <span className="font-amiri font-bold text-lg sm:text-xl md:text-2xl bg-gradient-to-l from-[#FFF3C4] via-[#D4AF37] to-[#B8860B] bg-clip-text text-transparent leading-tight">
                {BRAND_CONFIG.name}
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-[0.2em] text-[#D4AF37]/75 uppercase">
                {BRAND_CONFIG.englishName}
              </span>
            </div>
          </a>

          {/* روابط سطح المكتب (تظهر فقط من lg فما فوق) */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-sm xl:text-base font-medium text-[#F5EFE6]/85 hover:text-[#F5D77F] transition-colors py-1 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[2px] after:bg-gradient-to-l after:from-[#D4AF37] after:to-[#F5D77F] hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* زر تواصل سريع على الديسكتوب + زر القائمة للهواتف والتابلت */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={BRAND_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D77F] to-[#C59B27] text-[#060504] text-xs sm:text-sm font-extrabold shadow-[0_6px_20px_rgba(212,175,55,0.35)] hover:shadow-[0_8px_26px_rgba(212,175,55,0.55)] transition-all duration-300"
            >
              <PhoneCall className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span dir="ltr">{BRAND_CONFIG.phoneDisplay}</span>
            </a>

            {/* زر فتح/إغلاق قائمة الموبايل والتابلت */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl border border-[#D4AF37]/40 bg-[#120F0B] text-[#F5D77F] hover:bg-[#D4AF37]/15 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* القائمة المنسدلة المتجاوبة للهواتف والتابلت */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-[420px] opacity-100 border-t border-[#D4AF37]/20 mt-2.5' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 pt-3 pb-5 bg-[#090806]/98 space-y-1.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-medium text-[#F5EFE6]/90 hover:text-[#F5D77F] hover:bg-[#D4AF37]/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 px-1">
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D77F] text-[#060504] font-bold text-sm"
              >
                <PhoneCall className="w-4 h-4" />
                <span>تواصل معنا عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ====================================================================
          2. القسم الرئيسي (Hero Section) مع الشعار الدوار وأزرار التواصل المباشر
      ==================================================================== */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden"
      >
        {/* خلفية إضاءة ذهبية سينمائية وجزيئات متلألئة */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-[280px] sm:w-[460px] lg:w-[620px] h-[280px] sm:h-[460px] lg:h-[620px] rounded-full bg-[#D4AF37]/10 blur-[110px]" />
          <div className="absolute bottom-10 left-10 w-[220px] sm:w-[380px] h-[220px] sm:h-[380px] rounded-full bg-[#AA771C]/10 blur-[100px]" />
          {/* جزيئات غبار الذهب */}
          <span className="animate-particle absolute top-32 right-[15%] w-1.5 h-1.5 rounded-full bg-[#F5D77F]" />
          <span
            style={{ animationDelay: '1.2s' }}
            className="animate-particle absolute top-1/2 left-[18%] w-2 h-2 rounded-full bg-[#D4AF37]"
          />
          <span
            style={{ animationDelay: '2.4s' }}
            className="animate-particle absolute bottom-32 right-[35%] w-1.5 h-1.5 rounded-full bg-[#FFF3C4]"
          />
          <span
            style={{ animationDelay: '0.8s' }}
            className="animate-particle hidden sm:block absolute top-44 left-[38%] w-1 h-1 rounded-full bg-[#F5D77F]"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-8 items-center">
            {/* العمود البصري للشعار الملكي (يظهر أولاً على الموبايل لجاذبية فورية، وعلى اليسار في الديسكتوب) */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center justify-center">
              <div className="relative flex items-center justify-center p-4 sm:p-6">
                {/* الحلقة المدارية الخارجية المتقطعة */}
                <div className="animate-spin-slow pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#D4AF37]/45" />
                {/* الحلقة المدارية الداخلية المضيئة */}
                <div className="animate-spin-reverse-slow pointer-events-none absolute inset-2 sm:inset-3 rounded-full border border-[#F5D77F]/30 border-t-[#F5D77F]" />
                {/* هالة ضوئية خلف الشعار */}
                <div className="pointer-events-none absolute inset-6 rounded-full bg-[#D4AF37]/15 blur-2xl" />

                {/* الشعار الرسمي (/logo.jpeg) */}
                <div className="animate-float-gentle relative z-10">
                  <RoyalBrandLogo size="hero" />
                </div>

                {/* وسام عائم صغير */}
                <div className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#120F0B]/95 border border-[#D4AF37]/60 shadow-lg absolute -bottom-1 z-20">
                  <Crown className="w-3.5 h-3.5 text-[#F5D77F]" />
                  <span className="text-xs font-bold text-[#F5D77F]">تحميص يومي فاخر</span>
                </div>
              </div>
            </div>

            {/* العمود النصي وأزرار التواصل المباشر */}
            <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-right">
              {/* شارة علوية */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/35 text-[#F5D77F] text-xs sm:text-sm font-semibold mb-5 sm:mb-6">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>أصالة التحميص الشرقي • فخامة الضيافة الملكية</span>
              </div>

              {/* العنوان الرئيسي المتجاوب */}
              <h1 className="font-amiri font-bold text-3xl sm:text-5xl md:text-6xl xl:text-7xl leading-[1.2] sm:leading-[1.15] tracking-tight mb-5 sm:mb-6">
                <span className="block text-[#F5EFE6]">مرحباً بكم في</span>
                <span className="block mt-1 bg-gradient-to-l from-[#FFF3C4] via-[#D4AF37] to-[#B8860B] bg-clip-text text-transparent animate-gold-shimmer">
                  مملكة المكسرات
                </span>
              </h1>

              {/* الوصف التعريفي */}
              <p className="text-base sm:text-lg md:text-xl text-[#F5EFE6]/80 leading-relaxed max-w-2xl mb-8 sm:mb-9">
                نأخذكم في رحلة من المذاق الأصيل والقرمشة الذهبية؛ حيث ننتقي أجود محاصيل المكسرات العالمية ونحمصها يومياً بشغف وإتقان لتليق بمجالسكم ومناسباتكم الراقية.
              </p>

              {/* أزرار التواصل الاجتماعي المباشرة في أول سكشن (واتساب، فيسبوك، إنستغرام) */}
              <div className="w-full flex flex-col items-center lg:items-start">
                <span className="text-xs sm:text-sm text-[#D4AF37]/90 font-semibold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
                  <span>تواصل معنا مباشرة أو تابع جديد محمصتنا:</span>
                </span>
                <SocialActionButtons />
              </div>

              {/* مؤشرات الثقة المختصرة */}
              <div className="mt-8 sm:mt-10 pt-6 border-t border-[#D4AF37]/15 w-full max-w-2xl grid grid-cols-3 gap-3 sm:gap-6 text-center lg:text-right">
                <div>
                  <p className="font-amiri font-bold text-xl sm:text-2xl md:text-3xl text-[#F5D77F]">100%</p>
                  <p className="text-xs sm:text-sm text-[#F5EFE6]/70 mt-0.5">تحميص يومي طازج</p>
                </div>
                <div>
                  <p className="font-amiri font-bold text-xl sm:text-2xl md:text-3xl text-[#F5D77F]">نخب أول</p>
                  <p className="text-xs sm:text-sm text-[#F5EFE6]/70 mt-0.5">انتقاء يدوي دقيق</p>
                </div>
                <div>
                  <p className="font-amiri font-bold text-xl sm:text-2xl md:text-3xl text-[#F5D77F]">ضيافة</p>
                  <p className="text-xs sm:text-sm text-[#F5EFE6]/70 mt-0.5">تغليف ملكي فاخر</p>
                </div>
              </div>
            </div>
          </div>

          {/* سهم التمرير للأسفل */}
          <div className="mt-10 sm:mt-14 flex justify-center">
            <a
              href="#story"
              aria-label="اكتشف المزيد"
              className="inline-flex flex-col items-center gap-1 text-[#D4AF37]/75 hover:text-[#F5D77F] transition-colors"
            >
              <span className="text-xs">اكتشف عالمنا</span>
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. شريط القيم الذهبي المتحرك (Infinite Marquee)
      ==================================================================== */}
      <div className="relative py-3.5 sm:py-4 bg-gradient-to-r from-[#120E08] via-[#1D160B] to-[#120E08] border-y border-[#D4AF37]/30 overflow-hidden select-none">
        <div className="flex w-max animate-marquee-rtl">
          {[0, 1].map((loopIndex) => (
            <div key={loopIndex} className="flex items-center gap-8 sm:gap-12 px-4 sm:px-6">
              <span className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#F5D77F]">
                <Crown className="w-4 h-4 text-[#D4AF37]" />
                تحميص يومي طازج على نار هادئة
              </span>
              <span className="text-[#D4AF37]/50">✦</span>
              <span className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#F5EFE6]">
                <Gem className="w-4 h-4 text-[#D4AF37]" />
                أجود المحاصيل العالمية والشرقية
              </span>
              <span className="text-[#D4AF37]/50">✦</span>
              <span className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#F5D77F]">
                <Award className="w-4 h-4 text-[#D4AF37]" />
                تغليف ملكي يحفظ القرمشة والعبير
              </span>
              <span className="text-[#D4AF37]/50">✦</span>
              <span className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#F5EFE6]">
                <HeartHandshake className="w-4 h-4 text-[#D4AF37]" />
                عنوان الكرم في مجالس الضيافة
              </span>
              <span className="text-[#D4AF37]/50">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ====================================================================
          4. قسم قصتنا وفن التحميص (About & Craftsmanship)
      ==================================================================== */}
      <section id="story" className="py-16 sm:py-24 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
            {/* الجانب التعريفي */}
            <RevealOnScroll>
              <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs sm:text-sm font-bold tracking-wider mb-3">
                <Flame className="w-4 h-4" />
                <span>فلسفة مملكة المكسرات</span>
              </div>
              <h2 className="font-amiri font-bold text-3xl sm:text-4xl md:text-5xl text-[#F5EFE6] leading-tight mb-5">
                حيث يتحول التحميص إلى{' '}
                <span className="bg-gradient-to-l from-[#FFF3C4] via-[#D4AF37] to-[#AA771C] bg-clip-text text-transparent">
                  فنٍ ملكي أصيل
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#F5EFE6]/80 leading-relaxed mb-5">
                في <strong className="text-[#F5D77F]">مملكة المكسرات</strong>، نؤمن بأن كل حبة مكسرات تحمل حكاية أرضها وموسم حصادها. لذلك نبدأ رحلتنا باختيار أرقى المحاصيل من مصادرها الأصلية، ونمنحها عناية فائقة في التحميص اليومي المتوازن.
              </p>
              <p className="text-sm sm:text-base text-[#F5EFE6]/70 leading-relaxed mb-8">
                نبتعد عن أساليب التحميص السريع التي تفقد الحبة قيمتها؛ لنعتمد درجات حرارة دقيقة تحافظ على الزيوت الطبيعية، اللون الذهبي الجذاب، والقرمشة التي تأسرك من الحبة الأولى.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D77F] text-[#060504] font-bold text-sm sm:text-base shadow-[0_8px_24px_rgba(212,175,55,0.28)] hover:shadow-[0_12px_30px_rgba(212,175,55,0.45)] transition-all"
                >
                  <span>استكشف تشكيلتنا الفاخرة</span>
                  <ArrowUpLeft className="w-4 h-4" />
                </a>
              </div>
            </RevealOnScroll>

            {/* شبكة المزايا المتجاوبة (1 عمود على الهواتف الصغيرة، 2 عمود من sm فما فوق) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {[
                {
                  icon: Flame,
                  title: 'تحميص يومي طازج',
                  desc: 'نحمص كميات مدروسة يومياً لضمان وصول المكسرات إليكم بأعلى درجات الطزاجة والقرمشة.'
                },
                {
                  icon: ShieldCheck,
                  title: 'معايير نقاء صارمة',
                  desc: 'فرز يدوي وآلي دقيق يضمن خلو تشكيلتنا من أي شوائب أو حبات غير مكتملة النضج.'
                },
                {
                  icon: Crown,
                  title: 'ضيافة تليق بالنخبة',
                  desc: 'تجهيز خاص للمناسبات، الأفراح، المجالس الرسمية، وعلب الإهداء الملكية.'
                },
                {
                  icon: Sparkles,
                  title: 'نكهات متوازنة',
                  desc: 'تتبيلات طبيعية مدروسة تبرز مذاق المكسرات الأصلي دون أن تطغى عليه.'
                }
              ].map((feature, idx) => {
                const IconComponent = feature.icon;
                return (
                  <RevealOnScroll key={feature.title} delay={idx * 100}>
                    <div className="h-full p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-[#13100B] to-[#0B0907] border border-[#D4AF37]/25 hover:border-[#D4AF37]/65 transition-all duration-300 group shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
                      <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/35 flex items-center justify-center text-[#F5D77F] mb-4 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#060504] transition-all duration-300">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h3 className="font-amiri font-bold text-xl sm:text-2xl text-[#F5EFE6] mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-[#F5EFE6]/70 leading-relaxed">{feature.desc}</p>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. معرض التشكيلة الملكية (Showcase Gallery - بدون أسعار أو متجر)
      ==================================================================== */}
      <section
        id="collection"
        className="py-16 sm:py-24 lg:py-28 bg-gradient-to-b from-[#060504] via-[#0D0B08] to-[#060504] border-y border-[#D4AF37]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* رأس القسم */}
          <RevealOnScroll className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F5D77F] text-xs sm:text-sm font-semibold mb-4">
              <Gem className="w-4 h-4 text-[#D4AF37]" />
              <span>معرض الأصناف الفاخرة</span>
            </div>
            <h2 className="font-amiri font-bold text-3xl sm:text-4xl md:text-5xl text-[#F5EFE6] mb-4">
              تشكيلتنا{' '}
              <span className="bg-gradient-to-l from-[#FFF3C4] via-[#D4AF37] to-[#AA771C] bg-clip-text text-transparent">
                الملكية المختارة
              </span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#F5EFE6]/75 leading-relaxed">
              نستعرض لكم نخبة من أرقى أصناف المكسرات المحمصة بعناية في محمصتنا، كل صنف يروي قصة جودة لا تقبل المساومة.
            </p>
          </RevealOnScroll>

          {/* شبكة البطاقات المتجاوبة: 1 عمود موبايل، 2 تابلت، 3 شاشات كبيرة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
            {ROYAL_SHOWCASE.map((item, idx) => (
              <RevealOnScroll key={item.id} delay={(idx % 3) * 110}>
                <article className="group relative h-full flex flex-col rounded-3xl bg-gradient-to-b from-[#15110C] via-[#0E0B08] to-[#090806] border border-[#D4AF37]/25 hover:border-[#D4AF37]/75 p-6 sm:p-7 transition-all duration-500 hover:-translate-y-1.5 shadow-[0_14px_35px_rgba(0,0,0,0.55)] hover:shadow-[0_20px_45px_rgba(212,175,55,0.14)] overflow-hidden">
                  {/* إضاءة خلفية ناعمة عند التمرير */}
                  <div className="pointer-events-none absolute -top-20 -left-20 w-44 h-44 rounded-full bg-[#D4AF37]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* الشارة العلوية */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/12 border border-[#D4AF37]/35 text-[#F5D77F] text-xs font-bold">
                      <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                      {item.badge}
                    </span>
                    <span className="text-xs text-[#F5EFE6]/50 font-medium">نخب ملكي</span>
                  </div>

                  {/* الرسم الفني للصنف */}
                  <div className="my-2 py-5 rounded-2xl bg-[#080705]/90 border border-[#D4AF37]/15 flex items-center justify-center group-hover:border-[#D4AF37]/40 transition-colors">
                    <div className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                      <NutArtIllustration type={item.illustration} />
                    </div>
                  </div>

                  {/* التفاصيل النصية */}
                  <div className="mt-5 flex-1 flex flex-col">
                    <h3 className="font-amiri font-bold text-2xl sm:text-3xl text-[#F5EFE6] group-hover:text-[#F5D77F] transition-colors mb-2">
                      {item.title}
                    </h3>

                    <div className="space-y-1.5 mb-4 text-xs sm:text-sm">
                      <p className="flex items-center gap-2 text-[#D4AF37]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{item.origin}</span>
                      </p>
                      <p className="flex items-center gap-2 text-[#F5EFE6]/75">
                        <Flame className="w-4 h-4 shrink-0 text-[#D4AF37]" />
                        <span>{item.roastStyle}</span>
                      </p>
                    </div>

                    <p className="text-sm text-[#F5EFE6]/70 leading-relaxed mt-auto pt-3 border-t border-[#D4AF37]/15">
                      {item.description}
                    </p>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. مراحل التحميص الملكي (Responsive Timeline)
      ==================================================================== */}
      <section id="process" className="py-16 sm:py-24 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs sm:text-sm font-bold text-[#D4AF37] tracking-wider">
              رحلة الجودة والإتقان
            </span>
            <h2 className="font-amiri font-bold text-3xl sm:text-4xl md:text-5xl text-[#F5EFE6] mt-2 mb-4">
              كيف نصنع{' '}
              <span className="bg-gradient-to-l from-[#FFF3C4] via-[#D4AF37] to-[#AA771C] bg-clip-text text-transparent">
                التميز في كل حبة؟
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#F5EFE6]/75">
              أربع خطوات مدروسة بعناية تضمن وصول المكسرات إليكم بأعلى مستويات النكهة والقرمشة.
            </p>
          </RevealOnScroll>

          {/* شبكة المراحل: عمودية متناسقة على الموبايل، 2 على التابلت، 4 أفقية على الديسكتوب */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {/* خط رابط ذهبي يظهر فقط على الشاشات الكبيرة */}
            <div className="hidden lg:block pointer-events-none absolute top-11 inset-x-12 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/50 to-transparent" />

            {ROASTING_STEPS.map((item, idx) => (
              <RevealOnScroll key={item.step} delay={idx * 120}>
                <div className="relative h-full p-6 rounded-2xl bg-[#100D09] border border-[#D4AF37]/25 hover:border-[#D4AF37]/65 transition-all duration-300 flex flex-col items-center lg:items-start text-center lg:text-right">
                  <div className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#996515] text-[#060504] font-amiri font-bold text-xl flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)] mb-5">
                    {item.step}
                  </div>
                  <h3 className="font-amiri font-bold text-xl sm:text-2xl text-[#F5D77F] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#F5EFE6]/75 leading-relaxed">{item.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. قسم التواصل والزيارة (Contact & Social Hub)
      ==================================================================== */}
      <section id="contact" className="pt-16 pb-20 sm:pt-24 sm:pb-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="relative rounded-3xl bg-gradient-to-br from-[#17120B] via-[#0E0B08] to-[#080705] border border-[#D4AF37]/40 p-6 sm:p-10 lg:p-14 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
              {/* زخرفة ضوئية */}
              <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#D4AF37]/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#AA771C]/15 blur-3xl" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* دعوة التواصل */}
                <div className="lg:col-span-7 text-center lg:text-right">
                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-5">
                    <RoyalBrandLogo size="md" />
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F5D77F] text-xs sm:text-sm font-bold">
                      <Crown className="w-4 h-4" />
                      <span>يسعدنا تواصلكم وتشريفكم</span>
                    </div>
                  </div>
                  <h2 className="font-amiri font-bold text-3xl sm:text-4xl md:text-5xl text-[#F5EFE6] leading-tight mb-4">
                    تواصل مع{' '}
                    <span className="bg-gradient-to-l from-[#FFF3C4] via-[#D4AF37] to-[#AA771C] bg-clip-text text-transparent">
                      مملكة المكسرات
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-[#F5EFE6]/80 leading-relaxed mb-7 max-w-2xl mx-auto lg:mx-0">
                    للاستفسار عن تشكيلات الضيافة، تجهيز المناسبات الخاصة، أو متابعة أحدث إصدارات المحمصة اليومية، يسعدنا تواصلكم المباشر عبر منصاتنا الرسمية.
                  </p>

                  {/* أزرار التواصل الاجتماعي المتجاوبة */}
                  <div className="flex justify-center lg:justify-start">
                    <SocialActionButtons />
                  </div>
                </div>

                {/* بطاقة معلومات الموقع وساعات العمل */}
                <div className="lg:col-span-5">
                  <div className="p-6 sm:p-7 rounded-2xl bg-[#090806]/90 border border-[#D4AF37]/30 space-y-5">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#F5D77F] shrink-0 mt-0.5">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base sm:text-lg text-[#F5D77F]">موقع المحمصة</h3>
                        <p className="text-sm text-[#F5EFE6]/80 mt-0.5">{BRAND_CONFIG.location}</p>
                      </div>
                    </div>

                    <div className="h-[1px] bg-[#D4AF37]/15" />

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#F5D77F] shrink-0 mt-0.5">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base sm:text-lg text-[#F5D77F]">أوقات العمل</h3>
                        <p className="text-sm text-[#F5EFE6]/80 mt-0.5">{BRAND_CONFIG.workingHours}</p>
                      </div>
                    </div>

                    <div className="h-[1px] bg-[#D4AF37]/15" />

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#F5D77F] shrink-0 mt-0.5">
                        <PhoneCall className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base sm:text-lg text-[#F5D77F]">الخط المباشر والواتساب</h3>
                        <a
                          href={BRAND_CONFIG.phoneHref}
                          dir="ltr"
                          className="inline-block text-base font-bold text-[#F5EFE6] hover:text-[#F5D77F] transition-colors mt-0.5 text-right"
                        >
                          {BRAND_CONFIG.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}