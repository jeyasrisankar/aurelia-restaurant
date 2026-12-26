export const IMAGES = {
  heroDish: '/src/assets/images/hero_dish_1798265337538.jpg',
  expIngredients: '/src/assets/images/exp_ingredients_1798265336941.jpg',
  expPresentation: '/src/assets/images/exp_presentation_1798265336900.jpg',
  expHospitality: '/src/assets/images/exp_hospitality_1798265339251.jpg',
  storyInterior: '/src/assets/images/story_interior_1798265337415.jpg',
  galleryTable: '/src/assets/images/gallery_table_1798265337981.jpg',
} as const;

export interface ExperiencePillar {
  id: string;
  index: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  detail: string;
}

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    id: 'provenance',
    index: '01',
    kicker: 'Provenance',
    title: 'Seasonal Ingredients',
    description:
      'Line-caught coastal seafood, heirloom grains, and micro-farm botanicals harvested at peak maturity.',
    image: IMAGES.expIngredients,
    alt: 'Fresh coastal scallops, shaved black truffle, saffron threads, and caviar arranged on dark basalt stone',
    detail:
      'Every morning begins with direct partnerships along the Coromandel coast, Nilgiri spice estates, and small-lot organic orchards.',
  },
  {
    id: 'craft',
    index: '02',
    kicker: 'Craft',
    title: 'Artistic Presentation',
    description:
      'Every plate is composed with architectural balance on bespoke stoneware, finished tableside with precision.',
    image: IMAGES.expPresentation,
    alt: 'Chef pouring glossy reduction jus from a brushed brass saucier onto a sculptural plated dish',
    detail:
      'Our custom matte charcoal vessels are wheel-thrown by Chennai ceramicists to hold warmth, contrast, and quiet tactile weight.',
  },
  {
    id: 'warmth',
    index: '03',
    kicker: 'Warmth',
    title: 'Exceptional Hospitality',
    description:
      'Intuitive, unhurried service and curated cellar pairings tailored seamlessly to your evening.',
    image: IMAGES.expHospitality,
    alt: 'Sommelier pouring vintage red wine into a thin crystal glass by candlelight',
    detail:
      'Thirty-two seats allow our dining room team and head sommelier to pace every course effortlessly to your conversation.',
  },
];

