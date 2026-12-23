import heroSofaImg from '../assets/images/hero-sofa.jpg';
import heroBedroomImg from '../assets/images/hero-bedroom.jpg';
import heroDiningImg from '../assets/images/hero-dining.jpg';

import catSofasImg from '../assets/images/cat-sofas.jpg';
import catBedsImg from '../assets/images/cat-beds.jpg';
import catMattressesImg from '../assets/images/cat-mattresses.jpg';
import catFurnitureImg from '../assets/images/cat-furniture.jpg';

import prodSofaImg from '../assets/images/prod-sofa.jpg';
import prodBedImg from '../assets/images/prod-bed.jpg';
import prodDiningImg from '../assets/images/prod-dining.jpg';
import prodMattressImg from '../assets/images/prod-mattress.jpg';

import promoArmchairImg from '../assets/images/promo-armchair.jpg';
import aboutShowroomImg from '../assets/images/about-showroom.jpg';

import gallery1Img from '../assets/images/gallery-1.jpg';
import gallery2Img from '../assets/images/gallery-2.jpg';
import gallery3Img from '../assets/images/gallery-3.jpg';
import gallery4Img from '../assets/images/gallery-4.jpg';

export const BUSINESS_INFO = {
  brandName: 'GK Homes Furniture',
  shortBrand: 'GK HOMES FURNITURE',
  subtitle: 'FACTORY OUTLET, RAICHUR',
  tagline: 'Comfort That Makes a House a Home.',
  location: 'Near Station Road',
  city: 'Raichur, Karnataka',
  hours: 'Open 10am-10pm',
  hoursFormatted: '10am–10pm',
  instagramUrl: 'https://www.instagram.com/_gk_homes_/',
  youtubeUrl: 'https://www.youtube.com/',
  mapsUrl: 'https://maps.google.com/?q=Near+Station+Road,+Raichur,+Karnataka',
  phoneDisplay: 'Visit Factory Outlet, Near Station Road, Raichur',
};

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    decorativeHeading: 'Transform Your Home with',
    mainHeading: 'GK Homes Furniture',
    subtitle: 'Factory Outlet, Raichur',
    promoText: 'Sofas, beds, Mattresses & More @ factory price | No showroom markup |',
    image: heroSofaImg,
    imageAlt: 'Luxury cream L-shaped sectional sofa with navy cushions and circular marble centre table',
    ctaLink: '/shop',
  },
  {
    id: 'slide-2',
    decorativeHeading: 'Restful Luxury Crafted for',
    mainHeading: 'Modern Bedrooms',
    subtitle: 'Factory Outlet, Raichur',
    promoText: 'Solid Wood King Beds & Orthopedic Mattresses @ factory price | No showroom markup |',
    image: heroBedroomImg,
    imageAlt: 'Premium solid wood king-size bed in a sunlit modern bedroom',
    ctaLink: '/shop/beds',
  },
  {
    id: 'slide-3',
    decorativeHeading: 'Gather Around Timeless',
    mainHeading: 'Dining & Living',
    subtitle: 'Factory Outlet, Raichur',
    promoText: 'Handcrafted Dining Sets & Accent Furniture @ factory price | No showroom markup |',
    image: heroDiningImg,
    imageAlt: 'Modern wooden dining table and upholstered chairs in a warm interior',
    ctaLink: '/shop/furniture',
  },
];

export const CATEGORIES = [
  {
    id: 'sofas',
    name: 'Sofas',
    slug: 'sofas',
    image: catSofasImg,
    alt: 'Modern navy blue sofa in a contemporary living room',
    iconName: 'Sofa',
    description: 'L-shaped sectionals, 3-seaters, and plush fabric sofas crafted for everyday comfort.',
  },
  {
    id: 'beds',
    name: 'Beds',
    slug: 'beds',
    image: catBedsImg,
    alt: 'Premium wooden king-size bed with layered bedding',
    iconName: 'BedDouble',
    description: 'Solid wood king and queen beds with timeless headboards and sturdy joinery.',
  },
  {
    id: 'mattresses',
    name: 'Mattresses',
    slug: 'mattresses',
    image: catMattressesImg,
    alt: 'High-quality quilted mattress in a bright modern bedroom',
    iconName: 'Layers',
    description: 'Orthopedic memory foam and spring mattresses engineered for restful sleep.',
  },
  {
    id: 'furniture',
    name: 'Furniture',
    slug: 'furniture',
    image: catFurnitureImg,
    alt: 'Elegant solid wood dining table and chair collection',
    iconName: 'Armchair',
    description: 'Dining table sets, accent chairs, coffee tables, and home storage essentials.',
  },
];

