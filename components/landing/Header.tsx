import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { auth } from '@/auth';
import Brand from '@/components/ui/Brand';
import ModeToggle from '@/components/ui/mode-toggle';
import MobileNav from './MobileNav';

export default async function Header() {
  let signedIn = false;
  try {
    signedIn = Boolean((await auth())?.user);
  } catch {
    // Guest access remains available without authentication.
  }
  const sections = [
    ['How it works', '#how'],
    ['Templates', '#templates'],
    ['Roles', '#roles'],
    ['FAQ', '#faq'],
  ];
  return (
    <header className="row">
      <Link href="/" className="brand" aria-label="PrimeCV home">
        <Brand />
      </Link>
      <nav className="navlinks" aria-label="Primary">
        {sections.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <div className="tools">
        <ModeToggle />
        {!signedIn && (
          <Link className="signin" href="/signin">
            Sign in
          </Link>
        )}
        <Link className="btn" href="/dashboard">
          {signedIn ? 'Open editor' : 'Create my CV'}
          <ArrowRight className="ico" />
        </Link>
        <MobileNav links={signedIn ? sections : [...sections, ['Sign in', '/signin']]} />
      </div>
    </header>
  );
}
