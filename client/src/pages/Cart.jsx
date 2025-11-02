import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../store/cartStore";

export default function Cart() {
  const { items, remove, updateQty, subtotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-pink-50 to-green-50 rounded-2xl p-12 text-center">
          <p className="text-gray-600 text-2xl mb-6">Your cart is empty 🛒</p>
          <Link
            to="/shop"
            className="inline-block px-8 py-3 rounded-xl bg-gradient-to-r from-pink-400 to-green-400 text-white font-medium hover:shadow-lg transition"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-sm border p-6 flex items-center gap-6"
            >
              {/* Image */}
              <img
                src={item.images?.[0] || "https://via.placeholder.com/150"}
                alt={item.title}
                className="w-24 h-24 object-cover rounded-xl"
              />

              {/* Details */}
              <div className="flex-1">
                <Link to={`/product/${item._id}`} className="text-lg font-semibold text-gray-900 hover:text-pink-500">
                  {item.title}
                </Link>
                <p className="text-sm text-gray-500 mt-1">{item.category}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">${item.price}</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center border rounded-xl">
                <button
                  onClick={() => updateQty(item._id, item.qty - 1)}
                  className="px-3 py-2 hover:bg-gray-100"
                >
                  -
                </button>
                <span className="px-4 py-2 font-medium">{item.qty}</span>
                <button
                  onClick={() => updateQty(item._id, item.qty + 1)}
                  className="px-3 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              {/* Subtotal & Remove */}
              <div className="text-right">
                <p className="text-xl font-bold text-gray-900 mb-2">
                  ${(item.price * item.qty).toFixed(2)}
                </p>
                <button
                  onClick={() => remove(item._id)}
                  className="text-red-500 hover:text-red-600 text-sm font-medium"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border p-6 sticky top-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium">${subtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span className="font-medium">$0.00</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span>${subtotal().toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-pink-400 to-green-400 text-white font-medium hover:shadow-lg transition-all duration-300"
            >
              Proceed to Checkout
            </button>

            <Link
              to="/shop"
              className="block text-center mt-4 text-gray-600 hover:text-pink-500 font-medium"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
