'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Hit } from '@/lib/search';
import s from './Search.module.css';

type Text = { label: string; placeholder: string; empty: string; hint: string; close: string; explore: string };
export type Tile = Omit<Hit, 'k'>;

// each tile moves its own way, in turn round the grid
const MOTIONS = ['float', 'ring', 'orbit', 'shine'];

const norm = (t: string) => t.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

/** The site search: a full-screen dialog, opened by any [data-search-open] button, Ctrl K, or "/". Results on the
    left, a grid of moving tiles for every part of the site on the right; tiles the results point at stay lit.
    The index is built at build time (lib/search.ts); matching runs in the browser, no server. */
export function Search({ hits, tiles, icons, text }: { hits: Hit[]; tiles: Tile[]; icons: Record<string, ReactNode>; text: Text }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  // every word must appear; a title that starts with the query ranks first, then any title match
  const results = useMemo(() => {
    const q = norm(query.trim());
    // nothing typed: the pages and the modules, which lead the index
    if (!q) return hits.slice(0, 18);
    const words = q.split(/\s+/);
    return hits
      .map((h) => ({ h, t: norm(h.t), all: norm(`${h.t} ${h.s} ${h.k}`) }))
      .filter((x) => words.every((w) => x.all.includes(w)))
      .map((x) => ({ h: x.h, rank: x.t.startsWith(q) ? 0 : words.every((w) => x.t.includes(w)) ? 1 : 2 }))
      .sort((a, b) => a.rank - b.rank)
      .slice(0, 50)
      .map((x) => x.h);
  }, [hits, query]);

  useEffect(() => {
    const open = () => {
      dialog.current?.showModal();
      input.current?.select();
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest('[data-search-open]')) open();
    };
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as Element).closest('input, textarea, [contenteditable]');
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const typed = query.trim() !== '';
  const found = useMemo(() => new Set(results.map((h) => h.url)), [results]);
  const current = results[active]?.url;

  useEffect(() => {
    list.current?.querySelector('[data-active]')?.scrollIntoView({ block: 'nearest' });
  }, [active, results]);

  const go = (h: Hit) => {
    dialog.current?.close();
    window.location.href = h.url;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i + step + results.length) % Math.max(results.length, 1));
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      go(results[active]);
    }
  };

  return (
    <dialog
      ref={dialog}
      className={s.dialog}
      aria-label={text.label}
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
    >
      <div className={s.panel}>
        <div className={s.side}>
          <div className={s.field}>
            {icons.search}
            <input
              ref={input}
              type="search"
              value={query}
              placeholder={text.placeholder}
              aria-label={text.placeholder}
              aria-controls="search-results"
              aria-activedescendant={results[active] ? `hit-${active}` : undefined}
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
            />
            <button type="button" className={s.esc} onClick={() => dialog.current?.close()}>{text.close}</button>
          </div>

          {results.length ? (
            <ul ref={list} id="search-results" className={s.results} role="listbox">
              {results.map((h, i) => (
                <li key={`${h.k}${h.t}${h.s}`} id={`hit-${i}`} role="option" aria-selected={i === active} data-active={i === active || undefined}>
                  <a
                    href={h.url}
                    onClick={() => dialog.current?.close()}
                    onMouseMove={() => i !== active && setActive(i)}
                  >
                    <span className={s.icon} data-tone={h.tone}>{icons[h.icon]}</span>
                    <span className={s.text}>
                      <b>{h.t}</b>
                      <small>{h.s}</small>
                    </span>
                    <em>{h.k}</em>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className={s.empty}>{text.empty}</p>
          )}

          <p className={s.hint}>{text.hint}</p>
        </div>

        <section className={s.explore} aria-label={text.explore}>
          <p className={s.exploreLabel}>{text.explore}</p>
          <ul className={s.tiles}>
            {tiles.map((x, i) => (
              <li key={x.url} data-motion={MOTIONS[i % MOTIONS.length]} data-dim={(typed && !found.has(x.url)) || undefined} data-active={x.url === current || undefined} style={{ '--i': i } as CSSProperties}>
                <a href={x.url} data-tone={x.tone} onClick={() => dialog.current?.close()}>
                  <span className={s.tileArt} aria-hidden="true">
                    <span className={s.tileIcon}>{icons[x.icon]}</span>
                    <i />
                  </span>
                  <b>{x.t}</b>
                  <small>{x.s}</small>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </dialog>
  );
}
