import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, Shield, Feather, Droplets, Sun, Award } from 'lucide-react';
import OrderInquiryButton from '@/components/OrderInquiryButton';
import { products, productBySlug, commonSpecs, buyingTerms, PRICES_CHECKED, PRICES_CHECKED_ISO } from '@/lib/products';

type Props = { params: Promise<{ slug: string }> };

// Unknown product slugs return a true 404. Previously they rendered a
// "Product Not Found" page with a 200 status and index,follow (a Soft 404).
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    // Absolute: the price must stay inside the ~60 characters Google shows, so the
    // brand suffix is left off (Google shows the site name above the title anyway).
    title: { absolute: product.seoTitle },
    description: product.seoDescription,
    alternates: { canonical: `https://waatechnologies.com/product/${slug}` },
    openGraph: {
      title: `${product.seoTitle} | WAATechnologies`,
      description: product.seoDescription,
      url: `https://waatechnologies.com/product/${slug}`,
      type: 'website',
      images: [{ url: `https://waatechnologies.com${product.image}`, width: 752, height: 752, alt: product.name }],
    },
  };
}

// Refill estimate: Parco Pearl Gas listed an 11.8 kg refill at Rs 5,350 on 30 December
// 2026 (see the LPG cylinder weight guide), about Rs 453 per kg.
const RATE_PER_KG = 453;
const fmt = (n: number) => `Rs ${n.toLocaleString('en-PK')}`;

const highlights = [
  { icon: Shield, label: 'Designed to vent, not burst' },
  { icon: Feather, label: 'About half the weight of steel' },
  { icon: Droplets, label: 'Corrosion free' },
  { icon: Sun, label: 'UV resistant' },
  { icon: Award, label: 'ISO 11119-3 certified' },
];

