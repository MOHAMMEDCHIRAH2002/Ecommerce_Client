import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "./ProductCard";

/* ─────────────────────────────── DATA ─────────────────────────────── */

const SLIDES = [
  {
    id: 0,
    category: "Healthy Care",
    title: "Limited stock on\nNatural products",
    text: "Don't miss the opportunity on our natural skincare collection. Limited stock available this month.",
    cta: "Shop Now",
    link: "/shop?category=cosmetics",
    image: "/Heroimg1.png",
    imgPos: "72% center",
  },
  {
    id: 1,
    category: "Natural Coffee",
    title: "Fresh coffee for\nyour daily ritual",
    text: "Discover our premium natural coffee selection with rich aroma and a smooth, satisfying taste.",
    cta: "Explore Coffee",
    link: "/shop?category=food",
    image: "/Heroimg2.png",
    imgPos: "62% center",
  },
  {
    id: 2,
    category: "Natural Tea",
    title: "Pure herbal tea for\npeaceful moments",
    text: "Enjoy our natural tea collection crafted for calm, wellness, and everyday balance.",
    cta: "Discover Tea",
    link: "/shop?category=food",
    image: "/Heroimg3.png",
    imgPos: "65% center",
  },
];

const BENEFITS = [
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
      </svg>
    ),
    label: "Radiant Skin",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10" />
        <path d="M12 2c2.5 4 4 7.5 4 10s-1.5 6-4 10" />
        <path d="M2 12h20" />
      </svg>
    ),
    label: "Natural Ingredients",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    label: "Sustainable",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    label: "Gentle",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    label: "Nourishing",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    label: "Radiant Beauty",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
    label: "Eco Friendly",
  },
];

/* ────────────────────── SHARED STYLE CONSTANTS ────────────────────── */

/* Cinematic gradient: warm green tint fades into transparency by ~62%.
   The slight angle (98deg) breaks the static horizontal feel. */
const OVERLAY_GRADIENT =
  "linear-gradient(98deg, rgba(232,244,238,0.98) 0%, rgba(240,248,244,0.93) 14%, rgba(255,255,255,0.82) 28%, rgba(255,255,255,0.46) 44%, rgba(255,255,255,0.08) 58%, rgba(255,255,255,0) 64%)";

/* Subtle bottom vignette to ground the composition */
const BOTTOM_VIGNETTE =
  "linear-gradient(to top, rgba(20,40,30,0.10) 0%, rgba(20,40,30,0.02) 18%, rgba(0,0,0,0) 36%)";

/* Subtle edge depth — darkens extreme right/top corners for a lit-center feel */
const EDGE_DEPTH =
  "radial-gradient(ellipse 75% 90% at 68% 48%, rgba(0,0,0,0) 38%, rgba(10,28,20,0.07) 100%)";

/* ──────────────────────────── HERO SLIDER ───────────────────────────── */

