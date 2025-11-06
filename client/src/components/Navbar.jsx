import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

export default function Navbar({ onCartOpen }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const items = useCart((state) => state.items);
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        scrolled
          ? "bg-[#faf9f6]/95 backdrop-blur-lg shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Left Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link
              to="/shop?category=cosmetics"
              className={`text-[15px] font-normal tracking-wide transition-colors duration-300 ${
                scrolled ? "text-gray-800 hover:text-gray-600" : "text-white hover:text-white/80"
              }`}
            >
              Cosmetics
            </Link>
            <Link
              to="/shop?category=food"
              className={`text-[15px] font-normal tracking-wide transition-colors duration-300 ${
                scrolled ? "text-gray-800 hover:text-gray-600" : "text-white hover:text-white/80"
              }`}
            >
              Food
            </Link>
            <Link
              to="/shop"
              className={`text-[15px] font-normal tracking-wide transition-colors duration-300 ${
                scrolled ? "text-gray-800 hover:text-gray-600" : "text-white hover:text-white/80"
              }`}
            >
              All Products
            </Link>
            <Link
              to="/about"
              className={`text-[15px] font-normal tracking-wide transition-colors duration-300 ${
                scrolled ? "text-gray-800 hover:text-gray-600" : "text-white hover:text-white/80"
              }`}
            >
              About Us
            </Link>
            <Link
              to="/values"
              className={`text-[15px] font-normal tracking-wide transition-colors duration-300 ${
                scrolled ? "text-gray-800 hover:text-gray-600" : "text-white hover:text-white/80"
              }`}
            >
              Our Values
            </Link>
          </div>

          {/* Center Logo */}
          <Link to="/" className="absolute left-1/2 transform -translate-x-1/2">
            <motion.h1
              className={`text-[22px] font-normal tracking-[0.08em] transition-colors duration-700 ${
                scrolled ? "text-gray-900" : "text-white"
              }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              All Natural™
            </motion.h1>
          </Link>

          {/* Right Icons */}
          <div className="hidden lg:flex items-center space-x-7">
            <button
              className={`text-[15px] font-normal tracking-wide transition-colors duration-300 ${
                scrolled ? "text-gray-800 hover:text-gray-600" : "text-white hover:text-white/80"
              }`}
              aria-label="Account"
            >
              Account
            </button>
            <button
              className={`text-[15px] font-normal tracking-wide transition-colors duration-300 ${
                scrolled ? "text-gray-800 hover:text-gray-600" : "text-white hover:text-white/80"
              }`}
              aria-label="Favorites"
            >
              Favorites
            </button>
            <button
              className={`text-[15px] font-normal tracking-wide transition-colors duration-300 ${
                scrolled ? "text-gray-800 hover:text-gray-600" : "text-white hover:text-white/80"
              }`}
              aria-label="Search"
            >
              Search
            </button>
            <button
              onClick={onCartOpen}
              className={`text-[15px] font-normal tracking-wide transition-colors duration-300 relative ${
                scrolled ? "text-gray-800 hover:text-gray-600" : "text-white hover:text-white/80"
              }`}
              aria-label="Shopping bag"
            >
              Bag {count > 0 && `(${count})`}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden transition-colors duration-300 ${
              scrolled ? "text-gray-900" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white/95 backdrop-blur-lg"
            >
              <div className="py-6 space-y-4">
                <Link to="/shop?category=cosmetics" className="block px-6 py-2 text-gray-800 hover:text-gray-600" onClick={() => setIsOpen(false)}>
                  Cosmetics
                </Link>
                <Link to="/shop?category=food" className="block px-6 py-2 text-gray-800 hover:text-gray-600" onClick={() => setIsOpen(false)}>
                  Food
                </Link>
                <Link to="/shop" className="block px-6 py-2 text-gray-800 hover:text-gray-600" onClick={() => setIsOpen(false)}>
                  All Products
                </Link>
                <Link to="/about" className="block px-6 py-2 text-gray-800 hover:text-gray-600" onClick={() => setIsOpen(false)}>
                  About Us
                </Link>
                <Link to="/values" className="block px-6 py-2 text-gray-800 hover:text-gray-600" onClick={() => setIsOpen(false)}>
                  Our Values
                </Link>
                <div className="border-t border-gray-200 pt-4">
                  <button className="block w-full text-left px-6 py-2 text-gray-800 hover:text-gray-600">
                    Account
                  </button>
                  <button className="block w-full text-left px-6 py-2 text-gray-800 hover:text-gray-600">
                    Favorites
                  </button>
                  <button className="block w-full text-left px-6 py-2 text-gray-800 hover:text-gray-600">
                    Search
                  </button>
                  <button onClick={() => { onCartOpen(); setIsOpen(false); }} className="block w-full text-left px-6 py-2 text-gray-800 hover:text-gray-600">
                    Bag {count > 0 && `(${count})`}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
