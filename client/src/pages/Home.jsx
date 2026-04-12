import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "../app/api";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Hero from "../components/Hero";

/* ─── shared animation presets ─── */
const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55 },
};

const staggerGrid = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true, amount: 0.1 },
};

const cardFade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

/* ─── section-header helper ─── */
function SectionHeader({ pill, title, subtitle, linkTo, linkLabel = "See All" }) {
  return (
    <div className="flex items-end justify-between mb-8">
      <div className="space-y-1.5">
        {pill && (
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase"
            style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2F6F4E]" />
            {pill}
          </span>
        )}
        <h2
          className="font-bold text-[#1A1A1A] leading-tight"
          style={{ fontSize: "clamp(1.4rem, 2.6vw, 2rem)" }}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="text-[14px] text-[#6B7280]">{subtitle}</p>
        )}
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="hidden sm:flex items-center gap-1.5 text-[13px] font-semibold hover:opacity-70 transition-opacity shrink-0 mb-1"
          style={{ color: "#2F6F4E" }}
        >
          {linkLabel}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </div>
  );
}

/* ─── review card ─── */
const REVIEWS = [
  {
    name: "Sarah M.",
    role: "Skincare enthusiast",
    review: "The quality is exceptional. These products have genuinely transformed my daily routine.",
    rating: 5,
    avatar: "SM",
  },
  {
    name: "James K.",
    role: "Coffee lover",
    review: "Natural ingredients, beautiful packaging, and fast delivery. Highly recommend to everyone!",
    rating: 5,
    avatar: "JK",
  },
  {
    name: "Emma L.",
    role: "Wellness blogger",
    review: "Finally found a brand that truly aligns with my values. Love absolutely everything about it.",
    rating: 5,
    avatar: "EL",
  },
];

/* ─────────────────── MAIN PAGE ─────────────────── */

