'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import CvPaper from '@/components/editor/CvPaper';
import { TEMPLATES } from '@/lib/cv/templates';
import { sampleCv } from '@/lib/cv/sample';

export default function TemplateShowcase() {
  const cvs = useMemo(
    () => ({
      developer: sampleCv('developer', 'fullstack'),
      designer: sampleCv('designer', 'product-designer', ['Maya', 'Okafor']),
      business: sampleCv('business', 'operations', ['Jordan', 'Ellis']),
    }),
    [],
  );
  const pick = (fits: string[]) => (fits[0] === 'designer' || fits[0] === 'marketing' ? cvs.designer : fits[0] === 'developer' || fits[0] === 'data' ? cvs.developer : cvs.business);

  return (
    <section id="templates" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="prime-title">Same story. <em className="prime-accent">Different style.</em></h2>
          <p className="mt-4 text-lg text-muted-foreground">Choose one of eight layouts to open in the editor. You can switch later without retyping.</p>
        </div>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-4">
        {TEMPLATES.map((t) => (
          <li key={t.id}>
            <Link href={`/dashboard?template=${t.id}`} className="group block">
              <div className="prime-matte overflow-hidden rounded-2xl px-[10%] pt-[12%]">
                <div className="pointer-events-none max-h-[270px] overflow-hidden bg-white shadow-paper transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-2" inert><CvPaper templateId={t.id} cv={pick(t.fits)} /></div>
              </div>
              <p className="mt-3 text-[15px] font-semibold">{t.name}</p>
              <p className="text-[13px] leading-snug text-muted-foreground">{t.layout}{t.photo ? ' · optional photo' : ''}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

