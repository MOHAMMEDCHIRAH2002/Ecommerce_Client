import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const links = {
  shop: [
    { to: "/shop?category=cosmetics", label: "Cosmetics" },
    { to: "/shop?category=food",      label: "Food & Tea" },
    { to: "/shop",                    label: "All Products" },
  ],
  info: [
    { to: "/about",    label: "Our Story"   },
    { to: "/values",   label: "Our Values"  },
    { to: "/tracking", label: "Track Order" },
  ],
  legal: [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "Refund Policy" },
  ],
};

const SocialIcon = ({ href, label, children }) => (
  <motion.a
    href={href}
    aria-label={label}
    whileHover={{ scale: 1.1 }}
    className="flex items-center justify-center transition-colors duration-200"
    style={{
      width: 36, height: 36,
      borderRadius: "50%",
      border: "1px solid var(--border-soft)",
      color: "var(--stone)",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--green-primary)")}
    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--stone)")}
  >
    {children}
  </motion.a>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "var(--bg-dark)" }}>
      {/* Top border */}
      <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* ── BRAND ──────────────────────────────── */}
          <div className="lg:col-span-1">
            {/* Logo mark */}
            <Link to="/" className="flex items-center gap-2.5 mb-5 group" style={{ textDecoration: "none" }}>
              <svg width="20" height="24" viewBox="0 0 22 26" fill="none">
                <path d="M11 2C11 2 3 6 3 14C3 18.4183 6.58172 22 11 22C15.4183 22 19 18.4183 19 14C19 6 11 2 11 2Z" fill="rgba(200,217,200,0.6)"/>
                <path d="M11 22L11 25" stroke="rgba(200,217,200,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 400, letterSpacing: "0.04em", color: "rgba(255,255,255,0.8)" }}>
                Vibio
              </span>
            </Link>

            <p
              className="mb-6"
              style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, lineHeight: 1.8, color: "rgba(255,255,255,0.4)" }}
            >
              Premium natural cosmetics and organic food products. Made with intention, delivered with care.
            </p>

            {/* Social */}
            <div className="flex gap-2.5">
              <SocialIcon href="#" label="Instagram">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </SocialIcon>
              <SocialIcon href="#" label="Facebook">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </SocialIcon>
              <SocialIcon href="#" label="TikTok">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* ── SHOP ───────────────────────────────── */}
          <div>
            <h4
              className="mb-5"
              style={{ fontFamily: "var(--font-label)", fontSize: "11px", letterSpacing: "0.14em", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}
            >
              Shop
            </h4>
            <ul className="space-y-3">
              {links.shop.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.8)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── INFO ───────────────────────────────── */}
          <div>
            <h4
              className="mb-5"
              style={{ fontFamily: "var(--font-label)", fontSize: "11px", letterSpacing: "0.14em", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}
            >
              Company
            </h4>
            <ul className="space-y-3">
              {links.info.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.8)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── CONTACT ─────────────────────────────── */}
          <div>
            <h4
              className="mb-5"
              style={{ fontFamily: "var(--font-label)", fontSize: "11px", letterSpacing: "0.14em", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}
            >
              Contact
            </h4>
            <div className="space-y-3">
              <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "rgba(255,255,255,0.45)" }}>
                Cash on Delivery Available
              </p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "rgba(255,255,255,0.45)" }}>
                Free shipping nationwide
              </p>
              <div
                className="mt-4 px-4 py-3 flex items-center gap-3"
                style={{ backgroundColor: "rgba(200,217,200,0.07)", borderRadius: 12, border: "1px solid rgba(200,217,200,0.1)" }}
              >
                <svg width="16" height="16" fill="none" stroke="var(--green-pale)" strokeWidth="1.5" viewBox="0 0 24 24" style={{ opacity: 0.6 }}>
                  <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 300, color: "rgba(255,255,255,0.45)" }}>
                  COD — Pay on delivery
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── BOTTOM BAR ─────────────────────────────── */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", fontWeight: 300, color: "rgba(255,255,255,0.28)" }}>
            © {year} Vibio. All rights reserved.
          </p>
          <div className="flex gap-5">
            {links.legal.map((l) => (
              <a
                key={l.label}
                href={l.href}
                style={{ fontFamily: "var(--font-body)", fontSize: "12px", fontWeight: 300, color: "rgba(255,255,255,0.28)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.28)")}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