const link = 'text-green-700 underline decoration-green-300 underline-offset-2 hover:text-brand font-medium';
const h2 = 'text-2xl font-black text-ink mb-4';
const p = 'text-muted leading-relaxed mb-4';

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = productBySlug(slug);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl font-black text-ink mb-3">Product Not Found</h1>
        <p className="text-muted mb-6">This product doesn&apos;t exist or has been moved.</p>
        <Link href="/shop" className="bg-brand text-white px-6 py-3 rounded-xl font-semibold hover:bg-brand-dark transition-colors">Back to Shop</Link>
      </div>
    );
  }

  const is10 = product.size === '10 kg';
  const gasKg = is10 ? 10 : 5;
  const fillCost = gasKg * RATE_PER_KG;
  const others = products.filter((o) => o.slug !== slug);

  const specs = [
    { k: 'LPG capacity', v: product.size },
    { k: 'Water capacity', v: product.waterCapacity },
    { k: 'Empty (tare) weight', v: product.tareWeight },
    { k: 'Full weight', v: product.fullWeight },
    { k: 'Colour', v: product.color },
    ...commonSpecs,
  ];

  const faqs = [
    {
      q: `What is the price of the WAA ${product.size} fiber gas cylinder?`,
      a: `${fmt(product.price)}${product.oldPrice ? ` (was ${fmt(product.oldPrice)})` : ''}, the manufacturer list price for the empty cylinder, checked on ${PRICES_CHECKED}. The first gas fill is paid separately, by weight. Your authorised dealer confirms the final price and delivery before you pay.`,
    },
    {
      q: `How much does a ${product.size} fiber cylinder weigh?`,
      a: `${product.tareWeight.replace('Approx.', 'About')} empty and ${product.fullWeight.replace('Approx.', 'about').toLowerCase()} when full with ${gasKg} kg of LPG.${is10 ? ' WAA\'s technology page puts a steel cylinder of the same capacity at about 14 kg empty and 24 kg full.' : ''}`,
    },
    {
      q: `How much does it cost to refill a ${product.size} cylinder?`,
      a: `Gas is sold by weight at the same price per kg as for steel. At Parco Pearl Gas's listed refill price of Rs 5,350 for 11.8 kg (checked ${PRICES_CHECKED}, about Rs ${RATE_PER_KG} per kg), a full ${gasKg} kg fill would cost about ${fmt(fillCost)}. This is an estimate; your dealer's rate per kg decides the real price.`,
    },
    {
      q: 'Does it fit my existing regulator?',
      a: 'It uses a standard domestic LPG cylinder valve, so a domestic regulator in good condition fits. If your regulator or pipe is old, cracked or leaks, replace it; our regulator guide shows how to connect one safely.',
    },
    {
      q: 'Is it safe?',
      a: 'The cylinder is certified to ISO 11119-3 and BS EN 14427:2022 and hydro-tested before dispatch. It is designed to vent gas rather than burst. As with any LPG cylinder, keep it upright, away from heat and flames, and leak-test joints with soapy water.',
    },
    {
      q: 'How do I order and how long does delivery take?',
      a: 'Tap "Order on WhatsApp" on this page or call (+92) 42 3781 5533. Your order goes to the nearest authorised dealer, who confirms price, payment and delivery, usually within 2 to 6 days.',
    },
  ];

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `https://waatechnologies.com/product/${slug}#product`,
    name: product.name,
    description: product.description,
    sku: slug,
    mpn: slug.toUpperCase(),
    brand: { '@type': 'Brand', name: 'WAATechnologies' },
    manufacturer: { '@type': 'Organization', '@id': 'https://waatechnologies.com/#organization', name: 'WAATechnologies Pvt Ltd' },
    image: `https://waatechnologies.com${product.image}`,
    color: product.color,
    material: 'Glass fibre composite with HDPE liner',
    offers: {
      '@type': 'Offer',
      url: `https://waatechnologies.com/product/${slug}`,
      priceCurrency: 'PKR',
      price: product.price,
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'WAATechnologies Pvt Ltd' },
      // No shippingDetails: delivery is arranged by the dealer and its cost varies,
      // so a fixed rate here would be untrue.
    },
    // No aggregateRating: Google penalises star-rating markup when no reviews are
    // visible on the page. Add it only with real, visible reviews.
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'LPG capacity', value: product.size },
      { '@type': 'PropertyValue', name: 'Water capacity', value: product.waterCapacity },
      { '@type': 'PropertyValue', name: 'Empty weight', value: product.tareWeight },
      { '@type': 'PropertyValue', name: 'Working pressure', value: '20 bar' },
      { '@type': 'PropertyValue', name: 'Test pressure', value: '30 bar' },
      { '@type': 'PropertyValue', name: 'Standards', value: 'ISO 11119-3, BS EN 14427:2022' },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://waatechnologies.com' },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: 'https://waatechnologies.com/shop' },
      { '@type': 'ListItem', position: 3, name: product.name, item: `https://waatechnologies.com/product/${slug}` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="py-6 bg-tint border-b border-line">
        <div className="max-w-7xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-muted hover:text-brand transition-colors">Home</Link>
            <span className="text-slate-300">/</span>
            <Link href="/shop" className="text-muted hover:text-brand transition-colors">Shop</Link>
            <span className="text-slate-300">/</span>
            <span className="text-ink font-medium">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-start">
          <div className="relative bg-gradient-to-br from-slate-50 to-emerald-50 rounded-3xl aspect-square shadow-sm border border-line overflow-hidden">
            <Image
              src={product.image}
              alt={`WAA ${product.size} fiber gas cylinder in ${product.color.toLowerCase()}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-10"
              priority
            />
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs font-bold bg-tint text-brand px-3 py-1 rounded-full">LPG Composite</span>
              <span className="text-xs font-bold bg-slate-100 text-muted px-3 py-1 rounded-full">{product.size}</span>
              {product.oldPrice && <span className="text-xs font-bold bg-red-100 text-red-600 px-3 py-1 rounded-full">ON SALE</span>}
            </div>
            <h1 className="text-3xl font-black text-ink mb-3 leading-tight">{product.name}</h1>
            <div className="flex items-baseline gap-3 mb-2">
              {product.oldPrice && <span className="text-xl text-slate-400 line-through">{fmt(product.oldPrice)}</span>}
              <span className="text-4xl font-black text-brand">{fmt(product.price)}</span>
            </div>
            <p className="text-xs text-muted mb-5">
              Manufacturer list price for the empty cylinder, updated <time dateTime={PRICES_CHECKED_ISO}>{PRICES_CHECKED}</time>. Gas is extra.
            </p>
            <p className="text-muted leading-relaxed mb-6">{product.description}</p>

            <div className="flex flex-wrap gap-3 mb-6">
              {highlights.map((h) => (
                <div key={h.label} className="flex items-center gap-1.5 bg-tint border border-line rounded-full px-3 py-1.5 text-xs font-medium text-ink">
                  <h.icon className="w-3.5 h-3.5 text-brand" />
                  {h.label}
                </div>
              ))}
            </div>

            <OrderInquiryButton name={product.name} price={product.price} />

            <div className="rounded-2xl border border-line bg-white p-5 mb-6">
              <h2 className="font-bold text-ink mb-3 text-base">Delivery &amp; ordering</h2>
              <dl className="flex flex-col gap-2.5 text-sm">
                {buyingTerms.map((row) => (
                  <div key={row.k} className="flex gap-3">
                    <dt className="w-28 flex-shrink-0 text-muted">{row.k}</dt>
                    <dd className="text-ink font-medium">{row.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-muted">Confirm current pricing and availability with your dealer.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-white border-t border-line">
        <div className="max-w-4xl mx-auto px-4 py-14">
          <section className="mb-12">
            <h2 className={h2}>Who the {product.size} cylinder suits</h2>
            <p className={p}>{product.suits}</p>
            <p className={p}>
              {is10
                ? 'Our 5 kg vs 10 kg guide puts a full 10 kg fill at about 3 to 5 weeks for a family of 4 to 6 cooking every day. Heaters use gas much faster, so homes that also heat with LPG should keep a second cylinder full.'
                : 'Our 5 kg vs 10 kg guide puts a full 5 kg fill at about 15 to 20 days for a household of 2 to 4 cooking two or three meals a day. If you refill more than twice a month, the 10 kg will save you trips.'}{' '}
              Compare both sizes in the <Link href="/5kg-vs-10kg-composite-lpg-cylinder" className={link}>5 kg vs 10 kg composite cylinder guide</Link>.
            </p>
          </section>

          <section className="mb-12">
            <h2 className={h2}>Specifications</h2>
            <div className="rounded-2xl border border-line divide-y divide-line">
              {specs.map((row) => (
                <div key={row.k} className="flex flex-col sm:flex-row gap-1 sm:gap-4 p-3 text-sm">
                  <span className="sm:w-44 flex-shrink-0 font-semibold text-ink">{row.k}</span>
                  <span className="text-muted">{row.v}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted mt-3">
              How the cylinder is made: <Link href="/our-technology" className={link}>WAA composite technology</Link>.
            </p>
          </section>

          <section className="mb-12">
            <h2 className={h2}>{is10 ? '10 kg fiber cylinder vs 10 kg steel cylinder' : 'Why choose a 5 kg fiber cylinder'}</h2>
            {is10 ? (
              <div className="overflow-x-auto rounded-2xl border border-line">
                <table className="w-full text-sm">
                  <thead className="bg-tint text-left">
                    <tr>
                      <th className="p-3 font-bold text-ink">10 kg capacity</th>
                      <th className="p-3 font-bold text-ink">Steel</th>
                      <th className="p-3 font-bold text-ink">WAA fiber</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Empty weight', 'About 14 kg', 'About 5.5 kg'],
                      ['Full weight', 'About 24 kg', 'About 15.5 kg'],
                      ['Rust', 'Rusts over time', 'Does not rust'],
                      ['Gas level', 'Weigh it to know', 'Visible through the body'],
                      ['Rated service life', 'About 10 years', '20+ years / 12,000 cycles'],
                    ].map(([k, a, b]) => (
                      <tr key={k} className="border-t border-line">
                        <th scope="row" className="p-3 text-left font-semibold text-ink">{k}</th>
                        <td className="p-3 text-muted">{a}</td>
                        <td className="p-3 text-muted">{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <ul className="space-y-2 text-muted leading-relaxed">
                <li><CheckCircle2 className="inline w-4 h-4 text-brand mr-2" aria-hidden="true" />About 8.5 kg full, so most people can carry it with one hand, up stairs or on a motorbike.</li>
                <li><CheckCircle2 className="inline w-4 h-4 text-brand mr-2" aria-hidden="true" />The translucent body shows how much gas is left, so it never runs out unexpectedly in the middle of cooking.</li>
                <li><CheckCircle2 className="inline w-4 h-4 text-brand mr-2" aria-hidden="true" />Does not rust, so it stays clean on balconies, in kitchens and in humid coastal cities.</li>
                <li><CheckCircle2 className="inline w-4 h-4 text-brand mr-2" aria-hidden="true" />The same certification as the 10 kg: ISO 11119-3 and BS EN 14427:2022.</li>
              </ul>
            )}
            <p className="text-sm text-muted mt-3">
              Full comparison: <Link href="/steel-vs-composite-lpg-cylinder-pakistan" className={link}>steel vs composite LPG cylinder in Pakistan</Link>.
            </p>
          </section>

          <section className="mb-12">
            <h2 className={h2}>Refill cost</h2>
            <p className={p}>
              You pay for the gas by weight, at the same price per kg as for a steel cylinder. At Parco Pearl Gas&apos;s listed refill
              price of Rs 5,350 for 11.8 kg (checked {PRICES_CHECKED}), a full {gasKg} kg fill would cost about {fmt(fillCost)}. This is an
              estimate: since December 2026 OGRA notifies only the LPG producer price, and the consumer price is set by PSO, SSGC
              and other companies, so ask your dealer for the rate per kg.
            </p>
            <p className={p}>
              Check every refill: full weight minus {product.tareWeight.replace('Approx. ', 'about ')} should equal the gas you paid for.
              The <Link href="/lpg-cylinder-weight-in-pakistan" className={link}>LPG cylinder weight guide</Link> shows how, and{' '}
              <Link href="/how-to-check-gas-level-composite-cylinder" className={link}>how to check the gas level</Link> explains reading it through the body.
            </p>
          </section>

          <section className="mb-12">
            <h2 className={h2}>Safety and certification</h2>
            <p className={p}>
              WAA cylinders are made in a PEC licensed facility in Gujranwala and certified to ISO 11119-3 and BS EN 14427:2022.
              Every cylinder is hydro-tested to 1.5 times its 20 bar working pressure and leak-tested before dispatch. The design
              vents gas rather than bursting into fragments.
            </p>
            <p className={p}>
              Use it like any LPG cylinder: upright, in a ventilated place, away from heaters and flames, with a regulator and pipe in
              good condition. See <Link href="/are-composite-lpg-cylinders-safe-pakistan" className={link}>are composite LPG cylinders safe?</Link> and{' '}
              <Link href="/how-to-safely-connect-lpg-cylinder-regulator-at-home" className={link}>how to connect a regulator safely</Link>.
            </p>
          </section>

          <section className="mb-12">
            <h2 className={h2}>Questions about this cylinder</h2>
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
            <h2 className={h2}>Other WAA cylinders</h2>
            <ul className="grid sm:grid-cols-3 gap-4">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/product/${o.slug}`} className="block rounded-2xl border border-line p-4 hover:border-brand transition-colors">
                    <div className="relative aspect-square mb-3 bg-gradient-to-br from-slate-50 to-emerald-50 rounded-xl overflow-hidden">
                      <Image src={o.image} alt={`WAA ${o.size} fiber gas cylinder in ${o.color.toLowerCase()}`} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-contain p-4" />
                    </div>
                    <span className="block text-sm font-bold text-ink">{o.name}</span>
                    <span className="block text-brand font-black">{fmt(o.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-center mt-6">
              <Link href="/shop" className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white px-6 py-3 rounded-xl font-semibold transition-all">
                All fiber cylinder prices
              </Link>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
