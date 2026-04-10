import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Coffee, Leaf, Sparkles, Star } from "lucide-react";
import { api } from "../app/api";
import Hero from "../components/Hero";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";

/* ── Reusable animation variants ─────────────────────────── */
const fadeUp = {
  initial:    { opacity: 0, y: 36 },
  whileInView:{ opacity: 1, y: 0  },
  viewport:   { once: true, amount: 0.22 },
  transition: { duration: 0.68, ease: [0.4, 0, 0.2, 1] },
};

const staggerContainer = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.13 } },
};

const staggerItem = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
};

/* ── Animated counter ─────────────────────────────────────── */
function AnimatedCounter({ target, suffix = "" }) {
  const ref        = useRef(null);
  const inView     = useInView(ref, { once: true, amount: 0.6 });
  const motionVal  = useMotionValue(0);
  const springVal  = useSpring(motionVal, { stiffness: 80, damping: 22 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const num = parseFloat(target.replace(/[^0-9.]/g, ""));
    motionVal.set(num);
  }, [inView, target, motionVal]);

  useEffect(() => {
    return springVal.on("change", (v) => {
      const rounded = target.includes(".") ? v.toFixed(1) : Math.round(v);
      setDisplay(`${rounded}${suffix}`);
    });
  }, [springVal, suffix, target]);

  return <span ref={ref}>{display}</span>;
}

/* ── Data ────────────────────────────────────────────────── */
const categoryCards = [
  {
    title:    "Face Clean Rituals",
    subtitle: "Botanical cleansers and creams for soft, renewed skin.",
    image:    "/Cosmetics_category.jpg",
    to:       "/shop?category=cosmetics",
  },
  {
    title:    "Natural Coffee Rituals",
    subtitle: "Roasted blends curated for a grounded, elegant morning.",
    image:    "/food_story.jpg",
    to:       "/shop?category=food",
  },
  {
    title:    "Herbal Tea Essentials",
    subtitle: "Comforting tea selections designed for calmer evenings.",
    image:    "/cosmetic_story.jpg",
    to:       "/shop?category=food",
  },
];

const galleryCards = [
  { image: "/cosmetic_story.jpg",    label: "Skin Ritual"  },
  { image: "/food_story.jpg",        label: "Coffee Mood"  },
  { image: "/Cosmetics_category.jpg",label: "Soft Texture" },
  { image: "/Food_Category.jpg",     label: "Tea Moment"   },
];

const reviews = [
  {
    name:   "Christina Remington",
    role:   "Happy Customer",
    review: "The textures feel premium, the fragrance is subtle, and the packaging looks far more expensive than expected.",
  },
  {
    name:   "Nadia Moore",
    role:   "Daily Ritual Lover",
    review: "The skincare line looks editorial on my shelf and the tea blend genuinely feels like a calming end-of-day ritual.",
  },
  {
    name:   "Mia Thompson",
    role:   "Returning Customer",
    review: "Beautiful presentation, natural formulas, and a much more elevated shopping experience than most cosmetic stores.",
  },
];

const metrics = [
  { value: "32",   suffix: "",   label: "Total Shops"       },
  { value: "700",  suffix: "+",  label: "Natural Products"  },
  { value: "2000", suffix: "+",  label: "Happy Customers"   },
];

const featurePoints = [
  { icon: Leaf,     text: "Botanical formulas for calmer daily skincare"             },
  { icon: Coffee,   text: "Natural coffee and tea selections for slower rituals"     },
  { icon: Sparkles, text: "Soft motion, layered cards, and luxury beige tones"       },
];

