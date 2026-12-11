'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Palette, Settings, User as UserIcon } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { User } from 'next-auth'
import { toast } from 'sonner'
import ProfileSettings from './sections/ProfileSettings'
import ThemeSettings from './sections/ThemeSettings'
import AccountSettings from './sections/AccountSettings'
import { cn } from '@/lib/utils/utils'

const SettingsLayout = ({ userData }: { userData: User }) => {
  const [activeSection, setActiveSection] = useState('profile')
  const searchParams = useSearchParams()
  const successMessage = searchParams.get('success')

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: UserIcon },
    { id: 'theme', label: 'Appearance', icon: Palette },
    ...(userData.provider === 'credentials' ? [{ id: 'account', label: 'Password', icon: Settings }] : []),
  ]

  useEffect(() => {
    if (successMessage) toast.success(successMessage)
  }, [successMessage])

  return (
    <div className="min-h-dvh bg-background">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-[14px] text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to editor
        </Link>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">Account settings</h1>
        <p className="mt-1 text-muted-foreground">Your CV works without an account. These settings only apply if you sign in.</p>

        <div className="mt-8 grid gap-8 md:grid-cols-[200px_1fr]">
          <nav aria-label="Settings sections" className="flex gap-1 overflow-x-auto md:flex-col">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                aria-current={activeSection === item.id ? 'page' : undefined}
                className={cn('flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors', activeSection === item.id ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground')}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </nav>

          <section className="rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-8">
            {activeSection === 'profile' && <ProfileSettings userData={userData} />}
            {activeSection === 'theme' && <ThemeSettings />}
            {activeSection === 'account' && userData?.provider === 'credentials' && <AccountSettings userData={userData} />}
          </section>
        </div>
      </div>
    </div>
  )
}

export default SettingsLayout
