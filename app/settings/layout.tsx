// app/settings/layout.tsx
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Settings | PRIME CV',
  description: 'Manage your PRIME CV settings and preferences'
}

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <div className="font-roboto">{children}</div>;
}