export type MenuCategory = 'all' | 'first-course' | 'mains' | 'desserts' | 'tasting';

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: Exclude<MenuCategory, 'all'>;
  featured: boolean;
  description: string;
  provenance: string;
  pairing: string;
  dietary: string;
  allergens: string;
  courseNote: string;
}

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'All Courses' },
  { id: 'first-course', label: 'First Course' },
  { id: 'mains', label: 'Mains' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'tasting', label: 'Tasting Flights' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'hokkaido-scallop',
    name: 'Seared Hokkaido Scallop',
    price: '₹2,650',
    category: 'first-course',
    featured: true,
    description:
      'Hand-dived scallop, Kashmiri saffron beurre blanc, oscietra caviar, and sea fennel crisp.',
    provenance: 'Hokkaido cold waters & Pampore saffron harvest',
    pairing: '2019 Chablis Premier Cru, Domaine William Fèvre',
    dietary: 'Seafood · Gluten-Free',
    allergens: 'Shellfish, Dairy',
    courseNote: 'Caramelised gently in cultured butter and finished tableside with warm saffron emulsion.',
  },
  {
    id: 'malabar-lamb',
    name: 'Charred Malabar Spiced Lamb',
    price: '₹3,450',
    category: 'mains',
    featured: true,
    description:
      'Herb-crusted rack of lamb, smoked black garlic jus, and honey-glazed heirloom carrots.',
    provenance: 'Tellicherry peppercorns & Nilgiri mountain honey',
    pairing: '2018 Côte-Rôtie, Domaine Jamet',
    dietary: 'Signature Main',
    allergens: 'Alliums',
    courseNote: 'Rested over white charcoal embers and lacquered with a forty-eight hour black garlic reduction.',
  },
  {
    id: 'carnaroli-truffle',
    name: 'Aged Carnaroli & Truffle',
    price: '₹2,900',
    category: 'mains',
    featured: true,
    description:
      '24-month aged Acquerello risotto, shaved Périgord black truffle, and aged parmesan lace.',
    provenance: 'Piedmont aged grain & Périgord winter truffle',
    pairing: '2017 Barolo Serralunga, Fontanafredda',
    dietary: 'Vegetarian · Gluten-Free',
    allergens: 'Dairy',
    courseNote: 'Folded slowly with roasted mushroom consommé and finished tableside with shaved truffle.',
  },
  {
    id: 'valrhona-sphere',
    name: 'Valrhona Noir & Gold Sphere',
    price: '₹1,650',
    category: 'desserts',
    featured: true,
    description:
      '70% dark chocolate dome, 24k gold leaf, roasted Piedmont hazelnut praline, and warm caramel.',
    provenance: 'Guanaja single-estate cacao & Idukki vanilla bean',
    pairing: '20-Year Tawny Port, Graham’s',
    dietary: 'Vegetarian',
    allergens: 'Dairy, Tree Nuts',
    courseNote: 'Warm salted espresso caramel is poured tableside to reveal the crisp hazelnut core.',
  },
  {
    id: 'langoustine-saffron',
    name: 'Coal-Roasted Langoustine',
    price: '₹3,150',
    category: 'first-course',
    featured: false,
    description:
      'Sweet langoustine tail, smoked saffron velouté, charred lime oil, and coastal micro herbs.',
    provenance: 'Bay of Bengal line-caught catch',
    pairing: '2020 Meursault, Bouchard Père & Fils',
    dietary: 'Seafood · Gluten-Free',
    allergens: 'Shellfish, Dairy',
    courseNote: 'Our signature opening statement balancing gentle smoke, saline sweetness, and saffron warmth.',
  },
  {
    id: 'wild-turbot',
    name: 'Poached Turbot & Sea Herbs',
    price: '₹3,250',
    category: 'mains',
    featured: false,
    description:
      'Delicate turbot fillet, champagne mussel nage, samphire, and confit fennel bulb.',
    provenance: 'Coastal sustainable catch & Kodaikanal fennel',
    pairing: '2021 Pouilly-Fumé, Didier Dagueneau',
    dietary: 'Seafood · Gluten-Free',
    allergens: 'Fish, Shellfish, Dairy',
    courseNote: 'Poached at low temperature to preserve a silky, translucent flake.',
  },
  {
    id: 'cardamom-pear',
    name: 'Saffron & Green Cardamom Poached Pear',
    price: '₹1,350',
    category: 'desserts',
    featured: false,
    description:
      'Conference pear infused in Bodinayakanur cardamom, toasted almond crumble, and vanilla bean gelato.',
    provenance: 'Idukki green cardamom & artisanal orchard pears',
    pairing: '2016 Sauternes, Château Suduiraut',
    dietary: 'Vegetarian',
    allergens: 'Dairy, Tree Nuts, Gluten',
    courseNote: 'A lighter botanical finale designed to refresh the palate.',
  },
  {
    id: 'chefs-tasting',
    name: 'Nine-Course Autumn Tasting Menu',
    price: '₹9,500',
    category: 'tasting',
    featured: false,
    description:
      'Complete evening progression featuring seasonal coastal crudo, truffle risotto, mains, and two desserts.',
    provenance: 'Full table participation · Vegetarian edition available',
    pairing: 'Optional Sommelier Wine Flight (+₹5,800)',
    dietary: 'Per Guest · 2.5 Hours',
    allergens: 'Adapted upon advance request',
    courseNote: 'Our kitchen’s purest expression of the season, paced calmly across nine intimate courses.',
  },
  {
    id: 'botanical-pairing',
    name: 'Zero-Proof Botanical Pairing',
    price: '₹3,200',
    category: 'tasting',
    featured: false,
    description:
      'House-fermented teas, smoked citrus infusions, and heirloom spice distillates matched to each course.',
    provenance: 'Nilgiri single-garden teas & cold-pressed botanicals',
    pairing: 'Six bespoke glass pours per guest',
    dietary: 'Non-Alcoholic · Vegan',
    allergens: 'None',
    courseNote: 'Composed alongside our chefs to mirror acidity, tannin, and aromatic finish without alcohol.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  layoutClass: string;
  aspectClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'table-setting',
    title: 'Candlelit Service',
    caption: 'Bespoke charcoal stoneware, brushed champagne cutlery, and taper candlelight at dusk.',
    image: IMAGES.galleryTable,
    alt: 'Candlelit fine-dining table setting with crystal glassware and brushed gold cutlery',
    layoutClass: 'lg:col-span-5',
    aspectClass: 'aspect-[3/4] lg:aspect-auto lg:h-full',
  },
  {
    id: 'langoustine',
    title: 'Seared Langoustine & Saffron',
    caption: 'Line-caught langoustine resting on golden Kashmiri saffron emulsion and micro herbs.',
    image: IMAGES.heroDish,
    alt: 'Seared langoustine with saffron emulsion plated on matte charcoal stoneware',
    layoutClass: 'col-span-12',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'tableside-jus',
    title: 'The Pass & Tableside Pour',
    caption: 'Glossy black garlic reduction poured warm from a brushed brass saucier.',
    image: IMAGES.expPresentation,
    alt: 'Tableside jus service from brushed brass saucier',
    layoutClass: 'col-span-12 sm:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'coastal-scallops',
    title: 'Morning Provenance',
    caption: 'Hand-dived scallops, shaved black truffle, oscietra caviar, and sea fennel.',
    image: IMAGES.expIngredients,
    alt: 'Fresh coastal scallops with black truffle and caviar on basalt stone',
    layoutClass: 'col-span-12 sm:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
];
