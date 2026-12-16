import Navigation from './Navigation';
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
      <div className="mx-auto flex h-16 max-w-[1380px] items-center gap-2 px-3 sm:gap-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="PRIME CV home">
          <Image src={logo} alt="" width={32} height={32} className="rounded-full" priority />
          <span className="font-display hidden min-[370px]:inline whitespace-nowrap text-base sm:text-xl font-semibold tracking-tight">
            PRIME CV
          </span>
        </Link>
        <Navigation signedIn={!!user} />
        <div className="flex items-center gap-1 sm:gap-2 lg:ml-auto">
          <ModeToggle />
          {!user && (
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <Link href="/signin">Sign in</Link>
            </Button>
          )}
          <Button asChild className="px-3 bg-foreground text-background hover:bg-foreground/90">
            <Link href="/dashboard">{user ? 'Open editor' : 'Start your CV'}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
