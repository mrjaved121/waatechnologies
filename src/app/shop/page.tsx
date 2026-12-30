import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, X } from 'lucide-react';
import OrderInquiryButton from '@/components/OrderInquiryButton';
import { products, commonSpecs, buyingTerms, PRICES_CHECKED, PRICES_CHECKED_ISO } from '@/lib/products';

// This page gets more Google impressions than any other page on the site (searches
// such as "fiber cylinder price in pakistan", "fiber cylinder", "gas cylinder price in
// pakistan"). It answers those searches first, then explains the product. Every
// figure comes from src/lib/products.ts or a page cited below; nothing is estimated
// without saying so.

export const metadata: Metadata = {
  title: { absolute: 'Fiber Cylinder Price in Pakistan: 5 Kg Rs 8,000, 10 Kg Rs 11,000' },
  description:
    'Fiber (composite) LPG cylinder prices in Pakistan today: 5 kg Rs 8,000, 10 kg Rs 11,000 in four colours. ISO certified, made in Gujranwala. Order on WhatsApp.',
  alternates: { canonical: 'https://waatechnologies.com/shop' },
  openGraph: {
    title: 'Fiber Cylinder Price in Pakistan: 5 Kg Rs 8,000, 10 Kg Rs 11,000',
    description:
      'WAA fiber (composite) LPG cylinders: 5 kg Rs 8,000, 10 kg Rs 11,000. About half the weight of steel, no rust, see-through body. Made in Gujranwala.',
    url: 'https://waatechnologies.com/shop',
    type: 'website',
    images: [{ url: 'https://waatechnologies.com/images/10kg-cylinder-yellow.jpg', width: 752, height: 752, alt: 'WAA 10 kg fiber gas cylinder' }],
  },
};

const fmt = (n: number) => `Rs ${n.toLocaleString('en-PK')}`;

const comparison = [
  { label: 'Empty weight, 10 kg size', steel: 'About 14 kg', fiber: 'About 5.5 kg' },
  { label: 'Full weight, 10 kg size', steel: 'About 24 kg', fiber: 'About 15.5 kg' },
  { label: 'Rust', steel: 'Rusts over time, especially in humid and coastal cities', fiber: 'Does not rust (HDPE and glass fibre)' },
  { label: 'Seeing the gas level', steel: 'Only by weighing it', fiber: 'Visible through the translucent body against the light' },
  { label: 'When it fails under extreme heat or pressure', steel: 'Can burst into metal fragments', fiber: 'Designed to vent gas rather than burst, tested to EN 14427' },
  { label: 'Service life (WAA technology page)', steel: 'About 10 years', fiber: '20+ years / 12,000 cycles' },
];

// Refill estimate: Parco Pearl Gas's online shop listed an 11.8 kg refill at Rs 5,350
// on 30 December 2026 (see the LPG cylinder weight guide), about Rs 453 per kg.
const RATE_PER_KG = 453;

