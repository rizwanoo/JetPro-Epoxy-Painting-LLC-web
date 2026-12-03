import {useState} from 'react';
import {BorderlessCTA} from '../components/BorderlessCTA';
import {FinishTextureStrip} from '../components/FinishMaterialPlates';
import {JETPRO_MEDIA, type PageRoute} from '../data/jetproData';

interface CommercialPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const CUSTOM_PALETTES = [
  {
    id: 'cobalt-metallic' as const,
    name: 'Deep Cobalt & Champagne Metallic',
    hex: '#244D86 · #D6B77A',
    note: 'Rich architectural depth suited for reception halls, boutique galleries, and statement showrooms.',
  },
  {
    id: 'ivory-marble' as const,
    name: 'Warm Ivory & Silver Mineral',
    hex: '#FAF8F3 · #B8C1CA',
    note: 'Brightens sunlit studios and design spaces while creating an expansive, seam-free horizon.',
  },
  {
    id: 'slate-flake' as const,
    name: 'Charcoal Slate & Pearl Flake',
    hex: '#303A46 · #EEF2F5',
    note: 'Clean speckled texture suited for workshops, service bays, and light-commercial interiors.',
  },
  {
    id: 'champagne-swirl' as const,
    name: 'Champagne & Slate Custom Blend',
    hex: '#D6B77A · #303A46',
    note: 'Bespoke pigmented flow tailored to complement warm timber, brushed steel, and glass storefronts.',
  },
];

export function CommercialPage({onNavigate}: CommercialPageProps) {
  const [selectedPalette, setSelectedPalette] = useState<(typeof CUSTOM_PALETTES)[number]>(
    CUSTOM_PALETTES[0],
  );

  return (
    <div>
      {/* Commercial Hero */}
      <section className="relative min-h-[84vh] w-full flex items-end overflow-hidden bg-[#303A46]">
        <img
          src={JETPRO_MEDIA.commercialHero.src}
          alt={JETPRO_MEDIA.commercialHero.alt}
          referrerPolicy="no-referrer"
          className="hero-parallax-img absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#16202B]/82 via-[#16202B]/30 to-[#16202B]/25"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-36 pb-16 sm:pb-24">
          <div className="max-w-3xl">
            <p className="hero-reveal text-xs sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-[#D6B77A] mb-4">
              Bay Area Commercial Spaces & Custom Finishes
            </p>
            <h1 className="hero-reveal font-display font-extrabold text-4xl sm:text-6xl lg:text-[68px] leading-[0.98] tracking-tight text-white uppercase">
              COMMERCIAL &amp; CUSTOM
              <br />
              FLOORING.
            </h1>
            <p className="hero-reveal mt-6 text-base sm:text-lg text-[#EEF2F5] max-w-xl leading-relaxed">
              Monolithic metallic finishes, decorative flake systems, and custom color-tuned resin
              floors crafted for Bay Area showrooms, studios, and commercial interiors.
            </p>
            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-8">
              <BorderlessCTA
                label="GET A FREE ESTIMATE"
                tone="champagne"
                size="lg"
                onClick={() => onNavigate('/contact', 'enquiry-form')}
              />
              <BorderlessCTA
                label="VIEW FINISH INDEX"
                tone="light"
                size="lg"
                onClick={() => onNavigate('/our-work')}
              />
            </div>
          </div>
          <p className="mt-10 text-[11px] tracking-[0.12em] uppercase text-white/70">
            {JETPRO_MEDIA.commercialHero.caption}
          </p>
        </div>
      </section>

      {/* Showrooms & Architectural Workspaces */}
      <section id="com-showrooms" className="bg-[#FAF8F3] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start gs-reveal">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                01 · Commercial Environments
              </p>
              <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
                Seamless presence across open commercial footprints.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-[#303A46]/80 leading-relaxed">
              <p>
                In commercial studios, client galleries, and architectural showrooms, the floor plane
                anchors the entire spatial impression. Continuous epoxy finishes remove visual breaks
                so lighting, furnishings, and merchandise take center stage.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#303A46]/15">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#303A46]">
                    Design Studios &amp; Galleries
                  </h3>
                  <p className="mt-2 text-sm text-[#303A46]/75 leading-relaxed">
                    Slate, metallic silver, and warm ivory pours that reflect natural storefront
                    daylight cleanly across open floor plans.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-[#303A46]">
                    High-Traffic Retail &amp; Barbershops
                  </h3>
                  <p className="mt-2 text-sm text-[#303A46]/75 leading-relaxed">
                    Custom metallic colorways sealed with high-gloss, high-wear urethane topcoats
                    built for commercial foot traffic.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Custom Finish Palette Explorer (No Cards, Full-Width Split) */}
      <section id="com-custom" className="bg-[#EEF2F5] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch gs-reveal">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                  02 · Bespoke Pigment Direction
                </p>
                <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
                  Custom Metallic &amp; Flake Systems
                </h2>
                <p className="mt-4 text-base text-[#303A46]/75 leading-relaxed">
                  Select a finish direction below to inspect how pigment flow and flake density
                  shape spatial mood.
                </p>
              </div>

              <div className="mt-10 divide-y divide-[#303A46]/15 border-t border-b border-[#303A46]/15">
                {CUSTOM_PALETTES.map((item) => {
                  const active = selectedPalette.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedPalette(item)}
                      className={`w-full text-left py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        active ? 'text-[#9E1B1B]' : 'text-[#303A46] hover:text-[#9E1B1B]'
                      }`}
                    >
                      <span className="font-display font-bold text-lg sm:text-xl">{item.name}</span>
                      <span className="text-xs font-medium tracking-[0.08em] uppercase text-[#303A46]/55 shrink-0">
                        {active ? 'Active' : 'Preview'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="w-full h-[360px] sm:h-[460px] lg:flex-1 overflow-hidden">
                <FinishTextureStrip variant={selectedPalette.id} />
              </div>
              <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                <p className="text-sm text-[#303A46]/80 max-w-xl">{selectedPalette.note}</p>
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#244D86] shrink-0">
                  {selectedPalette.hex}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Flake & Consultation CTA */}
      <section id="com-flake" className="bg-[#9E1B1B] text-white py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10 gs-reveal">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4A44C]">
              03 · Commercial Consultation
            </p>
            <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl tracking-tight">
              Schedule a Bay Area site assessment for your commercial space.
            </h2>
            <p className="mt-4 text-base text-[#EEF2F5]/85 leading-relaxed">
              Tell us about your concrete footprint, finish preference, and timeline through our
              project form or connect with JetPro directly on Instagram.
            </p>
          </div>
          <BorderlessCTA
            label="DISCUSS YOUR COMMERCIAL SPACE"
            tone="champagne"
            size="lg"
            onClick={() => onNavigate('/contact', 'enquiry-form')}
          />
        </div>
      </section>
    </div>
  );
}
