import { Poppins, Roboto, Kurale } from 'next/font/google'
import localFont from 'next/font/local'

export const geist = localFont({
  src: './GeistVF.woff',
  variable: '--font-geist',
  display: 'swap',
  preload: false,
})

export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
  preload: false,

})

export const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
  display: 'swap',
  preload: false,
})

export const kurale = Kurale({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-kurale',
  display: 'swap',
  preload: false,
}) 
