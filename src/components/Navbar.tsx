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
    'bg-[#00FF9D]',
    'bg-emerald-300',
    'bg-teal-300',
    'bg-[#00F0FF]',
    'bg-sky-400',
    'bg-[#A855F7]',
  ];
  const barHeights = ['h-3', 'h-5', 'h-4', 'h-6', 'h-4', 'h-5'];

  return (
    <span className="inline-flex items-end gap-[2.5px]" aria-hidden="true">
      {barColors.map((color, idx) => (
        <span
          key={idx}
          className={`w-[3px] rounded-full ${color} ${barHeights[idx]} shadow-[0_0_8px_rgba(0,240,255,0.5)]`}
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
    <header className="sticky top-0 z-50 border-b border-[#00F0FF]/20 bg-[#03070A]/85 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6"
      >
        <Link
          href="/#overview"
          className="group inline-flex items-center gap-3 text-base font-semibold tracking-tight text-[#EAFCFF]"
        >
          <SignalBrandMark />
          <span className="font-mono-hud text-sm tracking-wider">
            BIKEE<span className="text-[#00F0FF]">.AI</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-mono-hud text-xs uppercase tracking-[0.14em] text-[#7EA8B6] transition-colors hover:text-[#00F0FF]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 rounded-full border border-[#00FF9D]/30 bg-[#00FF9D]/10 px-2.5 py-1 font-mono-hud text-[10px] uppercase tracking-widest text-[#00FF9D] lg:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00FF9D] animate-pulse" />
          CORE ONLINE
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#00F0FF]/35 bg-[#07141C] p-2 text-[#00F0FF] transition hover:border-[#00FF9D] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-label="Mobile navigation"
          className="border-t border-[#00F0FF]/20 bg-[#040C12]/95 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg border border-transparent px-3 py-2.5 font-mono-hud text-xs uppercase tracking-wider text-[#C6F0F8] transition hover:border-[#00F0FF]/30 hover:bg-[#081A24] hover:text-[#00FF9D]"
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
