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
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "#",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const year = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer
      style={{
        fontFamily: "'Inter','Poppins',sans-serif",
        background: "linear-gradient(180deg, #F3F8F5 0%, #EEF6F1 100%)",
        borderTop: "1px solid rgba(47,111,78,0.10)",
      }}
    >
      {/* ── TOP BAND ── */}
      <div
        style={{
          background: "linear-gradient(90deg, #EAF4EF 0%, #DFF0E7 50%, #EAF4EF 100%)",
          borderBottom: "1px solid rgba(47,111,78,0.10)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: "rgba(47,111,78,0.12)" }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2F6F4E" strokeWidth="2">
                <rect x="1" y="3" width="15" height="13" rx="2" />
                <path d="M16 8h4l3 5v3h-7V8z" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </span>
            <span className="text-[12.5px] font-semibold" style={{ color: "#1F5C38" }}>
              Free delivery on orders over $50 · Cash on delivery available
            </span>
          </div>
          <Link
            to="/shop"
            className="text-[12px] font-bold px-5 py-1.5 rounded-full text-white transition-all duration-250 hover:opacity-85 hover:shadow-md shrink-0"
            style={{
              background: "linear-gradient(135deg, #2F6F4E 0%, #3A8A60 100%)",
              boxShadow: "0 2px 8px rgba(47,111,78,0.24)",
            }}
          >
            Shop Now →
          </Link>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Link to="/">
              <img src="/VIBIO_LOGO_Black.svg" alt="Vibio" className="h-9 w-auto" />
            </Link>
            <p className="text-[13px] leading-relaxed" style={{ color: "#5C7A68", maxWidth: 240 }}>
              Premium natural cosmetics and wellness products. Simple ingredients, exceptional results — delivered to your door.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2 pt-1">
              {SOCIAL.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ scale: 1.14, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200"
                  style={{
                    borderColor: "rgba(47,111,78,0.15)",
                    color: "#6B7280",
                    backgroundColor: "#fff",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#2F6F4E";
                    e.currentTarget.style.color = "#2F6F4E";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(47,111,78,0.18)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(47,111,78,0.15)";
                    e.currentTarget.style.color = "#6B7280";
                    e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.05)";
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Shop */}
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.08 }}>
            <h5 className="text-[11.5px] font-bold uppercase tracking-widest mb-5" style={{ color: "#1A1A1A" }}>
              Shop
            </h5>
            <ul className="space-y-2.5">
              {LINKS.shop.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-[13px] inline-flex items-center gap-1.5 group transition-all duration-200"
                    style={{ color: "#6B7280" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#2F6F4E";
                      e.currentTarget.style.paddingLeft = "4px";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "#6B7280";
                      e.currentTarget.style.paddingLeft = "0px";
                    }}
                  >
                    <span
                      className="w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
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
            <h5 className="text-[11.5px] font-bold uppercase tracking-widest mb-5" style={{ color: "#1A1A1A" }}>
              Help
            </h5>
            <ul className="space-y-2.5">
              {LINKS.help.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-[13px] inline-flex items-center gap-1.5 group transition-all duration-200"
                    style={{ color: "#6B7280" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#2F6F4E";
                      e.currentTarget.style.paddingLeft = "4px";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "#6B7280";
                      e.currentTarget.style.paddingLeft = "0px";
                    }}
                  >
                    <span
                      className="w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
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
            <h5 className="text-[11.5px] font-bold uppercase tracking-widest" style={{ color: "#1A1A1A" }}>
              Stay in the loop
            </h5>
            <p className="text-[12.5px] leading-relaxed" style={{ color: "#6B7280" }}>
              New products, seasonal offers and natural living tips — straight to your inbox.
            </p>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-[13px] font-semibold"
                style={{
                  background: "linear-gradient(135deg, #EAF4EF 0%, #DFF0E7 100%)",
                  color: "#2F6F4E",
                  border: "1px solid rgba(47,111,78,0.18)",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                You're subscribed — thank you!
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div
                  className="flex items-center rounded-xl border overflow-hidden transition-all duration-200"
                  style={{
                    borderColor: inputFocused ? "#2F6F4E" : "rgba(47,111,78,0.18)",
                    backgroundColor: "#fff",
                    boxShadow: inputFocused
                      ? "0 0 0 3px rgba(47,111,78,0.08)"
                      : "0 1px 4px rgba(0,0,0,0.04)",
                  }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1 px-4 py-2.5 bg-transparent outline-none text-[13px] text-[#1A1A1A] placeholder:text-[#9CA3AF]"
                    onFocus={() => setInputFocused(true)}
                    onBlur={() => setInputFocused(false)}
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 6px 20px rgba(47,111,78,0.30)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-2.5 rounded-xl text-white text-[13px] font-semibold transition-all duration-200"
                  style={{
                    background: "linear-gradient(135deg, #2F6F4E 0%, #3A8A60 100%)",
                    boxShadow: "0 2px 10px rgba(47,111,78,0.22)",
                  }}
                >
                  Subscribe
                </motion.button>
              </form>
            )}
          </motion.div>

        </div>

        {/* ── BOTTOM BAR ── */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(47,111,78,0.12)" }}
        >
          <p className="text-[12px]" style={{ color: "#8CA99A" }}>
            © {year}{" "}
            <span className="font-semibold" style={{ color: "#2F6F4E" }}>Vibio</span>
            {" "}· All rights reserved · Cash on Delivery
          </p>
          <div className="flex items-center gap-4 text-[12px]" style={{ color: "#8CA99A" }}>
            {["Privacy Policy", "Terms of Service", "Refund Policy"].map((t, i) => (
              <a
                key={i}
                href="#"
                className="transition-colors duration-200 hover:underline"
                onMouseEnter={(e) => { e.currentTarget.style.color = "#2F6F4E"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "#8CA99A"; }}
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
