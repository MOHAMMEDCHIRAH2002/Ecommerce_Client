import { useEffect, useState } from "react";
import { api } from "../app/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [sel, setSel] = useState(null);
  const [status, setStatus] = useState("");

  const load = () => api.get("/orders").then((r) => setOrders(r.data));

  useEffect(() => {
    load();
  }, []);

  const open = (o) => {
    setSel(o);
    setStatus(o.status);
  };

  const save = async () => {
    await api.put(`/orders/${sel._id}/status`, { status });
    await load();
    setSel(null);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900">Orders Management</h2>

      <div className="overflow-auto rounded-2xl border bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 text-left font-semibold text-gray-700">Order ID</th>
              <th className="p-4 text-left font-semibold text-gray-700">Customer</th>
              <th className="p-4 text-left font-semibold text-gray-700">Phone</th>
              <th className="p-4 text-right font-semibold text-gray-700">Total</th>
              <th className="p-4 text-center font-semibold text-gray-700">Status</th>
              <th className="p-4 text-center font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-mono text-xs">{o._id.slice(-8)}</td>
                <td className="p-4">{o.customer?.name}</td>
                <td className="p-4 text-gray-600">{o.customer?.phone}</td>
                <td className="p-4 text-right font-semibold">${o.total.toFixed(2)}</td>
                <td className="p-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      o.status === "DELIVERED"
                        ? "bg-green-100 text-green-700"
                        : o.status === "CANCELLED"
                        ? "bg-red-100 text-red-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {o.status}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <button
                    className="px-4 py-2 rounded-xl border hover:bg-gray-100 transition"
                    onClick={() => open(o)}
                  >
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Order Detail Modal */}
      {sel && (
        <div className="fixed inset-0 bg-black/30 grid place-items-center z-50">
          <div className="bg-white p-6 rounded-2xl w-full max-w-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-gray-900">Order Details</h3>

            {/* Order Info */}
            <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm text-gray-500">Order ID</p>
                <p className="font-mono font-medium">{sel._id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total</p>
                <p className="text-xl font-bold">${sel.total.toFixed(2)}</p>
              </div>
            </div>

            {/* Customer Info */}
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="font-semibold text-gray-900 mb-2">Customer Information</p>
              <p className="text-sm text-gray-600">
                <strong>Name:</strong> {sel.customer?.name}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Phone:</strong> {sel.customer?.phone}
              </p>
              {sel.customer?.email && (
                <p className="text-sm text-gray-600">
                  <strong>Email:</strong> {sel.customer?.email}
                </p>
              )}
              <p className="text-sm text-gray-600 mt-2">
                <strong>Address:</strong> {sel.customer?.address}, {sel.customer?.city}
              </p>
              {sel.customer?.notes && (
                <p className="text-sm text-gray-600 mt-1">
                  <strong>Notes:</strong> {sel.customer?.notes}
                </p>
              )}
            </div>

            {/* Items */}
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="font-semibold text-gray-900 mb-2">Order Items</p>
              <div className="space-y-2">
                {sel.items?.map((i, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span>
                      {i.title} <span className="text-gray-500">x{i.qty}</span>
                    </span>
                    <span className="font-medium">${(i.price * i.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Status Update */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Update Status</label>
              <select
                className="border rounded-xl px-4 py-3 w-full focus:ring-2 focus:ring-pink-300 focus:outline-none"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {["PLACED", "CONFIRMED", "PACKED", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED", "RETURNED"].map(
                  (s) => (
                    <option key={s}>{s}</option>
                  )
                )}
              </select>
            </div>

            {/* Actions */}
            <div className="flex gap-2 justify-end pt-4 border-t">
              <button
                className="px-6 py-2 rounded-xl border hover:bg-gray-100 transition"
                onClick={() => setSel(null)}
              >
                Close
              </button>
              <button
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-green-500 text-white hover:shadow-lg transition"
                onClick={save}
              >
                Save Status
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
