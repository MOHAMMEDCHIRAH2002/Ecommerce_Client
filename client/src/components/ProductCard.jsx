import { Link } from "react-router-dom";
import { useCart } from "../store/cartStore";

export default function ProductCard({ product }) {
  const add = useCart((state) => state.add);

  const categoryColor = product.category === "cosmetics" ? "pink" : "green";

  const handleAddToCart = (e) => {
    e.preventDefault();
    add(product, 1);
  };

  return (
    <Link
      to={`/product/${product._id}`}
      className="group bg-white rounded-2xl shadow-sm border hover:shadow-md transition-all duration-300 overflow-hidden"
    >
      {/* Image */}
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.images?.[0] || "https://via.placeholder.com/400"}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2">{product.title}</h3>
        <p className="text-sm text-gray-500 mb-2">{product.shortDesc}</p>

        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-gray-900">${product.price}</span>
          <div className="flex items-center text-sm">
            <span className="text-yellow-500">⭐</span>
            <span className="ml-1 text-gray-600">{product.rating || 5}</span>
          </div>
        </div>

        {/* Category Badge */}
        <div className="flex items-center justify-between">
          <span
            className={`text-xs px-3 py-1 rounded-full bg-${categoryColor}-100 text-${categoryColor}-700 font-medium`}
          >
            {product.category}
          </span>

          <button
            onClick={handleAddToCart}
            className={`px-4 py-2 rounded-xl bg-gradient-to-r from-${categoryColor}-400 to-${categoryColor}-500 text-white font-medium hover:shadow-lg transition-all duration-300`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}
