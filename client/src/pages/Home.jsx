import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../app/api";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

export default function Home() {
  const [cosmetics, setCosmetics] = useState([]);
  const [food, setFood] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const [cosmeticsRes, foodRes] = await Promise.all([
          api.get("/products", { params: { category: "cosmetics", sort: "-createdAt" } }),
          api.get("/products", { params: { category: "food", sort: "-createdAt" } }),
        ]);
        setCosmetics(cosmeticsRes.data.slice(0, 3));
        setFood(foodRes.data.slice(0, 3));
      } catch (error) {
        console.error("Failed to fetch featured products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 items-center gap-12">
            <div className="animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Welcome to <span className="bg-gradient-to-r from-pink-500 to-green-500 bg-clip-text text-transparent">ShopCOD</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Discover premium cosmetics and delicious food products. Shop now, pay on delivery. 🚚💰
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/shop?category=cosmetics"
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-pink-400 to-pink-500 text-white font-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                >
                  💄 Shop Cosmetics
                </Link>
                <Link
                  to="/shop?category=food"
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-green-400 to-green-500 text-white font-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                >
                  🍯 Shop Food
                </Link>
              </div>
            </div>
            <div className="hidden md:block text-8xl animate-bounce-slow">
              🛍️
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cosmetics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">✨ Featured Cosmetics</h2>
          <Link to="/shop?category=cosmetics" className="text-pink-500 hover:text-pink-600 font-medium">
            View All →
          </Link>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cosmetics.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Featured Food */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">🍯 Featured Food</h2>
          <Link to="/shop?category=food" className="text-green-500 hover:text-green-600 font-medium">
            View All →
          </Link>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {food.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