export default function Home() {
  const [cosmetics, setCosmetics] = useState([]);
  const [food, setFood]           = useState([]);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const [cosmeticsRes, foodRes] = await Promise.all([
          api.get("/products", { params: { category: "cosmetics", sort: "-createdAt" } }),
          api.get("/products", { params: { category: "food",      sort: "-createdAt" } }),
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

  const bestProducts = useMemo(
    () => [...cosmetics.slice(0, 2), ...food.slice(0, 2)].slice(0, 4),
    [cosmetics, food],
  );

  return (
    <div className="page-shell">
      <Hero />

      {/* ══ 1. BRAND STORY ════════════════════════════ */}
      <section className="section-shell">
        <div className="page-container">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">

            {/* Image with hover lift */}
            <motion.div {...fadeUp} className="texture-dots relative">
              <motion.div
                whileHover={{ y: -6, boxShadow: "0 44px 80px rgba(95,68,46,0.15)" }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="overflow-hidden rounded-[34px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.92)] p-4"
                style={{ boxShadow: "0 30px 60px rgba(83,57,41,0.10)" }}
              >
                <div className="overflow-hidden rounded-[28px]">
                  <motion.img
                    src="/cosmetic_story.jpg"
                    alt="Featured natural skincare"
                    className="h-[520px] w-full object-cover"
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Text card */}
            <motion.div {...fadeUp} className="luxury-card p-6 sm:p-8 lg:p-10">
              <span className="section-eyebrow">Featured</span>
              <h2 className="section-title mt-5 text-5xl text-(--text) md:text-6xl">
                Natural care with a more editorial finish
              </h2>
              <p className="section-subtitle mt-5 max-w-[560px] text-base md:text-lg">
                Our collection blends botanical cosmetics with comforting coffee and tea rituals,
                designed for customers who want clean formulas, luxurious presentation, and a softer daily routine.
              </p>

              {/* Animated metric cards */}
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {metrics.map((m) => (
                  <motion.div
                    key={m.label}
                    whileHover={{ y: -3, boxShadow: "0 16px 32px rgba(219,140,69,0.12)" }}
                    transition={{ duration: 0.25 }}
                    className="metric-card"
                  >
                    <strong>
                      <AnimatedCounter target={m.value} suffix={m.suffix} />
                    </strong>
                    <span>{m.label}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link to="/shop" className="lux-button">
                  Explore collection
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/about" className="ghost-button">
                  Read our story
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ 2. CATEGORIES ══════════════════════════════ */}
      <section className="section-shell bg-[rgba(238,222,205,0.6)]">
        <div className="page-container">
          <motion.div {...fadeUp} className="text-center">
            <span className="section-eyebrow justify-center">Categories</span>
            <h2 className="section-title mt-4 text-5xl text-(--text) md:text-6xl">
              Shop by category
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            className="mt-12 grid gap-6 lg:grid-cols-3"
          >
            {categoryCards.map((card) => (
              <motion.div key={card.title} variants={staggerItem}>
                <Link
                  to={card.to}
                  className="group block overflow-hidden rounded-[28px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.82)] p-3"
                  style={{ boxShadow: "0 20px 48px rgba(83,57,41,0.08)", transition: "box-shadow 0.35s ease, transform 0.35s ease" }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 32px 64px rgba(83,57,41,0.14)"; e.currentTarget.style.transform = "translateY(-5px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 20px 48px rgba(83,57,41,0.08)"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <div className="relative overflow-hidden rounded-[22px]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-[300px] w-full object-cover"
                      style={{ transition: "transform 0.7s cubic-bezier(0.4,0,0.2,1)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent" />
                  </div>
                  <div className="flex items-start justify-between gap-4 px-1 pb-2 pt-5">
                    <div>
                      <h3 className="text-xl font-semibold text-(--text)">{card.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{card.subtitle}</p>
                    </div>
                    <motion.span
                      whileHover={{ scale: 1.15, rotate: -8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--accent) text-white"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </motion.span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ 3. BEST SELLERS ════════════════════════════ */}
      <section className="section-shell">
        <div className="page-container">
          <motion.div
            {...fadeUp}
            className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <span className="section-eyebrow">Best Sellers</span>
              <h2 className="section-title mt-4 text-5xl text-(--text) md:text-6xl">
                Our best <span className="text-(--accent)">products</span>
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/shop?category=cosmetics" className="ghost-button text-sm">
                Cosmetics →
              </Link>
              <Link to="/shop?category=food" className="ghost-button text-sm">
                Food & Tea →
              </Link>
            </div>
          </motion.div>

          {loading ? (
            <Loader />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {bestProducts.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
                >
                  <ProductCard product={product} showDiscount={index === 0} />
                </motion.div>
              ))}
            </div>
          )}

          {/* View all link */}
          <motion.div
            {...fadeUp}
            className="mt-12 text-center"
          >
            <Link to="/shop" className="lux-button">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══ 4. GALLERY + FEATURES ══════════════════════ */}
      <section className="section-shell bg-[rgba(255,252,248,0.7)]">
        <div className="page-container">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">

            {/* Feature text */}
            <motion.div {...fadeUp} className="luxury-card p-6 sm:p-8">
              <span className="section-eyebrow">The Ritual</span>
              <h2 className="section-title mt-4 text-5xl text-(--text) md:text-6xl">
                Natural rituals in detail
              </h2>
              <p className="section-subtitle mt-5">
                Every product in our collection is chosen for its ability to make daily routines
                feel more intentional — slower, softer, and more conscious.
              </p>

              <div className="mt-8 space-y-4">
                {featurePoints.map((item) => (
                  <motion.div
                    key={item.text}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.22 }}
                    className="flex items-center gap-4 rounded-[20px] bg-[rgba(255,248,240,0.92)] px-4 py-4"
                    style={{ border: "1px solid rgba(219,140,69,0.1)", transition: "border-color 0.25s, box-shadow 0.25s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(219,140,69,0.28)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(219,140,69,0.08)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(219,140,69,0.1)"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[rgba(219,140,69,0.12)] text-(--accent-strong)">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <p className="text-sm leading-7 text-(--text)">{item.text}</p>
                  </motion.div>
                ))}
              </div>

              <Link to="/shop" className="lux-button mt-8 inline-flex">
                Shop the ritual
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            {/* Gallery grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              className="grid gap-5 sm:grid-cols-2"
            >
              {galleryCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  variants={staggerItem}
                  className="group overflow-hidden rounded-[28px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.85)] p-3"
                  style={{
                    boxShadow: "0 20px 45px rgba(83,57,41,0.08)",
                    transition: "transform 0.35s ease, box-shadow 0.35s ease",
                    /* slight stagger in height for visual rhythm */
                    marginTop: i % 2 === 1 ? "24px" : "0",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 32px 60px rgba(83,57,41,0.13)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 20px 45px rgba(83,57,41,0.08)"; }}
                >
                  <div className="relative overflow-hidden rounded-[22px]">
                    <img
                      src={card.image}
                      alt={card.label}
                      className="h-[220px] w-full object-cover"
                      style={{ transition: "transform 0.7s cubic-bezier(0.4,0,0.2,1)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.07)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                    <div className="absolute inset-x-3 bottom-3 rounded-full bg-[rgba(255,248,240,0.9)] px-4 py-2 text-center text-sm font-semibold tracking-[0.08em] text-(--text) backdrop-blur-sm">
                      {card.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ 5. TESTIMONIALS ════════════════════════════ */}
      <section className="section-shell bg-[rgba(235,226,215,0.72)]">
        <div className="page-container">
          <motion.div {...fadeUp} className="text-center">
            <span className="section-eyebrow justify-center">Testimonials</span>
            <h2 className="section-title mt-4 text-5xl text-(--text) md:text-6xl">
              Customer <span className="text-(--accent)">satisfaction</span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-12 grid gap-6 xl:grid-cols-3"
          >
            {reviews.map((review) => (
              <motion.article
                key={review.name}
                variants={staggerItem}
                whileHover={{ y: -5, boxShadow: "0 32px 56px rgba(83,57,41,0.12)" }}
                transition={{ duration: 0.28 }}
                className="rounded-[28px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.94)] p-6"
                style={{ boxShadow: "0 20px 38px rgba(83,57,41,0.08)" }}
              >
                {/* Stars */}
                <div className="flex gap-0.5 text-(--accent)">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                {/* Large open-quote */}
                <div
                  className="mt-2 mb-0 leading-none select-none"
                  style={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: "4.5rem",
                    color: "rgba(219,140,69,0.2)",
                    lineHeight: 0.8,
                  }}
                >
                  "
                </div>

                <p className="mt-1 text-sm leading-7 text-[var(--muted)] md:text-base italic">
                  {review.review}
                </p>

                <div
                  className="mt-6 flex items-center justify-between pt-5"
                  style={{ borderTop: "1px solid rgba(83,57,41,0.08)" }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="inline-flex h-12 w-12 items-center justify-center rounded-full font-semibold text-(--accent-strong)"
                      style={{ background: "rgba(219,140,69,0.18)" }}
                    >
                      {review.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-semibold text-(--text)">{review.name}</p>
                      <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                        {review.role}
                      </p>
                    </div>
                  </div>
                  <div
                    className="rounded-full px-3 py-1 text-xs font-bold text-(--accent-strong)"
                    style={{ background: "rgba(219,140,69,0.12)" }}
                  >
                    ★ 4.9
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ 6. FINAL CTA ═══════════════════════════════ */}
      <section className="pb-16">
        <div className="page-container">
          <motion.div
            {...fadeUp}
            className="overflow-hidden rounded-[38px] border border-[rgba(83,57,41,0.08)] bg-[linear-gradient(135deg,rgba(255,250,245,0.92),rgba(243,227,211,0.92))] px-6 py-10 sm:px-10 lg:px-14"
            style={{ boxShadow: "0 28px 60px rgba(83,57,41,0.08)" }}
            whileHover={{ boxShadow: "0 40px 80px rgba(83,57,41,0.12)" }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-[640px]">
                <span className="section-eyebrow">Ready to shop</span>
                <h2 className="section-title mt-4 text-5xl text-(--text) md:text-6xl">
                  Create softer rituals with every order
                </h2>
                <p className="section-subtitle mt-5 text-base md:text-lg">
                  Discover premium natural cosmetics, coffee, and tea curated for conscious,
                  unhurried daily routines.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link to="/shop" className="lux-button">
                  Shop all products
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/tracking" className="ghost-button">
                  Track order
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
