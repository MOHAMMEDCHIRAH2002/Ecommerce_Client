import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

const NAV_LINKS = [
  { to: "/shop?category=cosmetics", label: "Cosmetics" },
  { to: "/shop?category=food",      label: "Coffee & Tea" },
  { to: "/shop",                    label: "All Products" },
  { to: "/about",                   label: "About" },
  { to: "/values",                  label: "Our Values" },
];

export default function Navbar({ onCartOpen }) {
  const [menuOpen, setMenuOpen]     = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal]   = useState("");

  const items  = useCart((s) => s.items);
  const count  = items.reduce((sum, i) => sum + i.qty, 0);
  const { pathname } = useLocation();

  /* close mobile menu on route change */
  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [pathname]);

  /* shadow on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* lock body scroll when drawer open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (to) =>
    to === "/shop"
      ? pathname === "/shop"
      : pathname.startsWith(to.split("?")[0]) && to !== "/";

  return (
    <>
      {/* ─────────────── NAVBAR BAR ─────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-shadow duration-300"
        style={{
          backgroundColor: "#fff",
          borderBottom: scrolled ? "1px solid #E2E8E5" : "1px solid #EAF4EF",
          boxShadow: scrolled ? "0 2px 20px rgba(47,111,78,0.08)" : "none",
          fontFamily: "'Inter','Poppins',sans-serif",
        }}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* ── LOGO ── */}
            <Link to="/" className="shrink-0 flex items-center">
              <img
                src="/VIBIO_LOGO_Black.svg"
                alt="Vibio"
                className="h-8 w-auto"
              />
            </Link>

            {/* ── DESKTOP NAV LINKS ── */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="relative px-4 py-2 rounded-full text-[13.5px] font-medium transition-all duration-200"
                  style={{
                    color: isActive(l.to) ? "#2F6F4E" : "#4B5563",
                    backgroundColor: isActive(l.to) ? "#EAF4EF" : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive(l.to)) {
                      e.currentTarget.style.color = "#2F6F4E";
                      e.currentTarget.style.backgroundColor = "#EAF4EF";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(l.to)) {
                      e.currentTarget.style.color = "#4B5563";
                      e.currentTarget.style.backgroundColor = "transparent";
                    }
                  }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* ── RIGHT ACTIONS ── */}
            <div className="flex items-center gap-1.5">

              {/* Search — expands inline on desktop */}
              <div className="hidden sm:flex items-center">
                <AnimatePresence mode="wait">
                  {searchOpen ? (
                    <motion.div
                      key="search-input"
                      initial={{ width: 36, opacity: 0 }}
                      animate={{ width: 200, opacity: 1 }}
                      exit={{ width: 36, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative"
                    >
                      <input
                        autoFocus
                        type="text"
                        value={searchVal}
                        onChange={(e) => setSearchVal(e.target.value)}
                        onBlur={() => { setSearchOpen(false); setSearchVal(""); }}
                        placeholder="Search products…"
                        className="w-full pl-8 pr-3 py-1.5 rounded-full text-[13px] focus:outline-none"
                        style={{
                          border: "1.5px solid #2F6F4E",
                          backgroundColor: "#F7F9F8",
                          color: "#1A1A1A",
                        }}
                      />
                      <svg
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        width="12" height="12" viewBox="0 0 24 24"
                        fill="none" stroke="#6B7280" strokeWidth="2"
                      >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                    </motion.div>
                  ) : (
                    <motion.button
                      key="search-btn"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      onClick={() => setSearchOpen(true)}
                      aria-label="Search"
                      className="w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 hover:bg-[#EAF4EF]"
                      style={{ color: "#4B5563" }}
                    >
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Favorites */}
              <button
                aria-label="Favorites"
                className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center transition-colors duration-200 hover:bg-[#EAF4EF]"
                style={{ color: "#4B5563" }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>

              {/* Cart */}
              <button
                onClick={onCartOpen}
                aria-label={`Cart${count > 0 ? `, ${count} items` : ""}`}
                className="relative flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-[13px] font-semibold transition-all duration-200 hover:opacity-90 hover:shadow-md active:scale-95"
                style={{ backgroundColor: "#2F6F4E", letterSpacing: "0.01em" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span className="hidden sm:inline">Cart</span>
                {count > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-bold"
                    style={{ backgroundColor: "#fff", color: "#2F6F4E" }}
                  >
                    {count}
                  </motion.span>
                )}
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 hover:bg-[#EAF4EF] ml-1"
                style={{ color: "#2F6F4E" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  {menuOpen
                    ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                    : <><line x1="3" y1="7" x2="21" y2="7" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="17" x2="21" y2="17" />
                    </>
                  }
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ─────────────── MOBILE DRAWER ─────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ backgroundColor: "rgba(0,0,0,0.25)", backdropFilter: "blur(2px)" }}
            />

            {/* Panel */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 lg:hidden overflow-y-auto"
              style={{
                backgroundColor: "#fff",
                borderLeft: "1px solid #E2E8E5",
                fontFamily: "'Inter','Poppins',sans-serif",
              }}
            >
              {/* Drawer header */}
              <div
                className="flex items-center justify-between px-5 py-4"
                style={{ borderBottom: "1px solid #E2E8E5" }}
              >
                <img src="/VIBIO_LOGO_Black.svg" alt="Vibio" className="h-6 w-auto" />
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#EAF4EF] transition-colors"
                  style={{ color: "#4B5563" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Search */}
              <div className="px-5 pt-4 pb-2">
                <div className="relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    width="14" height="14" viewBox="0 0 24 24"
                    fill="none" stroke="#9CA3AF" strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search products…"
                    className="w-full pl-9 pr-4 py-2 rounded-xl text-[13px] focus:outline-none"
                    style={{ border: "1.5px solid #E2E8E5", backgroundColor: "#F7F9F8", color: "#1A1A1A" }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "#2F6F4E"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "#E2E8E5"; }}
                  />
                </div>
              </div>

              {/* Nav links */}
              <nav className="px-3 pt-2 pb-4" aria-label="Mobile navigation">
                {NAV_LINKS.map((l, i) => (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.25 }}
                  >
                    <Link
                      to={l.to}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-3 rounded-xl text-[14px] font-medium transition-colors duration-200"
                      style={{
                        color: isActive(l.to) ? "#2F6F4E" : "#374151",
                        backgroundColor: isActive(l.to) ? "#EAF4EF" : "transparent",
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: isActive(l.to) ? "#2F6F4E" : "#D1D5DB" }}
                      />
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Divider */}
              <div style={{ borderTop: "1px solid #E2E8E5" }} className="mx-5" />

              {/* Actions */}
              <div className="px-3 pt-3 space-y-1">
                <button className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-[14px] font-medium text-[#374151] hover:bg-[#EAF4EF] hover:text-[#2F6F4E] transition-colors duration-200">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  Favorites
                </button>
                <button className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-[14px] font-medium text-[#374151] hover:bg-[#EAF4EF] hover:text-[#2F6F4E] transition-colors duration-200">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  Account
                </button>
              </div>

              {/* Cart button */}
              <div className="px-5 pt-4">
                <button
                  onClick={() => { onCartOpen(); setMenuOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-white text-[14px] font-semibold transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#2F6F4E" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  View Cart{count > 0 ? ` (${count})` : ""}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── spacer so page content doesn't hide under fixed bar ── */}
      <div style={{ height: 64 }} aria-hidden="true" />
    </>
  );
}
