import { Metadata } from 'next'
import SettingsLayoutWrapper from '@/components/settings/SettingsLayerWrapper'

export const metadata: Metadata = {
  title: 'Settings | CV Builder',
  description: 'Manage your CV Builder account settings and preferences'
}

export default function SettingsPage() {
  return <SettingsLayoutWrapper />
}
