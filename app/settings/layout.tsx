// app/settings/layout.tsx
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Settings | CV Builder',
  description: 'Manage your CV Builder settings and preferences'
}

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <div className="font-roboto">{children}</div>;
}