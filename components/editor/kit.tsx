'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { toast } from 'sonner';
import { ArrowDown, ArrowUp, ChevronDown, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/utils';
import { aiAvailable } from '@/lib/cv/ai-client';
import { useCv } from '@/context/CvContext';

/* ---------------------------------------------------------------- headers */

export function StepHeader({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div className="max-w-xl">
        <h1 className="font-display text-[28px] font-semibold leading-tight tracking-tight">{title}</h1>
        <p className="mt-1 text-[15px] text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}

export function Group({ title, description, children, className }: { title?: string; description?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn('rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-6', className)}>
      {(title || description) && (
        <header className="mb-4">
          {title && <h2 className="text-[15px] font-semibold">{title}</h2>}
          {description && <p className="mt-0.5 text-[13px] text-muted-foreground">{description}</p>}
        </header>
      )}
      {children}
    </section>
  );
}

/* --------------------------------------------------------------------- AI */

/** Renders nothing unless the server has an AI provider configured. */
export function AiButton({ label, onClick, busy }: { label: string; onClick: () => void; busy: boolean }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    aiAvailable().then(setEnabled);
  }, []);
  if (!enabled) return null;
  return (
    <Button type="button" variant="soft" size="sm" onClick={onClick} loading={busy} className="h-7 px-2.5 text-xs">
      {!busy && <Sparkles className="!size-3.5" />}
      {label}
    </Button>
  );
}

export const aiError = (e: unknown) => toast.error(e instanceof Error ? e.message : 'AI request failed');

/* -------------------------------------------------------------- tag input */

interface TagInputProps {
  id: string;
  values: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
  max?: number;
}

