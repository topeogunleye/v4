'use client';

import { useEffect, useState } from 'react';
import { site } from '@/lib/site';
import { Icon } from './Icons';

export function Sidebar({ hiddenIds = [] }: { hiddenIds?: string[] }) {
  const [active, setActive] = useState<string>(site.nav[0].id);
  const items = site.nav.filter((n) => !hiddenIds.includes(n.id));

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = items[0].id;
      for (const n of items) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= line) current = n.id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = items[items.length - 1].id;
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          <a href="/">{site.name}</a>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">{site.title}</h2>
        <p className="mt-4 max-w-xs leading-normal">{site.tagline}</p>

        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-16 w-max">
            {items.map((n) => {
              const on = active === n.id;
              return (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="group flex items-center py-3" aria-current={on ? 'true' : undefined}>
                    <span
                      className={`mr-4 h-px transition-all group-hover:w-16 group-hover:bg-slate-200 ${
                        on ? 'w-16 bg-slate-200' : 'w-8 bg-slate-600'
                      }`}
                    />
                    <span
                      className={`text-xs font-bold uppercase tracking-widest group-hover:text-slate-200 ${
                        on ? 'text-slate-200' : 'text-slate-500'
                      }`}
                    >
                      {n.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-navy-900 transition hover:brightness-110"
          >
            Email me
          </a>
          {site.bookingUrl && (
            <a
              href={site.bookingUrl}
              className="rounded-md border border-accent px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent-dim"
            >
              Book a call
            </a>
          )}
          <a
            href={site.resume}
            className="rounded-md border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-300"
          >
            Résumé
          </a>
        </div>
      </div>

      <ul className="ml-1 mt-8 flex items-center gap-5 lg:mt-0" aria-label="Social media">
        {site.socials.map((s) => (
          <li key={s.name}>
            <a
              href={s.url}
              target={s.url.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer noopener"
              aria-label={`${s.name} (opens in a new tab)`}
              title={s.name}
              className="block text-slate-500 transition hover:text-slate-200"
            >
              <Icon name={s.icon} className="h-6 w-6" />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
