import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "../app/api";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Hero from "../components/Hero";

/* ── Fade-up entrance variant ────────────────────────────── */
const inView = {
  initial:    { opacity: 0, y: 32 },
  whileInView:{ opacity: 1, y: 0  },
  viewport:   { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
};

const staggerGrid = {
  initial:    {},
  whileInView:{ transition: { staggerChildren: 0.1 } },
  viewport:   { once: true },
};

const cardIn = {
  initial:    { opacity: 0, y: 28 },
  whileInView:{ opacity: 1, y: 0  },
  transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
};

/* ── Section heading component ───────────────────────────── */
function SectionHead({ label, title, subtitle, center = false }) {
  return (
    <motion.div {...inView} className={center ? "text-center" : ""}>
      {label && <span className="section-label">{label}</span>}
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
          fontWeight: 400,
          color: "var(--text-dark)",
          lineHeight: 1.15,
          marginBottom: subtitle ? "0.75rem" : 0,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 300, color: "var(--text-muted)", maxWidth: center ? 480 : "100%", margin: center ? "0 auto" : undefined }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

/* ── Trust bar icons ─────────────────────────────────────── */
const trustItems = [
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="var(--green-primary)" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M5 12H3l9-9 9 9h-2v8a1 1 0 01-1 1H6a1 1 0 01-1-1v-8z"/><path d="M9 21V9h6v12"/>
      </svg>
    ),
    title: "Free Delivery",
    desc: "On all orders nationwide",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="var(--green-primary)" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
    title: "Eco Certified",
    desc: "Sustainably sourced & packaged",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="var(--green-primary)" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
      </svg>
    ),
    title: "30-Day Returns",
    desc: "Hassle-free return policy",
  },
];

/* ── Testimonials data ───────────────────────────────────── */
const reviews = [
  { name: "Nadia A.", title: "Verified Buyer", rating: 5, text: "Incredibly pure ingredients — my skin has never felt better. The body milk is now a permanent fixture in my morning ritual." },
  { name: "Karim L.", title: "Verified Buyer", rating: 5, text: "The food selection is exceptional. Every product feels genuinely hand-picked. Fast delivery, beautiful packaging." },
  { name: "Fatima O.", title: "Verified Buyer", rating: 5, text: "Finally a brand that delivers on its promise. Natural, effective, and the customer service is wonderful." },
];

