'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, Radio, X } from 'lucide-react';

const LEFT_NAV = [
  { label: 'ABOUT', href: '/#overview' },
  { label: 'SQUAD', href: '/#flagship' },
  { label: 'REPOS', href: '/#explorer' },
];

const RIGHT_NAV = [
  { label: 'HISTORY', href: '/#experience' },
  { label: 'RÉSUMÉ', href: '/#resume' },
  { label: 'CONTACT', href: '/#contact' },
];

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/bikeeprajapati' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bikee-prajapati9898/' },
  { label: 'Hugging Face', href: 'https://huggingface.co/Vickypy' },
  { label: 'Email', href: 'mailto:workwithbikee@gmail.com' },
];

export function SignalBrandMark() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-7 w-7 items-center justify-center rounded-sm border-2 border-[#0A0B0F] bg-[#F5C542] text-[#0A0B0F] shadow-[2px_2px_0_#FF3B30]"
    >
      <Radio className="h-4 w-4" />
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [socialsOpen, setSocialsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open && !socialsOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setSocialsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, socialsOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#F5C542]/20 bg-[#0A0B0F]/90 backdrop-blur-md'
          : 'bg-gradient-to-b from-black/75 via-black/30 to-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
      >
        {/* Left nav links */}
        <ul className="hidden items-center gap-8 md:flex">
          {LEFT_NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-mono-hud text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C542] transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Center studio stamp (mobile brand on small screens) */}
        <Link
          href="/#overview"
          className="font-mono-hud text-xs font-semibold uppercase tracking-[0.22em] text-[#F5C542] transition hover:text-white"
        >
          SINCE 2024
        </Link>

        {/* Right nav links + AdHoc-style split SOCIALS button */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8">
            {RIGHT_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-mono-hud text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C542] transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="relative">
            <button
              type="button"
              onClick={() => setSocialsOpen((prev) => !prev)}
              aria-expanded={socialsOpen}
              className="inline-flex items-center overflow-hidden rounded-md border-2 border-[#F5C542] bg-black/40 font-mono-hud text-xs font-bold uppercase tracking-wider text-[#F5C542] transition hover:bg-[#F5C542] hover:text-[#0A0B0F]"
            >
              <span className="px-3 py-1.5">SOCIALS</span>
              <span className="border-l-2 border-[#F5C542] px-2 py-1.5">
                <ChevronDown className="h-3.5 w-3.5" />
              </span>
            </button>

            {socialsOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-lg border-2 border-[#F5C542] bg-[#0D0F16]/95 p-1.5 shadow-[6px_6px_0_#000] backdrop-blur-md">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    onClick={() => setSocialsOpen(false)}
                    className="block rounded px-3 py-2 font-mono-hud text-xs font-bold text-[#F6F4EE] transition hover:bg-[#F5C542] hover:text-[#0A0B0F]"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border-2 border-[#F5C542] bg-black/60 p-2 text-[#F5C542] transition hover:bg-[#F5C542] hover:text-[#0A0B0F] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-label="Mobile navigation"
          className="border-t border-[#F5C542]/30 bg-[#0A0B0F]/98 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {[...LEFT_NAV, ...RIGHT_NAV].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 font-mono-hud text-xs font-bold uppercase tracking-wider text-[#F5C542] transition hover:bg-[#F5C542] hover:text-[#0A0B0F]"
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
