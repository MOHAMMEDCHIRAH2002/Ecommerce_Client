import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "../store/cartStore";

const NAV_LINKS = [
  { label: "Products",  to: "/shop"                   },
  { label: "Cosmetics", to: "/shop?category=cosmetics" },
  { label: "Rituals",   to: "/shop?category=food"      },
  { label: "Our Story", to: "/about"                   },
];

export default function Navbar({ onCartOpen }) {
  const [isOpen,   setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const items    = useCart((s) => s.items);
  const count    = items.reduce((s, i) => s + i.qty, 0);
  const location = useLocation();

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 16);
    handle();
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location.pathname, location.search]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="fixed inset-x-0 top-0 z-50"
        style={{
          height: scrolled ? "66px" : "80px",
          background: scrolled
            ? "rgba(252, 247, 241, 0.92)"
            : "rgba(252, 247, 241, 0.82)",
          backdropFilter:        "blur(20px) saturate(1.5)",
          WebkitBackdropFilter:  "blur(20px) saturate(1.5)",
          borderBottom:          scrolled
            ? "1px solid rgba(83,57,41,0.11)"
            : "1px solid rgba(83,57,41,0.07)",
          boxShadow: scrolled
            ? "0 4px 24px rgba(67,40,24,0.07)"
            : "0 2px 12px rgba(67,40,24,0.04)",
          transition: "height 0.4s ease, background-color 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease",
        }}
      >
        <div
          className="h-full flex items-center justify-between"
          style={{ maxWidth: 1360, margin: "0 auto", padding: "0 clamp(1.25rem, 3vw, 2.5rem)" }}
        >

          {/* ── LEFT NAV ─────────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.slice(0, 2).map((item) => (
              <NavLink key={item.label} item={item} />
            ))}
          </nav>

          {/* ── CENTER LOGO ──────────────────────────── */}
          <Link
            to="/"
            className="hidden lg:block absolute left-1/2 -translate-x-1/2"
            aria-label="Vibio — Home"
          >
            <motion.img
              src="/VIBIO_LOGO_Black.svg"
              alt="Vibio"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.28 }}
              style={{
                height: "40px",
                width: "auto",
                transition: "height 0.4s ease",
              }}
            />
          </Link>

          {/* Mobile logo */}
          <Link to="/" className="lg:hidden" aria-label="Home">
            <img
              src="/VIBIO_LOGO_Black.svg"
              alt="Vibio"
              style={{ height: 22, width: "auto" }}
            />
          </Link>

          {/* ── RIGHT NAV + CART ─────────────────────── */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.slice(2).map((item) => (
              <NavLink key={item.label} item={item} />
            ))}

            <CartBtn count={count} onClick={onCartOpen} />
          </div>

          {/* ── MOBILE ICONS ─────────────────────────── */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onCartOpen}
              aria-label="Open cart"
              className="relative flex items-center justify-center rounded-full border"
              style={{
                width: 40, height: 40,
                borderColor: "rgba(83,57,41,0.14)",
                backgroundColor: "rgba(255,249,242,0.88)",
                color: "var(--text)",
              }}
            >
              <ShoppingBag style={{ width: 16, height: 16 }} />
              {count > 0 && (
                <span
                  className="absolute flex items-center justify-center rounded-full text-white"
                  style={{ top: -4, right: -4, width: 16, height: 16, fontSize: "9px", fontWeight: 800, backgroundColor: "var(--accent)" }}
                >
                  {count}
                </span>
              )}
            </button>

            <motion.button
              onClick={() => setIsOpen((v) => !v)}
              whileTap={{ scale: 0.92 }}
              aria-label="Toggle menu"
              className="flex items-center justify-center rounded-full border"
              style={{ width: 40, height: 40, borderColor: "rgba(83,57,41,0.14)", backgroundColor: "rgba(255,249,242,0.88)", color: "var(--text)" }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isOpen ? "x" : "menu"}
                  initial={{ opacity: 0, rotate: -20 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 20 }}
                  transition={{ duration: 0.16 }}
                >
                  {isOpen ? <X style={{ width: 16, height: 16 }} /> : <Menu style={{ width: 16, height: 16 }} />}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* ── MOBILE DRAWER ──────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40"
              style={{ backgroundColor: "rgba(40,22,8,0.45)", backdropFilter: "blur(4px)" }}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed right-0 top-0 h-full z-50 flex flex-col"
              style={{
                width: "min(300px, 85vw)",
                backgroundColor: "rgba(252,247,241,0.97)",
                backdropFilter: "blur(20px)",
                borderLeft: "1px solid rgba(83,57,41,0.1)",
              }}
            >
              <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid rgba(83,57,41,0.08)" }}>
                <img src="/VIBIO_LOGO_Black.svg" alt="Vibio" style={{ height: 20 }} />
                <button onClick={() => setIsOpen(false)} style={{ color: "var(--muted)", background: "none", border: "none", cursor: "pointer" }}>
                  <X style={{ width: 17, height: 17 }} />
                </button>
              </div>
              <nav className="flex-1 px-4 py-6 flex flex-col gap-1">
                {NAV_LINKS.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.055, duration: 0.32 }}
                  >
                    <Link
                      to={item.to}
                      className="flex items-center justify-between rounded-2xl px-4 py-3.5"
                      style={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontSize: "1.25rem",
                        fontWeight: 400,
                        color: "var(--text)",
                        textDecoration: "none",
                        borderBottom: "1px solid rgba(83,57,41,0.06)",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-strong)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="px-5 py-5" style={{ borderTop: "1px solid rgba(83,57,41,0.08)" }}>
                <button
                  onClick={() => { onCartOpen(); setIsOpen(false); }}
                  className="w-full lux-button justify-center"
                >
                  <ShoppingBag style={{ width: 15, height: 15 }} />
                  Open Bag · {count}
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Sub-components ─────────────────────────────────── */
function NavLink({ item }) {
  return (
    <Link to={item.to} className="relative group" style={{ textDecoration: "none" }}>
      <span
        className="block text-xs font-bold uppercase transition-colors duration-200"
        style={{ letterSpacing: "0.14em", color: "var(--text)", fontFamily: "Manrope, sans-serif" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-strong)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
      >
        {item.label}
      </span>
      <span
        className="absolute -bottom-0.5 left-0 h-px w-0 group-hover:w-full"
        style={{ backgroundColor: "var(--accent)", transition: "width 0.3s cubic-bezier(0.4,0,0.2,1)" }}
      />
    </Link>
  );
}

function CartBtn({ count, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -1, boxShadow: "0 8px 22px rgba(83,57,41,0.12)" }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 rounded-full border"
      style={{
        padding: "0.5rem 1.1rem",
        borderColor: "rgba(83,57,41,0.14)",
        backgroundColor: "rgba(255,249,242,0.9)",
        cursor: "pointer",
        transition: "all 0.25s ease",
      }}
      aria-label="Open cart"
    >
      <ShoppingBag style={{ width: 14, height: 14, color: "var(--accent-strong)" }} />
      <span style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text)" }}>
        Bag
      </span>
      <span
        className="flex items-center justify-center rounded-full text-white"
        style={{ minWidth: 20, height: 20, fontSize: "9px", fontWeight: 800, backgroundColor: "var(--accent)", padding: "0 4px" }}
      >
        {count}
      </span>
    </motion.button>
  );
}
