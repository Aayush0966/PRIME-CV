import { Metadata } from 'next'
import SettingsLayout from '@/components/settings/SettingsLayout'

export const metadata: Metadata = {
  title: 'Settings | CV Builder',
  description: 'Manage your CV Builder account settings and preferences'
}

export default function SettingsPage() {
  return <SettingsLayout />
}
