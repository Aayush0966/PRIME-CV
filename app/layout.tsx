import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@/styles/globals.css";
import { Toaster } from 'sonner';
import { ThemeProvider } from 'next-themes'
import { SessionProvider } from "next-auth/react";
import { geist, geistMono, display, serif } from '@/app/fonts/fonts'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? 'https://primecv.vercel.app'),
  title: {
    default: 'PRIME CV: build a CV for your role, free, no account needed',
    template: '%s | PRIME CV',
  },
  description:
    'Pick your role, start from tailored content, edit live and export a clean PDF. Developer, designer, product, data and more. Works without signing in.',
  applicationName: 'PRIME CV',
  icons: { icon: '/prime.svg' },
  openGraph: {
    title: 'PRIME CV',
    description: 'Role-aware CV builder with ATS-friendly PDF export. No account needed.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fffdf9' },
    { media: '(prefers-color-scheme: dark)', color: '#171513' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${display.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-100 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SessionProvider>
            {children}
          </SessionProvider>
        </ThemeProvider>
        <Toaster position="bottom-right" closeButton toastOptions={{ classNames: { toast: 'font-sans' } }} />
        <Script src="https://apogee.lowkeybuilds.dev/tracker.js" data-site="f590165bc24a8f1cb612cc61d" strategy="afterInteractive" />
      </body>
    </html>
  );
}
