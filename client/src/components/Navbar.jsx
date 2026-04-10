import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "../store/cartStore";

const navItems = [
  { label: "Products", to: "/shop" },
  { label: "About Us", to: "/about" },
  { label: "Our Store", to: "/shop?category=food" },
];

export default function Navbar({ onCartOpen }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const items = useCart((state) => state.items);
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.search]);

  const shellClass = useMemo(() => {
    if (!isHome || scrolled) {
      return "bg-[rgba(252,248,243,0.84)] shadow-[0_18px_40px_rgba(67,45,31,0.08)] backdrop-blur-xl border-b border-[rgba(83,57,41,0.08)]";
    }
    return "bg-transparent";
  }, [isHome, scrolled]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${shellClass}`}
    >
      <div className="site-frame">
        <div className="flex h-20 items-center justify-between gap-4 md:h-24">
          <Link to="/" className="shrink-0">
            <span
              className="text-2xl font-semibold tracking-[0.24em] text-[var(--accent-strong)] md:text-3xl"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              VIBIO
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-sm font-medium tracking-[0.08em] text-[var(--text)] transition-colors duration-200 hover:text-[var(--accent-strong)]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="/#site-footer"
              className="text-sm font-medium tracking-[0.08em] text-[var(--text)] transition-colors duration-200 hover:text-[var(--accent-strong)]"
            >
              Contact Us
            </a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              onClick={onCartOpen}
              className="inline-flex items-center gap-3 rounded-full border border-[rgba(83,57,41,0.12)] bg-[rgba(255,250,245,0.85)] px-4 py-2 text-sm font-semibold text-[var(--text)] shadow-[0_12px_28px_rgba(83,57,41,0.08)] transition-transform duration-200 hover:-translate-y-0.5"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-4 w-4 text-[var(--accent-strong)]" />
              <span>Cart</span>
              <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-[var(--accent)] px-1.5 py-0.5 text-xs text-white">
                {count}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onCartOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(83,57,41,0.12)] bg-[rgba(255,250,245,0.85)] text-[var(--text)]"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(83,57,41,0.12)] bg-[rgba(255,250,245,0.85)] text-[var(--text)]"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="overflow-hidden border-t border-[rgba(83,57,41,0.08)] bg-[rgba(252,248,243,0.96)] backdrop-blur-xl lg:hidden"
          >
            <div className="site-frame py-5">
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold tracking-[0.08em] text-[var(--text)] transition-colors duration-200 hover:bg-[rgba(219,140,69,0.08)]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-[var(--accent-strong)]" />
                  </Link>
                ))}
                <a
                  href="/#site-footer"
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold tracking-[0.08em] text-[var(--text)] transition-colors duration-200 hover:bg-[rgba(219,140,69,0.08)]"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4 text-[var(--accent-strong)]" />
                </a>
                <button
                  onClick={onCartOpen}
                  className="mt-2 inline-flex items-center justify-between rounded-2xl bg-[var(--text)] px-4 py-3 text-sm font-semibold tracking-[0.08em] text-white"
                >
                  <span>Open Cart</span>
                  <span className="rounded-full bg-white/15 px-2 py-1 text-xs">{count} items</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
