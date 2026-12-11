'use client';

import { useMemo } from 'react';
import CvPaper from '@/components/editor/CvPaper';
import { sampleCv } from '@/lib/cv/sample';

/** Two real templates, rendered from the same components the editor uses. */
export default function HeroPapers() {
  const dev = useMemo(() => sampleCv('developer', 'frontend'), []);
  const design = useMemo(() => sampleCv('designer', 'ui-ux', ['Maya', 'Okafor']), []);
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-6" aria-label="Two sample CVs built with Prime CV">
      <div className="animate-fade-up absolute right-0 top-10 w-[62%] rotate-[2.5deg] overflow-hidden rounded-sm shadow-paper" style={{ animationDelay: '140ms' }}>
        <CvPaper templateId={7} cv={design} />
      </div>
      <div className="animate-fade-up relative w-[68%] -rotate-[1.5deg] overflow-hidden rounded-sm shadow-paper">
        <CvPaper templateId={6} cv={dev} />
      </div>
      <p className="mt-6 text-xs text-muted-foreground">Sample content. The templates shown are Stack and Studio.</p>
    </div>
  );
}
