import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const LINKS = {
  shop: [
    { to: "/shop?category=cosmetics", label: "Cosmetics" },
    { to: "/shop?category=food", label: "Coffee & Tea" },
    { to: "/shop", label: "All Products" },
  ],
  help: [
    { to: "/tracking", label: "Track My Order" },
    { to: "/about", label: "About Us" },
    { to: "/values", label: "Our Values" },
  ],
};

const SOCIAL = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const year = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer style={{ fontFamily: "'Inter','Poppins',sans-serif", backgroundColor: "#F7F9F8", borderTop: "1px solid #E2E8E5" }}>

      {/* ── TOP BAND ── */}
      <div style={{ backgroundColor: "#EAF4EF" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2F6F4E" strokeWidth="2">
              <rect x="1" y="3" width="15" height="13" rx="2" />
              <path d="M16 8h4l3 5v3h-7V8z" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            <span className="text-[13px] font-semibold" style={{ color: "#2F6F4E" }}>
              Free delivery on orders over $50 · Cash on delivery available
            </span>
          </div>
          <Link
            to="/shop"
            className="text-[12px] font-bold px-4 py-1.5 rounded-full text-white transition-opacity hover:opacity-80"
            style={{ backgroundColor: "#2F6F4E" }}
          >
            Shop Now →
          </Link>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Link to="/">
              <img src="/VIBIO_LOGO_Black.svg" alt="Vibio" className="h-9 w-auto" />
            </Link>
            <p className="text-[13px] leading-relaxed" style={{ color: "#6B7280" }}>
              Premium natural cosmetics and wellness products. Simple ingredients, exceptional results — delivered to your door.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-2 pt-1">
              {SOCIAL.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200"
                  style={{ borderColor: "#E2E8E5", color: "#6B7280", backgroundColor: "#fff" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#2F6F4E";
                    e.currentTarget.style.color = "#2F6F4E";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E2E8E5";
                    e.currentTarget.style.color = "#6B7280";
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Shop */}
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.08 }}>
            <h5 className="text-[13px] font-bold uppercase tracking-widest mb-4" style={{ color: "#1A1A1A" }}>
              Shop
            </h5>
            <ul className="space-y-2.5">
              {LINKS.shop.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-[13px] transition-all duration-200 hover:translate-x-1 inline-flex items-center gap-1.5 group"
                    style={{ color: "#6B7280" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "#2F6F4E"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "#6B7280"; }}
                  >
                    <span
                      className="w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: "#2F6F4E" }}
                    />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Help */}
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.14 }}>
            <h5 className="text-[13px] font-bold uppercase tracking-widest mb-4" style={{ color: "#1A1A1A" }}>
              Help
            </h5>
            <ul className="space-y-2.5">
              {LINKS.help.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-[13px] transition-all duration-200 inline-flex items-center gap-1.5 group"
                    style={{ color: "#6B7280" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "#2F6F4E"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "#6B7280"; }}
                  >
                    <span
                      className="w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: "#2F6F4E" }}
                    />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.2 }} className="space-y-3">
            <h5 className="text-[13px] font-bold uppercase tracking-widest" style={{ color: "#1A1A1A" }}>
              Stay in the loop
            </h5>
            <p className="text-[13px]" style={{ color: "#6B7280" }}>
              New products, seasonal offers and natural living tips — straight to your inbox.
            </p>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-[13px] font-semibold"
                style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                You're subscribed — thank you!
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border text-[13px] focus:outline-none transition-all"
                  style={{ borderColor: "#E2E8E5", backgroundColor: "#fff", color: "#1A1A1A" }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "#2F6F4E"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "#E2E8E5"; }}
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-white text-[13px] font-semibold transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#2F6F4E" }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </motion.div>

        </div>

        {/* ── BOTTOM BAR ── */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid #E2E8E5" }}
        >
          <p className="text-[12px]" style={{ color: "#6B7280" }}>
            © {year}{" "}
            <span className="font-semibold" style={{ color: "#2F6F4E" }}>Vibio</span>
            {" "}· All rights reserved · Cash on Delivery
          </p>
          <div className="flex items-center gap-4 text-[12px]" style={{ color: "#6B7280" }}>
            {["Privacy Policy", "Terms of Service", "Refund Policy"].map((t, i) => (
              <a
                key={i}
                href="#"
                className="transition-colors hover:underline"
                onMouseEnter={(e) => { e.currentTarget.style.color = "#2F6F4E"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "#6B7280"; }}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
}