export default function Home({ onCartOpen }) {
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
      } catch {
        /* silent */
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div style={{ fontFamily: "'Inter','Poppins',sans-serif", backgroundColor: "#fff" }}>

      {/* ══════════════════ HERO ══════════════════ */}
      <Hero featuredProducts={cosmetics} />

      {/* ══════════════════ OUR STORY ══════════════════ */}
      <section className="px-4 sm:px-6 lg:px-8 py-20" style={{ backgroundColor: "#F7F9F8" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Images */}
            <motion.div {...fadeUp} className="grid grid-cols-2 gap-4">
              {["/cosmetic_story.jpg", "/food_story.jpg"].map((src, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.35 }}
                  className={`relative overflow-hidden rounded-2xl shadow-sm ${i === 1 ? "mt-8" : ""}`}
                  style={{ aspectRatio: "4/5" }}
                >
                  <img
                    src={src}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
                </motion.div>
              ))}
            </motion.div>

            {/* Text */}
            <motion.div {...fadeUp} className="space-y-6">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase"
                style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2F6F4E]" />
                Our Story
              </span>
              <h2
                className="font-bold text-[#1A1A1A] leading-tight"
                style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
              >
                Crafted with care,<br />inspired by nature
              </h2>

              <div className="space-y-5">
                {[
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
                        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                      </svg>
                    ),
                    title: "Natural & Sustainable",
                    body: "At Vibio, beauty and wellness should be simple, natural, and sustainable. Every product is thoughtfully crafted with premium ingredients sourced from nature.",
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    ),
                    title: "Quality First",
                    body: "From nourishing cosmetics to delightful food products, we commit to quality, transparency, and your well-being in every single batch.",
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                        <polyline points="17 6 23 6 23 12" />
                      </svg>
                    ),
                    title: "Eco-Conscious",
                    body: "Eco-friendly packaging and sustainable practices that respect our planet — because good products should leave a good footprint.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#1A1A1A] text-[15px] mb-0.5">{item.title}</h4>
                      <p className="text-[13px] text-[#6B7280] leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-7 py-3 rounded-full border-2 text-[14px] font-semibold transition-all duration-300 hover:text-white"
                  style={{ borderColor: "#2F6F4E", color: "#2F6F4E" }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#2F6F4E"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
                >
                  Read Our Full Story
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════ TRENDING PRODUCTS ══════════════════ */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            pill="New Arrivals"
            title="Trending Cosmetics"
            subtitle="Our most loved skincare & beauty picks this season"
            linkTo="/shop?category=cosmetics"
            linkLabel="Shop All"
          />
          {loading ? (
            <Loader />
          ) : (
            <motion.div
              variants={staggerGrid}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
            >
              {cosmetics.map((product, i) => (
                <motion.div key={product._id} variants={cardFade}>
                  <ProductCard product={product} showDiscount={i === 0} />
                </motion.div>
              ))}
            </motion.div>
          )}
          <div className="mt-6 sm:hidden text-center">
            <Link
              to="/shop?category=cosmetics"
              className="text-[13px] font-semibold"
              style={{ color: "#2F6F4E" }}
            >
              Shop all cosmetics →
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════ SHOP BY CATEGORY ══════════════════ */}
      <section className="px-4 sm:px-6 lg:px-8 py-20" style={{ backgroundColor: "#F7F9F8" }}>
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            pill="Explore"
            title="Shop by Category"
            subtitle="Find exactly what your body and soul needs"
          />
          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                src: "/Cosmetics_category.jpg",
                label: "Cosmetics",
                sub: "Skincare · Beauty · Wellness",
                path: "/shop?category=cosmetics",
              },
              {
                src: "/Food_Category.jpg",
                label: "Coffee & Tea",
                sub: "Coffee · Herbal Tea · Natural Blends",
                path: "/shop?category=food",
              },
            ].map((cat) => (
              <Link key={cat.label} to={cat.path}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                  className="group relative overflow-hidden rounded-3xl"
                  style={{ height: "clamp(260px, 30vw, 400px)" }}
                >
                  <img
                    src={cat.src}
                    alt={cat.label}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Gradient */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent" />
                  {/* Label */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white font-bold text-xl mb-0.5">{cat.label}</h3>
                    <p className="text-white/70 text-[13px] mb-3">{cat.sub}</p>
                    <span
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[12px] font-semibold text-white border border-white/40 backdrop-blur-sm group-hover:bg-white group-hover:text-[#2F6F4E] transition-all duration-300"
                    >
                      Shop Now
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ FOOD & COFFEE COLLECTION ══════════════════ */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            pill="Natural Blends"
            title="Coffee & Tea Collection"
            subtitle="Premium natural beverages for your daily ritual"
            linkTo="/shop?category=food"
            linkLabel="Shop All"
          />
          {loading ? (
            <Loader />
          ) : (
            <motion.div
              variants={staggerGrid}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
            >
              {food.map((product) => (
                <motion.div key={product._id} variants={cardFade}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* ══════════════════ VALUES STRIP ══════════════════ */}
      <section className="px-4 sm:px-6 lg:px-8 py-12" style={{ backgroundColor: "#EAF4EF" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                ),
                title: "100% Natural",
                body: "Ingredients from nature",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
                title: "Quality Assured",
                body: "Rigorously tested batches",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="1" y="3" width="15" height="13" rx="2" />
                    <path d="M16 8h4l3 5v3h-7V8z" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                ),
                title: "Fast Delivery",
                body: "Cash on delivery available",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                ),
                title: "Eco Packaging",
                body: "Planet-friendly materials",
              },
            ].map((v, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex flex-col items-center text-center gap-3 p-4"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: "#fff", color: "#2F6F4E" }}
                >
                  {v.icon}
                </div>
                <div>
                  <p className="font-bold text-[#1A1A1A] text-[14px]">{v.title}</p>
                  <p className="text-[12px] text-[#6B7280] mt-0.5">{v.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ REVIEWS ══════════════════ */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            pill="Testimonials"
            title="What our customers say"
            subtitle="Join thousands of happy Vibio customers"
          />
          <div className="grid sm:grid-cols-3 gap-5">
            {REVIEWS.map((r, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-[#E2E8E5] hover:border-[#6FAF8F] hover:shadow-md transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#2F6F4E">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                {/* Quote */}
                <p className="text-[13px] text-[#6B7280] leading-relaxed mb-4 italic">
                  "{r.review}"
                </p>
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-bold text-white shrink-0"
                    style={{ backgroundColor: "#2F6F4E" }}
                  >
                    {r.avatar}
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#1A1A1A]">{r.name}</p>
                    <p className="text-[11px] text-[#6B7280]">{r.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ CTA BANNER ══════════════════ */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-3xl px-8 sm:px-16 py-14 text-center"
            style={{ backgroundColor: "#2F6F4E" }}
          >
            {/* Soft decorative circles */}
            <div
              className="absolute -top-16 -left-16 w-48 h-48 rounded-full opacity-10"
              style={{ backgroundColor: "#fff" }}
            />
            <div
              className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full opacity-10"
              style={{ backgroundColor: "#fff" }}
            />
            <div className="relative z-10 space-y-4 max-w-xl mx-auto">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase"
                style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#fff" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                Limited Time
              </span>
              <h2
                className="font-bold text-white leading-tight"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2.4rem)" }}
              >
                Ready to elevate your daily rituals?
              </h2>
              <p className="text-white/75 text-[14px] leading-relaxed">
                Discover our full collection and experience the difference quality makes.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <Link to="/shop">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-8 py-3 rounded-full bg-white font-semibold text-[14px] transition-all duration-300 hover:shadow-lg"
                    style={{ color: "#2F6F4E" }}
                  >
                    Shop Now
                  </motion.button>
                </Link>
                <Link to="/about">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-8 py-3 rounded-full font-semibold text-[14px] border-2 border-white/40 text-white transition-all duration-300 hover:border-white"
                  >
                    Learn More
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