function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hoveredArrow, setHoveredArrow] = useState(null);

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrent((p) => (p + 1) % SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const goTo = useCallback((i) => {
    setCurrent((prev) => {
      setDirection(i > prev ? 1 : -1);
      return i;
    });
  }, []);

  useEffect(() => {
    const t = setInterval(goNext, 5500);
    return () => clearInterval(t);
  }, [goNext]);

  const slide = SLIDES[current];

  return (
    <div
      className="relative overflow-hidden select-none"
      style={{ height: "clamp(320px, 44vw, 520px)", backgroundColor: "#DFF0E7" }}
    >
      {/* ── Background image with per-slide focal point ── */}
      <AnimatePresence mode="wait">
        <motion.img
          key={`bg-${current}`}
          src={slide.image}
          alt={slide.category}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: slide.imgPos }}
          initial={{ opacity: 0, scale: 1.025 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          draggable={false}
        />
      </AnimatePresence>

      {/* ── Layer 1: Cinematic left-to-right gradient (warm green → transparent) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: OVERLAY_GRADIENT }}
      />

      {/* ── Layer 2: Bottom vignette — grounds the composition ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: BOTTOM_VIGNETTE }}
      />

      {/* ── Layer 3: Edge depth — subtle radial to give image a spotlight feel ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: EDGE_DEPTH }}
      />

      {/* ── Text content ── */}
      <div className="absolute inset-0 flex items-center">
        <div className="px-8 sm:px-12 lg:px-14 max-w-[500px] w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${current}`}
              initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -22 : 22 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 sm:space-y-5"
            >
              {/* Category pill — refined with animated pulse dot */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06, duration: 0.35 }}
                className="inline-flex"
              >
                <span
                  className="inline-flex items-center gap-2 px-4 py-[5px] rounded-full text-[10.5px] font-bold tracking-[0.16em] uppercase"
                  style={{
                    backgroundColor: "rgba(234,244,239,0.92)",
                    color: "#1F5C38",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    border: "1px solid rgba(47,111,78,0.18)",
                    letterSpacing: "0.14em",
                  }}
                >
                  {/* Pulsing live dot */}
                  <span className="relative flex h-[7px] w-[7px]">
                    <span
                      className="absolute inline-flex h-full w-full rounded-full animate-ping opacity-60"
                      style={{ backgroundColor: "#2F6F4E" }}
                    />
                    <span
                      className="relative inline-flex h-[7px] w-[7px] rounded-full"
                      style={{ backgroundColor: "#2F6F4E" }}
                    />
                  </span>
                  {slide.category}
                </span>
              </motion.div>

              {/* Headline — extrabold, tight tracking, larger presence */}
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="text-[#111A14] leading-[1.14]"
                style={{
                  fontSize: "clamp(1.65rem, 3.4vw, 3rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                }}
              >
                {slide.title.split("\n").map((line, i, a) => (
                  <span key={i}>
                    {line}
                    {i < a.length - 1 && <br />}
                  </span>
                ))}
              </motion.h1>

              {/* Body text — light weight for hierarchy contrast */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.38 }}
                className="hidden sm:block leading-[1.65]"
                style={{
                  fontSize: "clamp(12.5px, 1.3vw, 14.5px)",
                  color: "#3D5445",
                  fontWeight: 400,
                  maxWidth: 310,
                }}
              >
                {slide.text}
              </motion.p>

              {/* CTA — gradient fill, glow shadow, arrow animates on hover */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.35 }}
              >
                <Link to={slide.link}>
                  <motion.button
                    whileHover={{
                      scale: 1.035,
                      boxShadow: "0 8px 28px rgba(47,111,78,0.38)",
                    }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex items-center gap-2.5 rounded-full text-white font-semibold transition-shadow duration-300"
                    style={{
                      background: "linear-gradient(135deg, #2F6F4E 0%, #3A8A60 100%)",
                      fontSize: 13.5,
                      letterSpacing: "0.01em",
                      padding: "11px 26px",
                      boxShadow: "0 4px 14px rgba(47,111,78,0.25)",
                    }}
                  >
                    {slide.cta}
                    <motion.span
                      animate={{ x: 0 }}
                      whileHover={{ x: 3 }}
                      className="inline-flex"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </motion.span>
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Slide indicators — bottom left, aligned with text column ── */}
      <div className="absolute bottom-5 left-8 sm:left-12 lg:left-14 flex items-center gap-3">

        {/* Prev arrow — glassmorphism */}
        <motion.button
          onClick={goPrev}
          onHoverStart={() => setHoveredArrow("prev")}
          onHoverEnd={() => setHoveredArrow(null)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          aria-label="Previous slide"
          className="w-[34px] h-[34px] rounded-full flex items-center justify-center"
          style={{
            backgroundColor: "rgba(255,255,255,0.82)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.9)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
            color: hoveredArrow === "prev" ? "#2F6F4E" : "#374151",
            transition: "color 0.2s",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </motion.button>

        {/* Dots — pill style with smooth expansion */}
        <div className="flex items-center gap-[7px]">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="relative flex items-center justify-center py-1.5"
            >
              <motion.span
                animate={{
                  width: i === current ? 28 : 8,
                  backgroundColor:
                    i === current
                      ? "#1F5C38"
                      : "rgba(255,255,255,0.72)",
                  opacity: i === current ? 1 : 0.85,
                }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                className="block rounded-full"
                style={{
                  height: 7,
                  boxShadow: i === current
                    ? "0 1px 6px rgba(47,111,78,0.45)"
                    : "0 1px 3px rgba(0,0,0,0.18)",
                }}
              />
            </button>
          ))}
        </div>

        {/* Next arrow — glassmorphism */}
        <motion.button
          onClick={goNext}
          onHoverStart={() => setHoveredArrow("next")}
          onHoverEnd={() => setHoveredArrow(null)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          aria-label="Next slide"
          className="w-[34px] h-[34px] rounded-full flex items-center justify-center"
          style={{
            backgroundColor: "rgba(255,255,255,0.82)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.9)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
            color: hoveredArrow === "next" ? "#2F6F4E" : "#374151",
            transition: "color 0.2s",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </motion.button>

        {/* Slide counter — editorial style */}
        <span
          className="hidden sm:block text-[11px] tabular-nums ml-0.5"
          style={{
            color: "rgba(26,42,32,0.40)",
            fontWeight: 600,
            letterSpacing: "0.06em",
          }}
        >
          {String(current + 1).padStart(2, "0")}
          <span style={{ margin: "0 4px", opacity: 0.5 }}>/</span>
          {String(SLIDES.length).padStart(2, "0")}
        </span>
      </div>

      {/* ── Thin progress line — top of slider ── */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
        style={{ backgroundColor: "rgba(47,111,78,0.07)" }}
      >
        <motion.div
          key={current}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 5.5, ease: "linear" }}
          className="h-full origin-left"
          style={{ backgroundColor: "#2F6F4E", opacity: 0.55 }}
        />
      </div>
    </div>
  );
}

/* ──────────────────────────── BENEFITS STRIP ────────────────────────── */

function BenefitsStrip() {
  return (
    <div
      className="flex items-center overflow-x-auto gap-0 scrollbar-none"
      style={{
        minHeight: 58,
        borderTop: "1px solid rgba(47,111,78,0.12)",
        background:
          "linear-gradient(to bottom, #EAF4EF 0%, #F2F9F5 100%)",
      }}
    >
      {BENEFITS.map((b, i) => (
        <div key={i} className="flex items-center shrink-0">
          <div
            className="flex items-center gap-2.5 py-3"
            style={{ padding: "12px 18px" }}
          >
            {/* Icon in a soft green circle */}
            <span
              className="shrink-0 flex items-center justify-center rounded-full"
              style={{
                width: 28,
                height: 28,
                backgroundColor: "rgba(47,111,78,0.10)",
                color: "#1F5C38",
              }}
            >
              {b.icon}
            </span>
            <span
              className="whitespace-nowrap"
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.09em",
                textTransform: "uppercase",
                color: "#2A4A36",
              }}
            >
              {b.label}
            </span>
          </div>
          {i < BENEFITS.length - 1 && (
            <span
              className="shrink-0"
              style={{
                width: 1,
                height: 20,
                backgroundColor: "rgba(47,111,78,0.15)",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────── BEST SELLERS ───────────────────────────── */

function BestSellersSection({ products }) {
  if (!products || products.length === 0) return null;

  return (
    <div className="mt-5 px-1">
      <div className="flex items-end justify-between mb-5 px-2">
        <div>
          <h2
            className="font-bold text-[#1A1A1A]"
            style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.75rem)" }}
          >
            Best Sellers
          </h2>
          <p className="text-[13px] text-gray-500 mt-0.5">
            Most popular products, updated frequently
          </p>
        </div>
        <Link
          to="/shop"
          className="text-[13px] font-semibold transition-colors hover:opacity-80 flex items-center gap-1"
          style={{ color: "#2F6F4E" }}
        >
          See All
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.slice(0, 4).map((product) => (
          <motion.div
            key={product._id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────── ROOT ─────────────────────────────── */

export default function Hero({ featuredProducts = [] }) {
  return (
    <div style={{ fontFamily: "'Inter', 'Poppins', sans-serif" }}>

      {/* ─ HERO CARD ─ */}
      <div className="w-full px-3 sm:px-4 pt-3 pb-2">
        <div
          className="overflow-hidden"
          style={{
            borderRadius: 22,
            border: "1px solid rgba(47,111,78,0.14)",
            boxShadow:
              "0 2px 8px rgba(47,111,78,0.06), 0 8px 32px rgba(47,111,78,0.10), 0 24px 64px rgba(0,0,0,0.05)",
          }}
        >
          <HeroSlider />
          <BenefitsStrip />
        </div>
      </div>

      {/* ─ BEST SELLERS ─ */}
      <div className="w-full px-3 sm:px-4 py-6">
        <BestSellersSection products={featuredProducts} />
      </div>

    </div>
  );
}
