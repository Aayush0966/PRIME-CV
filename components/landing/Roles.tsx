'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ROLE_CATEGORIES } from '@/lib/cv/roles';
import { TEMPLATES } from '@/lib/cv/templates';
import { cn } from '@/lib/utils/utils';

export default function Roles() {
  const [id, setId] = useState(ROLE_CATEGORIES[0].id);
  const cat = ROLE_CATEGORIES.find((c) => c.id === id)!;
  const fits = TEMPLATES.filter((t) => t.fits.includes(cat.id)).slice(0, 4);
  const total = ROLE_CATEGORIES.reduce((n, c) => n + c.specializations.length, 0);

  return (
    <section id="roles" className="border-y border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{total} roles, each with its own starting point</h2>
          <p className="mt-4 text-lg text-muted-foreground">A frontend CV and a graphic designer’s CV should not begin from the same blank page. Choose yours and get role-specific summary, skills, bullet ideas and the templates that suit it.</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[260px_1fr]">
          <div role="tablist" aria-label="Role categories" className="flex gap-1 overflow-x-auto lg:flex-col">
            {ROLE_CATEGORIES.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={c.id === id}
                onClick={() => setId(c.id)}
                className={cn('shrink-0 rounded-lg px-4 py-3 text-left transition-colors duration-150', c.id === id ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground')}
              >
                <span className="block text-[15px] font-semibold">{c.label}</span>
                <span className="hidden text-[13px] opacity-80 lg:block">{c.specializations.length} specialisations</span>
              </button>
            ))}
          </div>

          <div role="tabpanel" key={cat.id} className="animate-fade-up">
            <p className="text-[17px] text-muted-foreground">{cat.blurb}</p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {cat.specializations.map((s) => (
                <li key={s.id}>
                  <Link href={`/dashboard?role=${cat.id}:${s.id}`} className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3.5 transition-[border-color,background-color] duration-150 hover:border-primary/60 hover:bg-accent/50">
                    <span>
                      <span className="block text-[15px] font-semibold">{s.label}</span>
                      <span className="block text-[13px] text-muted-foreground">{s.skills.slice(0, 3).join(' · ')}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14px] text-muted-foreground">
              Best-fitting templates: <span className="text-foreground">{fits.map((t) => t.name).join(', ')}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
