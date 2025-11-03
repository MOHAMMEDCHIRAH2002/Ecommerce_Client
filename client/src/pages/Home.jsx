import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const reviews = [
    {
      name: "Sarah M.",
      review: "The quality is exceptional. These products have transformed my daily routine.",
      rating: 5,
    },
    {
      name: "James K.",
      review: "Natural ingredients, beautiful packaging, and fast delivery. Highly recommend!",
      rating: 5,
    },
    {
      name: "Emma L.",
      review: "Finally found a brand that aligns with my values. Love everything about it.",
      rating: 5,
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Solvane Inspired */}
      <section className="relative overflow-hidden bg-luxury-beige min-h-[85vh] flex items-center">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary-300 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid md:grid-cols-2 items-center gap-16">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="luxury-heading text-5xl md:text-7xl font-bold text-luxury-charcoal leading-tight"
              >
                Simplified routine for everyday rituals
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl text-luxury-charcoal/70 leading-relaxed max-w-xl"
              >
                Discover premium, natural products that elevate your daily moments into mindful experiences.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                <Link to="/shop">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary"
                  >
                    Explore Collection
                  </motion.button>
                </Link>
                <Link to="/about">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-secondary"
                  >
                    Our Story
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Content - Large Product Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.9 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-primary-200 to-secondary-200 rounded-3xl overflow-hidden shadow-luxury">
                <div className="w-full h-full flex items-center justify-center text-9xl">
                  🌿
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-primary-300 rounded-full blur-3xl opacity-40" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={fadeInUp} className="relative order-2 md:order-1">
            <div className="aspect-[4/5] bg-gradient-to-br from-secondary-200 to-luxury-sand rounded-2xl overflow-hidden shadow-luxury">
              <div className="w-full h-full flex items-center justify-center text-8xl">
                ✨
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-6 order-1 md:order-2">
            <h2 className="luxury-heading text-4xl md:text-5xl font-bold text-luxury-charcoal">
              Crafted with care, made for you
            </h2>
            <div className="space-y-4 text-lg text-luxury-charcoal/80 leading-relaxed">
              <p>
                At ShopCOD, we believe that beauty and wellness should be simple, natural, and sustainable. Every product we create is thoughtfully crafted with premium ingredients sourced from nature.
              </p>
              <p>
                From our cosmetics that nourish your skin to our food products that delight your senses, we're committed to quality, transparency, and your well-being.
              </p>
            </div>
            <Link to="/about">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary"
              >
                Read Our Story
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Our Values Section */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="luxury-heading text-4xl md:text-5xl font-bold text-luxury-charcoal mb-4">
              What drives us
            </h2>
            <p className="text-lg text-luxury-charcoal/70 max-w-2xl mx-auto">
              Our commitment to excellence goes beyond products
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: "🌿",
                title: "Natural Ingredients",
                description: "100% natural, sustainably sourced ingredients in every product.",
              },
              {
                icon: "♻️",
                title: "Sustainability",
                description: "Eco-friendly packaging and carbon-neutral shipping.",
              },
              {
                icon: "✨",
                title: "Quality First",
                description: "Rigorous testing ensures exceptional quality every time.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="bg-white p-10 rounded-2xl shadow-soft hover:shadow-luxury transition-all duration-300"
              >
                <div className="text-6xl mb-6">{value.icon}</div>
                <h3 className="text-2xl font-semibold text-luxury-charcoal mb-4">
                  {value.title}
                </h3>
                <p className="text-luxury-charcoal/70 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <Link to="/values">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary"
              >
                Learn More About Our Values
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products - Cosmetics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="luxury-heading text-4xl font-bold text-luxury-charcoal mb-2">
              Cosmetics Collection
            </h2>
            <p className="text-luxury-charcoal/70">Nourish your skin with nature's finest</p>
          </div>
          <Link
            to="/shop?category=cosmetics"
            className="hidden md:block text-primary-500 hover:text-primary-600 font-medium transition-colors"
          >
            View All →
          </Link>
        </motion.div>

        {loading ? (
          <Loader />
        ) : (
          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {cosmetics.map((product) => (
              <motion.div key={product._id} variants={fadeInUp}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}

        <Link
          to="/shop?category=cosmetics"
          className="md:hidden block text-center mt-8 text-primary-600 font-semibold"
        >
          View All Cosmetics →
        </Link>
      </section>

      {/* Featured Products - Food */}
      <section className="bg-luxury-beige/50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <h2 className="luxury-heading text-4xl font-bold text-luxury-charcoal mb-2">
                Food Collection
              </h2>
              <p className="text-luxury-charcoal/70">Savor artisanal flavors and quality</p>
            </div>
            <Link
              to="/shop?category=food"
              className="hidden md:block text-secondary-600 hover:text-secondary-700 font-medium transition-colors"
            >
              View All →
            </Link>
          </motion.div>

          {loading ? (
            <Loader />
          ) : (
            <motion.div
              variants={stagger}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {food.map((product) => (
                <motion.div key={product._id} variants={fadeInUp}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}

          <Link
            to="/shop?category=food"
            className="md:hidden block text-center mt-8 text-secondary-600 font-semibold"
          >
            View All Food Products →
          </Link>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="luxury-heading text-4xl md:text-5xl font-bold text-luxury-charcoal mb-4">
            What our customers say
          </h2>
          <p className="text-lg text-luxury-charcoal/70">
            Join thousands of satisfied customers
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white p-8 rounded-2xl shadow-soft"
            >
              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-primary-500 text-xl">★</span>
                ))}
              </div>
              <p className="text-luxury-charcoal/80 mb-6 leading-relaxed italic">
                "{review.review}"
              </p>
              <p className="font-semibold text-luxury-charcoal">
                {review.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="bg-luxury-charcoal text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="luxury-heading text-4xl md:text-5xl font-bold">
              Ready to elevate your daily rituals?
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Discover our full collection and experience the difference quality makes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/shop">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 bg-white text-luxury-charcoal rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Shop Now
                </motion.button>
              </Link>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-all duration-300"
                >
                  Learn More
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