const faqs = [
  {
    q: 'What is the price of a fiber cylinder in Pakistan?',
    a: `WAA's fiber (composite) LPG cylinders cost ${fmt(8000)} for the 5 kg size and ${fmt(11000)} for the 10 kg size, which comes in yellow, cerulean blue, tiger orange and traditional blue. These are manufacturer list prices, checked on ${PRICES_CHECKED}. The price is for the empty cylinder; the first gas fill is paid separately to your dealer.`,
  },
  {
    q: 'What is a fiber cylinder?',
    a: 'A fiber cylinder, also called a fibre, composite or plastic gas cylinder, is an LPG cylinder made of glass fibre wound over a plastic (HDPE) liner instead of steel. It holds the same LPG, fits the same regulator, and weighs about half as much as a steel cylinder of the same capacity.',
  },
  {
    q: 'Is a fiber gas cylinder safe?',
    a: 'WAA cylinders are certified to ISO 11119-3 and BS EN 14427:2022, the standards for composite LPG cylinders, and every cylinder is pressure-tested before it leaves the factory. They are designed to vent gas rather than burst. Like any LPG cylinder, keep it upright, away from flames and heaters, and check the regulator and pipe for leaks with soapy water.',
  },
  {
    q: 'Does WAA make a 2 kg, 3 kg, 4 kg or 6 kg fiber cylinder?',
    a: 'No. WAA makes two sizes: 5 kg and 10 kg. If you were looking for a small 2 to 4 kg cylinder, the 5 kg is the smallest WAA size; it weighs about 3.5 kg empty, so it is still easy to carry. If you were looking for 6 kg, compare the 5 kg and 10 kg against how much gas you use in a month.',
  },
  {
    q: 'How much does it cost to refill a fiber cylinder?',
    a: `You pay for the gas by weight, the same price per kg as for a steel cylinder. At Parco Pearl Gas's listed refill price of Rs 5,350 for 11.8 kg (checked ${PRICES_CHECKED}), gas costs about Rs ${RATE_PER_KG} per kg, so a full 5 kg fill would be about ${fmt(5 * RATE_PER_KG)} and a full 10 kg fill about ${fmt(10 * RATE_PER_KG)}. This is an estimate: your dealer's rate decides the real price, and prices change.`,
  },
  {
    q: 'Who sets the LPG price in Pakistan now?',
    a: 'Until November 2026 OGRA fixed a maximum consumer price for LPG every month. From December 2026 OGRA notifies only the producer price (Rs 211,964 per tonne for December 2026), and the consumer price is set by PSO, SSGC and other marketing companies. That is why refill prices now differ more between cities and sellers.',
  },
  {
    q: 'How do I order a WAA fiber cylinder?',
    a: 'Tap "Order on WhatsApp" on any cylinder above, or call (+92) 42 3781 5533. Your order is passed to the nearest authorised dealer, who confirms the price, payment and delivery, usually within 2 to 6 days. You can also visit a dealer from our authorised dealers list.',
  },
  {
    q: 'How long does a fiber cylinder last?',
    a: 'WAA rates its composite cylinders for a service life of more than 20 years and 12,000 fill cycles. WAA\'s technology page puts a steel cylinder at about 10 years. How long one fill lasts depends on your cooking: our 5 kg vs 10 kg guide puts a 5 kg fill at about 15 to 20 days for a household of 2 to 4 people.',
  },
];