/**
 * Sample product catalog for frontend demonstration.
 * Actual factory-outlet pricing and live stock are confirmed at the Raichur outlet.
 */
export const PRODUCTS = [
  {
    id: 'gk-sofa-01',
    name: 'Premium L-shaped Sofa',
    category: 'sofas',
    categoryLabel: 'Sofas',
    price: 38999,
    originalPrice: 54999,
    discountPercent: 29,
    isSampleData: true,
    isTopPick: true,
    image: prodSofaImg,
    gallery: [prodSofaImg, heroSofaImg, gallery1Img],
    dimensions: '265 cm × 175 cm × 85 cm',
    material: 'Kiln-dried Hardwood Frame & Stain-Resistant Linen Blend',
    warranty: 'Sample Catalog Entry — Confirm at Factory Outlet',
    description:
      'Spacious cream L-shaped sectional sofa with high-density foam cushioning, wide armrests, and tailored lumbar pillows designed for modern Indian living rooms.',
    highlights: [
      'Factory-direct pricing without showroom markup',
      'High-resilience multi-layer foam seating',
      'Custom fabric & orientation options available at outlet',
    ],
  },
  {
    id: 'gk-bed-01',
    name: 'Modern King Size Bed',
    category: 'beds',
    categoryLabel: 'Beds',
    price: 32499,
    originalPrice: 45999,
    discountPercent: 29,
    isSampleData: true,
    isTopPick: true,
    image: prodBedImg,
    gallery: [prodBedImg, catBedsImg, gallery4Img],
    dimensions: '210 cm × 190 cm × 105 cm (King)',
    material: 'Seasoned Solid Wood with Natural Matte Finish',
    warranty: 'Sample Catalog Entry — Confirm at Factory Outlet',
    description:
      'Elegant solid-wood king-size bed featuring clean architectural lines, sturdy slat support, and warm wood grain that anchors any master bedroom.',
    highlights: [
      'Heavy-duty solid wood frame construction',
      'Optional hydraulic under-bed storage at factory outlet',
      'Noise-free precision joinery',
    ],
  },
  {
    id: 'gk-dining-01',
    name: 'Premium Dining Table Set',
    category: 'furniture',
    categoryLabel: 'Furniture',
    price: 29999,
    originalPrice: 42500,
    discountPercent: 29,
    isSampleData: true,
    isTopPick: true,
    image: prodDiningImg,
    gallery: [prodDiningImg, catFurnitureImg, gallery3Img],
    dimensions: '150 cm × 90 cm × 76 cm (Table + Chairs)',
    material: 'Solid Timber Tabletop & Ergonomic Upholstered Chairs',
    warranty: 'Sample Catalog Entry — Confirm at Factory Outlet',
    description:
      'Refined dining table set crafted for family meals and entertaining, paired with comfortable contoured chairs in warm neutral tones.',
    highlights: [
      'Scratch-resistant satin wood finish',
      'Ergonomic cushioned dining chairs',
      'Available in 4-seater and 6-seater configurations',
    ],
  },
  {
    id: 'gk-mattress-01',
    name: 'Luxury Mattress',
    category: 'mattresses',
    categoryLabel: 'Mattresses',
    price: 16999,
    originalPrice: 24999,
    discountPercent: 32,
    isSampleData: true,
    isTopPick: true,
    image: prodMattressImg,
    gallery: [prodMattressImg, catMattressesImg, gallery2Img],
    dimensions: '78" × 72" × 8" (King Size)',
    material: 'Breathable Knitted Fabric, Memory Foam & Orthopedic Core',
    warranty: 'Sample Catalog Entry — Confirm at Factory Outlet',
    description:
      'Multi-zone orthopedic pillow-top mattress engineered to support spinal alignment while relieving pressure points for cooler, deeper sleep.',
    highlights: [
      'Breathable quilted euro-top surface',
      'Zero partner-disturbance motion isolation',
      'Custom sizes available at our Raichur factory outlet',
    ],
  },
  {
    id: 'gk-sofa-02',
    name: 'Royal Navy Sectional Sofa',
    category: 'sofas',
    categoryLabel: 'Sofas',
    price: 41999,
    originalPrice: 57999,
    discountPercent: 28,
    isSampleData: true,
    isTopPick: false,
    image: catSofasImg,
    gallery: [catSofasImg, gallery2Img, heroSofaImg],
    dimensions: '275 cm × 180 cm × 84 cm',
    material: 'Deep Navy Performance Velvet & Solid Wood Legs',
    warranty: 'Sample Catalog Entry — Confirm at Factory Outlet',
    description:
      'Statement navy blue L-shaped sectional with plush deep-seat cushions and tailored piping for contemporary homes.',
    highlights: [
      'Soft-touch performance upholstery',
      'Solid wood base frame',
      'Factory-direct pricing',
    ],
  },
  {
    id: 'gk-chair-01',
    name: 'Signature Velvet Armchair',
    category: 'furniture',
    categoryLabel: 'Furniture',
    price: 14999,
    originalPrice: 21500,
    discountPercent: 30,
    isSampleData: true,
    isTopPick: false,
    image: promoArmchairImg,
    gallery: [promoArmchairImg, gallery1Img],
    dimensions: '82 cm × 80 cm × 86 cm',
    material: 'Velvet Upholstery & Solid Timber Frame',
    warranty: 'Sample Catalog Entry — Confirm at Factory Outlet',
    description:
      'Sculpted accent armchair with deep cushioning and timeless proportions, ideal for living room corners and reading nooks.',
    highlights: [
      'Plush wrapped seat cushion',
      'Elegant wing-inspired silhouette',
      'Pairs seamlessly with L-shaped sofas',
    ],
  },
  {
    id: 'gk-bed-02',
    name: 'Heritage Teak Platform Bed',
    category: 'beds',
    categoryLabel: 'Beds',
    price: 35999,
    originalPrice: 49999,
    discountPercent: 28,
    isSampleData: true,
    isTopPick: false,
    image: catBedsImg,
    gallery: [catBedsImg, prodBedImg],
    dimensions: '215 cm × 192 cm × 108 cm',
    material: 'Teak Finish Hardwood & Upholstered Backrest',
    warranty: 'Sample Catalog Entry — Confirm at Factory Outlet',
    description:
      'Warm wooden platform bed with softly padded headboard panels for comfortable late-night reading.',
    highlights: [
      'Integrated headboard comfort',
      'Matching bedside tables available',
      'Factory outlet direct value',
    ],
  },
  {
    id: 'gk-mattress-02',
    name: 'CloudRest Orthopedic Mattress',
    category: 'mattresses',
    categoryLabel: 'Mattresses',
    price: 14499,
    originalPrice: 20999,
    discountPercent: 31,
    isSampleData: true,
    isTopPick: false,
    image: catMattressesImg,
    gallery: [catMattressesImg, prodMattressImg],
    dimensions: '78" × 60" × 8" (Queen Size)',
    material: 'High-Density HR Foam & Cooling Cotton Knit',
    warranty: 'Sample Catalog Entry — Confirm at Factory Outlet',
    description:
      'Balanced medium-firm orthopedic mattress built for everyday posture support and long-lasting resilience.',
    highlights: [
      'Medium-firm back support',
      'Anti-sagging high-density core',
      'Pan India delivery available',
    ],
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Sample Review — Rajesh K.',
    location: 'Raichur (Placeholder)',
    text: 'Placeholder feedback: Visited the GK Homes Factory Outlet near Station Road and loved the L-shaped sofa finish and factory-direct pricing without showroom markup.',
    item: 'Sample: L-Shaped Sofa',
  },
  {
    id: 'rev-2',
    name: 'Sample Review — Priya S.',
    location: 'Raichur (Placeholder)',
    text: 'Placeholder feedback: Great variety of solid wood beds and orthopedic mattresses under one roof. Helpful staff and smooth delivery.',
    item: 'Sample: King Size Bed & Mattress',
  },
  {
    id: 'rev-3',
    name: 'Sample Review — Mohammed A.',
    location: 'Karnataka (Placeholder)',
    text: 'Placeholder feedback: Clean craftsmanship on our dining table set and transparent pricing directly from the factory outlet.',
    item: 'Sample: Dining Table Set',
  },
];

export const INSTAGRAM_GALLERY = [
  {
    id: 'ig-1',
    image: gallery1Img,
    caption: 'Modern living room sofa showcase',
    category: 'Sofa Collections',
  },
  {
    id: 'ig-2',
    image: gallery2Img,
    caption: 'Plush fabric sofas & accent cushions',
    category: 'Modern Living Rooms',
  },
  {
    id: 'ig-3',
    image: gallery3Img,
    caption: 'Solid wood dining & interior setups',
    category: 'Furniture Installations',
  },
  {
    id: 'ig-4',
    image: gallery4Img,
    caption: 'Warm bedroom & solid wood bed collection',
    category: 'Beds & Mattresses',
  },
  {
    id: 'ig-5',
    image: aboutShowroomImg,
    caption: 'Inside the GK Homes Furniture collection',
    category: 'Showroom Experience',
  },
  {
    id: 'ig-6',
    image: prodSofaImg,
    caption: 'Customer-favourite cream sectional sofa',
    category: 'Sofa Collections',
  },
];

export const PROMO_ASSETS = {
  armchair: promoArmchairImg,
  aboutShowroom: aboutShowroomImg,
};
