import { Link } from "react-router-dom";
import { useCart } from "../store/cartStore";

export default function Navbar() {
  const items = useCart((state) => state.items);
  const count = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-green-500 bg-clip-text text-transparent">
            ShopCOD
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-pink-500 transition font-medium">
              Home
            </Link>
            <Link to="/shop" className="text-gray-700 hover:text-pink-500 transition font-medium">
              Shop
            </Link>
          </div>

          {/* Search & Cart */}
          <div className="flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative flex items-center space-x-1 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-50 to-green-50 hover:shadow-md transition"
            >
              <span className="text-xl">🛒</span>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
