import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Facebook, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    categories: [
      { to: "/shop?category=cosmetics", label: "Cosmetics" },
      { to: "/shop?category=food", label: "Food Products" },
    ],
    quickLinks: [
      { to: "/", label: "Home" },
      { to: "/shop", label: "Shop All" },
      { to: "/tracking", label: "Track Order" },
    ],
    social: [
      { icon: Facebook, label: "Facebook", href: "#" },
      { icon: Instagram, label: "Instagram", href: "#" },
      { 
        icon: () => (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
          </svg>
        ),
        label: "TikTok",
        href: "#"
      },
    ],
  };

  return (
    <footer className="relative mt-20 bg-gradient-to-br from-primary-50 via-cream-50 to-secondary-50 border-t border-white/40">
      {/* Decorative wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-12"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-cream-50 opacity-50"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/" className="block mb-2 ">
              <motion.img
                src="/VIBIO_LOGO_Black.svg"
                alt="Vibio Logo"
                className="h-10 w-auto mx-auto transition-all duration-700"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
            </Link>
            <p className="text-gray-600 mb-6 leading-relaxed ">
              Premium cosmetics and delicious food products delivered to your doorstep. 
              Shop now, pay on delivery!
            </p>
            <div className="flex space-x-3">
              {footerLinks.social.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-white shadow-sm hover:shadow-md flex items-center justify-center text-gray-700 hover:text-primary-600 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <IconComponent className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-bold text-gray-900 mb-4 text-lg">Shop by Category</h4>
            <ul className="space-y-3">
              {footerLinks.categories.map((category, index) => (
                <li key={index}>
                  <Link
                    to={category.to}
                    className="text-gray-600 hover:text-primary-600 transition-all duration-300 font-medium inline-block hover:translate-x-1"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-bold text-gray-900 mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.to}
                    className="text-gray-600 hover:text-primary-600 transition-all duration-300 font-medium inline-block hover:translate-x-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-bold text-gray-900 mb-4 text-lg">Stay Updated</h4>
            <p className="text-gray-600 text-sm mb-4">
              Get updates on new products and exclusive offers!
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-l-xl border-2 border-gray-200 focus:border-primary-400 focus:outline-none text-sm"
              />
              <button className="px-4 py-2 bg-linear-to-r from-primary-500 to-secondary-500 text-white rounded-r-xl hover:shadow-lg transition-all duration-300 font-medium">
                ✓
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-8 border-t border-white/40"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-600 text-center md:text-left">
              © {currentYear} <span className="font-semibold gradient-text">ViBio</span>. 
              Cash on Delivery. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-xs text-gray-500">
              <a href="#" className="hover:text-primary-600 transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-primary-600 transition-colors">Terms of Service</a>
              <span>•</span>
              <a href="#" className="hover:text-primary-600 transition-colors">Refund Policy</a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
