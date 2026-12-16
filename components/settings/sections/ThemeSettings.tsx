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
      <p className="mt-1 text-muted-foreground">Choose how PrimeCV looks. Your CV templates always print in light colours.</p>

      <div role="radiogroup" aria-label="Theme" className="mt-6 grid gap-3 sm:grid-cols-3">
        {OPTIONS.map((o) => (
          <button
            key={o.id}
            role="radio"
            aria-checked={theme === o.id}
            onClick={() => setTheme(o.id)}
            className={cn('flex flex-wrap items-center gap-2 rounded-xl border p-3 text-left transition-[border-color,background-color] duration-150', theme === o.id ? 'border-primary bg-accent/60' : 'border-border hover:border-foreground/30')}
          >
            <span aria-hidden className="flex h-16 w-full overflow-hidden rounded-lg border border-border" style={{background:o.id==='light'?'#fffdf9':o.id==='dark'?'#171513':'linear-gradient(105deg,#fffdf9 50%,#171513 50%)'}}><span className="m-3 mt-auto h-2 w-9 rounded-full bg-brand"/></span>
            <o.icon className="h-5 w-5 text-muted-foreground" />
            <span className="text-[15px] font-medium">{o.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
