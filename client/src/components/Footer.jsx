import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";

const footerColumns = {
  quickLinks: [
    { to: "/", label: "Home" },
    { to: "/about", label: "About us" },
    { to: "/shop", label: "Our store" },
    { to: "/tracking", label: "Track order" },
    { to: "/shop?category=food", label: "Drink rituals" },
  ],
  utility: [
    { to: "/shop?category=cosmetics", label: "Skincare" },
    { to: "/shop?category=food", label: "Natural coffee" },
    { to: "/shop?category=food", label: "Organic tea" },
    { to: "/cart", label: "Cart" },
    { to: "/checkout", label: "Checkout" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="site-footer"
      className="border-t border-[rgba(83,57,41,0.08)] bg-[linear-gradient(180deg,rgba(235,221,208,0.72),rgba(232,215,200,0.9))] pb-8 pt-12"
    >
      <div className="page-container">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.25fr_0.8fr_0.8fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <Link to="/" className="inline-block">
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
              {/* <span
                className="text-3xl font-semibold tracking-[0.24em] text-[var(--accent-strong)]"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                VIBIO
              </span> */}
            </Link>
            <p className="mt-4 max-w-[320px] text-sm leading-7 text-[var(--muted)]">
              Natural cosmetics, coffee blends, and herbal tea curated for slower rituals,
              softer mornings, and more elevated everyday care.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[Instagram, Facebook].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ y: -2 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(83,57,41,0.12)] bg-[rgba(255,248,240,0.85)] text-[var(--text)]"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <h4
              className="text-3xl text-[var(--text)]"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3">
              {footerColumns.quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm leading-7 text-[var(--muted)] transition-colors duration-200 hover:text-[var(--accent-strong)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.14 }}
          >
            <h4
              className="text-3xl text-[var(--text)]"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              Utility Page
            </h4>
            <ul className="mt-5 space-y-3">
              {footerColumns.utility.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm leading-7 text-[var(--muted)] transition-colors duration-200 hover:text-[var(--accent-strong)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            <h4
              className="text-3xl text-[var(--text)]"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              Contact
            </h4>
            <div className="mt-5 space-y-4 text-sm text-[var(--muted)]">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 text-[var(--accent-strong)]" />
                <span>+1 800 555 0185</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 text-[var(--accent-strong)]" />
                <span>hello@vibio.com</span>
              </div>
              <p>Open 7 days</p>
              <p>09:00 AM - 10:00 PM</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-10 flex flex-col gap-4 border-t border-[rgba(83,57,41,0.08)] pt-6 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between"
        >
          <p>
            © {currentYear} <span className="font-semibold text-[var(--text)]">Vibio</span>. All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="transition-colors duration-200 hover:text-[var(--accent-strong)]">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors duration-200 hover:text-[var(--accent-strong)]">
              Terms of Service
            </a>
            <a href="#" className="transition-colors duration-200 hover:text-[var(--accent-strong)]">
              Support
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
