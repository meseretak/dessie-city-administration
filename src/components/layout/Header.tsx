"use client"
import React, { useState, useRef, useEffect } from 'react';
import {
  Phone, Mail, Facebook, Twitter, Linkedin, Youtube,
  Search, Sun, Moon, Menu, ChevronDown, ChevronRight, Languages,
  Home as HomeIcon, Info, Crown, Settings, Bell, PhoneCall, Newspaper,
  Briefcase, Gavel, FolderOpen, Mountain, Hotel, Baby, FileCheck,
  Building, MapPin, Receipt, Heart, Stethoscope, GraduationCap,
  Bus, Droplets, MessageSquareWarning, CalendarDays, ArrowRight,
  Users, Monitor, FileText, Send, Video, MessageCircle, Landmark, Wheat, Factory,
  X, Sparkles, Globe, TrendingUp, Camera, Mic, BookOpen, Shield
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useLang } from '@/lib/LangContext';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

type NavItem = { id: string; label: string; children?: NavItem[]; items?: NavItem[] };

/* ─── Mega-menu data ─── */
const megaMenuData: Record<string, {
  featured?: { title: string; desc: string; img: string; href: string };
  sections: { heading: string; color: string; items: { icon: React.ElementType; label: string; desc: string; href: string }[] }[];
}> = {
  'Home': {
    sections: []
  },
  'About Dessie': {
    featured: { title: 'Discover Dessie', desc: 'Capital of South Wollo — a highland city of heritage, culture and 450,000+ residents.', img: '/dessie-city-hall.png', href: '/about' },
    sections: [
      {
        heading: 'The City', color: '#0d4a28',
        items: [
          { icon: Globe,        label: 'City Overview',        desc: 'History, geography & population',    href: '/about'           },
          { icon: Landmark,     label: 'Heritage Sites',       desc: 'Fortresses, churches & landmarks',   href: '/tourism'         },
          { icon: Mountain,     label: 'Geography',            desc: 'Highlands, rivers & landscape',      href: '/about'           },
          { icon: BookOpen,     label: 'City History',         desc: 'From imperial era to today',         href: '/about'           },
        ]
      },
      {
        heading: 'Economy & Growth', color: '#c8a415',
        items: [
          { icon: TrendingUp,   label: 'City Development',     desc: 'Urban renewal & infrastructure',     href: '/projects'        },
          { icon: Factory,      label: 'Industry & Trade',     desc: 'Industrial zone & commerce',         href: '/projects'        },
          { icon: Globe,        label: 'Demographics',         desc: 'Population & social data',           href: '/about'           },
          { icon: Monitor,      label: 'Smart City Initiative',desc: 'Digital transformation 2025',        href: '/smart-city'      },
        ]
      }
    ]
  },
  'Mayor': {
    featured: { title: "Mayor's Office", desc: "Dubale Abrare (ዱባለ አብራር) leads Dessie's vision for heritage, harmony and progress.", img: '/mayor-photo.png', href: '/mayor' },
    sections: [
      {
        heading: 'Office of the Mayor', color: '#c8a415',
        items: [
          { icon: Crown,        label: "Mayor's Profile",      desc: 'Biography, vision & mandate',        href: '/mayor'           },
          { icon: Mic,          label: "Mayor's Message",      desc: 'Official statement to citizens',     href: '/mayor'           },
          { icon: Users,        label: 'Cabinet Members',      desc: 'All bureau heads & officials',       href: '/cabinet'         },
          { icon: Building,     label: 'City Structure',       desc: 'Org chart & departments',            href: '/structure'       },
        ]
      },
      {
        heading: 'Administration', color: '#0d4a28',
        items: [
          { icon: Shield,       label: 'Transparency',         desc: 'Open data & accountability',         href: '/transparency'    },
          { icon: FileText,     label: 'Annual Reports',       desc: 'Performance & budget reports',       href: '/transparency'    },
          { icon: Bell,         label: 'Announcements',        desc: 'Official city notices',              href: '/announcements'   },
          { icon: Gavel,        label: 'City Policies',        desc: 'Regulations & proclamations',        href: '/transparency'    },
        ]
      }
    ]
  },
  'Public Services (Mesob)': {
    featured: { title: 'Mesob Portal', desc: 'Access 40+ government services online — from your home.', img: '/dessie-service-center.png', href: '/services' },
    sections: [
      {
        heading: 'Civil Services', color: '#0d4a28',
        items: [
          { icon: Baby,         label: 'Birth Registration',   desc: 'Register births & get certificates',  href: '/services' },
          { icon: Heart,        label: 'Marriage Registration',desc: 'Official marriage certificates',      href: '/services' },
          { icon: FileCheck,    label: 'Business License',     desc: 'Apply or renew licenses',             href: '/services' },
          { icon: Building,     label: 'Building Permit',      desc: 'Construction permits',                href: '/services' },
        ]
      },
      {
        heading: 'Land & Finance', color: '#1a6b3c',
        items: [
          { icon: MapPin,       label: 'Land Services',        desc: 'Title deeds & land use',             href: '/services' },
          { icon: Receipt,      label: 'Tax Payment',          desc: 'Property & business taxes',          href: '/services' },
          { icon: CalendarDays, label: 'Book Appointment',     desc: 'Schedule a city office visit',       href: '/services' },
          { icon: MessageSquareWarning, label: 'Complaints', desc: 'Submit & track complaints',           href: '/services' },
        ]
      },
      {
        heading: 'Community', color: '#0ea5e9',
        items: [
          { icon: Stethoscope,  label: 'Health Services',      desc: 'Clinics & health programs',          href: '/services' },
          { icon: GraduationCap,label: 'Education',            desc: 'Schools & scholarships',             href: '/services' },
          { icon: Bus,          label: 'Transportation',       desc: 'Transit & permits',                  href: '/services' },
          { icon: Droplets,     label: 'Water & Electricity',  desc: 'Utility connections',                href: '/services' },
        ]
      }
    ]
  },
  'Investment & Trade': {
    featured: { title: 'Invest in Dessie', desc: 'Tax incentives, land allocation & business support in a growing regional hub.', img: '/project-industrial.png', href: '/projects' },
    sections: [
      {
        heading: 'Key Sectors', color: '#c8a415',
        items: [
          { icon: Factory,      label: 'Manufacturing',        desc: '500-ha industrial zone',              href: '/projects' },
          { icon: Wheat,        label: 'Agro-Processing',      desc: 'Food & agriculture investment',       href: '/projects' },
          { icon: Building,     label: 'Real Estate',          desc: 'Housing & commercial projects',       href: '/projects' },
          { icon: Sparkles,     label: 'Opal Trade',           desc: 'Precious stone mining & export',      href: '/projects' },
        ]
      },
      {
        heading: 'Support', color: '#0d4a28',
        items: [
          { icon: Briefcase,    label: 'Business License',     desc: 'Register your company',               href: '/services' },
          { icon: TrendingUp,   label: 'City Projects',        desc: 'Ongoing development projects',        href: '/projects' },
          { icon: Gavel,        label: 'Bids & Tenders',       desc: 'Open procurement opportunities',      href: '/bids' },
          { icon: Globe,        label: 'Investment Guide',     desc: 'How to invest in Dessie',             href: '/projects' },
        ]
      }
    ]
  },
  'Tourism': {
    featured: { title: 'Visit Dessie', desc: 'Highland landscapes, ancient churches, vibrant markets and warm Wollo hospitality.', img: '/heritage-landscape.png', href: '/tourism' },
    sections: [
      {
        heading: 'Heritage Sites', color: '#0ea5e9',
        items: [
          { icon: Landmark,     label: 'Dessie Fortress',      desc: 'Historic Yekatit 12 memorial',        href: '/tourism' },
          { icon: Mountain,     label: 'Tossa Mountain',       desc: 'Panoramic highland views',            href: '/tourism' },
          { icon: Droplets,     label: 'Borkena River',        desc: 'Scenic valley & waterfalls',          href: '/tourism' },
          { icon: Heart,        label: 'Kidane Mehret Church', desc: 'Ancient Ethiopian Orthodox site',     href: '/tourism' },
        ]
      },
      {
        heading: 'Experiences', color: '#7c3aed',
        items: [
          { icon: Hotel,        label: 'Hotels & Lodges',      desc: '20+ accommodation options',           href: '/hotels' },
          { icon: Mic,          label: 'Cultural Events',      desc: 'Festivals & local traditions',        href: '/tourism' },
          { icon: Camera,       label: 'Photo Spots',          desc: 'Best views in the highlands',         href: '/tourism' },
          { icon: BookOpen,     label: 'Travel Guide',         desc: 'Plan your trip to Dessie',            href: '/tourism' },
        ]
      }
    ]
  },
  'Media': {
    featured: { title: 'Dessie Newsroom', desc: 'Latest announcements, press releases and media resources from the city administration.', img: '/news-meeting.png', href: '/news' },
    sections: [
      {
        heading: 'News & Press', color: '#7c3aed',
        items: [
          { icon: Newspaper,    label: 'Latest News',          desc: 'City announcements & press',          href: '/news' },
          { icon: Bell,         label: 'Announcements',        desc: 'Official city notices',               href: '/announcements' },
          { icon: Camera,       label: 'Photo Gallery',        desc: 'Events & infrastructure',             href: '/news' },
          { icon: Monitor,      label: 'Video Updates',        desc: 'Recorded briefings & events',         href: '/news' },
        ]
      },
      {
        heading: 'Opportunities', color: '#c8a415',
        items: [
          { icon: Briefcase,    label: 'Vacancies',            desc: 'City job openings',                   href: '/vacancies' },
          { icon: Gavel,        label: 'Bids & Tenders',       desc: 'Procurement opportunities',           href: '/bids' },
          { icon: BookOpen,     label: 'Resources',            desc: 'Documents & publications',            href: '/' },
          { icon: Send,         label: 'Press Contact',        desc: 'Media & communications office',       href: '/contact' },
        ]
      }
    ]
  },
  'Contact': {
    sections: [
      {
        heading: 'Get in Touch', color: '#0d4a28',
        items: [
          { icon: PhoneCall,    label: 'Call Us',              desc: '+251-33-111-XXXX',                    href: '/contact' },
          { icon: Mail,         label: 'Email',                desc: 'info@dessiecity.gov.et',              href: '/contact' },
          { icon: MapPin,       label: 'Visit City Hall',      desc: 'Main St, Dessie — open Mon–Fri',     href: '/contact' },
          { icon: CalendarDays, label: 'Book Appointment',     desc: 'Schedule a meeting online',           href: '/services' },
        ]
      }
    ]
  }
};

