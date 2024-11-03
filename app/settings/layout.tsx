import { Metadata } from 'next'
import { SessionProvider } from 'next-auth/react'

export const metadata: Metadata = {
  title: 'Settings | CV Builder',
  description: 'Manage your CV Builder settings and preferences'
}



export default function SettingsLayout({children}: {children: React.ReactNode}) {
  return (
    <SessionProvider>
        {children}
    </SessionProvider>
  )
}
