import {Instagram} from 'lucide-react';
import {BorderlessCTA} from '../components/BorderlessCTA';
import {FINISH_SYSTEMS, JETPRO_BRAND, JETPRO_MEDIA, type PageRoute} from '../data/jetproData';

interface HomePageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  return (
    <div>
      {/* 1. Full-Bleed Cinematic Hero Behind Transparent Navbar */}
      <section className="relative min-h-[92vh] w-full flex items-end overflow-hidden bg-[#303A46]">
        <img
          src={JETPRO_MEDIA.homeHero.src}
          alt={JETPRO_MEDIA.homeHero.alt}
          referrerPolicy="no-referrer"
          className="hero-parallax-img absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#16202B]/80 via-[#16202B]/28 to-[#16202B]/20"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-40 pb-16 sm:pb-24">
          <div className="max-w-3xl">
            <p className="hero-reveal font-sans text-xs sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-[#D4A44C] mb-4">
              {JETPRO_BRAND.market} · {JETPRO_BRAND.subDescription}
            </p>
            <h1 className="hero-reveal font-display font-extrabold text-4xl sm:text-6xl lg:text-[72px] leading-[0.98] tracking-tight text-white uppercase">
              TURNING CONCRETE
              <br />
              INTO LUXURY.
            </h1>
            <p className="hero-reveal mt-6 text-base sm:text-lg text-[#EEF2F5] max-w-xl leading-relaxed font-normal">
              Premium metallic, decorative flake and custom epoxy floors designed to transform
              residential and commercial spaces throughout the Bay Area.
            </p>

            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-8 sm:gap-12">
              <BorderlessCTA
                label="GET A FREE ESTIMATE"
                tone="champagne"
                size="lg"
                onClick={() => onNavigate('/contact', 'enquiry-form')}
              />
              <BorderlessCTA
                label="EXPLORE OUR WORK"
                tone="light"
                size="lg"
                onClick={() => onNavigate('/our-work')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Authentic JetPro Craftsmanship Showcase — Custom Metallic Pour */}
      <section className="bg-[#FAF8F3] py-20 sm:py-28 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 flex flex-col justify-between py-2 gs-reveal">
              <div>
                <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                  {JETPRO_BRAND.name} · {JETPRO_BRAND.owner}
                </p>
                <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl leading-[1.04] tracking-tight text-[#303A46]">
                  Real Bay Area craftsmanship. Seamless metallic depth.
                </h2>
                <p className="mt-6 text-base sm:text-lg text-[#303A46]/80 leading-relaxed max-w-xl">
                  Every pour is hand-worked on site to turn ordinary concrete slabs into mirror-gloss
                  architectural statements. From dark obsidian and champagne-gold metallic blends to
                  commercial high-wear finishes, {JETPRO_BRAND.name} builds floors with no shortcuts.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-[#303A46]/15 flex flex-wrap items-center justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#303A46]/60">
                    Follow Our Work on Instagram
                  </p>
                  <a
                    href={JETPRO_BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-[#9E1B1B] hover:text-[#303A46] transition-colors"
                  >
                    <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{JETPRO_BRAND.instagramHandle}</span>
                  </a>
                </div>

                <BorderlessCTA
                  label="MEET JAIME & OUR WORK"
                  tone="cobalt"
                  onClick={() => onNavigate('/our-work')}
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start lg:items-end gs-reveal">
              <div className="w-full max-w-[460px] aspect-[3/4] overflow-hidden bg-[#303A46]">
                <img
                  src={JETPRO_MEDIA.homeMetallicCraft.src}
                  alt={JETPRO_MEDIA.homeMetallicCraft.alt}
                  referrerPolicy="no-referrer"
                  className="gs-img-reveal w-full h-full object-cover object-top"
                />
              </div>
              <p className="mt-3 text-xs text-[#303A46]/65 tracking-wide w-full max-w-[460px]">
                {JETPRO_MEDIA.homeMetallicCraft.caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. Authentic Commercial Installation Spotlight */}
      <section className="bg-[#EEF2F5] py-20 sm:py-28 border-t border-[#303A46]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center gs-reveal">
            <div className="lg:col-span-5 flex flex-col">
              <div className="w-full max-w-[440px] aspect-[3/4] overflow-hidden bg-[#303A46]">
                <img
                  src={JETPRO_MEDIA.homeCommercialCraft.src}
                  alt={JETPRO_MEDIA.homeCommercialCraft.alt}
                  referrerPolicy="no-referrer"
                  className="gs-img-reveal w-full h-full object-cover object-center"
                />
              </div>
              <p className="mt-3 text-xs text-[#303A46]/65 tracking-wide max-w-[440px]">
                {JETPRO_MEDIA.homeCommercialCraft.caption}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                Intentional Design · Built to Perform
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
                Silver, Charcoal &amp; Bright White Commercial Color Waves
              </h2>
              <p className="text-base sm:text-lg text-[#303A46]/80 leading-relaxed max-w-2xl">
                Designed for high-traffic Bay Area commercial spaces, our multi-layer metallic waves
                are sealed under a high-gloss, high-wear urethane topcoat—delivering dramatic floor
                movement built to stand up to everyday business use.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-8">
                <BorderlessCTA
                  label="COMMERCIAL FLOORING"
                  tone="cobalt"
                  size="lg"
                  onClick={() => onNavigate('/commercial')}
                />
                <BorderlessCTA
                  label="RESIDENTIAL GARAGES & HOMES"
                  tone="slate"
                  size="lg"
                  onClick={() => onNavigate('/residential')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Open Editorial Flooring Disciplines (Clean Architectural Typography, Zero Cards) */}
      <section className="metallic-ambient-bg py-20 sm:py-28 border-t border-[#303A46]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#303A46]/15 gs-reveal">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                Flooring Disciplines
              </p>
              <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
                Metallic, Flake &amp; Custom Systems
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#303A46]/75 max-w-md leading-relaxed">
              Every floor is calibrated to the room&apos;s architecture, lighting, and daily use—never
              applied as a one-size-fits-all coating.
            </p>
          </div>

          <div className="divide-y divide-[#303A46]/15">
            {FINISH_SYSTEMS.map((spec) => (
              <div
                key={spec.id}
                className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline gs-reveal"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#9E1B1B]">
                    <span className="tabular-nums">{spec.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{spec.category}</span>
                  </div>
                  <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#303A46]">
                    {spec.title}
                  </h3>
                  <div className="mt-4 flex items-center gap-2" aria-hidden="true">
                    {spec.swatchColors.map((hex) => (
                      <span
                        key={hex}
                        className="h-1.5 w-10 inline-block border border-[#303A46]/15"
                        style={{backgroundColor: hex}}
                      />
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#303A46]/55">
                    {spec.paletteLabel}
                  </p>
                  <p className="mt-2 text-base text-[#303A46]/80 leading-relaxed">{spec.summary}</p>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end">
                  <BorderlessCTA
                    label="EXPLORE SYSTEM"
                    tone="cobalt"
                    size="sm"
                    onClick={() => onNavigate(spec.targetRoute)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Residential & Commercial Full-Width Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="bg-[#9E1B1B] text-white px-8 sm:px-14 lg:px-20 py-20 sm:py-28 flex flex-col justify-between gs-reveal">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4A44C]">
              Private Homes &amp; Luxury Garages
            </p>
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl tracking-tight">
              Residential Epoxy Flooring
            </h2>
            <p className="mt-5 text-base text-[#EEF2F5]/90 leading-relaxed max-w-md">
              Custom metallic garage pours, marble-inspired interior living floors, and decorative
              flake garage transformations across Bay Area neighborhoods.
            </p>
          </div>
          <div className="mt-10">
            <BorderlessCTA
              label="RESIDENTIAL FLOORING"
              tone="champagne"
              size="lg"
              onClick={() => onNavigate('/residential')}
            />
          </div>
        </div>

        <div className="bg-[#EEF2F5] text-[#303A46] px-8 sm:px-14 lg:px-20 py-20 sm:py-28 flex flex-col justify-between gs-reveal">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
              Showrooms, Storefronts &amp; Studios
            </p>
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl tracking-tight">
              Commercial &amp; Custom Floors
            </h2>
            <p className="mt-5 text-base text-[#303A46]/80 leading-relaxed max-w-md">
              High-impact architectural flooring for showrooms, retail shops, barbershops, and
              commercial interiors built for heavy foot traffic.
            </p>
          </div>
          <div className="mt-10">
            <BorderlessCTA
              label="COMMERCIAL FLOORING"
              tone="cobalt"
              size="lg"
              onClick={() => onNavigate('/commercial')}
            />
          </div>
        </div>
      </section>

      {/* 5. Why JetPro & Bay Area Positioning */}
      <section className="bg-[#FAF8F3] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start gs-reveal">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                Why {JETPRO_BRAND.name}
              </p>
              <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
                Craftsmanship without shortcuts.
              </h2>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#303A46]/15 border-t border-b border-[#303A46]/15">
              {[
                {
                  num: '01',
                  title: 'Full Diamond-Grind Concrete Preparation',
                  body: 'Every project starts with thorough mechanical concrete grinding and slab repair so coatings bond cleanly and stay level.',
                },
                {
                  num: '02',
                  title: 'Bay Area, California Local Presence',
                  body: 'Led by Jaime Torres, serving homeowners, luxury garages, and commercial properties throughout the Bay Area.',
                },
                {
                  num: '03',
                  title: 'High-Gloss Urethane & Custom Pigments',
                  body: 'Tailored metallic swirls, decorative flakes, and durable protective topcoats engineered for residential and commercial spaces.',
                },
              ].map((item) => (
                <div key={item.num} className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
                  <span className="sm:col-span-2 font-display font-bold text-lg text-[#9E1B1B] tabular-nums">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display font-bold text-xl text-[#303A46]">{item.title}</h3>
                    <p className="mt-2 text-sm sm:text-base text-[#303A46]/75 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-[#303A46]/15 flex flex-col md:flex-row md:items-center justify-between gap-8 gs-reveal">
            <div>
              <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-[#303A46]">
                Ready to transform your Bay Area concrete?
              </h3>
              <p className="mt-2 text-base text-[#303A46]/75">
                Share your space dimensions, city, and preferred finish for a consultation.
              </p>
            </div>
            <BorderlessCTA
              label="GET A FREE ESTIMATE"
              tone="cobalt"
              size="lg"
              onClick={() => onNavigate('/contact', 'enquiry-form')}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
