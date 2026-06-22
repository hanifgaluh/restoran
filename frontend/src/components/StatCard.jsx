export default function StatCard({ title, value, description }) {
  return (
    <article className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
      {description ? <p className="mt-2 text-sm text-gray-600">{description}</p> : null}
    </article>
  );
}