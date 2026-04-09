import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

/* ──────────────────────────────────────────────────────────
   HERO SLIDES — cycles product images with content
────────────────────────────────────────────────────────── */
const slides = [
  {
    badge:       "🌿  100% Sustainable Products",
    headline:    ["Natural Products", "for Conscious Living"],
    sub:         "Thoughtfully crafted eco-friendly essentials,\nmade from natural materials for everyday use.",
    cta:         "Shop Eco Collection",
    ctaLink:     "/shop",
    detailLink:  "/shop?category=cosmetics",
    productImg:  "/BodyMilk.png",
    rightBg:     "#E8E5E1",
  },
  {
    badge:       "🌱  100% Natural Ingredients",
    headline:    ["Pure Skincare,", "Purely You"],
    sub:         "Botanically formulated with ingredients\nyour skin will genuinely thank you for.",
    cta:         "Explore Cosmetics",
    ctaLink:     "/shop?category=cosmetics",
    detailLink:  "/shop?category=cosmetics",
    productImg:  "/BodyMilk.png",
    rightBg:     "#E2E8E3",
  },
  {
    badge:       "🍃  Artisan Food & Tea",
    headline:    ["Taste the Finest,", "Feel the Difference"],
    sub:         "Single-origin selections for the senses,\ncurated from nature's most generous regions.",
    cta:         "Discover Food",
    ctaLink:     "/shop?category=food",
    detailLink:  "/shop?category=food",
    productImg:  "/BodyMilk.png",
    rightBg:     "#E8E4DC",
  },
];

const INTERVAL = 5000; // ms per slide

/* ── Image transition variants ─────────────────────────── */
const imgVariants = {
  enter:  { opacity: 0, scale: 0.93, y: 24 },
  center: { opacity: 1, scale: 1,    y: 0,  transition: { duration: 0.75, ease: [0.4, 0, 0.2, 1] } },
  exit:   { opacity: 0, scale: 1.04, y: -18, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } },
};

