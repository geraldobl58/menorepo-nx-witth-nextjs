//@ts-check

const REPORTS_ZONE_URL = process.env.REPORTS_ZONE_URL || 'http://localhost:3001';
const CRM_ZONE_URL = process.env.CRM_ZONE_URL || 'http://localhost:3002';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Multi-Zones: proxy each zone's routes and assets through the shell so
  // they appear as a single app to the browser.
  async rewrites() {
    return [
      { source: '/reports', destination: `${REPORTS_ZONE_URL}/reports` },
      { source: '/reports/:path*', destination: `${REPORTS_ZONE_URL}/reports/:path*` },
      { source: '/crm', destination: `${CRM_ZONE_URL}/crm` },
      { source: '/crm/:path*', destination: `${CRM_ZONE_URL}/crm/:path*` },
    ];
  },
};

module.exports = nextConfig;
