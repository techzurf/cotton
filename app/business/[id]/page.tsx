import { businesses } from '@/lib/data';
import { notFound } from 'next/navigation';

export default async function BusinessDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const business = businesses.find((b) => b.id === id);
  if (!business) return notFound();

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-bold text-navy-800">{business.name}</h1>
      <div className="mt-4 space-y-2">
        <p><strong>Category:</strong> {business.category}</p>
        <p><strong>Location:</strong> {business.location}</p>
        <p><strong>Phone:</strong> {business.phone}</p>
        <p><strong>Description:</strong> {business.description}</p>
      </div>
      <div className="mt-6 flex gap-3">
        <a href={`tel:${business.phone}`} className="rounded-lg bg-navy-700 px-4 py-2 text-white">Call Now</a>
        <a href={`https://wa.me/${business.phone.replace(/\D/g, '')}`} className="rounded-lg border border-navy-700 px-4 py-2 text-navy-700">WhatsApp</a>
      </div>
    </div>
  );
}
