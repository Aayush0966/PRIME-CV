'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import type { CvData } from '@/types/CvData';
import { emptyCv, parseCv } from '@/lib/cv/schema';
import { loadCv, saveCv, loadTemplateId, saveTemplateId, clearLocal } from '@/lib/cv/storage';
import { TEMPLATES, templatesForCategory } from '@/lib/cv/templates';

export type SaveState = 'idle' | 'saving' | 'saved' | 'local' | 'error';

interface CvContextValue {
  cv: CvData;
  /** False until localStorage has been read; avoids hydration mismatches. */
  hydrated: boolean;
  /** True once the user has edited or picked a starter, i.e. there is something worth keeping. */
  hasContent: boolean;
  /** Merge top-level keys into the CV (or compute from the previous value). */
  update: (patch: Partial<CvData> | ((prev: CvData) => Partial<CvData>)) => void;
  /** Replace the whole CV (starter, import, restore). Always undoable. */
  replace: (next: CvData) => void;
  reset: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  templateId: number;
  setTemplateId: (id: number) => void;
  saveState: SaveState;
  signedIn: boolean;
}

const CvContext = createContext<CvContextValue | undefined>(undefined);

const HISTORY_LIMIT = 80;
/** Edits closer together than this share one undo step. */
const COALESCE_MS = 900;
const LOCAL_SAVE_MS = 350;
const CLOUD_SAVE_MS = 2500;

