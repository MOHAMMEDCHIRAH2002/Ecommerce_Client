export default function KPI({ title, value, icon }) {
  return (
    <div className="rounded-2xl border p-4 bg-white shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-gray-500">{title}</div>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <div className="text-2xl font-semibold text-gray-900">{value}</div>
    </div>
  );
}
