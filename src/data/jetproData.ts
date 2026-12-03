export type PageRoute = '/' | '/residential' | '/commercial' | '/our-work' | '/contact';

export const JETPRO_BRAND = {
  name: 'JetPro Epoxy & Painting LLC',
  shortName: 'JETPRO',
  descriptor: 'Epoxy & Painting LLC',
  owner: 'Jaime Torres',
  tagline: 'TURNING CONCRETE INTO LUXURY.',
  subDescription: 'Metallic • Flake • Custom Floors',
  category: 'Home Improvement',
  market: 'Bay Area, California',
  instagramHandle: '@jetpro_epoxy_painting_llc',
  instagramUrl: 'https://www.instagram.com/jetpro_epoxy_painting_llc/',
} as const;

/**
 * Each photograph below is mapped uniquely to a specific page so no
 * photograph is duplicated across pages. Real JetPro project & team photographs
 * provided by the business are paired with architectural environment scenes.
 */
export const JETPRO_MEDIA = {
  homeHero: {
    src: '/src/assets/images/hero_metallic_living_1796289800599.jpg',
    alt: 'Bright Bay Area architectural residence featuring a high-gloss metallic epoxy floor',
    caption: 'Architectural Concept · Bay Area Metallic Epoxy Living Environment',
  },
  homeMetallicCraft: {
    src: '/assets/aistudio/image_f50afec6.png',
    alt: 'JetPro Epoxy & Painting LLC craftsman inspecting a custom obsidian, gold, and champagne metallic epoxy floor pour',
    caption: 'JetPro Project · Custom Obsidian & Champagne Metallic Pour',
  },
  homeCommercialCraft: {
    src: '/assets/aistudio/image_ddb3ac16.png',
    alt: 'JetPro Epoxy & Painting LLC team finishing a high-gloss silver, charcoal, and bright white commercial metallic epoxy wave',
    caption: 'JetPro Project · Silver, Charcoal & White Commercial Urethane Floor',
  },
  residentialHero: {
    src: '/src/assets/images/metallic_marble_closeup_1796289800085.jpg',
    alt: 'Seamless warm ivory and champagne gold marble-effect metallic epoxy floor in a sunlit modern residence',
    caption: 'Architectural Study · Warm Ivory & Champagne Marble-Effect Living Floor',
  },
  residentialLuxuryGarage: {
    src: '/assets/aistudio/image_48f690c8.png',
    alt: 'JetPro Epoxy & Painting LLC crimson red, gold, and obsidian custom metallic epoxy garage floor under a red Lamborghini Urus',
    caption: 'JetPro Project · Custom Crimson, Gold & Obsidian Metallic Garage Floor',
  },
  residentialFlake: {
    src: '/src/assets/images/residential_garage_flake_1796289802058.jpg',
    alt: 'Residential garage upgraded with a crisp charcoal, slate grey, and pearl decorative flake epoxy system',
    caption: 'Architectural Study · Slate & Pearl Decorative Flake Garage System',
  },
  commercialHero: {
    src: '/src/assets/images/commercial_showroom_epoxy_1796289800967.jpg',
    alt: 'Sunlit architectural design studio and showroom with a high-gloss charcoal slate and silver metallic epoxy floor',
    caption: 'Architectural Study · Commercial Showroom & Studio Epoxy Surface',
  },
  ourWorkPrep: {
    src: '/src/assets/images/concrete_prep_before_1796289801963.jpg',
    alt: 'Mechanically diamond-ground raw concrete floor slab prepared prior to resin priming and coating',
    caption: 'Surface Preparation Study · Diamond-Ground Concrete Substrate',
  },
  ourWorkOwnerTeam: {
    src: '/assets/aistudio/image_8d76deca.png',
    alt: 'Jaime Torres of JetPro Epoxy & Painting LLC with industry supply partners in front of Epoxy Max Ghostshield materials',
    caption: 'Jaime Torres · JetPro Epoxy & Painting LLC & Supply Partners',
  },
} as const;

export interface FinishSystemSpec {
  id: string;
  index: string;
  title: string;
  category: 'Metallic Epoxy' | 'Decorative Flake' | 'Custom & Commercial';
  paletteLabel: string;
  summary: string;
  applications: string;
  swatchColors: [string, string, string];
  targetRoute: PageRoute;
}

export const FINISH_SYSTEMS: FinishSystemSpec[] = [
  {
    id: 'cobalt-champagne-metallic',
    index: '01',
    title: 'Metallic & Custom Pigmented Epoxy',
    category: 'Metallic Epoxy',
    paletteLabel: 'Obsidian · Champagne Gold · Crimson · Silver Wave',
    summary:
      'Seamless three-dimensional pigmented resin poured and hand-worked so interior lighting and natural daylight create flowing liquid depth across residential garages, living areas, and feature interiors.',
    applications: 'Luxury Garages · Great Rooms · Feature Studios',
    swatchColors: ['#9E1B1B', '#D4A44C', '#303A46'],
    targetRoute: '/residential',
  },
  {
    id: 'ivory-marble-effect',
    index: '02',
    title: 'Ivory & Mineral Marble-Effect',
    category: 'Metallic Epoxy',
    paletteLabel: 'Warm Ivory · Pearl Grey · Burnished Gold',
    summary:
      'Continuous stone-inspired veining without grout lines or tile seams, tailored to brighten modern California interiors and reflect perimeter glass.',
    applications: 'Living Spaces · Foyers · Architectural Suites',
    swatchColors: ['#FAF8F3', '#C5CDD6', '#D4A44C'],
    targetRoute: '/residential',
  },
  {
    id: 'slate-pearl-flake',
    index: '03',
    title: 'Charcoal & Pearl Decorative Flake',
    category: 'Decorative Flake',
    paletteLabel: 'Charcoal Slate · Ice Grey · Silver Broadcast',
    summary:
      'Multi-coat decorative chip broadcast engineered for crisp visual texture, clean perimeter edges, and effortless sweeping across residential garages and workbays.',
    applications: 'Residential Garages · Home Gyms · Utility Bays',
    swatchColors: ['#303A46', '#EEF2F5', '#9AA5B1'],
    targetRoute: '/residential',
  },
  {
    id: 'showroom-metallic-slate',
    index: '04',
    title: 'Commercial High-Wear Urethane Systems',
    category: 'Custom & Commercial',
    paletteLabel: 'Silver Shimmer · Satin Gray · Deep Charcoal · Bright White',
    summary:
      'High-gloss commercial color waves sealed with high-wear urethane topcoats suited for retail storefronts, barbershops, showrooms, and commercial foot traffic.',
    applications: 'Retail Storefronts · Barbershops · Commercial Studios',
    swatchColors: ['#303A46', '#B8C1CA', '#FAF8F3'],
    targetRoute: '/commercial',
  },
];

export const BAY_AREA_REGIONS = [
  {region: 'San Francisco & Peninsula', description: 'Custom garages, modern residences, and boutique commercial interiors.'},
  {region: 'East Bay', description: 'Metallic living spaces, studios, and decorative flake garages.'},
  {region: 'South Bay & Santa Clara', description: 'Architectural residential transformations and commercial storefronts.'},
  {region: 'North Bay', description: 'Tailored concrete-to-luxury resin finishes for homes and workspaces.'},
] as const;
