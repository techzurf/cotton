export default function CategoryCard({ name }: { name: string }) {
  return <div className="rounded-xl border bg-white p-4 text-center font-medium shadow-sm hover:shadow">{name}</div>;
}
