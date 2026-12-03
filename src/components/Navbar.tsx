import {ChevronDown, Menu, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import type {PageRoute} from '../data/jetproData';
import {BorderlessCTA} from './BorderlessCTA';
import {JetProLogo} from './JetProLogo';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const RESIDENTIAL_SUBMENU = [
  {label: 'Luxury Metallic Floors', sectionId: 'res-metallic'},
  {label: 'Marble-Effect Designs', sectionId: 'res-marble'},
  {label: 'Decorative Flake Garages', sectionId: 'res-flake'},
  {label: 'Surface Preparation', sectionId: 'res-prep'},
];

const COMMERCIAL_SUBMENU = [
  {label: 'Showroom & Studio Floors', sectionId: 'com-showrooms'},
  {label: 'Custom Metallic Finishes', sectionId: 'com-custom'},
  {label: 'Commercial Flake Systems', sectionId: 'com-flake'},
];

export function Navbar({currentRoute, onNavigate}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'residential' | 'commercial' | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [currentRoute]);

  const handleOpenDropdown = (key: 'residential' | 'commercial') => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(key);
  };

  const handleCloseDropdownDelayed = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  const navLinkClass = (active: boolean) =>
    `relative inline-flex items-center gap-1 py-2 text-[13px] font-semibold tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B1B] ${
      scrolled
        ? active
          ? 'text-[#9E1B1B]'
          : 'text-[#303A46] hover:text-[#9E1B1B]'
        : active
          ? 'text-[#D4A44C]'
          : 'text-white hover:text-[#D4A44C]'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F3]/96 backdrop-blur-md border-b border-[#303A46]/12 shadow-[0_6px_28px_-14px_rgba(48,58,70,0.18)] py-2.5 sm:py-3'
          : 'bg-gradient-to-b from-[#17212D]/60 via-[#17212D]/25 to-transparent py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Prominent Large JetPro Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          aria-label="JetPro Epoxy Painting LLC Home"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B77A]"
        >
          <JetProLogo variant={scrolled ? 'dark' : 'light'} size="nav" />
        </a>

        {/* Zone 2: Desktop Single-Line Navigation with Seamless Dropdowns */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className={navLinkClass(currentRoute === '/')}
          >
            HOME
          </a>

          {/* Residential Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleOpenDropdown('residential')}
            onMouseLeave={handleCloseDropdownDelayed}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'residential'}
              onClick={() => onNavigate('/residential')}
              onFocus={() => handleOpenDropdown('residential')}
              className={navLinkClass(currentRoute === '/residential')}
            >
              <span>RESIDENTIAL</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'residential' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'residential' && (
              <div
                onMouseEnter={() => handleOpenDropdown('residential')}
                onMouseLeave={handleCloseDropdownDelayed}
                className="absolute left-0 top-full pt-3 min-w-[240px]"
              >
                <div className="bg-[#FAF8F3] border-t-2 border-[#9E1B1B] py-3 px-5 shadow-[0_20px_40px_-15px_rgba(23,33,45,0.22)]">
                  {RESIDENTIAL_SUBMENU.map((item) => (
                    <a
                      key={item.sectionId}
                      href={`/residential#${item.sectionId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setOpenDropdown(null);
                        onNavigate('/residential', item.sectionId);
                      }}
                      className="block py-2.5 text-[13px] font-medium text-[#303A46] hover:text-[#244D86] border-b border-[#303A46]/8 last:border-b-0 whitespace-nowrap transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Commercial Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleOpenDropdown('commercial')}
            onMouseLeave={handleCloseDropdownDelayed}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'commercial'}
              onClick={() => onNavigate('/commercial')}
              onFocus={() => handleOpenDropdown('commercial')}
              className={navLinkClass(currentRoute === '/commercial')}
            >
              <span>COMMERCIAL</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'commercial' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'commercial' && (
              <div
                onMouseEnter={() => handleOpenDropdown('commercial')}
                onMouseLeave={handleCloseDropdownDelayed}
                className="absolute left-0 top-full pt-3 min-w-[240px]"
              >
                <div className="bg-[#FAF8F3] border-t-2 border-[#9E1B1B] py-3 px-5 shadow-[0_20px_40px_-15px_rgba(23,33,45,0.22)]">
                  {COMMERCIAL_SUBMENU.map((item) => (
                    <a
                      key={item.sectionId}
                      href={`/commercial#${item.sectionId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setOpenDropdown(null);
                        onNavigate('/commercial', item.sectionId);
                      }}
                      className="block py-2.5 text-[13px] font-medium text-[#303A46] hover:text-[#244D86] border-b border-[#303A46]/8 last:border-b-0 whitespace-nowrap transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/our-work"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/our-work');
            }}
            className={navLinkClass(currentRoute === '/our-work')}
          >
            OUR WORK
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact', 'enquiry-form');
            }}
            className={navLinkClass(currentRoute === '/contact')}
          >
            CONTACT
          </a>
        </nav>

        {/* Zone 3: Single Primary Borderless CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden md:block">
            <BorderlessCTA
              label="GET A FREE ESTIMATE"
              tone={scrolled ? 'cobalt' : 'light'}
              size="sm"
              onClick={() => onNavigate('/contact', 'enquiry-form')}
            />
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244D86] ${
              scrolled ? 'text-[#303A46]' : 'text-white'
            }`}
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F3] text-[#303A46] border-t border-[#303A46]/12 px-6 py-7 shadow-2xl">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {[
              {label: 'HOME', route: '/' as PageRoute},
              {label: 'RESIDENTIAL', route: '/residential' as PageRoute},
              {label: 'COMMERCIAL', route: '/commercial' as PageRoute},
              {label: 'OUR WORK', route: '/our-work' as PageRoute},
              {label: 'CONTACT', route: '/contact' as PageRoute, section: 'enquiry-form'},
            ].map((item) => (
              <a
                key={item.label}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate(item.route, item.section);
                }}
                className={`min-h-[48px] flex items-center justify-between border-b border-[#303A46]/10 font-display font-bold text-xl tracking-[0.04em] ${
                  currentRoute === item.route ? 'text-[#244D86]' : 'text-[#303A46]'
                }`}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="pt-6">
            <BorderlessCTA
              label="GET A FREE ESTIMATE"
              tone="cobalt"
              size="lg"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('/contact', 'enquiry-form');
              }}
            />
          </div>
        </div>
      )}
    </header>
  );
}
