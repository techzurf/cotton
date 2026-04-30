import BusinessCard from '@/components/BusinessCard';
import CategoryCard from '@/components/CategoryCard';
import SearchBar from '@/components/SearchBar';
import { businesses, categories } from '@/lib/data';

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="rounded-2xl bg-navy-900 px-6 py-14 text-center text-white">
        <h1 className="text-4xl font-bold">Find the Best Businesses Near You</h1>
        <div className="mt-6 flex justify-center"><SearchBar /></div>
      </section>
      <section id="categories">
        <h2 className="mb-4 text-2xl font-semibold text-navy-800">Categories</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => <CategoryCard key={c} name={c} />)}
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-semibold text-navy-800">Featured Businesses</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {businesses.map((b) => <BusinessCard key={b.id} business={b} />)}
        </div>
      </section>
    </div>
  );
}
