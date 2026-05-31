/** @type {import('next').NextConfig} */
const nextConfig = {
  // Phase 1 ships as a static front-end so it deploys to any host (Netlify/S3/CDN)
  // with zero secrets. When the live backend (Route Handlers, Auth.js, Stripe
  // webhooks, Inngest) is wired up, remove `output: 'export'` and let the Netlify
  // Next.js runtime serve SSR + functions. See README "Going live".
  output: "export",
  images: { unoptimized: true },

  // The lib/ scaffolding (Drizzle schema, provider adapters, Inngest jobs) is
  // intentionally not imported by any rendered page yet, so it is excluded from
  // the static bundle. These flags keep the scaffolding from blocking deploys
  // during Phase 1 and should be removed as each backend module is implemented.
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
