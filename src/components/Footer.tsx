import {Instagram} from 'lucide-react';
import {JETPRO_BRAND, type PageRoute} from '../data/jetproData';
import {BorderlessCTA} from './BorderlessCTA';
import {JetProLogo} from './JetProLogo';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  return (
    <footer className="bg-[#303A46] text-[#FAF8F3] border-t border-[#D4A44C]/40">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/12">
          {/* Brand Lockup & Positioning */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label="JetPro Epoxy Painting LLC"
            >
              <JetProLogo variant="light" size="footer" />
            </a>
            <p className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white max-w-md">
              {JETPRO_BRAND.tagline}
            </p>
            <p className="text-sm sm:text-base text-[#B8C1CA] max-w-md leading-relaxed">
              {JETPRO_BRAND.subDescription}. Led by {JETPRO_BRAND.owner}, serving residential and
              commercial spaces across the {JETPRO_BRAND.market}.
            </p>
          </div>

          {/* 4-Page Navigation */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#D4A44C] mb-2">
              Navigation
            </h3>
            {[
              {label: 'Home', route: '/' as PageRoute},
              {label: 'Residential Epoxy Flooring', route: '/residential' as PageRoute},
              {label: 'Commercial & Custom Flooring', route: '/commercial' as PageRoute},
              {label: 'Our Work & About', route: '/our-work' as PageRoute},
              {label: 'Request an Estimate', route: '/contact' as PageRoute, section: 'enquiry-form'},
            ].map((item) => (
              <a
                key={item.label}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route, item.section);
                }}
                className="text-sm text-[#EEF2F5] hover:text-[#D4A44C] transition-colors py-1 w-fit"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Verified Direct Channel */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#D4A44C]">
              Direct Consultation & Social
            </h3>
            <p className="text-sm text-[#B8C1CA] leading-relaxed">
              Connect with {JETPRO_BRAND.name} directly on Instagram or submit your concrete project
              specifications through our estimate form.
            </p>
            <a
              href={JETPRO_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#D4A44C] transition-colors py-1"
            >
              <Instagram className="w-4 h-4 text-[#D4A44C] shrink-0" aria-hidden="true" />
              <span>{JETPRO_BRAND.instagramHandle}</span>
            </a>

            <div className="pt-2">
              <BorderlessCTA
                label="GET A FREE ESTIMATE"
                tone="champagne"
                size="sm"
                onClick={() => onNavigate('/contact', 'enquiry-form')}
              />
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B8C1CA]">
          <p>© {new Date().getFullYear()} {JETPRO_BRAND.name}. Bay Area, California.</p>
          <p>{JETPRO_BRAND.subDescription}</p>
        </div>
      </div>
    </footer>
  );
}
