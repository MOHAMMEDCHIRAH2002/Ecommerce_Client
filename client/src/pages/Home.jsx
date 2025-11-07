import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "../app/api";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Hero from "../components/Hero";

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
        setCosmetics(cosmeticsRes.data.slice(0, 4));
        setFood(foodRes.data.slice(0, 4));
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
      {/* Hero Section with Slider */}
      <Hero />
      {/* Our Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#283f1c' }}>
            Our Story
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#283f1c', opacity: 0.7 }}>
            Crafted with care, inspired by nature
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Gallery */}
          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-2 gap-6"
          >
            {/* Cosmetic Story Image */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden rounded-xl shadow-xl group"
            >
              <img
                src="/cosmetic_story.jpg"
                alt="Cosmetic Products"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 "
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>

            {/* Food Story Image */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden rounded-xl shadow-xl group mt-12"
            >
              <img
                src="/food_story.jpg"
                alt="Food Products"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-black/5 gradient-to-br from-gray-50 to-white p-8 rounded-xl  border border-gray-100">
              <div className="space-y-5">
                <div className="flex items-start space-x-3">
                  {/* <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1" style={{ backgroundColor: '#98c446' }}>
                    <span className="text-white text-sm font-bold">✓</span>
                  </div> */}
                  <div>
                    <h3 className="text-xl font-semibold mb-2" style={{ color: '#283f1c' }}>
                      Natural & Sustainable
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      At Vibio, we believe that beauty and wellness should be simple, natural, and sustainable. Every product we create is thoughtfully crafted with premium ingredients sourced from nature.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  {/* <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1" style={{ backgroundColor: '#3a9c49' }}>
                    <span className="text-white text-sm font-bold">✓</span>
                  </div> */}
                  <div>
                    <h3 className="text-xl font-semibold mb-2" style={{ color: '#283f1c' }}>
                      Quality First
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      From our cosmetics that nourish your skin to our food products that delight your senses, we're committed to quality, transparency, and your well-being.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  {/* <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1" style={{ backgroundColor: '#91c139' }}>
                    <span className="text-white text-sm font-bold">✓</span>
                  </div> */}
                  <div>
                    <h3 className="text-xl font-semibold mb-2" style={{ color: '#283f1c' }}>
                      Eco-Conscious
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Our commitment extends beyond products to eco-friendly packaging and sustainable practices that respect our planet.
                    </p>
                  </div>
                </div>
              </div>

              <Link to="/about" className="inline-block mt-8">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-9 md:px-11 py-1.5 md:py-2 border border-black/15 text-black text-sm md:text-base tracking-wide rounded-xl  hover:bg-white hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
                  
                >
                  Read Our Full Story
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Values Section */}
      {/* <section className="bg-cream py-24">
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
      </section> */}

      {/* Featured Products - Cosmetics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
        >
          <div className="flex items-baseline gap-4">
            <h2 className="text-3xl font-bold text-gray-900">Trending</h2>
            <span className="text-lg text-gray-400">Bestsellers</span>
            <span className="text-lg text-gray-400">Kits</span>
          </div>
          <Link
            to="/shop?category=cosmetics"
            className="hidden md:block text-gray-900 hover:text-gray-600 font-medium transition-colors text-sm"
          >
            Shop all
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {cosmetics.map((product, index) => (
              <motion.div key={product._id} variants={fadeInUp}>
                <ProductCard product={product} showDiscount={index === 3} />
              </motion.div>
            ))}
          </motion.div>
        )}

        <Link
          to="/shop?category=cosmetics"
          className="md:hidden block text-center mt-8 text-gray-900 font-semibold"
        >
          Shop all →
        </Link>
      </section>

      {/* Shop by Category Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900">Shop by Category</h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Cosmetics Category */}
          <motion.div variants={fadeInUp}>
            <Link to="/shop?category=cosmetics">
              <div className="group relative h-[500px] rounded-xl overflow-hidden cursor-pointer">
                <img
                  src="/Cosmetics_category.jpg"
                  alt="Cosmetics Category"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex justify-center border border-white bg-transparent group-hover:bg-white/90  px-6 py-3 rounded-xl transition-all duration-300">
                    <span className="text-white group-hover:text-gray-900 font-medium text-lg transition-colors duration-300">Cosmetics</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Food Category */}
          <motion.div variants={fadeInUp}>
            <Link to="/shop?category=food">
              <div className="group relative h-[500px] rounded-xl overflow-hidden cursor-pointer">
                <img
                  src="/Food_Category.jpg"
                  alt="Food Category"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex justify-center border border-white bg-transparent group-hover:bg-white/90  px-6 py-3 rounded-xl w-full transition-all duration-300">
                    <span className="text-white group-hover:text-gray-900 font-medium text-lg transition-colors duration-300">Food</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Products - Food */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between mb-12"
          >
            <div className="flex items-baseline gap-4">
              <h2 className="text-3xl font-bold text-gray-900">Food Collection</h2>
              <span className="text-lg text-gray-400">Popular</span>
              <span className="text-lg text-gray-400">New</span>
            </div>
            <Link
              to="/shop?category=food"
              className="hidden md:block text-gray-900 hover:text-gray-600 font-medium transition-colors text-sm"
            >
              Shop all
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
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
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
            className="md:hidden block text-center mt-8 text-gray-900 font-semibold"
          >
            Shop all →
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
            <h2 className="text-black luxury-heading text-4xl md:text-5xl font-bold">
              Ready to elevate your daily rituals?
            </h2>
            <p className="text-xl text-black/80 max-w-2xl mx-auto">
              Discover our full collection and experience the difference quality makes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/shop">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 bg-black text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Shop Now
                </motion.button>
              </Link>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 border border-black/80 text-black rounded-xl font-semibold hover:bg-white/10 transition-all duration-300"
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
