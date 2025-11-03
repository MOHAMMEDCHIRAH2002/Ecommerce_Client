import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

export default function Navbar({ onCartOpen }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showProducts, setShowProducts] = useState(false);
  const [showBrand, setShowBrand] = useState(false);
  const items = useCart((state) => state.items);
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const productLinks = [
    { path: "/shop?category=cosmetics", label: "Cosmetics" },
    { path: "/shop?category=food", label: "Food" },
    { path: "/shop", label: "All Products" },
  ];

  const brandLinks = [
    { path: "/about", label: "About Us" },
    { path: "/values", label: "Our Values" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-[#faf9f6] shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Left Side - Dropdowns */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShowProducts(true)}
              onMouseLeave={() => setShowProducts(false)}
            >
              <button className="text-luxury-charcoal/80 hover:text-luxury-charcoal font-medium transition-colors duration-200 flex items-center space-x-1">
                <span>Products</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {showProducts && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-luxury overflow-hidden"
                  >
                    {productLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="block px-5 py-3 hover:bg-luxury-beige transition-colors duration-200 text-luxury-charcoal/80 hover:text-luxury-charcoal"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Brand Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShowBrand(true)}
              onMouseLeave={() => setShowBrand(false)}
            >
              <button className="text-luxury-charcoal/80 hover:text-luxury-charcoal font-medium transition-colors duration-200 flex items-center space-x-1">
                <span>Brand</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {showBrand && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-luxury overflow-hidden"
                  >
                    {brandLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="block px-5 py-3 hover:bg-luxury-beige transition-colors duration-200 text-luxury-charcoal/80 hover:text-luxury-charcoal"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Center Logo */}
          <Link to="/" className="absolute left-1/2 transform -translate-x-1/2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-heading text-2xl font-bold text-luxury-charcoal tracking-wide"
            >
              SHOPCOD
            </motion.div>
          </Link>

          {/* Right Side - Icons */}
          <div className="flex items-center space-x-6">
            {/* Search Icon */}
            <button
              className="hidden md:block text-luxury-charcoal/70 hover:text-luxury-charcoal transition-colors"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Favorites Icon */}
            <button
              className="hidden md:block text-luxury-charcoal/70 hover:text-luxury-charcoal transition-colors"
              aria-label="Favorites"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Cart Icon */}
            <button
              onClick={onCartOpen}
              className="relative text-luxury-charcoal/70 hover:text-luxury-charcoal transition-colors"
              aria-label="Cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-2 -right-2 bg-luxury-charcoal text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-luxury-charcoal"
              aria-label="Toggle menu"
            >
              <motion.div
                animate={isOpen ? "open" : "closed"}
                className="w-6 h-5 flex flex-col justify-between"
              >
                <motion.span
                  variants={{
                    closed: { rotate: 0, y: 0 },
                    open: { rotate: 45, y: 8 },
                  }}
                  className="w-full h-0.5 bg-luxury-charcoal rounded-full"
                />
                <motion.span
                  variants={{
                    closed: { opacity: 1 },
                    open: { opacity: 0 },
                  }}
                  className="w-full h-0.5 bg-luxury-charcoal rounded-full"
                />
                <motion.span
                  variants={{
                    closed: { rotate: 0, y: 0 },
                    open: { rotate: -45, y: -8 },
                  }}
                  className="w-full h-0.5 bg-luxury-charcoal rounded-full"
                />
              </motion.div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden border-t border-luxury-sand/30 py-4"
            >
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-luxury-charcoal/60 mb-2 px-4">PRODUCTS</p>
                  {productLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-2 text-luxury-charcoal/80 hover:bg-luxury-beige rounded-lg transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div>
                  <p className="text-xs font-semibold text-luxury-charcoal/60 mb-2 px-4">BRAND</p>
                  {brandLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-2 text-luxury-charcoal/80 hover:bg-luxury-beige rounded-lg transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div className="flex space-x-6 px-4 pt-4 border-t border-luxury-sand/30">
                  <button className="text-luxury-charcoal/70">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                  <button className="text-luxury-charcoal/70">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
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
