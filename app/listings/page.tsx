'use client';

import { useMemo, useState } from 'react';
import BusinessCard from '@/components/BusinessCard';
import { businesses, categories } from '@/lib/data';

export default function ListingsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [location, setLocation] = useState('');

  const filtered = useMemo(() => businesses.filter((b) => {
    const q = search.toLowerCase();
    return (
      (b.name.toLowerCase().includes(q) || b.category.toLowerCase().includes(q) || b.location.toLowerCase().includes(q)) &&
      (category === 'all' || b.category === category) &&
      b.location.toLowerCase().includes(location.toLowerCase())
    );
  }), [search, category, location]);

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold text-navy-800">Business Listings</h1>
      <div className="mb-6 grid gap-3 rounded-xl border p-4 md:grid-cols-3">
        <input className="rounded border px-3 py-2" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="rounded border px-3 py-2" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input className="rounded border px-3 py-2" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((b) => <BusinessCard key={b.id} business={b} />)}
      </div>
    </div>
  );
}