/** Type and press Enter or comma. Pasting "a, b, c" adds three tags. */
export function TagInput({ id, values, onChange, placeholder, suggestions = [], max = 40 }: TagInputProps) {
  const [draft, setDraft] = useState('');
  const ref = useRef<HTMLInputElement>(null);
  const lower = new Set(values.map((v) => v.toLowerCase()));

  const add = (raw: string) => {
    const parts = raw.split(/[,\n;]/).map((s) => s.trim()).filter(Boolean);
    const next = [...values];
    for (const p of parts) if (!next.some((v) => v.toLowerCase() === p.toLowerCase()) && next.length < max) next.push(p);
    if (next.length !== values.length) onChange(next);
    setDraft('');
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      if (draft.trim()) add(draft);
    } else if (e.key === 'Backspace' && !draft && values.length) {
      onChange(values.slice(0, -1));
    }
  };

  const open = suggestions.filter((s) => !lower.has(s.toLowerCase())).slice(0, 14);

  return (
    <div>
      <div
        className="flex min-h-10 flex-wrap items-center gap-1.5 rounded-lg border border-input bg-surface px-2 py-1.5 shadow-sm transition-[border-color,box-shadow] focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30 hover:border-foreground/30"
        onClick={() => ref.current?.focus()}
      >
        {values.map((v) => (
          <span key={v} className="inline-flex items-center gap-1 rounded-md bg-muted py-1 pl-2 pr-1 text-[13px] text-foreground">
            {v}
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onChange(values.filter((x) => x !== v)); }}
              className="rounded p-0.5 text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
              aria-label={`Remove ${v}`}
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          id={id}
          ref={ref}
          value={draft}
          onChange={(e) => (e.target.value.includes(',') ? add(e.target.value) : setDraft(e.target.value))}
          onKeyDown={onKey}
          onBlur={() => draft.trim() && add(draft)}
          onPaste={(e) => {
            const t = e.clipboardData.getData('text');
            if (/[,\n;]/.test(t)) { e.preventDefault(); add(t); }
          }}
          placeholder={values.length ? '' : placeholder}
          className="min-w-[8rem] flex-1 bg-transparent px-1 py-1 text-[15px] outline-none placeholder:text-muted-foreground/80"
        />
      </div>
      {open.length > 0 && (
        <div className="mt-2.5">
          <p className="mb-1.5 text-xs text-muted-foreground">Suggested for your role</p>
          <div className="flex flex-wrap gap-1.5">
            {open.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => add(s)}
                className="inline-flex items-center gap-1 rounded-md border border-dashed border-input px-2 py-1 text-[13px] text-muted-foreground transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground"
              >
                <Plus className="h-3 w-3" />
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------- entry list */

interface EntryListProps<T> {
  items: T[];
  onChange: (next: T[]) => void;
  blank: () => T;
  title: (item: T) => string;
  subtitle?: (item: T) => string;
  noun: string;
  empty: string;
  form: (item: T, set: (patch: Partial<T>) => void, index: number) => ReactNode;
  /** Open the first entry automatically when the list was empty. */
  max?: number;
}

/**
 * Edit entries in place. No separate "add" form: adding creates a blank row and
 * opens it, and the live preview updates as you type. Entries can be reordered
 * and removed (removal is undoable from the toast or with Ctrl/Cmd+Z).
 */
export function EntryList<T>({ items, onChange, blank, title, subtitle, noun, empty, form, max = 30 }: EntryListProps<T>) {
  const [open, setOpen] = useState<number | null>(items.length === 1 ? 0 : null);
  const wrap = useRef<HTMLDivElement>(null);
  const { undo } = useCv();
  const baseId = useId();

  const set = (i: number, patch: Partial<T>) => onChange(items.map((it, j) => (j === i ? { ...it, ...patch } : it)));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
    setOpen((o) => (o === i ? j : o === j ? i : o));
  };
  const remove = (i: number) => {
    onChange(items.filter((_, j) => j !== i));
    setOpen(null);
    toast(`${noun} removed`, { action: { label: 'Undo', onClick: undo } });
  };
  const add = () => {
    onChange([...items, blank()]);
    setOpen(items.length);
    // Focus the first field of the new entry once it has rendered.
    setTimeout(() => wrap.current?.querySelector<HTMLElement>(`[id="${baseId}-${items.length}"] input, [id="${baseId}-${items.length}"] textarea`)?.focus(), 50);
  };

  return (
    <div ref={wrap} className="space-y-3">
      {items.length === 0 && (
        <div className="rounded-xl border border-dashed border-input px-5 py-8 text-center">
          <p className="mx-auto max-w-sm text-[14px] text-muted-foreground">{empty}</p>
        </div>
      )}

      {items.map((item, i) => {
        const isOpen = open === i;
        const t = title(item).trim();
        const s = subtitle?.(item).trim();
        return (
          <div key={i} className={cn('overflow-hidden rounded-xl border bg-surface shadow-sm transition-colors', isOpen ? 'border-foreground/25' : 'border-border')}>
            <div className="flex items-center gap-1 pr-2">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`${baseId}-${i}`}
                className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3.5 text-left"
              >
                <ChevronDown className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200', isOpen && 'rotate-180')} />
                <span className="min-w-0">
                  <span className={cn('block truncate text-[15px] font-medium', !t && 'text-muted-foreground')}>{t || `New ${noun.toLowerCase()}`}</span>
                  {s && <span className="block truncate text-[13px] text-muted-foreground">{s}</span>}
                </span>
              </button>
              <div className="flex shrink-0 items-center">
                <Button type="button" variant="ghost" size="icon-sm" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${noun.toLowerCase()} up`}><ArrowUp /></Button>
                <Button type="button" variant="ghost" size="icon-sm" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={`Move ${noun.toLowerCase()} down`}><ArrowDown /></Button>
                <Button type="button" variant="ghost" size="icon-sm" onClick={() => remove(i)} aria-label={`Remove ${noun.toLowerCase()}`} className="text-muted-foreground hover:text-destructive"><Trash2 /></Button>
              </div>
            </div>
            {isOpen && (
              <div id={`${baseId}-${i}`} className="animate-fade-up border-t border-border px-4 pb-5 pt-4 sm:px-5">
                {form(item, (patch) => set(i, patch), i)}
              </div>
            )}
          </div>
        );
      })}

      {items.length < max && (
        <Button type="button" variant="secondary" onClick={add} className="w-full border-dashed">
          <Plus /> Add {noun.toLowerCase()}
        </Button>
      )}
    </div>
  );
}
