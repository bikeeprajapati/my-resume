'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Overview', href: '/#overview' },
  { label: 'AI Systems', href: '/#flagship' },
  { label: 'Repos', href: '/#explorer' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Résumé', href: '/#resume' },
  { label: 'Contact', href: '/#contact' },
];

export function SignalBrandMark() {
  const barColors = [
    'bg-emerald-400',
    'bg-emerald-300',
    'bg-teal-400',
    'bg-cyan-400',
    'bg-blue-400',
    'bg-violet-400',
  ];
  const barHeights = ['h-3', 'h-5', 'h-4', 'h-6', 'h-4', 'h-5'];

  return (
    <span className="inline-flex items-end gap-[2.5px]" aria-hidden="true">
      {barColors.map((color, idx) => (
        <span
          key={idx}
          className={`w-[3px] rounded-full ${color} ${barHeights[idx]}`}
        />
      ))}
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
    <header className="sticky top-0 z-50 border-b border-emerald-500/15 bg-[#060D0B]/85 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6"
      >
        <Link
          href="/#overview"
          className="group inline-flex items-center gap-3 text-base font-semibold tracking-tight text-[#E6F4F1]"
        >
          <SignalBrandMark />
          <span className="font-mono-hud text-sm">
            bikee<span className="text-emerald-400">.ai</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-mono-hud text-xs uppercase tracking-wider text-[#8EA9A2] transition-colors hover:text-emerald-300"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-emerald-500/25 bg-[#0B1714] p-2 text-emerald-300 transition hover:border-cyan-400/50 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-label="Mobile navigation"
          className="border-t border-emerald-500/15 bg-[#07110E]/95 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg border border-transparent px-3 py-2.5 font-mono-hud text-xs uppercase tracking-wider text-[#C6DFD9] transition hover:border-emerald-500/25 hover:bg-[#0E1E1A] hover:text-emerald-300"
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
