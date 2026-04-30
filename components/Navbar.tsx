'use client';

import Link from 'next/link';
import { useState } from 'react';
import Button from './Button';

const links = [
  { href: '/', label: 'Home' },
  { href: '/listings', label: 'Listings' },
  { href: '/#categories', label: 'Categories' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-navy-800">BizFinder</Link>
        <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="toggle">
          ☰
        </button>
        <div className={`${open ? 'block' : 'hidden'} absolute left-0 top-14 w-full bg-white p-4 md:static md:block md:w-auto md:p-0`}>
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            {links.map((l) => (
              <Link key={l.label} href={l.href} className="text-sm font-medium hover:text-navy-700">{l.label}</Link>
            ))}
            <Link href="/admin">
              <Button>Add Business</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
