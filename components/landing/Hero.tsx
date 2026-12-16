'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Check, Asterisk } from 'lucide-react';
import { examples, scenes, frame } from './story';
import { artwork } from './stationery';
import type { createStudio } from './studio';
import css from './Showcase.module.css';

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const studio = useRef<ReturnType<typeof createStudio>>(undefined);
  const [choice, setChoice] = useState(0);
  const [name, setName] = useState('Maya Rai');
  const example = examples[choice];
  const art = useMemo(() => artwork(example.preset, name.trim()), [example, name]);
  const latest = useRef(art);
  useEffect(() => {
    latest.current = art;
    void studio.current?.print(art);
  }, [art]);

  useEffect(() => {
    const section = root.current!,
      stage = host.current!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => {};
    function setup() {
      cleanup();
      cleanup = () => {};
      if (motion.matches) return;
      let cancelled = false;
      let destroy = () => {};
      cleanup = () => {
        cancelled = true;
        destroy();
      };
      void Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('./studio')])
        .then(([{ gsap }, { ScrollTrigger }, { createStudio }]) => {
          if (cancelled) return;
          const view = createStudio(stage, (visible) => {
            if (stage.hasAttribute('data-ready') !== visible)
              stage.toggleAttribute('data-ready', visible);
          });
          if (!view) return;
          studio.current = view;
          gsap.registerPlugin(ScrollTrigger);
          const chapters = Array.from(section.querySelectorAll<HTMLElement>('article'));
          const update = (p: number) => {
            view.seek(p);
            section.style.setProperty('--cool', String(frame(p).light));
            const position = p * (scenes.length - 1);
            chapters.forEach((chapter, i) => {
              const offset = Math.min(1, Math.max(-1, position - i));
              chapter.style.setProperty('--shift', offset * 24 + 'px');
            });
          };
          const trigger = ScrollTrigger.create({
            trigger: section,
            start: 'top 64px',
            end: () => '+=' + (chapters.at(-1)!.offsetTop - chapters[0].offsetTop),
            onUpdate: (self) => update(self.progress),
            onRefresh: (self) => update(self.progress),
          });
          update(trigger.progress);
          void view.print(latest.current);
          destroy = () => {
            trigger.kill();
            view.dispose();
            studio.current = undefined;
            stage.removeAttribute('data-ready');
            section.style.removeProperty('--cool');
            chapters.forEach((c) => c.style.removeProperty('--shift'));
          };
        })
        .catch(() => {
          if (cancelled) return;
          studio.current?.dispose();
          studio.current = undefined;
          stage.removeAttribute('data-ready');
        });
    }
    setup();
    motion.addEventListener('change', setup);
    return () => {
      motion.removeEventListener('change', setup);
      cleanup();
    };
  }, []);

  const start = '/dashboard?role=' + example.role + '&template=' + example.template;
  return (
    <div className={css.story} ref={root}>
      <div className={css.stage} aria-hidden="true">
        <div className={css.host} ref={host}>
          <div className={css.staticPaper}>
            {art.slice(0, 3).map((url, i) => (
              <div key={i} style={{ backgroundImage: 'url("' + url + '")' }} />
            ))}
          </div>
        </div>
      </div>
      <div className={css.copy}>
        {scenes.map(({ title, accent, label, body }, i) => {
          const Heading = i === 0 ? 'h1' : 'h2';
          return (
            <article key={label} id={'chapter-' + i}>
              <div>
                <span className={css.kicker}>
                  {i === 0 ? <Asterisk size={25} strokeWidth={3} /> : '0' + (i + 1) + ' / 06 · '}
                  {label}
                </span>
                <Heading>
                  {title}
                  <br />
                  <em>{accent}</em>
                </Heading>
                <p>{body}</p>
                <div className={css.actions}>
                  {i === 0 && (
                    <>
                      <Link className={css.primary} href="/dashboard">
                        Build my CV <ArrowRight size={19} />
                      </Link>
                      <a href="#templates">View templates</a>
                    </>
                  )}
                  {i === 1 && (
                    <>
                      <div role="group" aria-label="Sample roles" className={css.options}>
                        {examples.map((item, j) => (
                          <button
                            key={item.role}
                            type="button"
                            aria-pressed={choice === j}
                            onClick={() => setChoice(j)}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                      <span className="sr-only" aria-live="polite">
                        {example.preset.jobTitle} · {example.preset.skills.slice(0, 4).join(', ')}
                      </span>
                      <Link href={start}>
                        Start as {example.preset.jobTitle} <ArrowRight size={16} />
                      </Link>
                    </>
                  )}
                  {i === 2 && (
                    <a href="#roles">
                      Browse all roles <ArrowDown size={16} />
                    </a>
                  )}
                  {i === 3 && (
                    <label>
                      Sample name
                      <input
                        value={name}
                        maxLength={24}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="off"
                      />
                    </label>
                  )}
                  {i === 4 && (
                    <a href="#templates">
                      Compare templates <ArrowDown size={16} />
                    </a>
                  )}
                  {i === 5 && (
                    <Link className={css.primary} href={start}>
                      Build my CV <ArrowRight size={19} />
                    </Link>
                  )}
                </div>
                {i === 0 && (
                  <small>
                    <Check size={16} /> No sign-up required
                  </small>
                )}
              </div>
              {i === 0 && (
                <a href="#chapter-1" className={css.scroll}>
                  <ArrowDown size={17} /> Explore the builder
                </a>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
