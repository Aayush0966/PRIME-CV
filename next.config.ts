import { NextConfig } from 'next'
import { PHASE_PRODUCTION_BUILD } from 'next/constants'
import { Configuration as WebpackConfig, WebpackPluginInstance } from 'webpack'

interface WebpackConfigContext {
  buildId: string
  dev: boolean
  isServer: boolean
  defaultLoaders: {
    babel: any
  }
  webpack: any
}

const nextConfig: NextConfig = {
  // Keep the Playwright + Chromium packages as external server-only modules so
  // Next/webpack never tries to bundle their native binaries.
  serverExternalPackages: ['playwright', 'playwright-core', '@sparticuz/chromium'],
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { hostname: 'img.icons8.com', protocol: 'https' },
      { hostname: 'res.cloudinary.com', protocol: 'https' },
      { hostname: 'lh3.googleusercontent.com', protocol: 'https' },
      { hostname: 'avatars.githubusercontent.com', protocol: 'https' },
      { hostname: 'assets.aceternity.com', protocol: 'https' },
    ],
  },
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
        {
          key: 'Cache-Control',
          value: 's-maxage=1, stale-while-revalidate',
        },
        {
          key: 'Permissions-Policy',
          value: 'geolocation=(self), microphone=(), camera=()'
        },
      ],
    },
    {
      source: '/sw.js',
      headers: [
        {
          key: 'Content-Type',
          value: 'application/javascript; charset=utf-8',
        },
        {
          key: 'Cache-Control',
          value: 'no-cache, no-store, must-revalidate',
        },
      ],
    }
  ],
}

module.exports = (phase: string): NextConfig => {
  if (phase === PHASE_PRODUCTION_BUILD) {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const withBundleAnalyzer = require('@next/bundle-analyzer')({
      enabled: process.env.ANALYZE === 'true',
    })

    return withBundleAnalyzer({
      ...nextConfig,
      webpack: (config: WebpackConfig, context: WebpackConfigContext): WebpackConfig => {
        config.optimization = config.optimization || {}
        config.optimization.minimizer = config.optimization.minimizer || []
        config.optimization.minimizer.push(
          // eslint-disable-next-line @typescript-eslint/no-var-requires
          new (require('terser-webpack-plugin'))({
            terserOptions: {
              compress: {
                drop_console: true, // Removes console logs for production build
              },
              output: {
                comments: false, // Removes comments in production build
              },
            },
          }) as WebpackPluginInstance
        )

        // Example Webpack custom configurations (adjust if needed)
        if (config.externals) {
          config.externals = Array.isArray(config.externals) ? config.externals : [config.externals]
          config.externals.push({
            'isomorphic-ws': 'isomorphic-ws',
          })
        }

        // Important: return the modified config
        return config
      },
    })
  }

  return nextConfig
}
