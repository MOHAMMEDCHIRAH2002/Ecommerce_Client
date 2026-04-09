import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const inView = {
  initial:    { opacity: 0, y: 32 },
  whileInView:{ opacity: 1, y: 0  },
  viewport:   { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
};

const staggerGrid = {
  initial:    {},
  whileInView:{ transition: { staggerChildren: 0.12 } },
  viewport:   { once: true },
};

const cardIn = {
  initial:    { opacity: 0, y: 24 },
  whileInView:{ opacity: 1, y: 0  },
  transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
};

const values = [
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="var(--green-primary)" strokeWidth="1.4" viewBox="0 0 24 24">
        <path d="M12 2C8 2 5 5 5 10c0 6 7 12 7 12s7-6 7-12c0-5-3-8-7-8z"/>
        <circle cx="12" cy="10" r="2" fill="var(--green-pale)" stroke="none"/>
      </svg>
    ),
    title: "Natural Ingredients",
    desc: "We source only the finest natural ingredients from sustainable farms — each chosen for potency, purity, and respect for the earth.",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="var(--green-primary)" strokeWidth="1.4" viewBox="0 0 24 24">
        <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
      </svg>
    ),
    title: "Sustainability",
    desc: "Every decision we make — from packaging materials to supply chain — is guided by our commitment to leaving the planet better than we found it.",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="var(--green-primary)" strokeWidth="1.4" viewBox="0 0 24 24">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
    title: "Quality First",
    desc: "Each product undergoes rigorous formulation and testing. We never compromise on quality — no shortcuts, no hidden chemicals, ever.",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="var(--green-primary)" strokeWidth="1.4" viewBox="0 0 24 24">
        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
      </svg>
    ),
    title: "Ethical Practices",
    desc: "Fair trade, cruelty-free formulations, and community support are not marketing lines — they are the foundation of everything we do.",
  },
];

