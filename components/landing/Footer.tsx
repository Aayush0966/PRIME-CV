import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Ten minutes to a CV you can send today</h2>
        <Button asChild size="lg" className="mt-7"><Link href="/dashboard">Start your CV</Link></Button>
        <p className="mt-12 text-[13px] text-muted-foreground">
          PRIME CV. Build, preview and download your CV in the browser.
          <span className="mx-2" aria-hidden>·</span><Link href="/privacy" className="hover:text-foreground hover:underline">Privacy</Link>
          <span className="mx-2" aria-hidden>·</span><Link href="/terms" className="hover:text-foreground hover:underline">Terms</Link>
        </p>
      </div>
    </footer>
  );
}
