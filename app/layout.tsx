import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from 'react-hot-toast';



export const metadata: Metadata = {
  title: "CV Builder",
  description: "Build your CV with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
