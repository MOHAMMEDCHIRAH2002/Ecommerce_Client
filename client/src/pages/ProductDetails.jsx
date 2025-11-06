import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import { api } from "../app/api";
import { useCart } from "../store/cartStore";
import Loader from "../components/Loader";
import Toast from "../components/Toast";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace('/api', '');

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const add = useCart((state) => state.add);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);

        // Fetch related products
        const relatedRes = await api.get("/products", {
          params: { category: res.data.category, sort: "-createdAt" },
        });
        setRelated(relatedRes.data.filter((p) => p._id !== id).slice(0, 3));
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    add(product, qty);
    setToast("Added to cart! 🛒");
  };

  if (loading) return <Loader />;
  if (!product) return <div className="max-w-7xl mx-auto px-4 py-8">Product not found</div>;

  const categoryColor = product.category === "cosmetics" ? "pink" : "green";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* Product Details */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        {/* Image Carousel */}
        <div className="space-y-4">
          {/* Main Swiper */}
          <Swiper
            modules={[Navigation, Pagination, Thumbs]}
            navigation
            pagination={{ clickable: true }}
            thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
            className="rounded-2xl overflow-hidden shadow-lg"
            spaceBetween={10}
          >
            {product.images && product.images.length > 0 ? (
              product.images.map((img, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={img.startsWith('/uploads/') ? `${API_BASE_URL}${img}` : img}
                    alt={`${product.title} - Image ${index + 1}`}
                    className="w-full h-96 object-cover"
                  />
                </SwiperSlide>
              ))
            ) : (
              <SwiperSlide>
                <img
                  src="https://via.placeholder.com/600"
                  alt={product.title}
                  className="w-full h-96 object-cover"
                />
              </SwiperSlide>
            )}
          </Swiper>

          {/* Thumbnail Swiper */}
          {product.images && product.images.length > 1 && (
            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={10}
              slidesPerView={4}
              watchSlidesProgress
              className="thumbs-swiper"
            >
              {product.images.map((img, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={img.startsWith('/uploads/') ? `${API_BASE_URL}${img}` : img}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-20 object-cover rounded-lg cursor-pointer border-2 border-gray-200 hover:border-pink-400 transition"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>

        {/* Info */}
        <div>
          <span
            className={`inline-block px-4 py-1 rounded-full text-sm font-medium bg-${categoryColor}-100 text-${categoryColor}-700 mb-4`}
          >
            {product.category}
          </span>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>
          <div className="flex items-center mb-4">
            <span className="text-yellow-500 text-xl">⭐</span>
            <span className="ml-2 text-gray-600">{product.rating || 5} / 5</span>
          </div>
          <p className="text-5xl font-bold text-gray-900 mb-6">${product.price}</p>
          <p className="text-gray-600 mb-6">{product.longDesc || product.shortDesc}</p>

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Stock */}
          <p className="text-sm text-gray-500 mb-6">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>

          {/* Quantity & Add to Cart */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border rounded-xl">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="px-4 py-2 hover:bg-gray-100"
              >
                -
              </button>
              <span className="px-6 py-2 font-medium">{qty}</span>
              <button
                onClick={() => setQty(Math.min(product.stock, qty + 1))}
                className="px-4 py-2 hover:bg-gray-100"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex-1 px-8 py-3 rounded-xl bg-linear-to-r from-${categoryColor}-400 to-${categoryColor}-500 text-white font-medium hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              Add to Cart
            </button>
          </div>

          <button
            onClick={() => navigate("/cart")}
            className="w-full px-8 py-3 rounded-xl border-2 border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition"
          >
            Go to Cart
          </button>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link
                key={p._id}
                to={`/product/${p._id}`}
                className="group bg-white rounded-2xl shadow-sm border hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                <div className="aspect-square overflow-hidden bg-gray-100">
                  <img
                    src={
                      p.images?.[0]
                        ? p.images[0].startsWith('/uploads/')
                          ? `${API_BASE_URL}${p.images[0]}`
                          : p.images[0]
                        : "https://via.placeholder.com/400"
                    }
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-1 line-clamp-1">{p.title}</h3>
                  <p className="text-2xl font-bold text-gray-900">${p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
