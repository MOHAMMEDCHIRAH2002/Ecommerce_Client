import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { api } from "../app/api";
import Loader from "../components/Loader";

export default function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/orders/track/${id}`);
        setOrder(res.data);
      } catch (err) {
        console.error("Failed to fetch order:", err);
        setError("Order not found. Please check your order ID.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchOrder();
  }, [id]);

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-red-50 rounded-2xl p-12 text-center">
          <p className="text-red-600 text-xl">{error}</p>
        </div>
      </div>
    );
  }

  if (!order) return null;

  const statuses = ["PLACED", "CONFIRMED", "PACKED", "OUT_FOR_DELIVERY", "DELIVERED"];
  const currentIndex = statuses.indexOf(order?.status);

  const statusColors = {
    PLACED: "bg-blue-500",
    CONFIRMED: "bg-purple-500",
    PACKED: "bg-yellow-500",
    OUT_FOR_DELIVERY: "bg-orange-500",
    DELIVERED: "bg-green-500",
    CANCELLED: "bg-red-500",
    RETURNED: "bg-gray-500",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Track Your Order 📦</h1>

      {/* Order Info */}
      <div className="bg-white rounded-2xl shadow-sm border p-6 mb-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-500 mb-1">Order ID</p>
            <p className="font-mono font-medium text-gray-900">{order?._id}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Customer</p>
            <p className="font-medium text-gray-900">{order?.customer?.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Total Amount</p>
            <p className="text-2xl font-bold text-gray-900">${order?.total}</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-2xl shadow-sm border p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Order Timeline</h2>

        {order?.status === "CANCELLED" || order?.status === "RETURNED" ? (
          <div className="text-center py-8">
            <span
              className={`inline-block px-6 py-3 rounded-full text-white font-bold text-xl ${statusColors[order?.status]}`}
            >
              {order?.status}
            </span>
          </div>
        ) : (
          <div className="relative">
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gray-200"></div>
            {statuses?.map((status, index) => {
              const isCompleted = index <= currentIndex;
              const isCurrent = index === currentIndex;
              return (
                <div key={status} className="relative flex items-center mb-8 last:mb-0">
                  <div
                    className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center ${
                      isCompleted ? statusColors[status] : "bg-gray-200"
                    }`}
                  >
                    {isCompleted ? (
                      <span className="text-white text-xl">{isCurrent ? "📍" : "✓"}</span>
                    ) : (
                      <span className="text-gray-400 text-xl">○</span>
                    )}
                  </div>
                  <div className="ml-6">
                    <p
                      className={`font-bold ${isCompleted ? "text-gray-900" : "text-gray-400"}`}
                    >
                      {status?.replace(/_/g, " ")}
                    </p>
                    {isCurrent && (
                      <p className="text-sm text-gray-500 mt-1">Current status</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Order Items */}
      <div className="bg-white rounded-2xl shadow-sm border p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Items</h2>
        <div className="space-y-4">
          {order?.items?.map((item, index) => (
            <div key={index} className="flex items-center justify-between pb-4 border-b last:border-b-0">
              <div>
                <p className="font-semibold text-gray-900">{item?.title}</p>
                <p className="text-sm text-gray-500">
                  {item?.category} • Qty: {item?.qty}
                </p>
              </div>
              <p className="text-xl font-bold text-gray-900">
                ${(item?.price * item?.qty).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Delivery Address */}
      <div className="bg-white rounded-2xl shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Delivery Address</h2>
        <p className="text-gray-700 mb-2">
          <strong>{order?.customer?.name}</strong>
        </p>
        <p className="text-gray-600">{order?.customer?.phone}</p>
        {order?.customer?.email && <p className="text-gray-600">{order?.customer?.email}</p>}
        <p className="text-gray-600 mt-4">{order?.customer?.address}</p>
        <p className="text-gray-600">{order?.customer?.city}</p>
        {order?.customer?.notes && (
          <p className="text-sm text-gray-500 mt-4 italic">Note: {order?.customer?.notes}</p>
        )}
      </div>
    </div>
  );
}
