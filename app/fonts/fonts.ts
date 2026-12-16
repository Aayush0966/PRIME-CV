import { Bricolage_Grotesque, Newsreader } from 'next/font/google'
import localFont from 'next/font/local'

/** UI + body face. Self-hosted variable font. */
export const geist = localFont({
  src: './GeistVF.woff',
  variable: '--font-geist',
  display: 'swap',
})

/** Data, code and tabular figures. */
export const geistMono = localFont({
  src: './GeistMonoVF.woff',
  variable: '--font-geist-mono',
  display: 'swap',
  preload: false,
})

/** Display face for headings on marketing surfaces and the Studio template. */
export const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  axes: ['opsz'],
})

/** Serif for the Executive template and editorial accents. */
export const serif = Newsreader({
  subsets: ['latin'],
  variable: '--font-serif',
  style: ['normal', 'italic'],
  display: 'swap',
})
