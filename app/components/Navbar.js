'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MenuIcon, XIcon, PhoneIcon } from '@heroicons/react/outline';
import { site, navLinks } from '../lib/site';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => setIsOpen(false), [pathname]);

  const isActive = (href) => pathname?.toLowerCase().startsWith(href.toLowerCase());

  return (
    <header
      className={`dark fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? 'border-b border-white/10 bg-ink/85 backdrop-blur-xl'
          : 'bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      <nav className="container-x flex h-20 items-center justify-between" aria-label="Main">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.jpg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-lg ring-1 ring-brand/40 transition group-hover:ring-brand"
          />
          <span className="font-display text-lg font-semibold uppercase leading-none tracking-wide text-white sm:text-xl">
            Arizona <span className="text-brand">Sign</span> Company
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive(l.href) ? 'text-brand' : 'text-zinc-200 hover:text-white'
              }`}
            >
              {l.label}
              {isActive(l.href) && (
                <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded bg-brand shadow-[0_0_12px_rgba(255,182,18,.8)]" />
              )}
            </Link>
          ))}
          <a href={site.phone.href} className="btn-primary ml-4 !py-2.5">
            <PhoneIcon className="h-4 w-4" aria-hidden="true" />
            {site.phone.display}
          </a>
        </div>

        <button
          onClick={() => setIsOpen((v) => !v)}
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:hidden"
          aria-controls="mobile-menu"
          aria-expanded={isOpen}
        >
          <span className="sr-only">{isOpen ? 'Close main menu' : 'Open main menu'}</span>
          {isOpen ? <XIcon className="h-7 w-7" aria-hidden="true" /> : <MenuIcon className="h-7 w-7" aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${isOpen ? 'max-h-96' : 'max-h-0'}`}
      >
        <div className="container-x space-y-1 pb-6">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`block rounded-xl px-4 py-3 font-display text-xl uppercase tracking-wide ${
                isActive(l.href) ? 'bg-brand/10 text-brand' : 'text-white hover:bg-white/5'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a href={site.phone.href} className="btn-primary mt-3 w-full">
            <PhoneIcon className="h-4 w-4" aria-hidden="true" />
            Call {site.phone.display}
          </a>
        </div>
      </div>
    </header>
  );
}
