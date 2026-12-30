// One source of truth for WAA's cylinders, used by the shop page, every product page
// and their structured data, so a price or a weight can never differ between them.
// Confirmed manufacturer figures only (product specs and the technology page).
// Leave a field out rather than guess.

export const PRICES_CHECKED = '30 December 2026';
export const PRICES_CHECKED_ISO = '2026-12-30';

export type Product = {
  slug: string;
  name: string;
  /** Short name used in the shop grid and price table. */
  shortName: string;
  price: number;
  oldPrice?: number;
  size: '5 kg' | '10 kg';
  waterCapacity: string;
  tareWeight: string;
  fullWeight: string;
  color: string;
  image: string;
  description: string;
  // Search result title and snippet. People search "fiber cylinder price in
  // pakistan", so these lead with the words they use and the price itself.
  // Titles stay at 60 characters or fewer so the price is never cut off.
  seoTitle: string;
  seoDescription: string;
  features: string[];
  /** Who this size suits, in plain words. */
  suits: string;
};

export const products: Product[] = [
  {
    slug: '10-kg-fiber-gas-cylinder',
    name: '10 Kg Fiber Gas Cylinder',
    shortName: '10 kg fiber cylinder, yellow',
    price: 11000,
    size: '10 kg',
    waterCapacity: '24 litres',
    tareWeight: 'Approx. 5.5 kg',
    fullWeight: 'Approx. 15.5 kg',
    color: 'Yellow',
    image: '/images/10kg-cylinder-yellow.jpg',
    description:
      'WAATechnologies 10 Kg Fiber Gas Cylinder is a composite LPG cylinder made by filament winding: glass fibre wound over an HDPE liner, with a UV-stabilised outer casing. It is designed to vent gas rather than burst, does not rust, and is certified to ISO 11119-3 and EN 14427:2022.',
    seoTitle: '10 Kg Fiber Gas Cylinder Price in Pakistan: Rs 11,000',
    seoDescription:
      '10 kg fiber (composite) LPG cylinder: Rs 11,000. About half the weight of steel at 5.5 kg empty, see-through body, ISO 11119-3 certified. Order on WhatsApp.',
    features: ['Designed to vent, not burst', 'ISO 11119-3 Certified', 'UV Resistant HDPE Outer', 'Corrosion Free', 'Translucent Body', '20+ Year Service Life'],
    suits: 'Family kitchens that cook two or three meals a day, and homes that also run a small heater.',
  },
  {
    slug: '5-kg-lpg-fiber-gas-cylinder-price-in-pakistan',
    name: '5 Kg LPG Fiber Gas Cylinder',
    shortName: '5 kg fiber cylinder, blue',
    price: 8000,
    oldPrice: 8500,
    size: '5 kg',
    waterCapacity: '12 litres',
    tareWeight: 'Approx. 3.5 kg',
    fullWeight: 'Approx. 8.5 kg',
    color: 'Blue',
    image: '/images/5kg-cylinder.jpg',
    description:
      'The WAATechnologies 5 Kg LPG Fiber Gas Cylinder is made for small households, single burners, travel and outdoor cooking. It weighs about 3.5 kg empty, does not rust, and has a see-through body that shows how much gas is left. Certified to ISO 11119-3 and EN 14427:2022.',
    seoTitle: '5 Kg Fiber Gas Cylinder Price in Pakistan: Rs 8,000',
    seoDescription:
      '5 kg fiber (composite) LPG cylinder price today: Rs 8,000, was Rs 8,500. See the gas level through the body, no rust, ISO certified. Order on WhatsApp.',
    features: ['Designed to vent, not burst', 'Ultra Lightweight', 'ISO 11119-3 Certified', 'UV Resistant', 'Corrosion Free', 'Translucent Body'],
    suits: 'Single people, couples, hostels, shops with one burner, travel, picnics and camping.',
  },
  {
    slug: 'lpg-composite-cylinder-10kg-cerulean-blue',
    name: 'LPG Composite Cylinder 10Kg Cerulean Blue',
    shortName: '10 kg fiber cylinder, cerulean blue',
    price: 11000,
    size: '10 kg',
    waterCapacity: '24 litres',
    tareWeight: 'Approx. 5.5 kg',
    fullWeight: 'Approx. 15.5 kg',
    color: 'Cerulean Blue',
    image: '/images/10kg-blue-Fiber-cylinder.jpg',
    description:
      'The Cerulean Blue 10 kg composite cylinder is the same WAA 10 kg cylinder in a modern blue finish: glass fibre wound over an HDPE liner, about 5.5 kg empty, no rust, and certified to ISO 11119-3 and EN 14427:2022.',
    seoTitle: '10 Kg Composite Gas Cylinder, Cerulean Blue: Rs 11,000',
    seoDescription:
      'Cerulean Blue 10 kg fiber (composite) LPG cylinder: Rs 11,000. About 5.5 kg empty, see-through body, no rust, ISO 11119-3 certified. Order on WhatsApp.',
    features: ['Cerulean Blue Finish', 'Designed to vent, not burst', 'ISO 11119-3 Certified', 'UV Resistant', 'Corrosion Free', 'Translucent Body'],
    suits: 'Family kitchens that want the 10 kg size in a blue finish.',
  },
  {
    slug: 'lpg-composite-cylinder-10kg-tiger-orange',
    name: 'LPG Composite Cylinder 10Kg Tiger Orange',
    shortName: '10 kg fiber cylinder, tiger orange',
    price: 11000,
    size: '10 kg',
    waterCapacity: '24 litres',
    tareWeight: 'Approx. 5.5 kg',
    fullWeight: 'Approx. 15.5 kg',
    color: 'Tiger Orange',
    image: '/images/10kg-cylinder-orange.jpg',
    description:
      'The Tiger Orange edition of WAA\'s 10 kg composite cylinder: the same construction, weight and certification as the yellow 10 kg, in a bright orange finish that is easy to spot in a kitchen or a shop.',
    seoTitle: '10 Kg Composite Gas Cylinder, Tiger Orange: Rs 11,000',
    seoDescription:
      'Tiger Orange 10 kg fiber (composite) LPG cylinder: Rs 11,000. About 5.5 kg empty, see-through body, no rust, ISO 11119-3 certified. Order on WhatsApp.',
    features: ['Tiger Orange Finish', 'Designed to vent, not burst', 'ISO 11119-3 Certified', 'UV Resistant', 'Corrosion Free', 'Translucent Body'],
    suits: 'Family kitchens, restaurants and stalls that want the 10 kg size in orange.',
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

/** Specifications that are the same for every WAA cylinder (technology page). */
export const commonSpecs = [
  { k: 'Liner', v: 'High-density polyethylene (HDPE)' },
  { k: 'Outer shell', v: 'Glass fibre composite winding, UV-stabilised HDPE casing' },
  { k: 'Working pressure', v: '20 bar' },
  { k: 'Test pressure', v: '30 bar (every cylinder is hydro-tested before dispatch)' },
  { k: 'Service life', v: '20+ years / 12,000 cycles' },
  { k: 'Standards', v: 'ISO 11119-3 and BS EN 14427:2022' },
  { k: 'Made in', v: 'Gujranwala, Pakistan (PEC licensed facility)' },
];

/** Shared buying terms, as stated on the product pages and the returns policy. */
export const buyingTerms = [
  { k: 'How to order', v: 'On WhatsApp, or by phone on (+92) 42 3781 5533' },
  { k: 'Delivery', v: 'Within 2 to 6 days, through your nearest authorised dealer' },
  { k: 'Payment', v: 'Arranged directly with your dealer when the order is confirmed' },
  { k: 'Refills', v: 'Through the same authorised dealer, filled by weight' },
  { k: 'Returns', v: 'Defective or damaged cylinders replaced or refunded if reported within 30 days' },
];