/* ── Main component ──────────────────────────────────────── */
export default function Home() {
  const [cosmetics, setCosmetics] = useState([]);
  const [food, setFood]           = useState([]);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const [cr, fr] = await Promise.all([
          api.get("/products", { params: { category: "cosmetics", sort: "-createdAt" } }),
          api.get("/products", { params: { category: "food",      sort: "-createdAt" } }),
        ]);
        setCosmetics(cr.data.slice(0, 4));
        setFood(fr.data.slice(0, 4));
      } catch (e) { console.error("Failed to fetch featured products:", e); }
      finally { setLoading(false); }
    };
    fetchFeatured();
  }, []);

  return (
    <div style={{ backgroundColor: "var(--bg-primary)" }}>

      {/* ══ 1. HERO ══════════════════════════════════════ */}
      <Hero />

      {/* ══ 2. TRUST BAR ════════════════════════════════ */}
      <section
        style={{
          backgroundColor: "var(--bg-warm-white)",
          borderTop: "1px solid var(--border-soft)",
          borderBottom: "1px solid var(--border-soft)",
        }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {trustItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.55 }}
                className="flex items-center gap-4 py-7 px-8"
                style={{
                  borderRight: i < 2 ? "1px solid var(--border-soft)" : "none",
                  borderBottom: "none",
                }}
              >
                <div
                  className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "var(--green-mist)" }}
                >
                  {item.icon}
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 500, color: "var(--text-dark)" }}>
                    {item.title}
                  </p>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "12.5px", fontWeight: 300, color: "var(--text-muted)" }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 3. FEATURED CATEGORIES ══════════════════════ */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--bg-primary)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <SectionHead label="Browse by Category" title="What are you looking for?" />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              { img: "/Cosmetics_category.jpg", label: "Cosmetics",  sub: "Natural skincare & beauty",     to: "/shop?category=cosmetics", accent: "var(--green-primary)" },
              { img: "/Food_Category.jpg",      label: "Food & Tea",  sub: "Organic food & fine teas",      to: "/shop?category=food",       accent: "var(--walnut)"       },
            ].map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.14, duration: 0.7 }}
              >
                <Link to={cat.to}>
                  <div
                    className="group relative overflow-hidden cursor-pointer"
                    style={{ height: 440, borderRadius: 20 }}
                  >
                    {/* Image */}
                    <motion.img
                      src={cat.img}
                      alt={cat.label}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                    />

                    {/* Gradient overlay */}
                    <div
                      className="absolute inset-0 transition-opacity duration-400"
                      style={{ background: "linear-gradient(to top, rgba(30,40,32,0.72) 0%, rgba(30,40,32,0.12) 55%, transparent 100%)" }}
                    />

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <span className="label-cinzel" style={{ color: "rgba(255,255,255,0.65)", fontSize: "10px" }}>
                        {cat.sub}
                      </span>
                      <h3
                        className="mt-1 mb-4"
                        style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 400, color: "white", lineHeight: 1.1 }}
                      >
                        {cat.label}
                      </h3>

                      <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2"
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "13px",
                          fontWeight: 500,
                          letterSpacing: "0.06em",
                          color: "rgba(255,255,255,0.85)",
                          textTransform: "uppercase",
                        }}
                      >
                        Shop now
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                        </svg>
                      </motion.span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 4. MOST LOVED — COSMETICS ══════════════════ */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--bg-secondary)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-14">
            <SectionHead
              label="Most Loved"
              title="Bestselling Cosmetics"
              subtitle="Our customers' all-time favourites, now available for you."
            />
            <Link to="/shop?category=cosmetics" className="btn-ghost hidden md:inline-flex" style={{ flexShrink: 0, marginBottom: 4 }}>
              View All
            </Link>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <motion.div
              variants={staggerGrid}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {cosmetics.map((p, i) => (
                <motion.div key={p._id} variants={cardIn}>
                  <ProductCard product={p} showDiscount={i === 3} />
                </motion.div>
              ))}
            </motion.div>
          )}

          <div className="text-center mt-10 md:hidden">
            <Link to="/shop?category=cosmetics" className="btn-ghost">View All Cosmetics</Link>
          </div>
        </div>
      </section>

      {/* ══ 5. BRAND STORY STRIP ═══════════════════════ */}
      <section
        className="relative overflow-hidden py-24 px-6"
        style={{ backgroundColor: "var(--bg-dark)" }}
      >
        {/* Faint leaf silhouette bg */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='60' cy='60' rx='22' ry='50' fill='%23ffffff'/%3E%3C/svg%3E")`,
            backgroundSize: "120px 120px",
          }}
        />

        <div className="relative max-w-5xl mx-auto lg:grid lg:grid-cols-2 gap-20 items-center">
          <motion.div {...inView}>
            <span className="section-label" style={{ color: "var(--green-pale)", opacity: 0.7 }}>Our Philosophy</span>
            <blockquote
              className="mt-3 mb-8"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "rgba(255,255,255,0.88)",
                lineHeight: 1.3,
              }}
            >
              "Nature provides the finest ingredients. Our role is simply to honour them."
            </blockquote>

            <div className="h-px mb-8" style={{ backgroundColor: "rgba(255,255,255,0.1)", maxWidth: 300 }} />

            <p
              className="mb-8"
              style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 300, color: "rgba(255,255,255,0.55)", lineHeight: 1.9, maxWidth: 420 }}
            >
              Founded on the belief that beauty and wellness should be accessible, transparent, and kind to our planet. Every product we create undergoes rigorous natural formulation.
            </p>
            <Link to="/about">
              <button className="btn-ghost" style={{ borderColor: "rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.8)" }}>
                Read Our Story
              </button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mt-14 lg:mt-0"
          >
            <img
              src="/cosmetic_story.jpg"
              alt="Our Story"
              style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: 16, opacity: 0.85 }}
            />
            <div
              className="absolute -bottom-4 -left-4 w-full h-full pointer-events-none"
              style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16 }}
            />
          </motion.div>
        </div>
      </section>

      {/* ══ 6. FOOD COLLECTION ══════════════════════════ */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--bg-primary)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-14">
            <SectionHead
              label="Food Collection"
              title="Organic & Artisan Food"
              subtitle="Thoughtfully curated — from mountain teas to cold-pressed oils."
            />
            <Link to="/shop?category=food" className="btn-ghost hidden md:inline-flex" style={{ flexShrink: 0, marginBottom: 4 }}>
              View All
            </Link>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <motion.div
              variants={staggerGrid}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {food.map((p) => (
                <motion.div key={p._id} variants={cardIn}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </motion.div>
          )}

          <div className="text-center mt-10 md:hidden">
            <Link to="/shop?category=food" className="btn-ghost">View All Food</Link>
          </div>
        </div>
      </section>

      {/* ══ 7. TESTIMONIALS ════════════════════════════ */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--bg-secondary)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <SectionHead
              label="Customer Stories"
              title="Words from our community"
              subtitle="Thousands of happy customers trust Vibio for their daily rituals."
              center
            />
          </div>

          <motion.div
            variants={staggerGrid}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {reviews.map((r, i) => (
              <motion.div
                key={i}
                variants={cardIn}
                style={{
                  backgroundColor: "var(--bg-warm-white)",
                  borderRadius: 20,
                  border: "1px solid var(--border-soft)",
                  padding: "2rem",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                {/* Open quote */}
                <div
                  className="mb-4"
                  style={{ fontFamily: "var(--font-display)", fontSize: "4rem", color: "var(--green-mist)", lineHeight: 1, fontWeight: 300 }}
                >
                  "
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(r.rating)].map((_, j) => (
                    <svg key={j} width="14" height="14" fill="var(--green-primary)" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>

                {/* Review text */}
                <p
                  className="mb-6"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.05rem",
                    fontStyle: "italic",
                    fontWeight: 400,
                    color: "var(--text-body)",
                    lineHeight: 1.65,
                  }}
                >
                  {r.text}
                </p>

                {/* Reviewer */}
                <div className="flex items-center gap-3 pt-5" style={{ borderTop: "1px solid var(--border-soft)" }}>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-medium"
                    style={{ backgroundColor: "var(--green-light)", fontFamily: "var(--font-body)" }}
                  >
                    {r.name[0]}
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 500, color: "var(--text-dark)" }}>
                      {r.name}
                    </p>
                    <p style={{ fontFamily: "var(--font-label)", fontSize: "9px", letterSpacing: "0.1em", color: "var(--green-light)", textTransform: "uppercase" }}>
                      {r.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ 8. NEWSLETTER ══════════════════════════════ */}
      <section
        className="relative overflow-hidden py-28 px-6"
        style={{ backgroundColor: "var(--bg-dark)" }}
      >
        {/* Botanical corner decorations */}
        <BotanicalLeft />
        <BotanicalRight />

        <motion.div {...inView} className="relative max-w-lg mx-auto text-center">
          <span className="section-label" style={{ color: "var(--green-pale)", opacity: 0.65 }}>
            Stay Rooted
          </span>
          <h2
            className="mt-2 mb-4"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "rgba(255,255,255,0.9)",
              lineHeight: 1.2,
            }}
          >
            Join the Vibio ritual
          </h2>
          <p
            className="mb-10"
            style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 300, color: "rgba(255,255,255,0.45)", lineHeight: 1.8 }}
          >
            New arrivals, seasonal collections, and gentle care tips — delivered thoughtfully to your inbox.
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="flex gap-0 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              required
              className="flex-1 px-5 py-3.5"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                fontWeight: 300,
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRight: "none",
                borderRadius: "100px 0 0 100px",
                color: "rgba(255,255,255,0.85)",
                outline: "none",
              }}
            />
            <button
              type="submit"
              className="btn-organic"
              style={{ borderRadius: "0 100px 100px 0", paddingLeft: "1.5rem", paddingRight: "1.5rem", flexShrink: 0 }}
            >
              Subscribe
            </button>
          </form>

          <p
            className="mt-5"
            style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "rgba(255,255,255,0.3)", fontWeight: 300 }}
          >
            No spam, ever. Unsubscribe anytime.
          </p>
        </motion.div>
      </section>
    </div>
  );
}

/* ── Botanical decorations ───────────────────────────────── */
function BotanicalLeft() {
  return (
    <svg
      className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
      width="120" height="300" viewBox="0 0 120 300" fill="none"
      style={{ opacity: 0.08 }}
    >
      <ellipse cx="20" cy="150" rx="55" ry="120" transform="rotate(-15 20 150)" fill="white"/>
      <ellipse cx="60" cy="80" rx="35" ry="70" transform="rotate(10 60 80)" fill="white"/>
      <ellipse cx="30" cy="220" rx="40" ry="80" transform="rotate(-25 30 220)" fill="white"/>
    </svg>
  );
}

function BotanicalRight() {
  return (
    <svg
      className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
      width="120" height="300" viewBox="0 0 120 300" fill="none"
      style={{ opacity: 0.08 }}
    >
      <ellipse cx="100" cy="150" rx="55" ry="120" transform="rotate(15 100 150)" fill="white"/>
      <ellipse cx="60" cy="80" rx="35" ry="70" transform="rotate(-10 60 80)" fill="white"/>
      <ellipse cx="90" cy="220" rx="40" ry="80" transform="rotate(25 90 220)" fill="white"/>
    </svg>
  );
}