export function CvProvider({ children }: { children: ReactNode }) {
  const { status } = useSession();
  const signedIn = status === 'authenticated';

  const [cv, setCv] = useState<CvData>(() => emptyCv());
  const [templateId, setTemplateIdState] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [historyTick, bump] = useState(0);

  const past = useRef<CvData[]>([]);
  const future = useRef<CvData[]>([]);
  const lastPushAt = useRef(0);
  const cvRef = useRef(cv);
  cvRef.current = cv;
  const syncedForSession = useRef(false);

  // Read local state once on the client.
  useEffect(() => {
    const stored = loadCv();
    if (stored) setCv(stored);
    setTemplateIdState(loadTemplateId());
    setHydrated(true);
  }, []);

  const pushHistory = useCallback((prev: CvData, force = false) => {
    const now = Date.now();
    if (force || now - lastPushAt.current > COALESCE_MS) {
      past.current.push(prev);
      if (past.current.length > HISTORY_LIMIT) past.current.shift();
    }
    lastPushAt.current = now;
    future.current = [];
    bump((n) => n + 1);
  }, []);

  const update = useCallback<CvContextValue['update']>(
    (patch) => {
      const prev = cvRef.current;
      const resolved = typeof patch === 'function' ? patch(prev) : patch;
      const next: CvData = {
        ...prev,
        ...resolved,
        meta: { ...prev.meta, ...(resolved.meta ?? {}), updatedAt: new Date().toISOString() },
      };
      pushHistory(prev);
      cvRef.current = next;
      setCv(next);
    },
    [pushHistory],
  );

  const replace = useCallback(
    (next: CvData) => {
      const prev = cvRef.current;
      const stamped: CvData = { ...next, meta: { ...next.meta, updatedAt: new Date().toISOString() } };
      pushHistory(prev, true);
      cvRef.current = stamped;
      setCv(stamped);
    },
    [pushHistory],
  );

  const reset = useCallback(() => {
    pushHistory(cvRef.current, true);
    clearLocal();
    const blank = emptyCv();
    cvRef.current = blank;
    setCv(blank);
    setTemplateIdState(0);
  }, [pushHistory]);

  const undo = useCallback(() => {
    const prev = past.current.pop();
    if (!prev) return;
    future.current.push(cvRef.current);
    lastPushAt.current = 0;
    cvRef.current = prev;
    setCv(prev);
    bump((n) => n + 1);
  }, []);

  const redo = useCallback(() => {
    const next = future.current.pop();
    if (!next) return;
    past.current.push(cvRef.current);
    lastPushAt.current = 0;
    cvRef.current = next;
    setCv(next);
    bump((n) => n + 1);
  }, []);

  const setTemplateId = useCallback((id: number) => {
    setTemplateIdState(id);
    saveTemplateId(id);
  }, []);

  // Pick a sensible template once content exists but nothing is chosen yet.
  useEffect(() => {
    if (!hydrated || templateId) return;
    if (!cv.meta?.updatedAt) return;
    const best = templatesForCategory(cv.meta?.category)[0] ?? TEMPLATES[0];
    setTemplateId(best.id);
  }, [hydrated, templateId, cv.meta?.updatedAt, cv.meta?.category, setTemplateId]);

  // Local autosave.
  useEffect(() => {
    if (!hydrated || !cv.meta?.updatedAt) return;
    const t = setTimeout(() => {
      const ok = saveCv(cv);
      setSaveState((s) => (s === 'saving' || s === 'saved' ? s : ok ? 'local' : 'error'));
    }, LOCAL_SAVE_MS);
    return () => clearTimeout(t);
  }, [cv, hydrated]);

  // On sign-in: reconcile with the cloud copy. Newest edit wins, and the local
  // version stays one Undo away, so signing in can never silently destroy work.
  useEffect(() => {
    if (!hydrated || !signedIn || syncedForSession.current) return;
    syncedForSession.current = true;
    (async () => {
      try {
        const res = await fetch('/api/cvData');
        if (res.status === 404) {
          if (cvRef.current.meta?.updatedAt) await pushToCloud(cvRef.current);
          setSaveState('saved');
          return;
        }
        if (!res.ok) return;
        const json = await res.json();
        const parsed = parseCv(json?.cvData?.data);
        if (!parsed.ok) return;
        const cloud = parsed.data;
        const local = cvRef.current;
        const cloudAt = Date.parse(cloud.meta?.updatedAt ?? json?.cvData?.updatedAt ?? '') || 0;
        const localAt = Date.parse(local.meta?.updatedAt ?? '') || 0;
        if (cloudAt > localAt) {
          pushHistory(local, true);
          cvRef.current = cloud;
          setCv(cloud);
          saveCv(cloud);
          if (localAt) {
            toast.message('Loaded your saved CV from your account', {
              description: 'Your previous edits on this device are one Undo away.',
              action: { label: 'Undo', onClick: () => undo() },
            });
          }
        } else if (localAt > cloudAt) {
          await pushToCloud(local);
        }
        setSaveState('saved');
      } catch {
        /* offline: stay local */
      }
    })();
  }, [hydrated, signedIn, pushHistory, undo]);

  useEffect(() => {
    if (!signedIn) syncedForSession.current = false;
  }, [signedIn]);

  // Cloud autosave when signed in.
  useEffect(() => {
    if (!hydrated || !signedIn || !cv.meta?.updatedAt || !syncedForSession.current) return;
    setSaveState('saving');
    const t = setTimeout(async () => {
      try {
        await pushToCloud(cv);
        setSaveState('saved');
      } catch {
        setSaveState('error');
      }
    }, CLOUD_SAVE_MS);
    return () => clearTimeout(t);
  }, [cv, hydrated, signedIn]);

  // Undo / redo shortcuts, except while typing inside inputs (native undo wins there).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'z') return;
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
      e.preventDefault();
      if (e.shiftKey) redo();
      else undo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo, redo]);

  const value = useMemo<CvContextValue>(
    () => ({
      cv,
      hydrated,
      hasContent: Boolean(cv.meta?.updatedAt),
      update,
      replace,
      reset,
      undo,
      redo,
      canUndo: past.current.length > 0,
      canRedo: future.current.length > 0,
      templateId,
      setTemplateId,
      saveState,
      signedIn,
    }),
    // past/future are refs; historyTick re-derives canUndo/canRedo when they change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cv, hydrated, update, replace, reset, undo, redo, templateId, setTemplateId, saveState, signedIn, historyTick],
  );

  return <CvContext.Provider value={value}>{children}</CvContext.Provider>;
}

async function pushToCloud(cv: CvData) {
  const res = await fetch('/api/cvData', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cvData: cv }),
  });
  if (!res.ok) throw new Error('cloud save failed');
}

export function useCv() {
  const ctx = useContext(CvContext);
  if (!ctx) throw new Error('useCv must be used within a CvProvider');
  return ctx;
}
