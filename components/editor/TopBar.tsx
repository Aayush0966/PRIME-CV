'use client';

import Image from 'next/image';
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';
import { Check, CloudOff, Download, Eye, FileUp, LogIn, LogOut, Redo2, Settings, Undo2 } from 'lucide-react';
import { useCv } from '@/context/CvContext';
import { Button } from '@/components/ui/button';
import ModeToggle from '@/components/ui/mode-toggle';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import logo from '@/public/image.png';

function SaveStatus() {
  const { saveState, signedIn, hasContent } = useCv();
  if (!hasContent) return null;
  let text = 'Saved on this device';
  let tone = 'text-muted-foreground';
  if (signedIn && saveState === 'saving') text = 'Saving…';
  else if (signedIn && saveState === 'saved') text = 'Saved to your account';
  else if (saveState === 'error') { text = signedIn ? 'Could not sync, kept on this device' : 'Could not save on this device'; tone = 'text-destructive'; }
  return (
    <span className={`hidden items-center gap-1.5 text-[13px] md:inline-flex ${tone}`} role="status" aria-live="polite">
      {saveState === 'error' ? <CloudOff className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}
      {text}
    </span>
  );
}

export default function TopBar({ onExport, onPreview, onImport }: { onExport: () => void; onPreview: () => void; onImport: () => void }) {
  const { data: session } = useSession();
  const { undo, redo, canUndo, canRedo, hasContent } = useCv();
  const user = session?.user;

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-surface px-3 sm:px-5">
      <Link href="/" className="flex items-center gap-2.5 rounded-md" aria-label="PRIME CV home">
        <Image src={logo} alt="" width={28} height={28} className="rounded-full" />
        <span className="hidden font-display text-[17px] font-semibold tracking-tight sm:inline">PRIME CV</span>
      </Link>

      <div className="mx-1 hidden h-5 w-px bg-border sm:block" />
      <SaveStatus />

      <div className="ml-auto flex items-center gap-1.5">
        <div className="hidden items-center sm:flex">
          <Button variant="ghost" size="icon-sm" onClick={undo} disabled={!canUndo} aria-label="Undo (Ctrl+Z)"><Undo2 /></Button>
          <Button variant="ghost" size="icon-sm" onClick={redo} disabled={!canRedo} aria-label="Redo (Ctrl+Shift+Z)"><Redo2 /></Button>
        </div>
        <Button variant="ghost" size="sm" onClick={onImport} aria-label="Import a CV" className="hidden sm:inline-flex"><FileUp /> Import</Button>
        <Button variant="ghost" size="icon-sm" onClick={onImport} aria-label="Import a CV" className="sm:hidden"><FileUp /></Button>
        <ModeToggle />

        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-border bg-muted text-sm font-semibold" aria-label="Account menu">
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.image} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  (user.name?.[0] ?? user.email?.[0] ?? '?').toUpperCase()
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="font-normal">
                <span className="block truncate text-sm font-medium">{user.name}</span>
                <span className="block truncate text-xs text-muted-foreground">{user.email}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link href="/settings"><Settings className="mr-2 h-4 w-4" /> Account settings</Link></DropdownMenuItem>
              <DropdownMenuItem onClick={() => signOut({ callbackUrl: '/' })}><LogOut className="mr-2 h-4 w-4" /> Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/signin?callbackUrl=/dashboard"><LogIn /> Sign in to sync</Link>
          </Button>
        )}

        <Button variant="secondary" size="icon" className="xl:hidden" onClick={onPreview} aria-label="Preview CV"><Eye /></Button>
        <Button onClick={onExport} disabled={!hasContent}><Download /> <span className="hidden xs:inline">Download</span></Button>
      </div>
    </header>
  );
}
