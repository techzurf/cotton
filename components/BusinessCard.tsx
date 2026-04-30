import Link from 'next/link';
import { Business } from '@/types/business';
import Button from './Button';

export default function BusinessCard({ business }: { business: Business }) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md">
      <h3 className="text-lg font-semibold text-navy-800">{business.name}</h3>
      <p className="text-sm">{business.category}</p>
      <p className="text-sm">{business.location}</p>
      <p className="text-sm">{business.phone}</p>
      <div className="mt-4 flex gap-2">
        <a href={`tel:${business.phone}`}><Button variant="secondary">Call Now</Button></a>
        <Link href={`/business/${business.id}`}><Button>View Details</Button></Link>
      </div>
    </div>
  );
}
