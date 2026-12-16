'use client';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState, useRef } from 'react';
export default function MobileNav({ links }: { links: string[][] }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="menu"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="mobile-links"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={'navlinks' + (open ? ' open' : '')} id="mobile-links" aria-label="Mobile">
        {links.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
