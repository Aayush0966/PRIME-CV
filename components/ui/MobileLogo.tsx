import Brand from './Brand';
import Link from 'next/link';
import ModeToggle from './mode-toggle';
export default function MobileLogo() {
  return (
    <div className="mb-8 flex items-center justify-between lg:hidden">
      <Link href="/" className="text-2xl" aria-label="PrimeCV home">
        <Brand />
      </Link>
      <ModeToggle />
    </div>
  );
}
