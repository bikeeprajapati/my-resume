'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, Radio, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dispatch', href: '/#overview' },
  { label: 'Squad', href: '/#flagship' },
  { label: 'Repos', href: '/#explorer' },
  { label: 'History', href: '/#experience' },
  { label: 'Résumé', href: '/#resume' },
  { label: 'Contact', href: '/#contact' },
];

export function SignalBrandMark() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-7 w-7 items-center justify-center rounded-sm border-2 border-[#0A0B0F] bg-[#FFB800] text-[#0A0B0F] shadow-[2px_2px_0_#FF3B30]"
    >
      <Radio className="h-4 w-4" />
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-white/15 bg-[#0A0B0F]/92 backdrop-blur-md">
      <div aria-hidden="true" className="hazard-stripe h-1 w-full opacity-90" />
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <Link
          href="/#overview"
          className="inline-flex items-center gap-3 text-white"
        >
          <SignalBrandMark />
          <span className="font-display text-xl uppercase tracking-wider">
            BIKEE<span className="text-[#FFB800]">.DISPATCH</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-mono-hud text-xs font-bold uppercase tracking-widest text-[#9AA3B5] transition-colors hover:text-[#FFB800]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 rounded-sm border border-[#FF3B30] bg-[#FF3B30]/15 px-2.5 py-1 font-mono-hud text-[10px] font-bold uppercase tracking-widest text-[#FF6B63] lg:inline-flex">
          <span className="h-2 w-2 rounded-full bg-[#FF3B30] animate-pulse" />
          ON AIR // KTM
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border-2 border-white/25 bg-[#13161E] p-2 text-[#FFB800] transition hover:border-[#FFB800] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-label="Mobile navigation"
          className="border-t border-white/15 bg-[#0F1219] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 font-mono-hud text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#FFB800] hover:text-[#0A0B0F]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
