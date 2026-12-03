import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useEffect, useRef, useState} from 'react';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {type PageRoute} from './data/jetproData';
import {CommercialPage} from './pages/CommercialPage';
import {HomePage} from './pages/HomePage';
import {OurWorkContactPage} from './pages/OurWorkContactPage';
import {ResidentialPage} from './pages/ResidentialPage';

gsap.registerPlugin(ScrollTrigger);

function normalizePath(pathname: string): PageRoute {
  if (pathname === '/residential') return '/residential';
  if (pathname === '/commercial') return '/commercial';
  if (pathname === '/our-work') return '/our-work';
  if (pathname === '/contact') return '/contact';
  return '/';
}

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': 'JetPro Epoxy Painting LLC – Luxury Epoxy Flooring Bay Area',
  '/residential': 'Residential Epoxy Flooring Bay Area – JetPro Epoxy Painting LLC',
  '/commercial': 'Commercial & Custom Epoxy Flooring – JetPro Epoxy Painting LLC',
  '/our-work': 'Our Work & About – JetPro Epoxy Painting LLC',
  '/contact': 'Get a Free Estimate – JetPro Epoxy Painting LLC',
};

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => normalizePath(window.location.pathname));
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  const navigate = (nextRoute: PageRoute, sectionId?: string) => {
    const targetUrl = sectionId ? `${nextRoute}#${sectionId}` : nextRoute;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(nextRoute);

    window.setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
          return;
        }
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    }, 60);
  };

  // GSAP + ScrollTrigger entrance & subtle parallax choreography (never hiding content at opacity 0)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !mainRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 20,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.utils.toArray<HTMLElement>('.hero-parallax-img').forEach((img) => {
        gsap.to(img, {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: img.parentElement,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.gs-reveal').forEach((section) => {
        gsap.from(section, {
          y: 22,
          duration: 0.7,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.gs-img-reveal').forEach((img) => {
        gsap.from(img, {
          scale: 1.04,
          duration: 0.95,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: img,
            start: 'top 92%',
            once: true,
          },
        });
      });
    }, mainRef);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [route]);

  const activePage = () => {
    switch (route) {
      case '/residential':
        return <ResidentialPage onNavigate={navigate} />;
      case '/commercial':
        return <CommercialPage onNavigate={navigate} />;
      case '/our-work':
      case '/contact':
        return <OurWorkContactPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#303A46]">
      <Navbar currentRoute={route} onNavigate={navigate} />
      <main ref={mainRef} className="flex-1">
        {activePage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
