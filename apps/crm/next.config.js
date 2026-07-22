//@ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Multi-Zones: every route (pages + _next/static assets) is served
  // under /crm, so the shell can proxy to this zone unambiguously.
  basePath: '/crm',
};

module.exports = nextConfig;
