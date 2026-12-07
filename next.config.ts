import type { NextConfig } from "next";

// The site is hosted as a DigitalOcean App Platform *static site*: `next build`
// writes plain HTML/CSS/JS to `out/`, and DigitalOcean serves those files.
// A static host runs no server, so Next.js redirects, headers and proxy are
// not available here. Old-URL redirects live in redirects.json instead and
// scripts/static-redirects.mjs turns them into small redirect pages after the
// build (see package.json "build").
const nextConfig: NextConfig = {
  output: 'export',

  experimental: {
    // Put the site's CSS inside each HTML page instead of a separate file. On a
    // phone network every extra request costs a full round trip before anything
    // can be drawn; this removes that wait from the first paint (measured: home
    // page first paint 1.6 s -> 0.9 s on slow 4G). Only the webpack build
    // supports it, which is why `npm run build` uses --webpack.
    inlineCss: true,
  },

  images: {
    // A static export has no image-resizing server, so images are served as
    // the files in /public.
    unoptimized: true,
  },
};

export default nextConfig;
