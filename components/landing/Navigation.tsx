'use client';
import { Menu } from 'lucide-react';
import { useState } from 'react';

const sections = [
  ['Roles', '#roles'],
  ['Templates', '#templates'],
  ['Features', '#features'],
  ['FAQ', '#faq'],
];

export default function Navigation({ signedIn }: { signedIn: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <nav
      aria-label="Primary"
      className="relative ml-auto"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(false);
          event.currentTarget.querySelector('button')?.focus();
        }
      }}
    >
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="landing-links"
        className="grid size-10 place-items-center lg:hidden"
        onClick={() => setOpen(!open)}
      >
        <Menu size={20} />
      </button>
      <div
        id="landing-links"
        className={`${open ? 'flex' : 'hidden'} fixed right-3 top-16 w-44 flex-col gap-1 rounded-xl border bg-surface p-2 shadow-md lg:static lg:flex lg:w-auto lg:flex-row lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
      >
        {sections.map(([label, href]) => (
          <a
            key={href}
            href={href}
            className="rounded-md px-3 py-2 text-[15px] text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        {!signedIn && (
          <a href="/signin" className="px-3 py-2 sm:hidden">
            Sign in
          </a>
        )}
      </div>
    </nav>
  );
}
