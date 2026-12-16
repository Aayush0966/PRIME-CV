import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import HeroPapers from './HeroPapers';

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28 lg:pt-20">
      <div>
        <h1 className="font-display text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[72px]">
          A CV that fits <em className="font-serif font-normal italic tracking-tight">your role</em>, not a template.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
          Pick developer, designer, product, data and more. Start from content written for that job, edit with a live preview, and download a clean PDF. No account needed.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button asChild size="lg"><Link href="/dashboard">Start building <ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="secondary"><a href="#templates">See the templates</a></Button>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-muted-foreground">
          <li>Works without signing in</li>
          <li>Your CV stays in your browser</li>
          <li>PDF, Word, text and JSON export</li>
        </ul>
      </div>
      <HeroPapers />
    </section>
  );
}