export default function About() {
  return (
    <div style={{ backgroundColor: "var(--bg-primary)", paddingTop: 60 }}>

      {/* ── HERO ────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden flex items-center justify-center"
        style={{ height: "60vh", backgroundColor: "var(--bg-secondary)" }}
      >
        {/* Dot pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, rgba(61,90,71,0.06) 1px, transparent 1px)", backgroundSize: "28px 28px" }}
        />

        {/* Botanical left */}
        <svg
          className="absolute left-0 inset-y-0 h-full pointer-events-none"
          style={{ opacity: 0.07, width: 160 }}
          viewBox="0 0 160 400" fill="var(--green-primary)"
        >
          <ellipse cx="20" cy="150" rx="60" ry="130" transform="rotate(-12 20 150)"/>
          <ellipse cx="60" cy="280" rx="40" ry="90" transform="rotate(18 60 280)"/>
        </svg>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="relative text-center px-6"
        >
          <span className="section-label" style={{ justifyContent: "center", display: "block" }}>Est. 2020</span>
          <h1
            className="mt-3"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.8rem,7vw,5rem)", fontWeight: 300, color: "var(--text-dark)", lineHeight: 1.05 }}
          >
            Our Story
          </h1>
          <p
            className="mt-4 max-w-md mx-auto"
            style={{ fontFamily: "var(--font-body)", fontSize: "16px", fontWeight: 300, color: "var(--text-muted)", lineHeight: 1.7 }}
          >
            Crafting exceptional products that bring joy to everyday rituals
          </p>
        </motion.div>
      </motion.section>

      {/* ── WHERE IT BEGAN ───────────────────────── */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--bg-primary)" }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div {...inView} className="space-y-6">
            <span className="section-label">Origin</span>
            <h2
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 400, color: "var(--text-dark)", lineHeight: 1.15 }}
            >
              Where it all began
            </h2>
            <div
              className="space-y-5"
              style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 300, color: "var(--text-muted)", lineHeight: 1.9 }}
            >
              <p>
                Founded in 2020, Vibio was born from a simple belief: that everyday essentials should be both beautiful and sustainable. We started in a small workshop, experimenting with natural ingredients and eco-friendly formulations.
              </p>
              <p>
                Our journey began with a commitment to transparency, quality, and the environment. Every product we create is a testament to our dedication to these values, blending time-honored traditions with modern care.
              </p>
              <p>
                Today, we're proud to serve thousands of customers who share our vision for a more mindful, sustainable lifestyle. Each purchase supports our mission to make luxury accessible while respecting our planet.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div
              className="overflow-hidden"
              style={{ borderRadius: 20, aspectRatio: "4/5" }}
            >
              <img
                src="/cosmetic_story.jpg"
                alt="Our Story"
                className="w-full h-full object-cover"
                style={{ filter: "brightness(0.95) contrast(1.05)" }}
              />
            </div>
            {/* Offset frame */}
            <div
              className="absolute -bottom-4 -right-4 w-full h-full pointer-events-none"
              style={{ border: "1.5px solid var(--border-soft)", borderRadius: 20 }}
            />
          </motion.div>
        </div>
      </section>

      {/* ── MISSION ──────────────────────────────── */}
      <section className="py-20 px-6" style={{ backgroundColor: "var(--bg-soft-green)" }}>
        <motion.div {...inView} className="max-w-3xl mx-auto text-center">
          <span className="section-label" style={{ display: "block" }}>Mission</span>
          <h2
            className="mt-3 mb-6"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 300, fontStyle: "italic", color: "var(--text-dark)", lineHeight: 1.2 }}
          >
            "To create exceptional, sustainable products that elevate everyday moments into mindful rituals."
          </h2>
          <div className="h-px w-24 mx-auto" style={{ backgroundColor: "var(--green-pale)" }} />
        </motion.div>
      </section>

      {/* ── VALUES GRID ──────────────────────────── */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--bg-primary)" }}>
        <div className="max-w-6xl mx-auto">
          <motion.div {...inView} className="text-center mb-16">
            <span className="section-label" style={{ display: "block" }}>Our Principles</span>
            <h2
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 400, color: "var(--text-dark)" }}
            >
              What we stand for
            </h2>
          </motion.div>

          <motion.div
            variants={staggerGrid}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((v, i) => (
              <motion.div
                key={i}
                variants={cardIn}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                style={{
                  backgroundColor: "var(--bg-warm-white)",
                  borderRadius: 20,
                  border: "1px solid var(--border-soft)",
                  boxShadow: "var(--shadow-soft)",
                  padding: "2rem",
                }}
              >
                <div
                  className="mb-5 flex items-center justify-center"
                  style={{ width: 52, height: 52, borderRadius: "50%", backgroundColor: "var(--green-mist)" }}
                >
                  {v.icon}
                </div>
                <h3
                  className="mb-3"
                  style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 400, color: "var(--text-dark)" }}
                >
                  {v.title}
                </h3>
                <p
                  style={{ fontFamily: "var(--font-body)", fontSize: "13.5px", fontWeight: 300, color: "var(--text-muted)", lineHeight: 1.8 }}
                >
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────── */}
      <section
        className="py-24 px-6 relative overflow-hidden"
        style={{ backgroundColor: "var(--bg-dark)" }}
      >
        {/* Botanical bg */}
        <svg className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" style={{ opacity: 0.07, height: "80%", width: "auto" }} viewBox="0 0 200 400" fill="white">
          <ellipse cx="180" cy="180" rx="70" ry="160" transform="rotate(12 180 180)"/>
          <ellipse cx="120" cy="300" rx="50" ry="100" transform="rotate(-15 120 300)"/>
        </svg>

        <motion.div {...inView} className="relative max-w-2xl mx-auto text-center">
          <span className="section-label" style={{ color: "var(--green-pale)", opacity: 0.65, display: "block" }}>Join us</span>
          <h2
            className="mt-3 mb-5"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 300, color: "rgba(255,255,255,0.9)", lineHeight: 1.2 }}
          >
            Ready to elevate your daily ritual?
          </h2>
          <p
            className="mb-10"
            style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 300, color: "rgba(255,255,255,0.45)", lineHeight: 1.8 }}
          >
            Discover products that make a difference. Every purchase supports our mission for a more sustainable future.
          </p>
          <Link to="/shop">
            <motion.button
              className="btn-organic"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore the Collection
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
