import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { api } from "../app/api";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Hero from "../components/Hero";

/* ─── shared animation presets ─── */
const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const staggerGrid = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.09 } },
  viewport: { once: true, amount: 0.08 },
};

const cardFade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
};

/* ─── Tilt image card ─── */
function TiltImage({ src, offset = false }) {
  const ref = useRef(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sRotX = useSpring(rotX, { stiffness: 160, damping: 22 });
  const sRotY = useSpring(rotY, { stiffness: 160, damping: 22 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rotX.set(-y * 9);
    rotY.set(x * 9);
  };

  const handleMouseLeave = () => {
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: sRotX,
        rotateY: sRotY,
        transformPerspective: 900,
        aspectRatio: "4/5",
        marginTop: offset ? "2rem" : 0,
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: "0 4px 18px rgba(0,0,0,0.10)",
        willChange: "transform",
        transition: "box-shadow 0.35s ease",
      }}
      whileHover={{
        boxShadow: "0 18px 48px rgba(0,0,0,0.18)",
        transition: { duration: 0.3 },
      }}
      className="relative group"
    >
      <img
        src={src}
        alt=""
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        draggable={false}
      />
      {/* Gradient overlay — deepens on hover */}
      <div
        className="absolute inset-0 transition-opacity duration-400"
        style={{
          background:
            "linear-gradient(to top, rgba(10,25,18,0.30) 0%, rgba(10,25,18,0.06) 50%, rgba(0,0,0,0) 100%)",
        }}
      />
      {/* Subtle edge shimmer on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
    </motion.div>
  );
}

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
          style={{ fontSize: "clamp(1.4rem, 2.6vw, 2rem)", letterSpacing: "-0.018em" }}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="text-[13.5px]" style={{ color: "#6B7280" }}>{subtitle}</p>
        )}
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="hidden sm:flex items-center gap-1.5 text-[13px] font-semibold transition-all duration-200 shrink-0 mb-1 hover:gap-2.5"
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

/* ─── review data ─── */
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

            {/* Tilt images */}
            <motion.div
              {...fadeUp}
              className="grid grid-cols-2 gap-4"
              style={{ perspective: 900 }}
            >
              {[
                { src: "/cosmetic_story.jpg", offset: false },
                { src: "/food_story.jpg", offset: true },
              ].map((item, i) => (
                <TiltImage key={i} src={item.src} offset={item.offset} />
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
                style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", letterSpacing: "-0.022em" }}
              >
                Crafted with care,<br />inspired by nature
              </h2>

              <div className="space-y-4">
                {[
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
                        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                      </svg>
                    ),
                    title: "Natural & Sustainable",
                    body: "At Vibio, beauty and wellness should be simple, natural, and sustainable. Every product is thoughtfully crafted with premium ingredients sourced from nature.",
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    ),
                    title: "Quality First",
                    body: "From nourishing cosmetics to delightful food products, we commit to quality, transparency, and your well-being in every single batch.",
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                        <polyline points="17 6 23 6 23 12" />
                      </svg>
                    ),
                    title: "Eco-Conscious",
                    body: "Eco-friendly packaging and sustainable practices that respect our planet — because good products should leave a good footprint.",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex gap-4 group/feature"
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 6 }}
                      transition={{ duration: 0.22, type: "spring", stiffness: 340 }}
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: "#EAF4EF",
                        color: "#2F6F4E",
                        boxShadow: "0 2px 8px rgba(47,111,78,0.10)",
                        transition: "background-color 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#2F6F4E";
                        e.currentTarget.style.color = "#fff";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "#EAF4EF";
                        e.currentTarget.style.color = "#2F6F4E";
                      }}
                    >
                      {item.icon}
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-[#1A1A1A] text-[15px] mb-0.5">{item.title}</h4>
                      <p className="text-[13px] text-[#6B7280] leading-relaxed">{item.body}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: "0 6px 20px rgba(47,111,78,0.18)" }}
                  whileTap={{ scale: 0.97 }}
                  className="px-7 py-3 rounded-full border-2 text-[13.5px] font-semibold transition-all duration-250"
                  style={{ borderColor: "#2F6F4E", color: "#2F6F4E" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#2F6F4E";
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = "#2F6F4E";
                  }}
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
                accent: "rgba(47,111,78,0.65)",
              },
              {
                src: "/Food_Category.jpg",
                label: "Coffee & Tea",
                sub: "Coffee · Herbal Tea · Natural Blends",
                path: "/shop?category=food",
                accent: "rgba(30,60,40,0.65)",
              },
            ].map((cat) => (
              <Link key={cat.label} to={cat.path}>
                <motion.div
                  whileHover={{ scale: 1.015 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative overflow-hidden rounded-3xl cursor-pointer"
                  style={{ height: "clamp(260px, 30vw, 420px)" }}
                >
                  {/* Image */}
                  <img
                    src={cat.src}
                    alt={cat.label}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    draggable={false}
                  />

                  {/* Cinematic gradient — deepens on hover */}
                  <div
                    className="absolute inset-0 transition-opacity duration-400"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(8,22,14,0.78) 0%, rgba(8,22,14,0.20) 52%, rgba(0,0,0,0) 100%)",
                    }}
                  />
                  {/* Hover overlay darkening */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(8,22,14,0.24) 0%, rgba(0,0,0,0.12) 100%)",
                    }}
                  />

                  {/* Label block — slides up on hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-7 translate-y-1 group-hover:translate-y-0 transition-transform duration-350 ease-out">
                    <p className="text-white/65 text-[12.5px] mb-1 font-medium">{cat.sub}</p>
                    <h3
                      className="text-white font-bold mb-4"
                      style={{ fontSize: "clamp(1.1rem, 2vw, 1.45rem)", letterSpacing: "-0.01em" }}
                    >
                      {cat.label}
                    </h3>
                    <span
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[12px] font-semibold text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#2F6F4E]"
                      style={{
                        border: "1.5px solid rgba(255,255,255,0.45)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        backgroundColor: "rgba(255,255,255,0.10)",
                      }}
                    >
                      Shop Now
                      <motion.svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className="transition-transform duration-250 group-hover:translate-x-0.5"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </motion.svg>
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
          ) : food.length === 0 ? (
            /* Graceful empty state — no single-card emptiness */
            <div
              className="flex flex-col items-center justify-center py-16 rounded-2xl text-center"
              style={{ backgroundColor: "#F7F9F8", border: "1px solid #E2E8E5" }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: "#EAF4EF" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2F6F4E" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M17 8h1a4 4 0 0 1 0 8h-1" />
                  <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
                  <line x1="6" y1="2" x2="6" y2="4" />
                  <line x1="10" y1="2" x2="10" y2="4" />
                  <line x1="14" y1="2" x2="14" y2="4" />
                </svg>
              </div>
              <p className="font-semibold text-[#1A1A1A] mb-1">Coming soon</p>
              <p className="text-[13px]" style={{ color: "#6B7280" }}>
                New coffee & tea products are being added.
              </p>
            </div>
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
      <section
        className="px-4 sm:px-6 lg:px-8 py-14"
        style={{
          background: "linear-gradient(135deg, #EAF4EF 0%, #F2F9F5 60%, #EAF4EF 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                ),
                title: "100% Natural",
                body: "Ingredients from nature",
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
                title: "Quality Assured",
                body: "Rigorously tested batches",
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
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
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center gap-3 p-4"
              >
                <motion.div
                  whileHover={{ scale: 1.12, rotate: 8, backgroundColor: "#2F6F4E" }}
                  transition={{ duration: 0.22, type: "spring", stiffness: 340 }}
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{
                    backgroundColor: "#fff",
                    color: "#2F6F4E",
                    boxShadow: "0 2px 10px rgba(47,111,78,0.12)",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "#2F6F4E"; }}
                >
                  {v.icon}
                </motion.div>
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
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.26 } }}
                className="rounded-2xl p-6 border transition-colors duration-300 flex flex-col gap-4"
                style={{
                  background: "linear-gradient(148deg, #ffffff 0%, #F8FBF9 100%)",
                  borderColor: "#E2E8E5",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.03)",
                  transition: "box-shadow 0.28s ease, border-color 0.28s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#9BD4B4";
                  e.currentTarget.style.boxShadow =
                    "0 10px 32px rgba(47,111,78,0.12), 0 2px 8px rgba(0,0,0,0.04)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#E2E8E5";
                  e.currentTarget.style.boxShadow =
                    "0 2px 8px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.03)";
                }}
              >
                {/* Quote mark */}
                <svg width="22" height="16" viewBox="0 0 22 16" fill="none" style={{ opacity: 0.18 }}>
                  <path d="M0 16V9.6C0 4.267 2.933 1.2 8.8 0l1.2 2C7.2 2.8 5.6 4.4 5.2 7.2H9.6V16H0zm12.4 0V9.6C12.4 4.267 15.333 1.2 21.2 0l1.2 2C19.6 2.8 18 4.4 17.6 7.2H22V16H12.4z" fill="#2F6F4E" />
                </svg>

                {/* Stars */}
                <div className="flex gap-0.5">
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <svg key={s} width="13" height="13" viewBox="0 0 24 24" fill="#2F6F4E">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[13px] text-[#4B5563] leading-relaxed italic flex-1">
                  "{r.review}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-1" style={{ borderTop: "1px solid #F0F4F2" }}>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[11.5px] font-bold text-white shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #2F6F4E 0%, #3A8A60 100%)",
                      boxShadow: "0 0 0 2px #fff, 0 0 0 3.5px rgba(47,111,78,0.22)",
                    }}
                  >
                    {r.avatar}
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#1A1A1A]">{r.name}</p>
                    <p className="text-[11px] text-[#9CA3AF]">{r.role}</p>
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
            className="relative overflow-hidden rounded-3xl px-8 sm:px-16 py-16 text-center"
            style={{
              background: "linear-gradient(135deg, #1E5C3A 0%, #2F6F4E 45%, #3A8A60 100%)",
            }}
          >
            {/* Breathing decorative circles */}
            <motion.div
              animate={{ scale: [1, 1.18, 1], opacity: [0.10, 0.20, 0.10] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-20 -left-20 w-64 h-64 rounded-full pointer-events-none"
              style={{ backgroundColor: "#fff" }}
            />
            <motion.div
              animate={{ scale: [1.1, 1, 1.1], opacity: [0.07, 0.16, 0.07] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full pointer-events-none"
              style={{ backgroundColor: "#fff" }}
            />
            <motion.div
              animate={{ scale: [1, 1.25, 1], opacity: [0.05, 0.12, 0.05] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
              className="absolute top-1/2 right-1/3 -translate-y-1/2 w-32 h-32 rounded-full pointer-events-none"
              style={{ backgroundColor: "#fff" }}
            />
            {/* Subtle radial glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 70%)",
              }}
            />

            <div className="relative z-10 space-y-5 max-w-xl mx-auto">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase"
                style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#fff" }}
              >
                <motion.span
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-white"
                />
                Limited Time
              </span>
              <h2
                className="font-bold text-white leading-tight"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2.4rem)", letterSpacing: "-0.02em" }}
              >
                Ready to elevate your daily rituals?
              </h2>
              <p className="leading-relaxed" style={{ fontSize: 14, color: "rgba(255,255,255,0.78)" }}>
                Discover our full collection and experience the difference quality makes.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <Link to="/shop">
                  <motion.button
                    whileHover={{
                      scale: 1.04,
                      boxShadow: "0 10px 30px rgba(255,255,255,0.22)",
                    }}
                    whileTap={{ scale: 0.97 }}
                    className="px-8 py-3 rounded-full bg-white font-semibold text-[13.5px] transition-all duration-250"
                    style={{ color: "#2F6F4E", boxShadow: "0 4px 14px rgba(0,0,0,0.12)" }}
                  >
                    Shop Now
                  </motion.button>
                </Link>
                <Link to="/about">
                  <motion.button
                    whileHover={{
                      scale: 1.04,
                      backgroundColor: "rgba(255,255,255,0.15)",
                    }}
                    whileTap={{ scale: 0.97 }}
                    className="px-8 py-3 rounded-full font-semibold text-[13.5px] text-white transition-all duration-250"
                    style={{
                      border: "1.5px solid rgba(255,255,255,0.40)",
                      backdropFilter: "blur(8px)",
                      WebkitBackdropFilter: "blur(8px)",
                    }}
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
