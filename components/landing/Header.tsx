import Image from 'next/image';
import Link from 'next/link';
import { auth } from '@/auth';
import { Button } from '@/components/ui/button';
import ModeToggle from '@/components/ui/mode-toggle';
import logo from '@/public/image.png';

async function getUser() {
  try {
    return (await auth())?.user ?? null;
  } catch {
    return null;
  }
}

export default async function Header() {
  const user = await getUser();
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="PRIME CV home">
          <Image src={logo} alt="" width={32} height={32} className="rounded-full" priority />
          <span className="font-display text-xl font-semibold tracking-tight">PRIME CV</span>
        </Link>
        <nav aria-label="Primary" className="ml-6 hidden items-center gap-1 md:flex">
          {[['Roles', '#roles'], ['Templates', '#templates'], ['Features', '#features'], ['FAQ', '#faq']].map(([l, h]) => (
            <a key={h} href={h} className="rounded-md px-3 py-2 text-[15px] text-muted-foreground transition-colors hover:text-foreground">{l}</a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ModeToggle />
          {!user && (
            <Button asChild variant="ghost" className="hidden sm:inline-flex"><Link href="/signin">Sign in</Link></Button>
          )}
          <Button asChild><Link href="/dashboard">{user ? 'Open editor' : 'Start your CV'}</Link></Button>
        </div>
      </div>
    </header>
  );
}
