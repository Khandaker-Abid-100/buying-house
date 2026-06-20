'use client';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer style={{ background: '#060e1a', borderTop: '1px solid rgba(201,168,76,0.15)' }} className="px-5 pt-14 pb-7">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 no-underline mb-4">
              <Image
                src="https://res.cloudinary.com/dvoetgggv/image/upload/v1781378037/Logo-FB_Profile.jpg_ctym4m.jpg"
                alt="BD Sourcing" width={36} height={36}
                className="rounded-lg object-cover" unoptimized
              />
              <div>
                <span className="block text-white font-semibold text-sm">BD Sourcing</span>
                <span className="block text-xs" style={{ color: '#c9a84c' }}>Garments Buying House</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Garments buying house based in Dhaka, Bangladesh — connecting global buyers with reliable, compliant factories through trust, transparency, and committed delivery.
            </p>
            <div className="flex gap-2 mt-5">
              {['LinkedIn', 'WhatsApp'].map(s => (
                <a key={s} href={s === 'WhatsApp' ? 'https://wa.me/+8801759921341' : 'https://www.linkedin.com/company/bd-sourcing/'}
                  target="_blank" rel="noopener"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold no-underline transition-all"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#c9a84c'; e.currentTarget.style.color = '#0d1b2e'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
                >
                  {s === 'LinkedIn' ? 'in' : 'W'}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 pb-2.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>Quick Links</h4>
            <ul className="list-none space-y-2">
              {[['/', 'Home'], ['/about', 'About Us'], ['/#services', 'Services'], ['/#products', 'Products'], ['/#factories', 'Factory Network'], ['/#sustainability', 'Sustainability'], ['/contact', 'Contact']].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-sm no-underline transition-colors"
                    style={{ color: 'rgba(255,255,255,0.45)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 pb-2.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>Connect</h4>
            <div className="space-y-2 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
              <p>
                <a href="mailto:parvez@bdsourcing.net" className="no-underline hover:text-yellow-400 transition-colors" style={{ color: 'rgba(255,255,255,0.45)' }}>parvez@bdsourcing.net</a>
              </p>
              <p>
                <a href="mailto:zai@bdsourcing.net" className="no-underline hover:text-yellow-400 transition-colors" style={{ color: 'rgba(255,255,255,0.45)' }}>zai@bdsourcing.net</a>
              </p>
              <p>
                <a href="mailto:belayet@bdsourcing.net" className="no-underline hover:text-yellow-400 transition-colors" style={{ color: 'rgba(255,255,255,0.45)' }}>belayet@bdsourcing.net</a>
              </p>
              <p className="pt-1">
                <a href="https://wa.me/+8801759921341" target="_blank" rel="noopener"
                  className="no-underline transition-colors" style={{ color: 'rgba(255,255,255,0.45)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}
                >+880 1759 921 341</a>
              </p>
              <p>Uttara, Dhaka‑1230, Bangladesh</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs" style={{ borderTop: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.3)' }}>
          <p>© 2026 BD Sourcing. All Rights Reserved.</p>
          <p>Trust · Transparency · Committed Delivery</p>
        </div>
      </div>
    </footer>
  );
}
