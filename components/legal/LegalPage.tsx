import Brand from '@/components/ui/Brand';
import ModeToggle from '@/components/ui/mode-toggle';
import Link from 'next/link';
import type { ReactNode } from 'react';

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main id="main" className="min-h-screen prime-ambient px-4 py-10">
      <div className="prime-panel mx-auto max-w-3xl px-6 py-10 sm:px-14">
        <div className="mb-10 flex items-center justify-between"><Link href="/" className="text-2xl"><Brand/></Link><ModeToggle/></div>
        <h1 className="prime-title">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated {updated}</p>
        <div className="mt-8 space-y-6 text-[15px] leading-7 text-foreground/90 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </div>
      </div>
    </main>
  );
}
