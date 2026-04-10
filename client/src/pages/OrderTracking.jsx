import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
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

  if (!id) {
    return (
      <div className="page-shell">
        <div className="page-container py-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-10 text-center"
          >
            <h1 className="luxury-heading text-5xl text-[var(--text)]">Track your order</h1>
            <p className="mt-4 max-w-xl mx-auto text-sm leading-7 text-[var(--muted)] md:text-base">
              Open the tracking link from your order confirmation page or use the direct order URL
              after checkout to see delivery status updates.
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-cream-50 via-white to-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card p-12 text-center bg-red-50 border-red-200"
          >
            <div className="text-6xl mb-4">❌</div>
            <p className="text-red-600 text-xl font-semibold mb-2">{error}</p>
            <p className="text-red-500 text-sm">Please verify your order ID and try again</p>
          </motion.div>
        </div>
      </div>
    );
  }

  if (!order) return null;

  const statuses = ["PLACED", "CONFIRMED", "PACKED", "OUT_FOR_DELIVERY", "DELIVERED"];
  const currentIndex = statuses.indexOf(order?.status);

  const statusConfig = {
    PLACED: { color: "bg-blue-500", icon: "📝", label: "Order Placed" },
    CONFIRMED: { color: "bg-purple-500", icon: "✅", label: "Confirmed" },
    PACKED: { color: "bg-yellow-500", icon: "📦", label: "Packed" },
    OUT_FOR_DELIVERY: { color: "bg-orange-500", icon: "🚚", label: "Out for Delivery" },
    DELIVERED: { color: "bg-green-500", icon: "✨", label: "Delivered" },
    CANCELLED: { color: "bg-red-500", icon: "❌", label: "Cancelled" },
    RETURNED: { color: "bg-gray-500", icon: "↩️", label: "Returned" },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream-50 via-white to-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            Track Your Order
          </h1>
          <p className="text-gray-600 flex items-center space-x-2">
            <span>📦</span>
            <span>Real-time order tracking</span>
          </p>
        </motion.div>

        {/* Order Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-6 md:p-8 mb-8 bg-gradient-to-br from-primary-50/50 via-white to-secondary-50/50"
        >
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1 font-medium">Order ID</p>
              <p className="font-mono font-semibold text-gray-900 text-sm">{order?._id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1 font-medium">Customer</p>
              <p className="font-semibold text-gray-900">{order?.customer?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1 font-medium">Total Amount</p>
              <p className="text-3xl font-bold gradient-text">${order?.total}</p>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Order Status</h2>

          {order?.status === "CANCELLED" || order?.status === "RETURNED" ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8"
            >
              <div className="text-6xl mb-4">{statusConfig[order?.status]?.icon}</div>
              <span className={`inline-block px-8 py-4 rounded-xl text-white font-bold text-xl ${statusConfig[order?.status]?.color} shadow-lg`}>
                {statusConfig[order?.status]?.label}
              </span>
            </motion.div>
          ) : (
            <div className="relative">
              {/* Progress Line */}
              <div className="absolute left-6 top-6 bottom-6 w-1 bg-gray-200 rounded-full"></div>
              <div
                className="absolute left-6 top-6 w-1 bg-gradient-to-b from-primary-500 to-secondary-500 rounded-full transition-all duration-1000"
                style={{ height: `${(currentIndex / (statuses.length - 1)) * 100}%` }}
              ></div>

              {/* Status Steps */}
              {statuses.map((status, index) => {
                const isCompleted = index <= currentIndex;
                const isCurrent = index === currentIndex;
                const config = statusConfig[status];

                return (
                  <motion.div
                    key={status}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative flex items-center mb-12 last:mb-0"
                  >
                    {/* Icon Circle */}
                    <motion.div
                      animate={{
                        scale: isCurrent ? [1, 1.1, 1] : 1,
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: isCurrent ? Infinity : 0,
                      }}
                      className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center shadow-lg ${
                        isCompleted ? config.color : "bg-gray-200"
                      }`}
                    >
                      <span className="text-2xl">
                        {isCompleted ? config.icon : "○"}
                      </span>
                    </motion.div>

                    {/* Status Label */}
                    <div className="ml-6 flex-1">
                      <p className={`font-bold text-lg ${isCompleted ? "text-gray-900" : "text-gray-400"}`}>
                        {config.label}
                      </p>
                      {isCurrent && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-sm text-gray-500 mt-1"
                        >
                          📍 Current status
                        </motion.p>
                      )}
                      {isCompleted && !isCurrent && (
                        <p className="text-sm text-gray-500 mt-1">✓ Completed</p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Order Items */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="card p-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Items</h2>
            <div className="space-y-4">
              {order?.items?.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center justify-between pb-4 border-b border-gray-100 last:border-b-0"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{item?.category === "cosmetics" ? "💄" : "🍯"}</span>
                    <div>
                      <p className="font-semibold text-gray-900">{item?.title}</p>
                      <p className="text-sm text-gray-500 capitalize">
                        {item?.category} • Qty: {item?.qty}
                      </p>
                    </div>
                  </div>
                  <p className="text-xl font-bold text-gray-900">
                    ${(item?.price * item?.qty).toFixed(2)}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Delivery Address */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="card p-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Delivery Address</h2>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <span className="text-xl mt-1">👤</span>
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-semibold text-gray-900">{order?.customer?.name}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-xl mt-1">📞</span>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-semibold text-gray-900">{order?.customer?.phone}</p>
                </div>
              </div>
              {order?.customer?.email && (
                <div className="flex items-start space-x-3">
                  <span className="text-xl mt-1">✉️</span>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-semibold text-gray-900">{order?.customer?.email}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start space-x-3">
                <span className="text-xl mt-1">📍</span>
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-semibold text-gray-900">{order?.customer?.address}</p>
                  <p className="font-semibold text-gray-900">{order?.customer?.city}</p>
                </div>
              </div>
              {order?.customer?.notes && (
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-xl">
                  <p className="text-sm text-yellow-800">
                    <span className="font-semibold">Note:</span> {order?.customer?.notes}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
