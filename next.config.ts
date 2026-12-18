import type { NextConfig } from 'next'
import bundleAnalyzer from '@next/bundle-analyzer'

const withBundleAnalyzer = bundleAnalyzer({ enabled: process.env.ANALYZE === 'true' })

const nextConfig: NextConfig = {
  // Keep Playwright + Chromium as external server-only modules so webpack never
  // tries to bundle their native binaries.
  serverExternalPackages: ['playwright', 'playwright-core', '@sparticuz/chromium'],
  // The Chromium binary ships as data files (bin/*.br); file tracing does not
  // follow them automatically, so include them in the PDF function bundle.
  outputFileTracingIncludes: {
    '/api/pdf': ['./node_modules/@sparticuz/chromium/bin/**'],
  },
  reactStrictMode: true,
  poweredByHeader: false,
  compiler: {
    // Strip console.log from production bundles but keep real errors and warnings.
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  images: {
    remotePatterns: [
      { hostname: 'res.cloudinary.com', protocol: 'https' },
      { hostname: 'lh3.googleusercontent.com', protocol: 'https' },
      { hostname: 'avatars.githubusercontent.com', protocol: 'https' },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=()' },
        ],
      },
    ]
  },
}

export default withBundleAnalyzer(nextConfig)
