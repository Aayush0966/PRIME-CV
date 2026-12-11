import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import logo from '@/public/image.png';

/** Left panel on sign-in / sign-up. Honest about what an account adds, and offers the no-account route. */
const AuthHero = () => (
  <aside className="relative hidden flex-col justify-between bg-foreground p-12 text-background lg:flex lg:w-[44%]">
    <Link href="/" className="flex items-center gap-3" aria-label="PRIME CV home">
      <Image src={logo} alt="" width={40} height={40} className="rounded-full" />
      <span className="font-display text-2xl font-semibold tracking-tight">PRIME CV</span>
    </Link>

    <div className="max-w-md">
      <h2 className="font-display text-5xl font-semibold leading-[1.05] tracking-[-0.03em]">
        Your CV, on every device you use.
      </h2>
      <ul className="mt-8 space-y-4 text-[17px] leading-snug text-background/75">
        <li>An account saves your CV to the cloud and syncs it between your phone and laptop.</li>
        <li>Everything else works without one: roles, templates, live preview and PDF export.</li>
        <li>If you already started a CV in this browser, signing in keeps it.</li>
      </ul>
    </div>

    <Link href="/dashboard" className="group inline-flex w-fit items-center gap-2 text-[15px] font-medium text-background underline-offset-4 hover:underline">
      Continue without an account <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  </aside>
);

export default AuthHero;
