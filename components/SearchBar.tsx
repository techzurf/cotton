'use client';

import { FormEvent, useState } from 'react';

export default function SearchBar({ onSearch }: { onSearch?: (term: string) => void }) {
  const [term, setTerm] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch?.(term);
  };

  return (
    <form onSubmit={submit} className="flex w-full max-w-2xl gap-2 rounded-xl bg-white p-2 shadow">
      <input
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search by name, category, or location"
        className="flex-1 rounded-lg border px-3 py-2"
      />
      <button className="rounded-lg bg-navy-700 px-4 py-2 text-white">Search</button>
    </form>
  );
}