/* ── Text transition variants ──────────────────────────── */
const textVariants = {
  enter:  { opacity: 0, y: 18 },
  center: { opacity: 1, y: 0,  transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] } },
  exit:   { opacity: 0, y: -12, transition: { duration: 0.3 } },
};

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  // Auto-advance
  useEffect(() => {
    const id = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, []);

  const slide = slides[current];

  const goTo = (idx) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  return (
    /*
      Exact split matching the screenshot:
      Left  ~50% — warm cream/off-white  (#F0EDE7)
      Right ~50% — slightly different tint (per slide)
      Height: 100vh minus navbar (60px)
    */
    <section
      className="relative flex overflow-hidden"
      style={{ height: "calc(100vh - 60px)", minHeight: 520 }}
    >

      {/* ════════════════════════════════════════
          LEFT PANEL — content
      ════════════════════════════════════════ */}
      <div
        className="flex-1 flex items-center relative overflow-hidden"
        style={{ backgroundColor: "#F0EDE7", padding: "0 5vw" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${current}`}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="max-w-md w-full"
          >
            {/* Badge pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05, duration: 0.4 }}
              className="inline-flex items-center gap-1.5 mb-7"
              style={{
                backgroundColor: "rgba(200,217,200,0.55)",
                border: "1px solid rgba(61,90,71,0.15)",
                borderRadius: 100,
                padding: "5px 14px 5px 10px",
              }}
            >
              <span style={{ fontSize: "12px" }}>{slide.badge.split("  ")[0]}</span>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "var(--green-primary)",
                  letterSpacing: "0.01em",
                }}
              >
                {slide.badge.split("  ")[1]}
              </span>
            </motion.div>

            {/* Headline — bold, matches screenshot weight */}
            <h1 className="mb-5" style={{ lineHeight: 1.18 }}>
              {slide.headline.map((line, i) => (
                <motion.span
                  key={`${current}-${i}`}
                  className="block"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2rem, 3.8vw, 3rem)",
                    fontWeight: 600,          /* Bold — matches screenshot */
                    color: "var(--text-dark)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28, duration: 0.5 }}
              className="mb-9 whitespace-pre-line"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                fontWeight: 300,
                lineHeight: 1.75,
                color: "var(--text-muted)",
              }}
            >
              {slide.sub}
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="flex flex-col gap-4"
            >
              <Link to={slide.ctaLink} style={{ width: "fit-content" }}>
                <motion.button
                  className="btn-organic"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    fontSize: "13.5px",
                    padding: "0.72rem 1.6rem",
                    borderRadius: 7,   /* Slightly rounded rect, not pill — matches screenshot */
                    letterSpacing: "0.03em",
                  }}
                >
                  {slide.cta}
                </motion.button>
              </Link>

              <Link
                to={slide.detailLink}
                className="btn-text"
                style={{
                  color: "var(--text-body)",
                  fontSize: "13px",
                  fontWeight: 400,
                  letterSpacing: "0.01em",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                  textDecorationColor: "rgba(58,58,58,0.35)",
                }}
              >
                View product details →
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Slide dots — bottom left */}
        <div className="absolute bottom-7 left-0" style={{ paddingLeft: "5vw" }}>
          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Slide ${i + 1}`}
                style={{ background: "none", border: "none", cursor: "pointer", padding: "4px 2px" }}
              >
                <motion.div
                  animate={{
                    width: i === current ? 24 : 8,
                    backgroundColor: i === current ? "var(--green-primary)" : "rgba(61,90,71,0.25)",
                  }}
                  transition={{ duration: 0.35 }}
                  style={{ height: 3, borderRadius: 4 }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Thin vertical divider between panels */}
      <div
        style={{
          width: 1,
          backgroundColor: "rgba(61,90,71,0.10)",
          flexShrink: 0,
        }}
      />

      {/* ════════════════════════════════════════
          RIGHT PANEL — animated product image
      ════════════════════════════════════════ */}
      <motion.div
        className="flex-1 relative flex items-center justify-center overflow-hidden"
        animate={{ backgroundColor: slide.rightBg }}
        transition={{ duration: 0.7 }}
      >
        {/* Very subtle dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(61,90,71,0.04) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Cycling product image with smooth transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`img-${current}`}
            variants={imgVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="relative z-10 flex items-center justify-center"
            style={{ width: "72%", maxWidth: 340 }}
          >
            {/* Floating glow beneath product */}
            <div
              className="absolute pointer-events-none"
              style={{
                bottom: -32,
                left: "50%",
                transform: "translateX(-50%)",
                width: "60%",
                height: 40,
                background: "radial-gradient(ellipse, rgba(61,90,71,0.12) 0%, transparent 70%)",
                filter: "blur(8px)",
              }}
            />

            {/* Gentle float animation wrapping the image */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ width: "100%" }}
            >
              <img
                src={slide.productImg}
                alt="Featured product"
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "contain",
                  maxHeight: "70vh",
                  filter: "drop-shadow(0 28px 44px rgba(30,40,32,0.16))",
                  display: "block",
                  margin: "0 auto",
                }}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Slide counter — bottom right */}
        <div
          className="absolute bottom-7 right-7 flex items-center gap-1.5"
          style={{ fontFamily: "var(--font-label)", fontSize: "10px", letterSpacing: "0.14em", color: "var(--stone)" }}
        >
          <span style={{ color: "var(--green-primary)", fontWeight: 500 }}>
            0{current + 1}
          </span>
          <span>/</span>
          <span>0{slides.length}</span>
        </div>

        {/* Prev / Next arrows */}
        <div className="absolute bottom-7 right-20 flex items-center gap-2">
          <button
            onClick={() => goTo((current - 1 + slides.length) % slides.length)}
            className="flex items-center justify-center transition-all duration-200"
            style={{
              width: 30, height: 30,
              border: "1px solid rgba(61,90,71,0.2)",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.55)",
              cursor: "pointer",
              color: "var(--stone)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--green-primary)"; e.currentTarget.style.color = "var(--green-primary)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(61,90,71,0.2)"; e.currentTarget.style.color = "var(--stone)"; }}
            aria-label="Previous slide"
          >
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <button
            onClick={() => goTo((current + 1) % slides.length)}
            className="flex items-center justify-center transition-all duration-200"
            style={{
              width: 30, height: 30,
              border: "1px solid rgba(61,90,71,0.2)",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.55)",
              cursor: "pointer",
              color: "var(--stone)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--green-primary)"; e.currentTarget.style.color = "var(--green-primary)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(61,90,71,0.2)"; e.currentTarget.style.color = "var(--stone)"; }}
            aria-label="Next slide"
          >
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
