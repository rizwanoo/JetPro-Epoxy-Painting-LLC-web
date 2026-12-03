import {Instagram, MapPin, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {BorderlessCTA} from '../components/BorderlessCTA';
import {EnquiryForm} from '../components/EnquiryForm';
import {FinishTextureStrip} from '../components/FinishMaterialPlates';
import {SurfaceComparison} from '../components/SurfaceComparison';
import {
  BAY_AREA_REGIONS,
  FINISH_SYSTEMS,
  JETPRO_BRAND,
  JETPRO_MEDIA,
  type PageRoute,
} from '../data/jetproData';

interface OurWorkContactPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

type PortfolioFilter = 'All Systems' | 'Metallic Epoxy' | 'Decorative Flake' | 'Custom & Commercial';

export function OurWorkContactPage({onNavigate}: OurWorkContactPageProps) {
  const [filter, setFilter] = useState<PortfolioFilter>('All Systems');
  const [lightboxItem, setLightboxItem] = useState<(typeof FINISH_SYSTEMS)[number] | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredSystems =
    filter === 'All Systems'
      ? FINISH_SYSTEMS
      : FINISH_SYSTEMS.filter((item) => item.category === filter);

  const variantBySystemId: Record<
    string,
    'cobalt-metallic' | 'ivory-marble' | 'slate-flake' | 'champagne-swirl'
  > = {
    'cobalt-champagne-metallic': 'cobalt-metallic',
    'ivory-marble-effect': 'ivory-marble',
    'slate-pearl-flake': 'slate-flake',
    'showroom-metallic-slate': 'champagne-swirl',
  };

  return (
    <div>
      {/* Editorial Header Band */}
      <section className="bg-[#303A46] text-white pt-40 pb-20 sm:pb-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <p className="hero-reveal text-xs font-semibold tracking-[0.18em] uppercase text-[#D4A44C]">
              About Jaime Torres · Surface Preparation · Bay Area Estimates
            </p>
            <h1 className="hero-reveal mt-4 font-display font-extrabold text-4xl sm:text-6xl lg:text-[68px] leading-[0.98] tracking-tight uppercase">
              OUR WORK &amp; PROJECT
              <br />
              CONSULTATION.
            </h1>
            <p className="hero-reveal mt-6 text-base sm:text-lg text-[#EEF2F5]/85 max-w-2xl leading-relaxed">
              Meet {JETPRO_BRAND.owner} of {JETPRO_BRAND.name}, inspect our concrete preparation
              standards, explore flooring systems, and request your Bay Area estimate below.
            </p>
          </div>
        </div>
      </section>

      {/* Authentic Owner & Partner Introduction */}
      <section className="bg-[#FAF8F3] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-16 border-b border-[#303A46]/15 gs-reveal">
            <div className="lg:col-span-5 flex flex-col">
              <div className="w-full max-w-[420px] aspect-[3/4] overflow-hidden bg-[#303A46]">
                <img
                  src={JETPRO_MEDIA.ourWorkOwnerTeam.src}
                  alt={JETPRO_MEDIA.ourWorkOwnerTeam.alt}
                  referrerPolicy="no-referrer"
                  className="gs-img-reveal w-full h-full object-cover object-top"
                />
              </div>
              <p className="mt-3 text-xs text-[#303A46]/65 max-w-[420px]">
                {JETPRO_MEDIA.ourWorkOwnerTeam.caption}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                About {JETPRO_BRAND.name}
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
                Led by {JETPRO_BRAND.owner}. Built on relationships &amp; craft.
              </h2>
              <p className="text-base sm:text-lg text-[#303A46]/80 leading-relaxed max-w-2xl">
                {JETPRO_BRAND.name} serves residential and commercial clients throughout the{' '}
                {JETPRO_BRAND.market}, pairing hands-on slab preparation with professional epoxy,
                urethane, and Ghostshield material systems. Every project is executed with pride,
                open communication, and zero shortcuts.
              </p>
              <p className="text-base text-[#303A46]/80 leading-relaxed max-w-2xl">
                Follow new project installations and behind-the-scenes pours on Instagram at{' '}
                <a
                  href={JETPRO_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#9E1B1B] underline underline-offset-4 hover:text-[#303A46]"
                >
                  {JETPRO_BRAND.instagramHandle}
                </a>
                .
              </p>
            </div>
          </div>

          {/* Bay Area Regions (Unboxed Editorial Columns) */}
          <div className="pt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 gs-reveal">
            {BAY_AREA_REGIONS.map((item) => (
              <div key={item.region} className="space-y-2.5">
                <div className="flex items-center gap-2 text-[#9E1B1B]">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-display font-bold text-lg text-[#303A46]">{item.region}</h3>
                </div>
                <p className="text-sm text-[#303A46]/75 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Surface Preparation Before & After Transformation Study */}
      <section className="bg-[#EEF2F5] py-20 sm:py-28 border-t border-[#303A46]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 gs-reveal">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                Before &amp; After Transformation Study
              </p>
              <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
                From raw concrete slab to seamless luxury finish.
              </h2>
            </div>
            <p className="text-sm text-[#303A46]/70 max-w-md leading-relaxed">
              {JETPRO_MEDIA.ourWorkPrep.caption}. Slide across the surface to compare diamond-ground
              concrete preparation against finished metallic resin.
            </p>
          </div>

          <SurfaceComparison
            beforeSrc={JETPRO_MEDIA.ourWorkPrep.src}
            beforeAlt={JETPRO_MEDIA.ourWorkPrep.alt}
            afterNode={<FinishTextureStrip variant="champagne-swirl" />}
          />
        </div>
      </section>

      {/* Open Editorial Finish Portfolio (Zero Cards, Unboxed Filters) */}
      <section className="bg-[#FAF8F3] py-20 sm:py-28 border-t border-[#303A46]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#303A46]/15 gs-reveal">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                System &amp; Finish Index
              </p>
              <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
                Explore Signature Systems
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              {(
                ['All Systems', 'Metallic Epoxy', 'Decorative Flake', 'Custom & Commercial'] as const
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`min-h-[40px] text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    filter === tab
                      ? 'text-[#9E1B1B] underline underline-offset-8 decoration-2'
                      : 'text-[#303A46]/60 hover:text-[#303A46]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#303A46]/15">
            {filteredSystems.map((item) => (
              <article
                key={item.id}
                className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center gs-reveal"
              >
                <div className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`Inspect ${item.title} finish sample`}
                    className="block w-full h-64 sm:h-80 overflow-hidden text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B1B]"
                  >
                    <FinishTextureStrip
                      variant={variantBySystemId[item.id] || 'cobalt-metallic'}
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#9E1B1B]">
                    <span className="tabular-nums">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-4xl text-[#303A46]">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#303A46]/55">
                    {item.paletteLabel}
                  </p>
                  <p className="text-base text-[#303A46]/80 leading-relaxed">{item.summary}</p>
                  <div className="pt-2 flex flex-wrap items-center gap-8">
                    <BorderlessCTA
                      label="INSPECT FINISH PLATE"
                      tone="cobalt"
                      size="sm"
                      onClick={() => setLightboxItem(item)}
                    />
                    <BorderlessCTA
                      label="VIEW FULL PAGE STUDY"
                      tone="slate"
                      size="sm"
                      onClick={() => onNavigate(item.targetRoute)}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Project Estimate Form */}
      <section className="bg-[#EEF2F5] py-20 sm:py-28 border-t border-[#303A46]/12">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start gs-reveal">
            <div className="lg:col-span-4 space-y-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                Project Estimate Request
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
                Start your concrete transformation.
              </h2>
              <p className="text-base text-[#303A46]/75 leading-relaxed">
                Share your Bay Area project location, preferred epoxy system, and optional photos of
                your existing concrete slab.
              </p>

              <div className="pt-6 border-t border-[#303A46]/15 space-y-3">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#303A46]/60">
                  Verified Direct Channel
                </p>
                <a
                  href={JETPRO_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-base font-semibold text-[#9E1B1B] hover:text-[#303A46] transition-colors"
                >
                  <Instagram className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{JETPRO_BRAND.instagramHandle}</span>
                </a>
                <p className="text-xs text-[#303A46]/65 leading-relaxed">
                  Instagram Direct Messages are open for quick floor questions and photo sharing.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox for Finish Plates */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#16202B]/92 backdrop-blur-sm flex items-center justify-center p-6 sm:p-12"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-5xl bg-[#FAF8F3] text-[#303A46] p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E1B1B]">
                  {lightboxItem.category} · {lightboxItem.paletteLabel}
                </p>
                <h3 className="mt-1 font-display font-extrabold text-2xl sm:text-4xl">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close finish preview"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#303A46] hover:text-[#9E1B1B] cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="w-full h-[46vh] min-h-[280px] overflow-hidden">
              <FinishTextureStrip variant={variantBySystemId[lightboxItem.id] || 'cobalt-metallic'} />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#303A46]/80 max-w-2xl">{lightboxItem.summary}</p>
              <BorderlessCTA
                label="REQUEST THIS FINISH"
                tone="cobalt"
                onClick={() => {
                  setLightboxItem(null);
                  const el = document.getElementById('enquiry-form');
                  el?.scrollIntoView({behavior: 'smooth'});
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
