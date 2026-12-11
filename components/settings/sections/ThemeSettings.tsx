'use client'

import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils/utils'

const OPTIONS = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'Match system', icon: Monitor },
]

export default function ThemeSettings() {
  const { theme, setTheme } = useTheme()

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold tracking-tight">Appearance</h2>
      <p className="mt-1 text-muted-foreground">Choose how PRIME CV looks. Your CV templates always print in light colours.</p>

      <div role="radiogroup" aria-label="Theme" className="mt-6 grid gap-3 sm:grid-cols-3">
        {OPTIONS.map((o) => (
          <button
            key={o.id}
            role="radio"
            aria-checked={theme === o.id}
            onClick={() => setTheme(o.id)}
            className={cn('flex items-center gap-3 rounded-xl border p-4 text-left transition-[border-color,background-color] duration-150', theme === o.id ? 'border-primary bg-accent/60' : 'border-border hover:border-foreground/30')}
          >
            <o.icon className="h-5 w-5 text-muted-foreground" />
            <span className="text-[15px] font-medium">{o.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
