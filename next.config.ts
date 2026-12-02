import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Put the site's CSS inside each HTML page instead of a separate file. On a
    // phone network every extra request costs a full round trip before anything
    // can be drawn; this removes that wait from the first paint (measured: home
    // page first paint 1.6 s -> 0.9 s on slow 4G). Only the webpack build
    // supports it, which is why `npm run build` uses --webpack.
    inlineCss: true,
  },

  images: {
    // Add 130px so the logo is served at exactly the rendered width (not rounded up to 256)
    imageSizes: [130, 256, 384],
    // avif first: smaller than webp on supporting browsers; webp is the fallback
    // for the rest. Next picks whichever the requesting browser advertises.
    formats: ['image/avif', 'image/webp'],
  },

  // Security headers — applied to every route. Fixes: clickjacking/embedding,
  // cross-origin reads, missing content policy, and partial HTTPS enforcement.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "frame-ancestors 'self'",
              "img-src 'self' data: https:",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "script-src 'self' 'unsafe-inline' https://*.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms https://scripts.clarity.ms",
              "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.google.com https://*.clarity.ms https://c.bing.com https://wa.me https://api.whatsapp.com",
              "base-uri 'self'",
              "form-action 'self'",
              "object-src 'none'",
              "upgrade-insecure-requests",
            ].join('; '),
          },
          { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
          // Vercel's edge adds "Access-Control-Allow-Origin: *" to every response;
          // nothing in this app sets it. Pinning it to the site's own origin stops
          // any other website reading responses cross-origin. Same-origin page
          // loads, fonts, GTM and images are unaffected: none of them is a
          // cross-origin read of this domain.
          { key: 'Access-Control-Allow-Origin', value: 'https://waatechnologies.com' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },

  // Force the non-www canonical host (canonicals already point to the non-www
  // origin). Also set waatechnologies.com as the primary domain in Vercel so
  // this is enforced at the edge too.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.waatechnologies.com' }],
        destination: 'https://waatechnologies.com/:path*',
        permanent: true,
      },
      // True duplicates and thin case studies -> their canonical page. The other 43 former
      // "thin" posts have had their original articles restored and are real pages again.
      { source: '/the-eco-friendly-features-of-waa-composite-cylinders', destination: '/a-greener-choice-the-eco-friendly-features-of-waa-composite-cylinders', permanent: true },
      { source: '/technologies-driving-the-change-from-steel-to-fiber-lpg-cylinders', destination: '/novel-ideas-guiding-the-transition-from-steel-to-fiber-lpg-cylinders', permanent: true },
      { source: '/waatechnologies-blast-proof-cylinder-outdoor-camping-safety', destination: '/composite-lpg-cylinders-food-trucks-street-vendors-pakistan', permanent: true },
      { source: '/waatechnologies-blast-proof-cylinder-public-event-safety', destination: '/composite-lpg-cylinders-food-trucks-street-vendors-pakistan', permanent: true },
      { source: '/waatechnologies-blast-proof-cylinders-busy-restaurant-safety', destination: '/why-restaurants-switching-composite-lpg-cylinders-pakistan', permanent: true },

      // WordPress duplicates: the same three articles were published twice. The "-2"
      // copies have been removed from the post list and point at the originals.
      { source: '/why-more-families-choosing-waatechnologies-for-safer-lpg-storage-introduction-2', destination: '/why-more-families-choosing-waatechnologies-for-safer-lpg-storage-introduction', permanent: true },
      { source: '/waa-technologies-leading-the-future-of-lpg-composite-cylinders-with-innovation-safety-and-sustainability-2', destination: '/waa-technologies-leading-the-future-of-lpg-composite-cylinders-with-innovation-safety-and-sustainability', permanent: true },
      { source: '/a-greener-choice-the-eco-friendly-features-of-waa-composite-cylinders-2', destination: '/a-greener-choice-the-eco-friendly-features-of-waa-composite-cylinders', permanent: true },

      // Leftover WooCommerce and RSS paths from the old WordPress site. Search Console
      // still reports these as 404s, so send them to the nearest live page instead of
      // losing whatever link value they carry.
      // /category/... and /tag/... are real pages on this site, so only the
      // WooCommerce paths and the RSS feed suffix are redirected.
      // Tags that only existed on retired posts: send them to the article that
      // replaced those posts instead of a 404.
      { source: '/tag/peshawar', destination: '/composite-lpg-cylinders-food-trucks-street-vendors-pakistan', permanent: true },
      { source: '/tag/high-footfall-safety', destination: '/composite-lpg-cylinders-food-trucks-street-vendors-pakistan', permanent: true },
      { source: '/tag/restaurant-safety', destination: '/why-restaurants-switching-composite-lpg-cylinders-pakistan', permanent: true },
      { source: '/tag/waa-tech-lpg-cylinders', destination: '/a-greener-choice-the-eco-friendly-features-of-waa-composite-cylinders', permanent: true },
      { source: '/tag/lpg-distribution-safety', destination: '/blog', permanent: true },

      // The 10 kg Traditional Blue listing was a duplicate of Cerulean Blue.
      { source: '/product/lpg-composite-cylinder-10kg-traditional-blue', destination: '/product/lpg-composite-cylinder-10kg-cerulean-blue', permanent: true },

      // /blog/page/1 is the same listing as /blog; keep a single URL for it.
      { source: '/blog/page/1', destination: '/blog', permanent: true },
      { source: '/product-category/:slug*', destination: '/shop', permanent: true },
      { source: '/product-tag/:slug*', destination: '/shop', permanent: true },
      { source: '/:path*/feed', destination: '/:path*', permanent: true },
      { source: '/feed', destination: '/blog', permanent: true },
      { source: '/comments/feed', destination: '/blog', permanent: true },
    ];
  },
};

export default nextConfig;