export default function Header({ navItems }: { navItems: NavItem[] }) {
  const { lang, toggle } = useLang();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const megaTimeout = useRef<NodeJS.Timeout | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = (label: string) => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    setOpenMega(label);
  };
  const closeMenu = () => {
    megaTimeout.current = setTimeout(() => setOpenMega(null), 160);
  };
  const keepMenu = () => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
  };

  const resolveHref = (id: string, label: string) => {
    if (id === 'home' || id === 'HOME') return '/';
    return `/${id.toLowerCase()}`;
  };

  const isActive = (id: string) => {
    const href = resolveHref(id, '');
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href);
  };

  const navigateTo = (href: string) => {
    router.push(href);
    setMobileMenuOpen(false);
    setOpenMega(null);
    setMobileExpanded(null);
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    const q = searchQuery.toLowerCase();
    setSearchOpen(false);
    if (q.includes('news')) navigateTo('/news');
    else if (q.includes('vacancy') || q.includes('job')) navigateTo('/vacancies');
    else if (q.includes('bid') || q.includes('tender')) navigateTo('/bids');
    else if (q.includes('hotel')) navigateTo('/hotels');
    else if (q.includes('service') || q.includes('license')) navigateTo('/services');
    else if (q.includes('mayor') || q.includes('cabinet')) navigateTo('/mayor');
    else if (q.includes('tourism')) navigateTo('/tourism');
    else if (q.includes('project') || q.includes('invest')) navigateTo('/projects');
    else if (q.includes('contact')) navigateTo('/contact');
    else if (q.includes('about')) navigateTo('/about');
    else navigateTo('/services');
  };

  const primaryNavItems = [
    { id: 'home',     label: 'Home'                        },
    { id: 'about',    label: 'About Dessie'                },
    { id: 'mayor',    label: 'Mayor'                       },
    { id: 'services', label: 'Public Services (Mesob)'     },
    { id: 'projects', label: 'Investment & Trade'          },
    { id: 'tourism',  label: 'Tourism'                     },
    { id: 'news',     label: 'Media'                       },
    { id: 'contact',  label: 'Contact'                     },
  ];

  return (
    <>
      {/* ══════════ TOP UTILITY BAR ══════════ */}
      <div className="bg-[#0d4a28] text-white text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-5 text-white/70">
            <span className="flex items-center gap-1.5"><Phone className="w-3 h-3" />+251-33-111-XXXX</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3 h-3" />info@dessiecity.gov.et</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/35 text-[0.6rem] uppercase tracking-widest mr-1">Follow:</span>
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
                  <button onClick={toggle} className="flex items-center gap-1 text-white/65 hover:text-white px-1.5 py-0.5 rounded hover:bg-white/10 transition-colors">
                    <Languages className="w-3 h-3" />{lang === 'en' ? 'አማርኛ' : 'EN'}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom">{lang === 'en' ? 'ወደ አማርኛ ቀይር' : 'Switch to English'}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-1 rounded hover:bg-white/10 transition-colors">
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#c8a415]" /> : <Moon className="w-3.5 h-3.5 text-white/65" />}
            </button>
          </div>
        </div>
      </div>

      {/* ══════════ STICKY HEADER WRAPPER ══════════ */}
      <div className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? 'shadow-xl' : 'shadow-md'}`}>

        {/* ── Logo / Brand bar ── */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 shrink-0 group">
              <img src="/official-logo.png" alt="Dessie City Administration" className="h-12 w-12 md:h-14 md:w-14 object-contain drop-shadow-sm" />
              <div className="hidden sm:block leading-snug">
                <div className="text-[#1a1a2e] font-black text-base md:text-lg tracking-wide uppercase leading-tight group-hover:text-[#0d4a28] transition-colors">
                  Dessie City Administration Portal
                </div>
                <div className="text-[0.63rem] text-[#999] italic font-medium tracking-wide">
                  Restoring Dessie to Its Historic Glory
                </div>
              </div>
            </Link>

            <div className="flex items-center gap-2 shrink-0">
              {/* Search */}
              <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
                <DialogTrigger asChild>
                  <button className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors" aria-label="Search">
                    <Search className="w-4 h-4 text-[#0d4a28]" />
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-xl">
                  <div className="flex flex-col gap-4 p-2">
                    <h3 className="text-xl font-black flex items-center gap-2 text-[#0d4a28]">
                      <Search className="w-5 h-5" /> Search Dessie City Portal
                    </h3>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSearch()}
                        placeholder="Type to search services, news, tourism…" className="pl-10 h-12 text-base rounded-xl" autoFocus />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[['Services', '/services'], ['News', '/news'], ['Tourism', '/tourism'], ['Vacancies', '/vacancies'], ['Bids', '/bids'], ['Contact', '/contact']].map(([label, href]) => (
                        <button key={label} onClick={() => { setSearchOpen(false); navigateTo(href); }}
                          className="px-3 py-2 text-xs font-semibold bg-gray-50 hover:bg-[#0d4a28] hover:text-white rounded-lg border border-gray-200 transition-all">
                          {label}
                        </button>
                      ))}
                    </div>
                    <button onClick={handleSearch} className="bg-[#0d4a28] text-white py-2.5 rounded-xl font-bold hover:bg-[#1a6b3c] transition-colors">
                      Search
                    </button>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Mobile menu */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <button className="md:hidden h-9 w-9 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                    <Menu className="w-5 h-5 text-[#0d4a28]" />
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[85vw] max-w-sm pt-0 p-0 overflow-y-auto bg-white">
                  {/* Sheet header */}
                  <div className="bg-[#0d4a28] px-5 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img src="/official-logo.png" alt="Logo" className="h-9 w-9 object-contain" />
                      <span className="font-black text-sm text-white uppercase leading-tight">Dessie City<br/>Administration</span>
                    </div>
                    <button onClick={() => setMobileMenuOpen(false)} className="p-1 rounded-lg hover:bg-white/10 text-white/70">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="px-4 pt-4">
                    <button onClick={toggle} className="w-full flex items-center gap-2 px-4 py-2.5 mb-3 rounded-xl bg-[#f0fdf4] text-[#0d4a28] text-sm font-semibold border border-[#1a6b3c]/20">
                      <Languages className="w-4 h-4" />{lang === 'en' ? 'Switch to አማርኛ' : 'Switch to English'}
                    </button>
                    <nav className="flex flex-col gap-1">
                      {primaryNavItems.map((item) => {
                        const mega = megaMenuData[item.label];
                        const hasSubs = mega && mega.sections.length > 0;
                        const expanded = mobileExpanded === item.label;
                        return (
                          <div key={item.id}>
                            <button
                              onClick={() => hasSubs ? setMobileExpanded(expanded ? null : item.label) : navigateTo(`/${item.id === 'home' ? '' : item.id}`)}
                              className={`w-full px-4 py-3 text-left flex items-center justify-between rounded-xl transition-colors text-sm font-semibold ${isActive(item.id) ? 'text-white bg-[#0d4a28]' : 'text-gray-800 hover:bg-gray-50'}`}>
                              <span>{item.label}</span>
                              {hasSubs && <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />}
                            </button>
                            {hasSubs && expanded && (
                              <div className="ml-4 mt-1 mb-2 border-l-2 border-[#0d4a28]/15 pl-3 flex flex-col gap-1">
                                {mega.sections.flatMap(s => s.items).map(it => (
                                  <button key={it.label} onClick={() => navigateTo(it.href)}
                                    className="w-full text-left px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0d4a28] flex items-center gap-2.5 transition-colors">
                                    <div className="w-7 h-7 rounded-lg bg-[#0d4a28]/8 flex items-center justify-center shrink-0">
                                      <it.icon className="w-3.5 h-3.5 text-[#0d4a28]" />
                                    </div>
                                    <div>
                                      <div className="font-semibold leading-tight">{it.label}</div>
                                      <div className="text-[0.65rem] text-gray-400 leading-tight">{it.desc}</div>
                                    </div>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </nav>
                    <div className="mt-4 p-4 rounded-xl bg-[#0d4a28]/5 border border-[#0d4a28]/10">
                      <p className="text-xs font-semibold text-[#0d4a28] mb-2">Emergency Contacts</p>
                      <a href="tel:+251331110000" className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                        <Phone className="w-3.5 h-3.5 text-[#0d4a28]" /> +251-33-111-0000
                      </a>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* ── Dark nav bar with MEGA-MENUS ── */}
        <nav className="bg-[#1a2744] hidden md:block relative" onMouseLeave={closeMenu}>
          <div className="max-w-7xl mx-auto px-6 flex items-center">
            {primaryNavItems.map((item) => {
              const active = isActive(item.id);
              const mega = megaMenuData[item.label];
              const hasMega = mega && mega.sections.length > 0;
              const isOpen = openMega === item.label;

              return (
                <div key={item.id} className="relative"
                  onMouseEnter={() => hasMega && openMenu(item.label)}
                  onMouseLeave={closeMenu}>
                  <Link
                    href={`/${item.id === 'home' ? '' : item.id}`}
                    onClick={() => setOpenMega(null)}
                    className={`relative flex items-center gap-1.5 px-4 py-3.5 text-[0.8rem] font-medium transition-all whitespace-nowrap group select-none ${
                      active ? 'text-white' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {/* Active gold underline */}
                    <span className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full transition-all duration-300 ${
                      active ? 'bg-[#c8a415] opacity-100' : 'bg-[#c8a415] opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                    } origin-left`} />
                    {item.label}
                    {hasMega && (
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#c8a415]' : 'text-white/40'}`} />
                    )}
                  </Link>

                  {/* ── MEGA-MENU PANEL ── */}
                  {hasMega && (
                    <div
                      onMouseEnter={keepMenu}
                      onMouseLeave={closeMenu}
                      className={`mega-menu absolute left-0 top-full z-[80] transition-all duration-200 origin-top ${
                        isOpen
                          ? 'opacity-100 translate-y-0 pointer-events-auto scale-100'
                          : 'opacity-0 -translate-y-2 pointer-events-none scale-[0.98]'
                      }`}
                      style={{ minWidth: mega.sections.length >= 3 ? '780px' : mega.sections.length === 2 ? '580px' : '320px' }}
                    >
                      <div className="bg-white rounded-b-2xl shadow-2xl border border-gray-100 overflow-hidden">
                        {/* Top accent strip */}
                        <div className="h-1 bg-gradient-to-r from-[#0d4a28] via-[#c8a415] to-[#0ea5e9]" />

                        <div className="flex">
                          {/* Featured image panel */}
                          {mega.featured && (
                            <Link href={mega.featured.href} onClick={() => setOpenMega(null)}
                              className="w-52 shrink-0 relative overflow-hidden group/feat">
                              <img src={mega.featured.img} alt={mega.featured.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover/feat:scale-105" />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0d4a28]/90 via-[#0d4a28]/40 to-transparent" />
                              <div className="absolute bottom-0 left-0 right-0 p-4">
                                <div className="text-white font-bold text-sm leading-tight mb-1">{mega.featured.title}</div>
                                <div className="text-white/70 text-xs leading-snug">{mega.featured.desc}</div>
                                <div className="mt-2 inline-flex items-center gap-1 text-[#c8a415] text-xs font-semibold">
                                  View all <ArrowRight className="w-3 h-3" />
                                </div>
                              </div>
                            </Link>
                          )}

                          {/* Sections */}
                          <div className={`flex-1 grid gap-0 ${mega.sections.length >= 3 ? 'grid-cols-3' : mega.sections.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                            {mega.sections.map((section, si) => (
                              <div key={si} className={`p-4 ${si < mega.sections.length - 1 ? 'border-r border-gray-100' : ''}`}>
                                {/* Section heading */}
                                <div className="flex items-center gap-2 mb-3">
                                  <span className="w-2 h-2 rounded-full" style={{ background: section.color }} />
                                  <span className="text-[0.65rem] font-black uppercase tracking-widest text-gray-400">{section.heading}</span>
                                </div>
                                {/* Items */}
                                <div className="flex flex-col gap-0.5">
                                  {section.items.map((it) => (
                                    <Link key={it.label} href={it.href} onClick={() => setOpenMega(null)}
                                      className="flex items-center gap-3 px-2.5 py-2 rounded-xl hover:bg-gray-50 transition-colors group/item">
                                      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                                        style={{ background: `${section.color}15` }}>
                                        <it.icon className="w-4 h-4 transition-colors" style={{ color: section.color }} />
                                      </div>
                                      <div className="min-w-0">
                                        <div className="text-[0.8rem] font-semibold text-gray-800 leading-tight group-hover/item:text-[#0d4a28] transition-colors truncate">{it.label}</div>
                                        <div className="text-[0.65rem] text-gray-400 leading-tight truncate">{it.desc}</div>
                                      </div>
                                      <ChevronRight className="w-3.5 h-3.5 text-gray-300 ml-auto shrink-0 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Footer strip */}
                        <div className="border-t border-gray-100 px-5 py-2.5 bg-gray-50 flex items-center justify-between">
                          <span className="text-[0.65rem] text-gray-400">Dessie City Administration Portal</span>
                          <Link href={`/${item.id === 'home' ? '' : item.id}`} onClick={() => setOpenMega(null)}
                            className="text-[0.72rem] font-bold text-[#0d4a28] hover:text-[#1a6b3c] flex items-center gap-1 transition-colors">
                            See all <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Right slot: extra DB items */}
            <div className="ml-auto flex items-center gap-1 text-[0.72rem] text-white/50">
              <span className="w-px h-4 bg-white/15 mr-2" />
              <Link href="/vacancies" className="hover:text-white transition-colors px-2 py-1 hover:bg-white/8 rounded">Vacancies</Link>
              <Link href="/bids" className="hover:text-white transition-colors px-2 py-1 hover:bg-white/8 rounded">Bids</Link>
              <Link href="/announcements" className="hover:text-white transition-colors px-2 py-1 hover:bg-white/8 rounded">Announcements</Link>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
