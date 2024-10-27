import type { Metadata } from "next";
import "./globals.css";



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
      </body>
    </html>
  );
}
