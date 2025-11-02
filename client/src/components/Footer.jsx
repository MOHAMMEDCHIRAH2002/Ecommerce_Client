import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-pink-50 to-green-50 border-t mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Categories */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3">Categories</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/shop?category=cosmetics" className="hover:text-pink-500 transition">
                  💄 Cosmetics
                </Link>
              </li>
              <li>
                <Link to="/shop?category=food" className="hover:text-green-500 transition">
                  🍯 Food
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/" className="hover:text-pink-500 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-pink-500 transition">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/track/:id" className="hover:text-pink-500 transition">
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3">Connect</h3>
            <div className="flex space-x-4 text-2xl">
              <a href="#" className="hover:scale-110 transition">📘</a>
              <a href="#" className="hover:scale-110 transition">📷</a>
              <a href="#" className="hover:scale-110 transition">🐦</a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t text-center text-sm text-gray-500">
          © 2025 ShopCOD. Cash on Delivery. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
