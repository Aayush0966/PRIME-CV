import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PRIME CV',
    short_name: 'PRIME CV',
    description: 'Build a role-specific CV, edit it live and download a clean PDF. No account needed.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8f6f2',
    theme_color: '#c24100',
    scope: '/',
    prefer_related_applications: false,
    icons: [
      {
        src: '/logo192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/logo512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}