import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Brand from './Brand';
import ModeToggle from './mode-toggle';
import PaperWaves from './PaperWaves';

export default function AuthHero() {
  return (
    <aside className="prime-auth relative hidden w-[44%] shrink-0 flex-col justify-between overflow-hidden p-12 lg:flex">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-2xl" aria-label="PrimeCV home">
          <Brand />
        </Link>
        <ModeToggle />
      </div>
      <div className="my-20 max-w-md pb-16">
        <h2 className="prime-title">
          Your CV, on <em className="prime-accent">every device.</em>
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Sign in to sync your drafts across devices. You can still create, edit and download your CV as
          a guest.
        </p>
      </div>
      <Link
        href="/dashboard"
        className="inline-flex w-fit items-center gap-3 rounded-full bg-foreground px-6 py-3 font-medium text-background shadow-sm transition-transform hover:-translate-y-1"
      >
        Continue without an account <ArrowRight size={17} />
      </Link>
      <PaperWaves className="prime-auth-art" />
    </aside>
  );
}
