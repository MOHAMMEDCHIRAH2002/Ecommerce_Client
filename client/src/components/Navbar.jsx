import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

const navLinks = [
  { to: "/",                        label: "Home"         },
  { to: "/shop",                    label: "Shop"         },
  { to: "/shop?category=cosmetics", label: "Cosmetics"    },
  { to: "/shop?category=food",      label: "Food"         },
  { to: "/about",                   label: "About"        },
];

/* ── SVG Icons ──────────────────────────────────────────── */
const SearchIcon = () => (
  <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
  </svg>
);

const BagIcon = () => (
  <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);

const HeartIcon = () => (
  <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
  </svg>
);

export default function Navbar({ onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen]     = useState(false);
  const items   = useCart((s) => s.items);
  const count   = items.reduce((sum, i) => sum + i.qty, 0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    // Run once immediately to set correct initial state
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  const isActive = (to) => {
    if (to === "/") return location.pathname === "/";
    const path = to.split("?")[0];
    return location.pathname === path || location.pathname + location.search === to;
  };

  return (
    <>
      {/* ─────────────────────────────────────────────────────
          NAVBAR — always visible, solid background from start
      ───────────────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          height: 60,
          backgroundColor: "#ffffff",
          boxShadow: scrolled
            ? "0 1px 0 rgba(61,90,71,0.08), 0 4px 16px rgba(30,40,32,0.06)"
            : "0 1px 0 rgba(61,90,71,0.07)",
        }}
      >
        <div
          className="h-full flex items-center justify-between"
          style={{ maxWidth: 1380, margin: "0 auto", padding: "0 28px" }}
        >

          {/* ── LOGO (left) ───────────────────────── */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0"
            style={{ textDecoration: "none" }}
            aria-label="Vibio Home"
          >
            {/* Leaf SVG mark */}
            <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
              <path
                d="M10 1C10 1 2.5 5 2.5 12C2.5 16.14 5.86 19.5 10 19.5C14.14 19.5 17.5 16.14 17.5 12C17.5 5 10 1 10 1Z"
                fill="var(--green-primary)"
              />
              <path d="M10 19.5V21.5" stroke="var(--green-primary)" strokeWidth="1.4" strokeLinecap="round"/>
              <path d="M10 9L7 12" stroke="rgba(255,255,255,0.65)" strokeWidth="1.1" strokeLinecap="round"/>
            </svg>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.2rem",
                fontWeight: 500,
                letterSpacing: "0.04em",
                color: "var(--text-dark)",
                lineHeight: 1,
              }}
            >
              Vibio
            </span>
          </Link>

          {/* ── NAV LINKS (center-left) ────────────── */}
          <nav className="hidden lg:flex items-center" style={{ gap: 2, marginLeft: 32 }}>
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="relative px-4 py-1.5 rounded-full transition-colors duration-200"
                  style={{
                    textDecoration: "none",
                    fontFamily: "var(--font-body)",
                    fontSize: "13.5px",
                    fontWeight: active ? 500 : 400,
                    color: active ? "var(--green-primary)" : "var(--text-body)",
                    letterSpacing: "0.01em",
                  }}
                  onMouseEnter={(e) => {
                    if (!active) e.currentTarget.style.color = "var(--green-primary)";
                  }}
                  onMouseLeave={(e) => {
                    if (!active) e.currentTarget.style.color = "var(--text-body)";
                  }}
                >
                  {link.label}
                  {/* Active indicator dot */}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2"
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: "50%",
                        backgroundColor: "var(--green-primary)",
                        bottom: -2,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ── RIGHT ACTIONS ─────────────────────── */}
          <div className="hidden lg:flex items-center" style={{ gap: 4, marginLeft: "auto" }}>
            {/* Login / Register */}
            <button
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                fontWeight: 400,
                color: "var(--text-muted)",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "6px 12px",
                letterSpacing: "0.01em",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--green-primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
              aria-label="Login or Register"
            >
              Login/Register
            </button>

            <div style={{ width: 1, height: 18, backgroundColor: "var(--border-soft)", margin: "0 6px" }} />

            {/* Search */}
            <NavIconBtn label="Search" onClick={() => {}}>
              <SearchIcon />
            </NavIconBtn>

            {/* Wishlist */}
            <NavIconBtn label="Wishlist" onClick={() => {}}>
              <HeartIcon />
            </NavIconBtn>

            {/* Cart / Bag */}
            <NavIconBtn label={`Cart (${count})`} onClick={onCartOpen}>
              <div className="relative">
                <BagIcon />
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="absolute flex items-center justify-center text-white"
                    style={{
                      top: -7,
                      right: -7,
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      backgroundColor: "var(--green-primary)",
                      fontSize: "9px",
                      fontWeight: 600,
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {count}
                  </motion.span>
                )}
              </div>
            </NavIconBtn>
          </div>

          {/* ── MOBILE HAMBURGER ──────────────────── */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden flex flex-col justify-center gap-[5px]"
            style={{ width: 36, height: 36, background: "none", border: "none", cursor: "pointer", padding: 6 }}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
              transition={{ duration: 0.28 }}
              style={{ display: "block", height: 1.5, width: 22, backgroundColor: "var(--text-dark)", borderRadius: 2, transformOrigin: "center" }}
            />
            <motion.span
              animate={{ opacity: isOpen ? 0 : 1, scaleX: isOpen ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              style={{ display: "block", height: 1.5, width: 16, backgroundColor: "var(--text-dark)", borderRadius: 2 }}
            />
            <motion.span
              animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
              transition={{ duration: 0.28 }}
              style={{ display: "block", height: 1.5, width: 22, backgroundColor: "var(--text-dark)", borderRadius: 2, transformOrigin: "center" }}
            />
          </button>
        </div>
      </motion.header>

      {/* ── MOBILE SLIDE-IN OVERLAY ───────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="fixed inset-0 z-40"
              style={{ backgroundColor: "rgba(30,40,32,0.4)", backdropFilter: "blur(3px)" }}
              onClick={() => setIsOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 280 }}
              className="fixed right-0 top-0 h-full z-50 flex flex-col"
              style={{ width: "min(85vw, 320px)", backgroundColor: "#ffffff" }}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between px-7 py-5"
                style={{ borderBottom: "1px solid var(--border-soft)" }}
              >
                <span style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 500, color: "var(--text-dark)" }}>
                  Menu
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  style={{ color: "var(--stone)", background: "none", border: "none", cursor: "pointer", padding: 4 }}
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>

              {/* Links */}
              <div className="flex-1 px-6 py-6 flex flex-col gap-0">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.35 }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setIsOpen(false)}
                      className="block py-4"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.25rem",
                        fontWeight: 400,
                        color: isActive(link.to) ? "var(--green-primary)" : "var(--text-dark)",
                        borderBottom: "1px solid var(--border-soft)",
                        textDecoration: "none",
                      }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05, duration: 0.35 }}
                  className="pt-5"
                >
                  <button
                    onClick={() => { onCartOpen(); setIsOpen(false); }}
                    className="flex items-center gap-3"
                    style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--green-primary)", background: "none", border: "none", cursor: "pointer", letterSpacing: "0.04em" }}
                  >
                    <BagIcon />
                    Bag {count > 0 && `(${count})`}
                  </button>
                </motion.div>
              </div>

              <div className="px-6 py-5" style={{ borderTop: "1px solid var(--border-soft)" }}>
                <p style={{ fontFamily: "var(--font-label)", fontSize: "10px", letterSpacing: "0.12em", color: "var(--text-light)", textTransform: "uppercase" }}>
                  Natural · Sustainable · Conscious
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Icon button sub-component ─────────────────────────── */
function NavIconBtn({ children, label, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="relative flex items-center justify-center"
      style={{
        width: 36,
        height: 36,
        background: "none",
        border: "none",
        cursor: "pointer",
        color: "var(--text-body)",
        borderRadius: "50%",
        transition: "color 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--green-primary)")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-body)")}
      aria-label={label}
    >
      {children}
    </motion.button>
  );
}
