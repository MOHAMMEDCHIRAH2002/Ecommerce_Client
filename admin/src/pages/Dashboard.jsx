import { useEffect, useState } from "react";
import { api } from "../app/api";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from "recharts";
import KPI from "../components/KPI";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/stats").then((r) => setStats(r.data));
  }, []);

  if (!stats) return <div className="p-6 text-center">Loading…</div>;

  const pie = stats.ordersByStatus.map((s) => ({ name: s._id, value: s.count }));
  const bar = stats.revenueByCategory.map((r) => ({ name: r._id, total: r.total }));
  const COLORS = ["#ec4899", "#22c55e", "#3b82f6", "#f59e0b", "#8b5cf6"];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPI title="Total Orders" value={stats.totalOrders} icon="📦" />
        <KPI title="Delivered" value={stats.totalDelivered} icon="✅" />
        <KPI title="Revenue" value={`$${stats.totalRevenue.toFixed(2)}`} icon="💰" />
        <KPI title="Top Category" value={bar[0]?.name || "-"} icon="🏆" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Orders by Status */}
        <div className="rounded-2xl border p-6 bg-white shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Orders by Status</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pie} dataKey="value" nameKey="name" outerRadius={100} label>
                {pie.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue by Category */}
        <div className="rounded-2xl border p-6 bg-white shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={bar}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
