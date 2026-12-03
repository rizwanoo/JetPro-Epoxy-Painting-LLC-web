import {BorderlessCTA} from '../components/BorderlessCTA';
import {JETPRO_MEDIA, type PageRoute} from '../data/jetproData';

interface ResidentialPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function ResidentialPage({onNavigate}: ResidentialPageProps) {
  return (
    <div>
      {/* Residential Hero */}
      <section className="relative min-h-[84vh] w-full flex items-end overflow-hidden bg-[#303A46]">
        <img
          src={JETPRO_MEDIA.residentialHero.src}
          alt={JETPRO_MEDIA.residentialHero.alt}
          referrerPolicy="no-referrer"
          className="hero-parallax-img absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#16202B]/80 via-[#16202B]/25 to-[#16202B]/25"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-40 pb-16 sm:pb-24">
          <div className="max-w-3xl">
            <p className="hero-reveal text-xs sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-[#D4A44C] mb-4">
              Bay Area Residential Interiors &amp; Luxury Garages
            </p>
            <h1 className="hero-reveal font-display font-extrabold text-4xl sm:text-6xl lg:text-[68px] leading-[0.98] tracking-tight text-white uppercase">
              RESIDENTIAL EPOXY
              <br />
              FLOORING.
            </h1>
            <p className="hero-reveal mt-6 text-base sm:text-lg text-[#EEF2F5] max-w-xl leading-relaxed">
              Seamless marble-effect interiors, bespoke metallic garage floors, and precision
              decorative flake systems tailored for Bay Area homes.
            </p>
            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-8">
              <BorderlessCTA
                label="GET A FREE ESTIMATE"
                tone="champagne"
                size="lg"
                onClick={() => onNavigate('/contact', 'enquiry-form')}
              />
              <BorderlessCTA
                label="VIEW PROCESS & WORK"
                tone="light"
                size="lg"
                onClick={() => onNavigate('/our-work')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Authentic JetPro Custom Metallic Garage Showstopper */}
      <section id="res-metallic" className="bg-[#FAF8F3] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center gs-reveal">
            <div className="lg:col-span-5 flex flex-col">
              <div className="w-full max-w-[460px] aspect-[3/4] overflow-hidden bg-[#303A46]">
                <img
                  src={JETPRO_MEDIA.residentialLuxuryGarage.src}
                  alt={JETPRO_MEDIA.residentialLuxuryGarage.alt}
                  referrerPolicy="no-referrer"
                  className="gs-img-reveal w-full h-full object-cover object-top"
                />
              </div>
              <p className="mt-3 text-xs text-[#303A46]/65 max-w-[460px]">
                {JETPRO_MEDIA.residentialLuxuryGarage.caption}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                01 · Custom Metallic Garages &amp; Collector Bays
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
                Luxury Metallic &amp; Marble-Effect Transformations
              </h2>
              <p className="text-base sm:text-lg text-[#303A46]/80 leading-relaxed max-w-2xl">
                Turn your garage or living interior into a showroom centerpiece. Custom crimson,
                obsidian, champagne gold, and warm ivory metallic resin flows are poured without
                seams or grout lines—creating luminous reflections tailored to your vehicles,
                millwork, and architecture.
              </p>

              <div id="res-marble" className="pt-6 border-t border-[#303A46]/15 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#303A46]">
                    Custom Colorway Matching
                  </h3>
                  <p className="mt-2 text-sm text-[#303A46]/75 leading-relaxed">
                    Blend deep crimson, gold veining, obsidian slate, or bright warm ivory to match
                    collector vehicles and home interiors.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-[#303A46]">
                    Seamless High-Gloss Finish
                  </h3>
                  <p className="mt-2 text-sm text-[#303A46]/75 leading-relaxed">
                    Continuous resin planes resist dust accumulation and elevate lighting throughout
                    interior living rooms and enclosed garages.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <BorderlessCTA
                  label="REQUEST CUSTOM METALLIC ESTIMATE"
                  tone="cobalt"
                  size="lg"
                  onClick={() => onNavigate('/contact', 'enquiry-form')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative Flake Garage & Utility Transformation */}
      <section id="res-flake" className="bg-[#EEF2F5] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center gs-reveal">
            <div className="lg:col-span-7">
              <div className="w-full h-[380px] sm:h-[520px] overflow-hidden bg-[#303A46]">
                <img
                  src={JETPRO_MEDIA.residentialFlake.src}
                  alt={JETPRO_MEDIA.residentialFlake.alt}
                  referrerPolicy="no-referrer"
                  className="gs-img-reveal w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-[#303A46]/65">
                {JETPRO_MEDIA.residentialFlake.caption}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
                02 · Residential Garages &amp; Workshops
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
                Decorative Flake Garage Systems
              </h2>
              <p className="text-base text-[#303A46]/80 leading-relaxed">
                Transform dusty, stained garage concrete into a crisp, finished extension of your
                home. Decorative polymer flakes broadcast across a pigmented base layer create subtle
                traction, clean texture, and an effortless surface for daily parking and storage.
              </p>

              <div className="pt-4 border-t border-[#303A46]/15 space-y-3 text-sm text-[#303A46]/80">
                <p>· Clean perimeter stem-wall &amp; expansion-joint detailing</p>
                <p>· Custom flake blends in Charcoal Slate, Ice Grey &amp; Pearl</p>
                <p>· Smooth clear topcoat sealing out household dust</p>
              </div>

              <div className="pt-2">
                <BorderlessCTA
                  label="REQUEST FLAKE GARAGE ESTIMATE"
                  tone="cobalt"
                  size="lg"
                  onClick={() => onNavigate('/contact', 'enquiry-form')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Surface Preparation Editorial Breakdown */}
      <section id="res-prep" className="bg-[#FAF8F3] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 gs-reveal">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E1B1B]">
              03 · Installation Discipline
            </p>
            <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#303A46]">
              Every lasting floor begins beneath the resin.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-t border-b border-[#303A46]/15 py-12">
            {[
              {step: '01', title: 'Concrete Profiling', copy: 'Mechanical diamond grinding opens concrete pores and removes surface contamination.'},
              {step: '02', title: 'Slab Repair', copy: 'Hairline cracks, spalls, and control joints are cleaned and filled for an even plane.'},
              {step: '03', title: 'Base & Pigment Coat', copy: 'Primer and pigmented epoxy or decorative flake broadcast establish depth and color.'},
              {step: '04', title: 'Protective Topcoat', copy: 'Clear architectural finish locks in gloss clarity and simplifies routine cleaning.'},
            ].map((item) => (
              <div key={item.step} className="space-y-3">
                <span className="font-display font-bold text-2xl text-[#9E1B1B] tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-display font-bold text-xl text-[#303A46]">{item.title}</h3>
                <p className="text-sm text-[#303A46]/75 leading-relaxed">{item.copy}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
            <p className="text-base text-[#303A46]/80">
              Planning a living room, foyer, or garage floor upgrade in the Bay Area?
            </p>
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