const guides = [
  { href: '/5kg-vs-10kg-composite-lpg-cylinder', label: '5 kg vs 10 kg composite cylinder: which size do you need?' },
  { href: '/steel-vs-composite-lpg-cylinder-pakistan', label: 'Steel vs composite LPG cylinder in Pakistan' },
  { href: '/are-composite-lpg-cylinders-safe-pakistan', label: 'Are composite LPG cylinders safe?' },
  { href: '/lpg-cylinder-weight-in-pakistan', label: 'LPG cylinder weight with and without gas' },
  { href: '/how-to-refill-composite-lpg-cylinder-pakistan', label: 'How to refill a composite LPG cylinder' },
  { href: '/lpg-cylinder-sizes-in-pakistan', label: 'LPG cylinder sizes in Pakistan' },
];

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'WAATechnologies fiber (composite) LPG cylinders',
  url: 'https://waatechnologies.com/shop',
  numberOfItems: products.length,
  // References the full Product markup on each product page instead of repeating it.
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: `https://waatechnologies.com/product/${p.slug}`,
    name: p.name,
  })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://waatechnologies.com' },
    { '@type': 'ListItem', position: 2, name: 'Fiber cylinder price in Pakistan', item: 'https://waatechnologies.com/shop' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const h2 = 'text-2xl md:text-3xl font-black text-ink mb-4';
const p = 'text-muted leading-relaxed mb-4';
const link = 'text-green-700 underline decoration-green-300 underline-offset-2 hover:text-brand font-medium';

export default function ShopPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-4">
            <Link href="/" className="text-green-200 hover:text-white text-sm transition-colors">Home</Link>
            <span className="text-green-400">/</span>
            <span className="text-white text-sm font-medium">Shop</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Fiber Cylinder Price in Pakistan</h1>
          <p className="text-green-50 text-lg max-w-3xl leading-relaxed">
            A WAA fiber (composite) LPG cylinder costs <strong>{fmt(8000)}</strong> for 5 kg and{' '}
            <strong>{fmt(11000)}</strong> for 10 kg. Both weigh about half as much as steel, never rust, and let you
            see the gas level through the body. Made in Gujranwala and certified to ISO 11119-3 and EN 14427.
          </p>
          <p className="text-green-200 text-sm mt-3">
            Manufacturer list prices, updated <time dateTime={PRICES_CHECKED_ISO}>{PRICES_CHECKED}</time>.
          </p>
        </div>
      </section>

      {/* Product grid. The card link and the WhatsApp button are siblings, not nested. */}
      <section className="py-12 bg-tint" aria-label="WAA fiber cylinders">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((prod, i) => (
              <article key={prod.slug} className="product-card group bg-white border border-line rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
                <Link href={`/product/${prod.slug}`} className="block">
                  <div className="relative bg-gradient-to-br from-slate-50 to-emerald-50 aspect-square overflow-hidden">
                    {prod.oldPrice && (
                      <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full z-10">SALE</span>
                    )}
                    <Image
                      src={prod.image}
                      alt={`WAA ${prod.size} fiber gas cylinder in ${prod.color.toLowerCase()}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-6 group-hover:scale-105 transition-transform duration-300"
                      // The first card is the largest thing on a phone screen; load it straight away.
                      priority={i === 0}
                    />
                  </div>
                  <div className="px-5 pt-5">
                    <h2 className="text-base font-bold text-ink mb-1 leading-snug group-hover:text-brand transition-colors">{prod.name}</h2>
                    <p className="text-xs text-muted mb-2">{prod.size} LPG · {prod.color} · {prod.tareWeight.replace('Approx. ', 'about ')} empty</p>
                    <div className="flex items-center gap-2 mb-4">
                      {prod.oldPrice && <span className="text-xs text-muted line-through">{fmt(prod.oldPrice)}</span>}
                      <span className="text-lg font-black text-brand">{fmt(prod.price)}</span>
                    </div>
                  </div>
                </Link>
                <div className="px-5 pb-5 mt-auto">
                  <OrderInquiryButton name={prod.name} price={prod.price} compact />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-4 py-14">
          <section className="mb-14">
            <h2 className={h2}>Fiber cylinder price list, {PRICES_CHECKED.split(' ').slice(1).join(' ')}</h2>
            <p className={p}>
              These are WAA&apos;s list prices for the empty cylinder. The first gas fill is paid separately, by weight,
              to your dealer. Your dealer confirms the final price and delivery before you pay.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-sm">
                <thead className="bg-tint text-left">
                  <tr>
                    <th className="p-3 font-bold text-ink">Cylinder</th>
                    <th className="p-3 font-bold text-ink">Price</th>
                    <th className="p-3 font-bold text-ink">Empty weight</th>
                    <th className="p-3 font-bold text-ink">Full weight</th>
                    <th className="p-3 font-bold text-ink">Water capacity</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((prod) => (
                    <tr key={prod.slug} className="border-t border-line">
                      <td className="p-3"><Link href={`/product/${prod.slug}`} className={link}>{prod.shortName}</Link></td>
                      <td className="p-3 font-semibold text-ink whitespace-nowrap">{fmt(prod.price)}{prod.oldPrice ? <span className="block text-xs text-muted font-normal">was {fmt(prod.oldPrice)}</span> : null}</td>
                      <td className="p-3 text-muted">{prod.tareWeight.replace('Approx.', 'About')}</td>
                      <td className="p-3 text-muted">{prod.fullWeight.replace('Approx.', 'About')}</td>
                      <td className="p-3 text-muted">{prod.waterCapacity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-14">
            <h2 className={h2}>What is a fiber cylinder?</h2>
            <p className={p}>
              A fiber cylinder (also written fibre, and sold as a composite or plastic gas cylinder) is an LPG cylinder
              made without steel. WAA builds it in four layers: a high-density polyethylene (HDPE) liner that holds the
              gas, glass fibre filaments wound over it by CNC machines, a thermoset resin that bonds the fibres into one
              shell, and a UV-stabilised HDPE outer casing. The process is explained step by step on our{' '}
              <Link href="/our-technology" className={link}>technology page</Link>.
            </p>
            <p className={p}>
              It holds the same LPG as a steel cylinder and fits the same domestic regulator. The difference is in what you
              carry and what can go wrong: it weighs about half as much, it cannot rust, and the translucent body lets you
              see how much gas is left when you hold it against the light.
            </p>
          </section>

          <section className="mb-14">
            <h2 className={h2}>Fiber vs steel gas cylinder</h2>
            <p className={p}>For the same 10 kg of gas, this is what changes. Figures are from WAA&apos;s technology page.</p>
            <div className="overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-sm">
                <thead className="bg-tint text-left">
                  <tr>
                    <th className="p-3 font-bold text-ink">&nbsp;</th>
                    <th className="p-3 font-bold text-ink">Steel cylinder</th>
                    <th className="p-3 font-bold text-ink">WAA fiber cylinder</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.label} className="border-t border-line align-top">
                      <th scope="row" className="p-3 text-left font-semibold text-ink">{row.label}</th>
                      <td className="p-3 text-muted"><X className="inline w-4 h-4 text-red-500 mr-1" aria-hidden="true" />{row.steel}</td>
                      <td className="p-3 text-muted"><CheckCircle2 className="inline w-4 h-4 text-brand mr-1" aria-hidden="true" />{row.fiber}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted mt-3">
              Full comparison, including cost over the years: <Link href="/steel-vs-composite-lpg-cylinder-pakistan" className={link}>steel vs composite LPG cylinder in Pakistan</Link>.
            </p>
          </section>

          <section className="mb-14">
            <h2 className={h2}>5 kg or 10 kg: which size should you buy?</h2>
            <p className={p}>
              WAA makes two sizes. Pick by how much you cook, not by price alone: a bigger cylinder means fewer refill trips.
            </p>
            <ul className="space-y-3 mb-4">
              <li className="text-muted leading-relaxed"><strong className="text-ink">5 kg ({fmt(8000)}):</strong> {products[1].suits} About 8.5 kg full, so most people can carry it with one hand.</li>
              <li className="text-muted leading-relaxed"><strong className="text-ink">10 kg ({fmt(11000)}):</strong> {products[0].suits} About 15.5 kg full, against about 24 kg for a full steel cylinder of the same capacity.</li>
            </ul>
            <p className={p}>
              Searching for a 2 kg, 3 kg, 4 kg or 6 kg fiber cylinder? WAA does not make those sizes. The 5 kg is the
              smallest WAA cylinder. Our <Link href="/5kg-vs-10kg-composite-lpg-cylinder" className={link}>5 kg vs 10 kg guide</Link>{' '}
              compares how long each fill lasts, and the <Link href="/lpg-cylinder-sizes-in-pakistan" className={link}>LPG cylinder sizes guide</Link>{' '}
              covers every size sold in Pakistan.
            </p>
          </section>

          <section className="mb-14">
            <h2 className={h2}>How much does a refill cost?</h2>
            <p className={p}>
              You pay for the gas by weight, at the same price per kg as for a steel cylinder. Parco Pearl Gas&apos;s online shop
              listed an 11.8 kg refill at Rs 5,350 on {PRICES_CHECKED}, which is about Rs {RATE_PER_KG} per kg. At that rate:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-line mb-4">
              <table className="w-full text-sm">
                <thead className="bg-tint text-left">
                  <tr>
                    <th className="p-3 font-bold text-ink">Cylinder</th>
                    <th className="p-3 font-bold text-ink">Gas in a full fill</th>
                    <th className="p-3 font-bold text-ink">Estimated refill cost</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-line"><td className="p-3 text-ink">WAA 5 kg</td><td className="p-3 text-muted">5 kg</td><td className="p-3 text-muted">About {fmt(5 * RATE_PER_KG)}</td></tr>
                  <tr className="border-t border-line"><td className="p-3 text-ink">WAA 10 kg</td><td className="p-3 text-muted">10 kg</td><td className="p-3 text-muted">About {fmt(10 * RATE_PER_KG)}</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>
              This is an estimate. Since December 2026 OGRA no longer fixes a maximum consumer price for LPG: it notifies
              only the producer price (Rs 211,964 per tonne for December 2026), and PSO, SSGC and other companies set what
              consumers pay. Ask your dealer for the rate per kg, and weigh the cylinder before you pay; our{' '}
              <Link href="/lpg-cylinder-weight-in-pakistan" className={link}>cylinder weight guide</Link> shows how in two minutes.
            </p>
          </section>

          <section className="mb-14">
            <h2 className={h2}>Is a fiber gas cylinder safe?</h2>
            <p className={p}>
              WAA cylinders are certified to ISO 11119-3 and BS EN 14427:2022, the international standards for composite
              LPG cylinders. Every cylinder is hydro-tested to 1.5 times its 20 bar working pressure, then leak-tested,
              before it leaves the factory in Gujranwala. The design vents gas rather than bursting into fragments the way a
              steel shell can.
            </p>
            <p className={p}>
              No cylinder removes the need for care. Keep it upright and outdoors or in a ventilated place, away from heaters
              and flames, use a regulator and pipe in good condition, and test joints with soapy water. Read more in{' '}
              <Link href="/are-composite-lpg-cylinders-safe-pakistan" className={link}>are composite LPG cylinders safe?</Link>
            </p>
          </section>

          <section className="mb-14">
            <h2 className={h2}>Specifications</h2>
            <div className="rounded-2xl border border-line divide-y divide-line">
              {[
                { k: 'Sizes', v: '5 kg (12 litres water capacity) and 10 kg (24 litres)' },
                { k: 'Empty weight', v: 'About 3.5 kg (5 kg) and about 5.5 kg (10 kg)' },
                ...commonSpecs,
              ].map((row) => (
                <div key={row.k} className="flex flex-col sm:flex-row gap-1 sm:gap-4 p-3 text-sm">
                  <span className="sm:w-44 flex-shrink-0 font-semibold text-ink">{row.k}</span>
                  <span className="text-muted">{row.v}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-14">
            <h2 className={h2}>How to buy a WAA fiber cylinder</h2>
            <ol className="list-decimal pl-5 space-y-2 mb-4 text-muted leading-relaxed">
              <li>Choose the size and colour above and tap <strong className="text-ink">Order on WhatsApp</strong>, or call (+92) 42 3781 5533.</li>
              <li>Your order goes to the nearest authorised dealer, who confirms the price, the first gas fill and the delivery date.</li>
              <li>Pay the dealer when the order is confirmed. Delivery is usually within 2 to 6 days.</li>
              <li>Weigh the cylinder when it arrives: full weight minus the empty weight should equal the gas you paid for.</li>
            </ol>
            <div className="rounded-2xl border border-line divide-y divide-line mb-4">
              {buyingTerms.map((row) => (
                <div key={row.k} className="flex flex-col sm:flex-row gap-1 sm:gap-4 p-3 text-sm">
                  <span className="sm:w-44 flex-shrink-0 font-semibold text-ink">{row.k}</span>
                  <span className="text-muted">{row.v}</span>
                </div>
              ))}
            </div>
            <p className={p}>
              Prefer a shop? Find one in our <Link href="/authorized-dealers" className={link}>authorised dealers list</Link>.
              Buy only from authorised dealers: the <Link href="/returns" className={link}>returns policy</Link> does not cover
              cylinders bought elsewhere.
            </p>
          </section>

          <section className="mb-14">
            <h2 className={h2}>Questions people ask</h2>
            <div className="space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-bold text-ink mb-2">{f.q}</h3>
                  <p className="text-muted leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className={h2}>Guides before you buy</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {guides.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="block rounded-xl border border-line p-4 text-sm font-semibold text-ink hover:border-brand hover:text-brand transition-colors">
                    {g.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
