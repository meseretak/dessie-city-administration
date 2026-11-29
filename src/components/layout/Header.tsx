"use client"
import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, Mail, Facebook, Twitter, Linkedin, Instagram, Youtube, 
  Search, Sun, Moon, Menu, ChevronDown, ChevronRight, Languages,
  Home as HomeIcon, Info, Crown, Settings, Bell, PhoneCall, Newspaper,
  Briefcase, Gavel, FolderOpen, Mountain, Hotel, Baby, FileCheck,
  Building, MapPin, Receipt, Heart, Stethoscope, GraduationCap,
  Bus, Droplets, MessageSquareWarning, CalendarDays, ArrowRight, 
  ShieldCheck, Scale, Leaf, Landmark, Factory, Wheat, Lightbulb, 
  Users, Monitor, FileText, Send, Video, MessageCircle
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
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 150);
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
      'Hotels': 'ሆቴሎች',
      'Birth Registration': 'የልደት ምዝገባ',
      'Business License': 'የንግድ ፈቃድ', 'Building Permit': 'የግንባታ ፈቃድ',
      'Land Services': 'የመሬት አገልግሎቶች', 'Tax Payment': 'ግብር ክፍያ',
      'Health Services': 'የጤና አገልግሎቶች', 'Education': 'ትምህርት',
      'Transportation': 'ትራንስፖርት', 'Water & Electricity': 'ውሃና ኤሌክትሪክ',
      'Complaints & Feedback': 'ቅሬታዎች', 'Appointments': 'ቀጠሮዎች',
      "Mayor's Profile": 'የከንቲባ ፕሮፋይል', 'Cabinet Members': 'ካቢኔ አባላት',
      'About Dessie': 'ስለ ደሴ',
      "Mayor's Office": 'የከንቲባ ቢሮ', 'Contact Us': 'ያግኙን',
      'Smart City': 'ስማርት ሲቲ', 'Structure': 'መዋቅር',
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
    else if (q.includes('hotel') || q.includes('stay')) navigateTo('/hotels');
    else if (q.includes('service') || q.includes('license')) navigateTo('/services');
    else if (q.includes('mayor') || q.includes('cabinet')) navigateTo('/mayor');
    else if (q.includes('project')) navigateTo('/projects');
    else if (q.includes('about')) navigateTo('/about');
    else if (q.includes('contact')) navigateTo('/contact');
    else if (q.includes('tourism')) navigateTo('/tourism');
    else navigateTo('/services');
  };

  // Flat nav items matching the screenshot style
  const flatNavItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'about', label: 'About Dessie', icon: Info },
    { id: 'services', label: 'Public Services (Mesob Portal)', icon: Settings },
    { id: 'projects', label: 'Investment & Trade', icon: Landmark },
    { id: 'tourism', label: 'Tourism', icon: Mountain },
    { id: 'news', label: 'Media', icon: Newspaper },
    { id: 'contact', label: 'Contact', icon: PhoneCall },
  ];

  return (
    <>
      {/* ── Top utility bar ── */}
      <div className="bg-[#0d4a28] text-white text-xs hidden md:flex items-center justify-between px-4 py-1.5 relative z-[55]">
        <div className="flex items-center gap-4 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-white/70">
              <Phone className="w-3 h-3" />
              <span>+251-33-111-XXXX</span>
            </span>
            <span className="flex items-center gap-1.5 text-white/70">
              <Mail className="w-3 h-3" />
              <span>info@dessiecity.gov.et</span>
            </span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-6 gap-1 font-semibold text-[0.65rem] text-white/80 hover:text-white transition-colors px-2 py-0" onClick={toggle}>
                    <Languages className="w-3 h-3" />
                    {lang === 'en' ? 'አማርኛ' : 'EN'}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{lang === 'en' ? 'ወደ አማርኛ ቀይር' : 'Switch to English'}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-1 rounded hover:bg-white/10 transition-colors" aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="w-3 h-3 text-[#c8a415]" /> : <Moon className="w-3 h-3 text-white/70" />}
            </button>
            <span className="text-white/40 text-[0.6rem] uppercase tracking-wider ml-1">Follow:</span>
            {[
              { Icon: Facebook, href: 'https://www.facebook.com/DessieCityAdministrationCommunicationAffairsOffice/' },
              { Icon: Send, href: 'https://t.me/dessiecityadminstration' },
              { Icon: Youtube, href: 'https://youtu.be/y5y5l_PaKfM' },
              { Icon: Twitter, href: 'https://twitter.com/Dessieadmcom' },
              { Icon: MessageCircle, href: 'https://chat.whatsapp.com/CosS5afsqLH1OtlwPaNrNa' },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center transition-all">
                <Icon className="w-2.5 h-2.5 text-white" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Logo / Title bar ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm relative z-[54]">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <img
              src="/official-logo.png"
              alt="Dessie City Administration"
              className="h-14 w-14 object-contain"
            />
            <div className="leading-tight">
              <div className="text-[#1a1a2e] font-extrabold text-lg md:text-xl tracking-wide uppercase">
                Dessie City Administration Portal
              </div>
              <div className="text-[0.68rem] text-[#555] italic font-medium tracking-wide">
                Restoring Dessie to Its Historic Glory
              </div>
            </div>
          </Link>

          {/* Search + mobile trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-9 w-9">
                        <Search className="w-4 h-4 text-[#0d4a28]" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <div className="flex flex-col gap-4">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                          <Search className="w-5 h-5 text-[#0d4a28]" /> Search Dessie City
                        </h3>
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            placeholder="Search services, news, vacancies..."
                            className="pl-10 h-12 text-base"
                            autoFocus
                          />
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </TooltipTrigger>
                <TooltipContent>Search</TooltipContent>
              </Tooltip>
            </TooltipProvider>

            {/* Mobile hamburger */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden h-10 w-10">
                  <Menu className="w-5 h-5 text-[#0d4a28]" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 pt-10 overflow-y-auto">
                <button onClick={toggle} className="w-full flex items-center gap-2 px-4 py-2 mb-4 rounded-md bg-[#f0fdf4] text-[#0d4a28] text-sm font-semibold border border-[#1a6b3c]/20">
                  <Languages className="w-4 h-4" />
                  {lang === 'en' ? 'አማርኛ (Switch to Amharic)' : 'English (ወደ እንግሊዝኛ)'}
                </button>
                <nav className="flex flex-col gap-1">
                  {flatNavItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(resolveHref(item.id, item.label))}
                      className={`w-full px-4 py-3 text-left flex items-center gap-3 rounded-xl transition-colors text-sm font-medium ${
                        isActive(item.id, item.label)
                          ? 'text-white bg-[#1a6b3c]'
                          : 'text-gray-700 hover:text-[#1a6b3c] hover:bg-[#1a6b3c]/8'
                      }`}
                    >
                      <item.icon className="w-4 h-4 shrink-0" />
                      {item.label}
                    </button>
                  ))}
                </nav>
                {/* Mobile extended nav from DB */}
                {navItems.length > 0 && (
                  <>
                    <div className="text-[0.65rem] uppercase tracking-wider text-gray-400 font-semibold px-4 mt-4 mb-2">More</div>
                    <nav className="flex flex-col gap-1">
                      {navItems.map((item) => {
                        const NavIcon = navIcons[item.label] || HomeIcon;
                        const hasDropdown = (item.children?.length || 0) + (item.items?.length || 0) > 0;
                        return (
                          <div key={item.label} className="flex flex-col">
                            <button
                              onClick={() => hasDropdown ? setOpenDropdown(openDropdown === item.label ? null : item.label) : navigateTo(resolveHref(item.id, item.label))}
                              className="w-full px-4 py-2.5 text-left flex items-center gap-3 rounded-xl text-sm text-gray-600 hover:text-[#1a6b3c] hover:bg-[#1a6b3c]/5"
                            >
                              <NavIcon className="w-4 h-4 shrink-0 text-[#0d4a28]/70" />
                              <span className="flex-1 font-medium">{navLabel(item.label)}</span>
                              {hasDropdown && <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`} />}
                            </button>
                            {hasDropdown && openDropdown === item.label && (
                              <div className="pl-10 flex flex-col gap-0.5 mt-1 mb-1">
                                {(item.children || item.items || []).map((child) => {
                                  const ChildIcon = navIcons[child.label] || FileText;
                                  return (
                                    <button key={child.label} onClick={() => navigateTo(resolveHref(child.id, child.label))} className="w-full text-left px-3 py-2 text-sm text-gray-500 hover:text-[#1a6b3c] hover:bg-[#1a6b3c]/5 rounded-lg flex items-center gap-2">
                                      <ChildIcon className="w-3.5 h-3.5" />
                                      {navLabel(child.label)}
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
      </div>

      {/* ── Dark navy nav bar (matches screenshot) ── */}
      <nav className="sticky top-0 z-50 bg-[#1a2744] text-white shadow-md hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center">
          {flatNavItems.map((item) => {
            const active = isActive(item.id, item.label);
            return (
              <Link
                key={item.id}
                href={resolveHref(item.id, item.label)}
                className={`flex items-center gap-1.5 px-4 py-3.5 text-[0.8rem] font-medium transition-all border-b-2 whitespace-nowrap ${
                  active
                    ? 'bg-[#c8a415] text-white border-[#c8a415] font-semibold'
                    : 'text-white/85 hover:text-white hover:bg-white/8 border-transparent'
                }`}
              >
                <item.icon className="w-3.5 h-3.5 shrink-0" />
                {item.label}
              </Link>
            );
          })}

          {/* Extra nav items from DB dropdowns on the right */}
          <div className="ml-auto flex items-center gap-0.5">
            {navItems
              .filter(i => !['HOME', 'ABOUT', 'SERVICES', 'CONTACT'].includes(i.label))
              .slice(0, 3)
              .map((item) => {
                const NavIcon = navIcons[item.label] || FileText;
                const hasDropdown = (item.children?.length || 0) + (item.items?.length || 0) > 0;
                return (
                  <div key={item.label} className="relative"
                    onMouseEnter={() => hasDropdown ? handleDropdownEnter(item.label) : undefined}
                    onMouseLeave={() => hasDropdown ? handleDropdownLeave() : undefined}>
                    <Link href={resolveHref(item.id, item.label)} className="flex items-center gap-1 px-3 py-3.5 text-[0.75rem] text-white/70 hover:text-white hover:bg-white/8 transition-all border-b-2 border-transparent whitespace-nowrap">
                      <NavIcon className="w-3 h-3 shrink-0" />
                      {navLabel(item.label)}
                      {hasDropdown && <ChevronDown className={`w-3 h-3 transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`} />}
                    </Link>
                    {hasDropdown && (
                      <div
                        className={`absolute top-full right-0 mt-0 bg-white border border-gray-200 rounded-b-xl shadow-2xl z-[70] min-w-[200px] overflow-hidden transition-all duration-150 origin-top ${openDropdown === item.label ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}
                        onMouseEnter={() => handleDropdownEnter(item.label)}
                        onMouseLeave={() => handleDropdownLeave()}
                      >
                        <div className="bg-[#1a2744] px-3 py-2">
                          <span className="text-white font-semibold text-xs">{navLabel(item.label)}</span>
                        </div>
                        <div className="p-1">
                          {(item.children || item.items || []).map((child) => {
                            const ChildIcon = navIcons[child.label] || FileText;
                            return (
                              <Link key={child.label} href={resolveHref(child.id, child.label)} onClick={() => setOpenDropdown(null)} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:text-[#1a2744] hover:bg-gray-50 transition-all">
                                <ChildIcon className="w-3.5 h-3.5 text-[#1a2744]/60" />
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
    </>
  );
}
