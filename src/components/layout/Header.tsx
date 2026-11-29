"use client"
import React, { useState, useRef } from 'react';
import {
  Phone, Mail, Facebook, Twitter, Linkedin, Youtube,
  Search, Sun, Moon, Menu, ChevronDown, Languages,
  Home as HomeIcon, Info, Crown, Settings, Bell, PhoneCall, Newspaper,
  Briefcase, Gavel, FolderOpen, Mountain, Hotel, Baby, FileCheck,
  Building, MapPin, Receipt, Heart, Stethoscope, GraduationCap,
  Bus, Droplets, MessageSquareWarning, CalendarDays,
  Users, Monitor, FileText, Send, Video, MessageCircle, Landmark, Wheat, Factory
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useLang } from '@/lib/LangContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

type NavItem = {
  id: string;
  label: string;
  children?: NavItem[];
  items?: NavItem[];
};

export default function Header({ navItems }: { navItems: NavItem[] }) {
  const { lang, toggle } = useLang();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleDropdownEnter = (label: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setOpenDropdown(label);
  };
  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 180);
  };

  const navIcons: Record<string, React.ElementType> = {
    'HOME': HomeIcon, 'ABOUT': Info, 'MAYOR': Crown,
    'SERVICES': Settings, 'ANNOUNCEMENTS': Bell, 'CONTACT': PhoneCall,
    'News & Media': Newspaper, 'Vacancies': Briefcase, 'Bids & Tenders': Gavel,
    'City Projects': FolderOpen, 'Tourism & Culture': Mountain, 'Hotels': Hotel,
    'All Services': Settings, 'Smart City': Monitor,
    'Structure': Building, 'Cabinet Members': Users, "Mayor's Profile": Crown,
    'Birth Registration': Baby, 'Business License': FileCheck,
    'Building Permit': Building, 'Land Services': MapPin, 'Tax Payment': Receipt,
    'Health Services': Stethoscope, 'Education': GraduationCap,
    'Transportation': Bus, 'Water & Electricity': Droplets,
    'Complaints': MessageSquareWarning, 'Appointments': CalendarDays,
  };

  const navLabel = (label: string): string => {
    if (lang === 'en') return label;
    const map: Record<string, string> = {
      'HOME': 'ዋና ገጽ', 'ABOUT': 'ስለ ከተማ', 'MAYOR': 'ከንቲባ',
      'SERVICES': 'አገልግሎቶች', 'ANNOUNCEMENTS': 'ማስታወቂያዎች', 'CONTACT': 'ያግኙን',
      'All Services': 'ሁሉም አገልግሎቶች', 'News & Media': 'ዜናዎች',
      'Vacancies': 'ክፍት ቦታዎች', 'Bids & Tenders': 'ጨረታዎች',
      'City Projects': 'የከተማ ፕሮጀክቶች', 'Tourism & Culture': 'ቱሪዝምና ባህል',
      'Hotels': 'ሆቴሎች', 'Birth Registration': 'የልደት ምዝገባ',
      'Business License': 'የንግድ ፈቃድ', 'Building Permit': 'የግንባታ ፈቃድ',
      'Land Services': 'የመሬት አገልግሎቶች', 'Tax Payment': 'ግብር ክፍያ',
      'Health Services': 'የጤና አገልግሎቶች', 'Education': 'ትምህርት',
      'Transportation': 'ትራንስፖርት', 'Water & Electricity': 'ውሃና ኤሌክትሪክ',
      'Complaints & Feedback': 'ቅሬታዎች', 'Appointments': 'ቀጠሮዎች',
      "Mayor's Profile": 'የከንቲባ ፕሮፋይል', 'Cabinet Members': 'ካቢኔ አባላት',
      'About Dessie': 'ስለ ደሴ', "Mayor's Office": 'የከንቲባ ቢሮ',
      'Contact Us': 'ያግኙን', 'Smart City': 'ስማርት ሲቲ', 'Structure': 'መዋቅር',
    };
    return map[label] || label;
  };

  const resolveHref = (id: string, label: string) => {
    if (id === 'home' || id === 'HOME') return '/';
    if (id === 'service-detail') return `/services/${encodeURIComponent(label)}`;
    if (id === 'vacancy-detail') return `/vacancies/${encodeURIComponent(label)}`;
    if (id === 'news-detail') return `/news/${encodeURIComponent(label)}`;
    if (id === 'bids-detail') return `/bids/${encodeURIComponent(label)}`;
    if (id === 'vacancy') return '/vacancies';
    return `/${id.toLowerCase()}`;
  };

  const isActive = (id: string, label?: string) => {
    const href = resolveHref(id, label || '');
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href);
  };

  const navigateTo = (href: string) => {
    router.push(href);
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    const q = searchQuery.toLowerCase();
    setSearchOpen(false);
    if (q.includes('news') || q.includes('press')) navigateTo('/news');
    else if (q.includes('job') || q.includes('vacancy')) navigateTo('/vacancies');
    else if (q.includes('bid') || q.includes('tender')) navigateTo('/bids');
    else if (q.includes('hotel')) navigateTo('/hotels');
    else if (q.includes('service') || q.includes('license')) navigateTo('/services');
    else if (q.includes('mayor') || q.includes('cabinet')) navigateTo('/mayor');
    else if (q.includes('project')) navigateTo('/projects');
    else if (q.includes('about')) navigateTo('/about');
    else if (q.includes('contact')) navigateTo('/contact');
    else if (q.includes('tourism')) navigateTo('/tourism');
    else navigateTo('/services');
  };

  // Primary nav items — displayed in the dark nav bar
  const primaryNavItems = [
    { id: 'home',     label: 'Home',                          icon: HomeIcon  },
    { id: 'about',    label: 'About Dessie',                  icon: Info      },
    { id: 'services', label: 'Public Services',               icon: Settings  },
    { id: 'projects', label: 'Investment & Trade',            icon: Landmark  },
    { id: 'tourism',  label: 'Tourism',                       icon: Mountain  },
    { id: 'news',     label: 'Media',                         icon: Newspaper },
    { id: 'contact',  label: 'Contact',                       icon: PhoneCall },
  ];

  return (
    <>
      {/* ══════════════ TOP UTILITY BAR ══════════════ */}
      <div className="bg-[#0d4a28] text-white text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 text-white/65">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3 h-3" /> +251-33-111-XXXX
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3 h-3" /> info@dessiecity.gov.et
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/35 text-[0.6rem] uppercase tracking-widest">Follow:</span>
            {[
              { Icon: Facebook, href: 'https://www.facebook.com/DessieCityAdministrationCommunicationAffairsOffice/' },
              { Icon: Send,     href: 'https://t.me/dessiecityadminstration' },
              { Icon: Youtube,  href: 'https://youtu.be/y5y5l_PaKfM' },
              { Icon: Twitter,  href: 'https://twitter.com/Dessieadmcom' },
              { Icon: MessageCircle, href: 'https://chat.whatsapp.com/CosS5afsqLH1OtlwPaNrNa' },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center transition-all hover:scale-110">
                <Icon className="w-2.5 h-2.5" />
              </a>
            ))}
            <span className="w-px h-3 bg-white/20 mx-1" />
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button onClick={toggle} className="flex items-center gap-1 text-white/65 hover:text-white transition-colors px-1.5 py-0.5 rounded hover:bg-white/10">
                    <Languages className="w-3 h-3" />
                    {lang === 'en' ? 'አማርኛ' : 'EN'}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom">{lang === 'en' ? 'ወደ አማርኛ ቀይር' : 'Switch to English'}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-1 rounded hover:bg-white/10 transition-colors" aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#c8a415]" /> : <Moon className="w-3.5 h-3.5 text-white/65" />}
            </button>
          </div>
        </div>
      </div>

      {/* ══════════════ LOGO / BRAND BAR — sticky so it stays on scroll ══════════════ */}
      <div className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative">
              <img src="/official-logo.png" alt="Dessie City Administration" className="h-12 w-12 md:h-14 md:w-14 object-contain drop-shadow-sm" />
            </div>
            <div className="leading-snug hidden sm:block">
              <div className="text-[#1a1a2e] font-black text-base md:text-[1.15rem] tracking-wide uppercase leading-tight group-hover:text-[#0d4a28] transition-colors">
                Dessie City Administration Portal
              </div>
              <div className="text-[0.65rem] text-[#888] italic font-medium tracking-wide">
                Restoring Dessie to Its Historic Glory
              </div>
            </div>
          </Link>

          {/* Desktop nav — inline, right-aligned */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {primaryNavItems.map((item) => {
              const active = isActive(item.id, item.label);
              return (
                <Link key={item.id} href={resolveHref(item.id, item.label)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[0.78rem] font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#0d4a28] text-white shadow-sm'
                      : 'text-[#333] hover:text-[#0d4a28] hover:bg-[#0d4a28]/8'
                  }`}>
                  <item.icon className="w-3.5 h-3.5 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: search + mobile */}
          <div className="flex items-center gap-1.5 shrink-0">
            <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
              <DialogTrigger asChild>
                <button className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors" aria-label="Search">
                  <Search className="w-4 h-4 text-[#0d4a28]" />
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <div className="flex flex-col gap-4">
                  <h3 className="text-lg font-bold flex items-center gap-2 text-[#0d4a28]">
                    <Search className="w-5 h-5" /> Search Dessie City
                  </h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSearch()}
                      placeholder="Search services, news, vacancies…" className="pl-10 h-12 text-base" autoFocus />
                  </div>
                  <button onClick={handleSearch} className="bg-[#0d4a28] text-white py-2 rounded-lg font-semibold hover:bg-[#1a6b3c] transition-colors">Search</button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Mobile sheet */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <button className="xl:hidden h-9 w-9 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors" aria-label="Menu">
                  <Menu className="w-5 h-5 text-[#0d4a28]" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 pt-8 overflow-y-auto bg-white">
                {/* Brand in sheet */}
                <div className="flex items-center gap-2 mb-6 px-2">
                  <img src="/official-logo.png" alt="Logo" className="h-10 w-10 object-contain" />
                  <span className="font-black text-sm text-[#0d4a28] uppercase leading-tight">Dessie City<br/>Administration</span>
                </div>
                {/* Lang toggle */}
                <button onClick={toggle} className="w-full flex items-center gap-2 px-4 py-2.5 mb-4 rounded-xl bg-[#f0fdf4] text-[#0d4a28] text-sm font-semibold border border-[#1a6b3c]/20 hover:bg-[#dcfce7] transition-colors">
                  <Languages className="w-4 h-4" />
                  {lang === 'en' ? 'Switch to አማርኛ' : 'Switch to English'}
                </button>
                <nav className="flex flex-col gap-1">
                  {primaryNavItems.map((item) => (
                    <button key={item.id} onClick={() => navigateTo(resolveHref(item.id, item.label))}
                      className={`w-full px-4 py-3 text-left flex items-center gap-3 rounded-xl transition-colors text-sm font-semibold ${
                        isActive(item.id, item.label) ? 'text-white bg-[#0d4a28]' : 'text-gray-700 hover:text-[#0d4a28] hover:bg-[#0d4a28]/8'
                      }`}>
                      <item.icon className="w-4 h-4 shrink-0" />
                      {item.label}
                    </button>
                  ))}
                </nav>
                {navItems.length > 0 && (
                  <>
                    <div className="text-[0.6rem] uppercase tracking-widest text-gray-400 font-bold px-4 mt-5 mb-2">More Pages</div>
                    <nav className="flex flex-col gap-0.5">
                      {navItems.map((item) => {
                        const NavIcon = navIcons[item.label] || HomeIcon;
                        const hasDropdown = (item.children?.length || 0) + (item.items?.length || 0) > 0;
                        return (
                          <div key={item.label}>
                            <button onClick={() => hasDropdown ? setOpenDropdown(openDropdown === item.label ? null : item.label) : navigateTo(resolveHref(item.id, item.label))}
                              className="w-full px-4 py-2.5 text-left flex items-center gap-3 rounded-xl text-sm text-gray-600 hover:text-[#0d4a28] hover:bg-[#0d4a28]/5 transition-colors">
                              <NavIcon className="w-4 h-4 shrink-0 text-[#0d4a28]/60" />
                              <span className="flex-1 font-medium">{navLabel(item.label)}</span>
                              {hasDropdown && <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`} />}
                            </button>
                            {hasDropdown && openDropdown === item.label && (
                              <div className="pl-11 flex flex-col gap-0.5 mb-1">
                                {(item.children || item.items || []).map(child => {
                                  const ChildIcon = navIcons[child.label] || FileText;
                                  return (
                                    <button key={child.label} onClick={() => navigateTo(resolveHref(child.id, child.label))}
                                      className="w-full text-left px-3 py-2 text-xs text-gray-500 hover:text-[#0d4a28] hover:bg-[#0d4a28]/5 rounded-lg flex items-center gap-2 transition-colors">
                                      <ChildIcon className="w-3.5 h-3.5" />{navLabel(child.label)}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </nav>
                  </>
                )}
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* ══════════════ DARK NAV BAR — below the logo bar, NOT sticky, scrolls with page ══════════════ */}
        <nav className="bg-[#1a2744] hidden md:block border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 flex items-center">
            {primaryNavItems.map((item) => {
              const active = isActive(item.id, item.label);
              return (
                <Link key={item.id} href={resolveHref(item.id, item.label)}
                  className={`relative flex items-center gap-1.5 px-4 py-3 text-[0.78rem] font-medium transition-all whitespace-nowrap group ${
                    active
                      ? 'text-white'
                      : 'text-white/75 hover:text-white'
                  }`}>
                  {/* Gold left-border highlight on active */}
                  {active && <span className="absolute left-0 top-1/4 bottom-1/4 w-0.5 bg-[#c8a415] rounded-r-full" />}
                  {/* Gold background pill on active */}
                  {active && <span className="absolute inset-0 bg-white/10 rounded-none" />}
                  <item.icon className={`w-3.5 h-3.5 shrink-0 relative z-10 ${active ? 'text-[#c8a415]' : 'text-white/50 group-hover:text-white/80'}`} />
                  <span className="relative z-10">{item.label}</span>
                  {/* Hover underline */}
                  {!active && <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#c8a415] scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />}
                </Link>
              );
            })}

            {/* Extra DB items on right */}
            <div className="ml-auto flex items-center">
              {navItems
                .filter(i => !['HOME', 'ABOUT', 'SERVICES', 'CONTACT'].includes(i.label))
                .slice(0, 3)
                .map((item) => {
                  const NavIcon = navIcons[item.label] || FileText;
                  const hasDropdown = (item.children?.length || 0) + (item.items?.length || 0) > 0;
                  return (
                    <div key={item.label} className="relative"
                      onMouseEnter={() => hasDropdown && handleDropdownEnter(item.label)}
                      onMouseLeave={() => hasDropdown && handleDropdownLeave()}>
                      <Link href={resolveHref(item.id, item.label)}
                        className="flex items-center gap-1 px-3 py-3 text-[0.73rem] text-white/55 hover:text-white transition-colors whitespace-nowrap group">
                        <NavIcon className="w-3 h-3 shrink-0" />
                        {navLabel(item.label)}
                        {hasDropdown && <ChevronDown className={`w-3 h-3 ml-0.5 transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`} />}
                      </Link>
                      {hasDropdown && (
                        <div className={`absolute top-full right-0 mt-0 bg-white rounded-b-xl shadow-2xl border border-gray-100 z-[70] min-w-[190px] overflow-hidden transition-all duration-150 origin-top ${openDropdown === item.label ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}
                          onMouseEnter={() => handleDropdownEnter(item.label)}
                          onMouseLeave={() => handleDropdownLeave()}>
                          <div className="bg-[#1a2744] px-4 py-2.5">
                            <span className="text-white font-semibold text-xs tracking-wide">{navLabel(item.label)}</span>
                          </div>
                          <div className="p-1.5">
                            {(item.children || item.items || []).map(child => {
                              const ChildIcon = navIcons[child.label] || FileText;
                              return (
                                <Link key={child.label} href={resolveHref(child.id, child.label)} onClick={() => setOpenDropdown(null)}
                                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:text-[#1a2744] hover:bg-slate-50 transition-colors">
                                  <ChildIcon className="w-3.5 h-3.5 text-[#1a2744]/50" />
                                  {navLabel(child.label)}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
