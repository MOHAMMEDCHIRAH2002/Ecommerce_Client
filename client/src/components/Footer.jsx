import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    categories: [
      { to: "/shop?category=cosmetics", icon: "💄", label: "Cosmetics" },
      { to: "/shop?category=food", icon: "🍯", label: "Food Products" },
    ],
    quickLinks: [
      { to: "/", label: "Home" },
      { to: "/shop", label: "Shop All" },
      { to: "/tracking", label: "Track Order" },
    ],
    social: [
      { icon: "📘", label: "Facebook", href: "#" },
      { icon: "📷", label: "Instagram", href: "#" },
      { icon: "🐦", label: "Twitter", href: "#" },
      { icon: "💬", label: "WhatsApp", href: "#" },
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
            <h3 className="text-2xl font-bold gradient-text mb-4">ShopCOD</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Premium cosmetics and delicious food products delivered to your doorstep. 
              Shop now, pay on delivery! 🚚💰
            </p>
            <div className="flex space-x-3">
              {footerLinks.social.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-white shadow-sm hover:shadow-md flex items-center justify-center text-xl transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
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
                    className="group flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-300"
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform duration-300">
                      {category.icon}
                    </span>
                    <span className="font-medium">{category.label}</span>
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
                    className="text-gray-600 hover:text-primary-600 transition-colors duration-300 font-medium inline-block hover:translate-x-1 transform transition-transform"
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
              <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-r-xl hover:shadow-lg transition-all duration-300 font-medium">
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
              © {currentYear} <span className="font-semibold gradient-text">ShopCOD</span>. 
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
