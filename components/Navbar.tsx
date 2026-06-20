'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/#services', label: 'Services' },
    { href: '/#products', label: 'Products' },
    { href: '/#factories', label: 'Factories' },
    { href: '/#sustainability', label: 'Sustainability' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-lg' : ''
      }`} style={{ background: 'rgba(13,27,46,0.97)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(201,168,76,0.2)' }}>
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 no-underline">
            <Image
              src="https://res.cloudinary.com/dvoetgggv/image/upload/v1781378037/Logo-FB_Profile.jpg_ctym4m.jpg"
              alt="BD Sourcing Logo"
              width={38} height={38}
              className="rounded-lg object-cover"
              unoptimized
            />
            <div>
              <span className="block text-white font-semibold text-sm leading-tight">BD Sourcing</span>
              <span className="block text-xs font-normal" style={{ color: '#c9a84c' }}>Garments Buying House</span>
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-7 list-none">
            {links.map(l => (
              <li key={l.href}>
                <Link href={l.href}
                  className="text-sm font-medium no-underline transition-colors"
                  style={{ color: pathname === l.href ? '#c9a84c' : 'rgba(255,255,255,0.78)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
                  onMouseLeave={e => (e.currentTarget.style.color = pathname === l.href ? '#c9a84c' : 'rgba(255,255,255,0.78)')}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact"
                className="px-4 py-2 rounded-md text-sm font-semibold no-underline transition-all"
                style={{ background: pathname === '/contact' ? '#a07830' : '#c9a84c', color: '#0d1b2e' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#e8c97a')}
                onMouseLeave={e => (e.currentTarget.style.background = pathname === '/contact' ? '#a07830' : '#c9a84c')}
              >
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1 cursor-pointer bg-transparent border-none"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span className="block w-6 h-0.5 bg-white rounded transition-all duration-300"
              style={{ transform: open ? 'rotate(45deg) translate(4px,4px)' : '' }} />
            <span className="block w-6 h-0.5 bg-white rounded transition-all duration-300"
              style={{ opacity: open ? 0 : 1 }} />
            <span className="block w-6 h-0.5 bg-white rounded transition-all duration-300"
              style={{ transform: open ? 'rotate(-45deg) translate(4px,-4px)' : '' }} />
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden px-5 pb-6 pt-2" style={{ background: '#0d1b2e', borderTop: '1px solid rgba(201,168,76,0.15)' }}>
            {links.map(l => (
              <Link key={l.href} href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm font-medium no-underline border-b transition-colors"
                style={{ color: 'rgba(255,255,255,0.82)', borderColor: 'rgba(255,255,255,0.07)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.82)')}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)}
              className="block mt-3 px-4 py-2.5 rounded-md text-sm font-semibold text-center no-underline"
              style={{ background: '#c9a84c', color: '#0d1b2e' }}>
              Contact Us
            </Link>
          </div>
        )}
      </nav>
      {/* Spacer for fixed nav */}
      <div className="h-16" />
    </>
  );
}
