import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Coffee, Leaf, Sparkles, Star } from "lucide-react";
import { api } from "../app/api";
import Hero from "../components/Hero";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";

const fadeUp = {
  initial: { opacity: 0, y: 38 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, ease: "easeOut" },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

const categoryCards = [
  {
    title: "Face Clean Rituals",
    subtitle: "Botanical cleansers and creams for soft, renewed skin.",
    image: "/Cosmetics_category.jpg",
    to: "/shop?category=cosmetics",
  },
  {
    title: "Natural Coffee Rituals",
    subtitle: "Roasted blends curated for a grounded, elegant morning.",
    image: "/food_story.jpg",
    to: "/shop?category=food",
  },
  {
    title: "Herbal Tea Essentials",
    subtitle: "Comforting tea selections designed for calmer evenings.",
    image: "/cosmetic_story.jpg",
    to: "/shop?category=food",
  },
];

const galleryCards = [
  { image: "/cosmetic_story.jpg", label: "Skin Ritual" },
  { image: "/food_story.jpg", label: "Coffee Mood" },
  { image: "/Cosmetics_category.jpg", label: "Soft Texture" },
  { image: "/Food_Category.jpg", label: "Tea Moment" },
];

const reviews = [
  {
    name: "Christina Remington",
    role: "Happy Customer",
    review:
      "The textures feel premium, the fragrance is subtle, and the packaging looks far more expensive than expected.",
  },
  {
    name: "Nadia Moore",
    role: "Daily Ritual Lover",
    review:
      "The skincare line looks editorial on my shelf and the tea blend genuinely feels like a calming end-of-day ritual.",
  },
  {
    name: "Mia Thompson",
    role: "Returning Customer",
    review:
      "Beautiful presentation, natural formulas, and a much more elevated shopping experience than most cosmetic stores.",
  },
];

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

  const bestProducts = useMemo(() => {
    const merged = [...cosmetics.slice(0, 2), ...food.slice(0, 2)];
    return merged.slice(0, 4);
  }, [cosmetics, food]);

  return (
    <div className="page-shell">
      <Hero />

      <section className="section-shell">
        <div className="page-container">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div {...fadeUp} className="texture-dots relative">
              <div className="overflow-hidden rounded-[34px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.92)] p-4 shadow-[0_30px_60px_rgba(83,57,41,0.1)]">
                <img
                  src="/cosmetic_story.jpg"
                  alt="Featured natural skincare"
                  className="h-[520px] w-full rounded-[28px] object-cover"
                />
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="luxury-card p-6 sm:p-8 lg:p-10">
              <span className="section-eyebrow">Featured</span>
              <h2 className="section-title mt-5 text-5xl text-[var(--text)] md:text-6xl">
                Natural care with a more editorial finish
              </h2>
              <p className="section-subtitle mt-5 max-w-[560px] text-base md:text-lg">
                Our collection blends botanical cosmetics with comforting coffee and tea
                rituals, designed for customers who want clean formulas, luxurious presentation,
                and a softer daily routine.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  { value: "32", label: "Total Shops" },
                  { value: "700+", label: "Natural Products" },
                  { value: "2000+", label: "Happy Customers" },
                ].map((metric) => (
                  <div key={metric.label} className="metric-card">
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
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

      <section className="section-shell bg-[rgba(238,222,205,0.6)]">
        <div className="page-container">
          <motion.div {...fadeUp} className="text-center">
            <span className="section-eyebrow justify-center">Categories</span>
            <h2 className="section-title mt-4 text-5xl text-[var(--text)] md:text-6xl">
              Shop by category
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid gap-6 lg:grid-cols-3"
          >
            {categoryCards.map((card) => (
              <motion.div key={card.title} variants={staggerItem}>
                <Link
                  to={card.to}
                  className="group block overflow-hidden rounded-[28px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.82)] p-3 shadow-[0_20px_48px_rgba(83,57,41,0.08)]"
                >
                  <div className="relative overflow-hidden rounded-[22px]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent" />
                  </div>
                  <div className="flex items-start justify-between gap-4 px-1 pb-2 pt-5">
                    <div>
                      <h3 className="text-xl font-semibold text-[var(--text)]">{card.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{card.subtitle}</p>
                    </div>
                    <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-shell">
        <div className="page-container">
          <motion.div
            {...fadeUp}
            className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <span className="section-eyebrow">Best Sellers</span>
              <h2 className="section-title mt-4 text-5xl text-[var(--text)] md:text-6xl">
                Our best <span className="text-[var(--accent)]">products</span>
              </h2>
            </div>
            <p className="max-w-[420px] text-sm leading-7 text-[var(--muted)] md:text-base">
              The product cards are upgraded with softer framing, clearer hierarchy, and richer
              motion so the shopping experience feels more premium without changing your data flow.
            </p>
          </motion.div>

          {loading ? (
            <Loader />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {bestProducts.map((product, index) => (
                <motion.div key={product._id} {...fadeUp} transition={{ duration: 0.65, delay: index * 0.06 }}>
                  <ProductCard product={product} showDiscount={index === 0} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-shell bg-[rgba(255,252,248,0.7)]">
        <div className="page-container">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div {...fadeUp} className="luxury-card p-6 sm:p-8">
              <span className="section-eyebrow">Image Gallery</span>
              <h2 className="section-title mt-4 text-5xl text-[var(--text)] md:text-6xl">
                Natural rituals in detail
              </h2>
              <p className="section-subtitle mt-5">
                This gallery adds a more creative break in the landing page, closer to premium
                beauty commerce references. It creates atmosphere without interrupting the product
                path.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { icon: Leaf, text: "Botanical formulas for calmer daily skincare" },
                  { icon: Coffee, text: "Natural coffee and tea selections for slower rituals" },
                  { icon: Sparkles, text: "Soft motion, layered cards, and luxury beige tones" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-4 rounded-[20px] bg-[rgba(255,248,240,0.92)] px-4 py-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[rgba(219,140,69,0.12)] text-[var(--accent-strong)]">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <p className="text-sm leading-7 text-[var(--text)]">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-5 sm:grid-cols-2"
            >
              {galleryCards.map((card) => (
                <motion.div
                  key={card.label}
                  variants={staggerItem}
                  className="group overflow-hidden rounded-[28px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.85)] p-3 shadow-[0_20px_45px_rgba(83,57,41,0.08)]"
                >
                  <div className="relative overflow-hidden rounded-[22px]">
                    <img
                      src={card.image}
                      alt={card.label}
                      className="h-[250px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-3 bottom-3 rounded-full bg-[rgba(255,248,240,0.88)] px-4 py-2 text-center text-sm font-semibold tracking-[0.08em] text-[var(--text)]">
                      {card.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-shell bg-[rgba(235,226,215,0.72)]">
        <div className="page-container">
          <motion.div {...fadeUp} className="text-center">
            <span className="section-eyebrow justify-center">Testimonials</span>
            <h2 className="section-title mt-4 text-5xl text-[var(--text)] md:text-6xl">
              Customers <span className="text-[var(--accent)]">satisfaction</span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid gap-6 xl:grid-cols-3"
          >
            {reviews.map((review) => (
              <motion.article
                key={review.name}
                variants={staggerItem}
                className="rounded-[28px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.94)] p-6 shadow-[0_20px_38px_rgba(83,57,41,0.08)]"
              >
                <div className="flex gap-1 text-[var(--accent)]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-7 text-[var(--muted)] md:text-base">
                  "{review.review}"
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-[rgba(83,57,41,0.08)] pt-5">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(219,140,69,0.18)] font-semibold text-[var(--accent-strong)]">
                      {review.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--text)]">{review.name}</p>
                      <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                        {review.role}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-full bg-[rgba(219,140,69,0.12)] px-3 py-1 text-xs font-semibold text-[var(--accent-strong)]">
                    4.9
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="pb-16">
        <div className="page-container">
          <motion.div
            {...fadeUp}
            className="overflow-hidden rounded-[38px] border border-[rgba(83,57,41,0.08)] bg-[linear-gradient(135deg,rgba(255,250,245,0.92),rgba(243,227,211,0.92))] px-6 py-10 shadow-[0_28px_60px_rgba(83,57,41,0.08)] sm:px-10 lg:px-14"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-[640px]">
                <span className="section-eyebrow">Ready to shop</span>
                <h2 className="section-title mt-4 text-5xl text-[var(--text)] md:text-6xl">
                  Create softer rituals with every order
                </h2>
                <p className="section-subtitle mt-5 text-base md:text-lg">
                  The new landing page stays responsive and closer to your reference while adding
                  stronger cards, a richer gallery, and more premium interactions across the client.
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
