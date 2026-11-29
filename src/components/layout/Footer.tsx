"use client"
import React, { useState, useEffect } from 'react';
import { Phone, Mail, Facebook, Twitter, Linkedin, Instagram, Youtube, FileText, Send, Video, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useLang } from '@/lib/LangContext';

export default function Footer() {
  const { lang } = useLang();

  // Live date for the ticker bar
  const [now, setNow] = useState('');
  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    };
    setNow(fmt());
    const id = setInterval(() => setNow(fmt()), 60000);
    return () => clearInterval(id);
  }, []);

  const tickerItems = [
    'Landmark 5-Year Urban Renewal Program Launched',
    'City Administration Focuses on Good Governance',
    'New One-Stop Service Center Now Open for Citizens',
    'Dessie Smart City 2025 Initiative Underway',
    'Investment Opportunities in Industrial Zone Available',
  ];

  return (
    <footer className="mt-auto bg-[#0d4a28] dark:bg-[#060e06]">
      <div className="tricolor-stripe" />

      {/* ── News Ticker Bar (matches screenshot green bar) ── */}
      <div className="bg-[#1a6b3c] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 flex items-center h-10 gap-0 overflow-hidden">
          {/* Label */}
          <div className="shrink-0 bg-[#0d4a28] text-white text-xs font-bold px-4 h-full flex items-center tracking-wide whitespace-nowrap mr-4">
            {lang === 'am' ? 'ዜና ዝማኔዎች' : 'City dop News & Updates'}
          </div>
          {/* Scrolling ticker */}
          <div className="flex-1 overflow-hidden relative">
            <div className="ticker-scroll flex gap-16 whitespace-nowrap animate-ticker">
              {[...tickerItems, ...tickerItems].map((item, i) => (
                <span key={i} className="text-white/90 text-xs font-medium">
                  <span className="text-[#c8a415] mr-2">◆</span>{item}
                </span>
              ))}
            </div>
          </div>
          {/* Live date */}
          <div className="shrink-0 text-white/80 text-xs font-medium pl-4 whitespace-nowrap hidden sm:block">
            {now}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Column 1: Logo */}
          <div className="col-span-2 md:col-span-1 mb-4 md:mb-0">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/dessie-logo.png"
                alt="Dessie City Administration Logo"
                className="h-14 w-auto object-contain mix-blend-multiply"
                style={{ filter: 'contrast(1.1)' }}
              />
              <div className="leading-tight">
                <span className="text-green-400 font-bold text-xl tracking-wide">DESSIE</span>
                <br />
                <span className="text-[0.6rem] tracking-[0.12em] text-white/50 uppercase font-medium">City Administration</span>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-4">
              Dessie, Amhara Region<br />
              Ethiopia
            </p>
            <div className="flex items-center gap-2 text-sm text-white/50">
              <Phone className="w-3.5 h-3.5" />
              <span>+251-33-111-XXXX</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/50 mt-1">
              <Mail className="w-3.5 h-3.5" />
              <span>info@dessiecity.gov.et</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">{lang === 'am' ? 'ፈጣን አገናኞች' : 'Quick Links'}</h4>
            <ul className="space-y-2">
              {[
                { en: 'Home', am: 'ዋና ገጽ', href: '/' },
                { en: 'About Dessie', am: 'ስለ ደሴ', href: '/about' },
                { en: "Mayor's Office", am: 'የከንቲባ ቢሮ', href: '/mayor' },
                { en: 'All Services', am: 'ሁሉም አገልግሎቶች', href: '/services' },
                { en: 'Announcements', am: 'ማስታወቂያዎች', href: '/news' },
                { en: 'Contact Us', am: 'ያግኙን', href: '/contact' },
              ].map((link) => (
                <li key={link.en}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-green-400 transition-colors"
                  >
                    {lang === 'am' ? link.am : link.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">{lang === 'am' ? 'አገልግሎቶች' : 'Services'}</h4>
            <ul className="space-y-2">
              {[
                { en: 'Birth Registration', am: 'የልደት ምዝገባ', id: 'Birth Registration' },
                { en: 'Business License', am: 'የንግድ ፈቃድ', id: 'Business License' },
                { en: 'Building Permit', am: 'የግንባታ ፈቃድ', id: 'Building Permit' },
                { en: 'Land Services', am: 'የመሬት አገልግሎቶች', id: 'Land Services' },
                { en: 'Tax Payment', am: 'ግብር ክፍያ', id: 'Tax Payment' },
              ].map((svc) => (
                <li key={svc.en}>
                  <Link
                    href={`/services/${encodeURIComponent(svc.id)}`}
                    className="text-sm text-white/50 hover:text-green-400 transition-colors"
                  >
                    {lang === 'am' ? svc.am : svc.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">{lang === 'am' ? 'ሰነዶች' : 'Resources'}</h4>
            <ul className="space-y-2">
              {[
                { en: 'Proclamations', am: 'አዋጆች' },
                { en: 'Regulations', am: 'ደንቦች' },
                { en: 'Official Documents', am: 'ይፋዊ ሰነዶች' },
                { en: 'Application Forms', am: 'ማመልከቻ ቅጾች' },
                { en: 'Annual Reports', am: 'ዓመታዊ ሪፖርቶች' },
                { en: 'City Plans', am: 'የከተማ እቅዶች' },
              ].map((res) => (
                <li key={res.en}>
                  <button
                    onClick={() => { document.getElementById('resources-section')?.scrollIntoView({ behavior: 'smooth' }) }}
                    className="text-sm text-white/50 hover:text-green-400 transition-colors flex items-center gap-1.5"
                  >
                    <FileText className="w-3 h-3" /> {lang === 'am' ? res.am : res.en}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Connect */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">{lang === 'am' ? 'ያግኙን' : 'Connect'}</h4>
            <div className="flex gap-2 mb-4 flex-wrap">
              {[
                { Icon: Facebook, href: 'https://www.facebook.com/DessieCityAdministrationCommunicationAffairsOffice/' },
                { Icon: Send, href: 'https://t.me/dessiecityadminstration' },
                { Icon: Video, href: 'https://vm.tiktok.com/ZMkdcEx16/' },
                { Icon: Youtube, href: 'https://youtu.be/y5y5l_PaKfM?si=inJ8KYCEipJ6pDWBb' },
                { Icon: Twitter, href: 'https://twitter.com/Dessieadmcom?s=09' },
                { Icon: MessageCircle, href: 'https://chat.whatsapp.com/CosS5afsqLH1OtlwPaNrNa' },
                { Icon: Linkedin, href: 'https://www.linkedin.com/in/meseret-akalu-76363121b/' }
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 transition-transform hover:scale-110 group"
                  aria-label="Social media"
                >
                  <Icon className="w-5 h-5 text-white/70 group-hover:text-green-400 transition-colors" />
                </a>
              ))}
            </div>
            <p className="text-sm text-white/50 mb-3">{lang === 'am' ? 'በኢሜይል ዝማኔዎችን ያግኙ' : 'Get updates via email'}</p>
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); /* handled by parent or hook */ }}>
              <input
                type="email"
                placeholder={lang === 'am' ? 'የኢሜይል አድራሻ' : 'Email address'}
                className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-green-400 w-full"
              />
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-400 text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                {lang === 'am' ? 'ይመዝገቡ' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6">
          {/* ── Bottom info row (matches screenshot) ── */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-white/10">
            {/* Quick Links */}
            <div>
              <span className="text-white/60 text-xs font-bold uppercase tracking-wider block mb-1">
                {lang === 'am' ? 'ፈጣን አገናኞች' : 'Quick Links'}
              </span>
              <span className="text-white/40 text-xs">
                {lang === 'am' ? 'ደሴ ከተማ አስተዳደር ሁሉም መብቶች' : 'Dessie City Administration All Rights Portal'}
              </span>
            </div>
            {/* Emergency Contacts */}
            <div>
              <span className="text-white/60 text-xs font-bold uppercase tracking-wider block mb-1">
                {lang === 'am' ? 'አስቸኳይ ጥሪዎች' : 'Emergency Contacts'}
              </span>
              <span className="text-white/40 text-xs">
                {lang === 'am' ? 'አስቸኳይ ጥሪዎች ኒጊቭ' : 'Emergency Contacts Nigive Reserved'}
              </span>
            </div>
            {/* Social icons */}
            <div className="flex items-center gap-2 sm:justify-end">
              {[
                { Icon: Facebook, href: 'https://www.facebook.com/DessieCityAdministrationCommunicationAffairsOffice/', label: 'Facebook', bg: '#1877F2' },
                { Icon: Twitter, href: 'https://twitter.com/Dessieadmcom', label: 'Twitter', bg: '#000000' },
                { Icon: Linkedin, href: 'https://www.linkedin.com/in/meseret-akalu-76363121b/', label: 'LinkedIn', bg: '#0A66C2' },
                { Icon: Youtube, href: 'https://youtu.be/y5y5l_PaKfM', label: 'YouTube', bg: '#FF0000' },
                { Icon: Instagram, href: '#', label: 'Instagram', bg: '#E1306C' },
              ].map(({ Icon, href, label, bg }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={label}
                  className="w-7 h-7 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:opacity-90"
                  style={{ backgroundColor: bg }}>
                  <Icon className="w-3.5 h-3.5 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Copyright line ── */}
          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/40 text-center">
              &copy; {new Date().getFullYear()} Dessie City Administration. All Rights Reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-white/35">
              <Link href="/privacy" className="hover:text-green-400 transition-colors">{lang === 'am' ? 'የግላዊነት ፖሊሲ' : 'Privacy Policy'}</Link>
              <span className="text-white/20">|</span>
              <Link href="/terms" className="hover:text-green-400 transition-colors">{lang === 'am' ? 'የአገልግሎት ውሎች' : 'Terms'}</Link>
              <span className="text-white/20">|</span>
              <Link href="/accessibility" className="hover:text-green-400 transition-colors">{lang === 'am' ? 'ተደራሽነት' : 'Accessibility'}</Link>
              <span className="text-white/20">|</span>
              <Link href="/sitemap" className="hover:text-green-400 transition-colors">{lang === 'am' ? 'የጣቢያ ካርታ' : 'Sitemap'}</Link>
              <span className="text-white/20">|</span>
              <span className="text-white/35">
                {lang === 'am' ? 'በ' : 'By'}{' '}
                <a href="https://www.linkedin.com/in/meseret-akalu-76363121b/" target="_blank" rel="noopener noreferrer" className="font-semibold text-white/60 hover:text-green-400 transition-colors">Meseret Akalu</a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
