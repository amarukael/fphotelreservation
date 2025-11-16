'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'Tentang' },
  { href: '/room', label: 'Kamar Kami' },
  { href: '/booking', label: 'Reservasi' },
  { href: '/contact', label: 'Kontak' },
  { href: '/akun', label: 'Akun' },
];

const isActivePath = (pathname: string, href: string) => {
  if (href === '/') return pathname === '/';
  return pathname.startsWith(href);
};

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header role="banner" className="probootstrap-header">
      <div className="row">
        <Link href="/" className="probootstrap-logo visible-xs">
          <img src="/asset/img/logo.png" height={33} alt="Logo" />
        </Link>

        <button
          className="probootstrap-burger-menu visible-xs"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <i>Menu</i>
        </button>

        {mobileOpen && <div className="mobile-menu-overlay" />}

        <nav role="navigation" className="probootstrap-nav hidden-xs">
          <ul className="probootstrap-main-nav">
            {navItems.map((item) => (
              <li
                key={item.href}
                className={isActivePath(pathname, item.href) ? 'active' : undefined}
              >
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
