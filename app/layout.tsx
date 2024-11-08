import type { Metadata } from "next";
import "@/styles/globals.css";
import { Toaster } from 'sonner';
import { ThemeProvider } from 'next-themes'
import { SessionProvider } from "next-auth/react";
import { geist, poppins, roboto, kurale } from '@/app/fonts/fonts'

export const metadata: Metadata = {
  title: "PRIME CV",
  description: "Build your CV with ease",
  icons: {
    icon: '/image.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="en" 
      className={`h-full ${geist.variable} ${poppins.variable} ${roboto.variable} ${kurale.variable}`} 
      suppressHydrationWarning
    >
      <body className="h-full font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SessionProvider>
            {children}
          </SessionProvider>
        </ThemeProvider>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
