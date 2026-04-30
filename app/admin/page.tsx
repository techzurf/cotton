'use client';

import { useEffect, useState } from 'react';
import { Business } from '@/types/business';
import Button from '@/components/Button';
import { categories } from '@/lib/data';

type Tab = 'dashboard' | 'add' | 'manage';

const emptyForm = { name: '', category: categories[0], phone: '', location: '', description: '' };

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [list, setList] = useState<Business[]>([]);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    const res = await fetch('/api/businesses');
    setList(await res.json());
  };

  useEffect(() => { void load(); }, []);

  const add = async () => {
    await fetch('/api/businesses', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    setForm(emptyForm);
    setTab('manage');
    void load();
  };

  const del = async (id: string) => {
    await fetch(`/api/businesses/${id}`, { method: 'DELETE' });
    void load();
  };

  const edit = async (b: Business) => {
    const name = window.prompt('Update name', b.name);
    if (!name) return;
    await fetch(`/api/businesses/${b.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name }) });
    void load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-navy-800">Admin Panel</h1>
      <div className="flex gap-2">
        <Button onClick={() => setTab('dashboard')}>Dashboard</Button>
        <Button onClick={() => setTab('add')} variant="secondary">Add Business</Button>
        <Button onClick={() => setTab('manage')} variant="secondary">Manage Businesses</Button>
      </div>

      {tab === 'dashboard' && <div className="rounded-xl border p-6">Total Businesses: <strong>{list.length}</strong></div>}

      {tab === 'add' && (
        <div className="grid gap-3 rounded-xl border p-6 md:max-w-xl">
          <input className="rounded border p-2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <select className="rounded border p-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input className="rounded border p-2" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input className="rounded border p-2" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <textarea className="rounded border p-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Button onClick={add}>Add Business</Button>
        </div>
      )}

      {tab === 'manage' && (
        <div className="rounded-xl border p-6">
          <div className="space-y-3">
            {list.map((b) => (
              <div key={b.id} className="flex flex-col justify-between gap-3 rounded-lg border p-3 md:flex-row md:items-center">
                <div>
                  <p className="font-semibold">{b.name}</p>
                  <p className="text-sm">{b.category} • {b.phone}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => edit(b)}>Edit</Button>
                  <Button onClick={() => del(b.id)}>Delete</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
