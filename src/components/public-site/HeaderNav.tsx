'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { contactReady, displayPhone, phoneHref, whatsappHref, whatsappReady } from './site-data';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Repairs' },
  { href: '/rentals', label: 'Rentals' },
  { href: '/refurbished', label: 'Buy & Sell' },
  { href: '/contact', label: 'Contact' },
] as const;

export function BrandMark() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="fs-mark-svg"
    >
      <rect width="40" height="40" rx="11" fill="#2563EB" />
      <path d="M10.5 11H24V15H14.8V18.3H21.8V22.2H14.8V29H10.5V11Z" fill="#FFFFFF" />
      <circle cx="27.5" cy="25.8" r="3.6" fill="#F97316" />
    </svg>
  );
}

export function HeaderNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className={`fs-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="fs-wrap fs-nav">
        <Link href="/" className="fs-logo" aria-label="FixandSell home">
          <BrandMark />
          <span className="fs-wordmark">
            <strong>
              Fix<em>and</em>Sell
            </strong>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="fs-desktop-nav">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={`fs-nav-link ${isActive(l.href) ? 'is-active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="fs-nav-actions">
          {contactReady && (
            <a className="fs-nav-phone fs-mono" href={phoneHref}>
              <Phone size={14} aria-hidden="true" />
              <span>{displayPhone}</span>
            </a>
          )}
          <Link href="/#book" className="fs-btn fs-nav-cta">
            Book Repair
          </Link>
        </div>

        <button
          type="button"
          className="fs-menu-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="fs-drawer">
          <nav aria-label="Mobile navigation" className="fs-wrap">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={isActive(l.href) ? 'is-active' : ''}
              >
                {l.label}
              </Link>
            ))}

            {contactReady && (
              <div className="fs-drawer-btns">
                <a href={phoneHref} className="fs-drawer-outline">
                  <Phone size={15} /> Call Us
                </a>
                {whatsappReady && (
                  <a
                    href={whatsappHref('Hello FixandSell, I need appliance repair.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fs-drawer-soft"
                  >
                    <MessageCircle size={15} /> WhatsApp
                  </a>
                )}
              </div>
            )}

            <Link href="/#book" className="fs-btn fs-btn-accent fs-drawer-book">
              Book a Repair <ArrowRight size={15} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
