import { motion } from "framer-motion";

export default function Values() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const coreValues = [
    {
      title: "Natural & Pure",
      subtitle: "Ingredients You Can Trust",
      description:
        "We believe in the power of nature. Every ingredient is carefully selected from sustainable sources, ensuring purity and efficacy. No harmful chemicals, no compromises—just pure, natural goodness.",
      icon: "🌿",
      gradient: "from-secondary-100 to-secondary-200",
      textColor: "text-secondary-700",
    },
    {
      title: "Sustainability",
      subtitle: "Caring for Our Planet",
      description:
        "Our commitment to the Earth goes beyond products. From recyclable packaging to carbon-neutral shipping, every decision reflects our dedication to a sustainable future. We're not just selling products—we're protecting our planet.",
      icon: "🌍",
      gradient: "from-primary-100 to-primary-200",
      textColor: "text-primary-700",
    },
    {
      title: "Transparency",
      subtitle: "Honesty in Every Step",
      description:
        "We believe you deserve to know what goes into the products you use. That's why we provide complete transparency—from ingredient sourcing to production processes. No secrets, just honest practices.",
      icon: "✨",
      gradient: "from-luxury-beige to-luxury-sand",
      textColor: "text-luxury-taupe",
    },
    {
      title: "Quality & Craftsmanship",
      subtitle: "Excellence Without Exception",
      description:
        "Every product is a work of art, meticulously crafted with attention to detail. We combine traditional techniques with modern innovation to deliver exceptional quality that stands the test of time.",
      icon: "🎨",
      gradient: "from-cream to-luxury-beige",
      textColor: "text-luxury-charcoal",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-[50vh] overflow-hidden bg-gradient-to-br from-luxury-beige via-cream to-secondary-100"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-center px-4"
          >
            <h1 className="luxury-heading text-5xl md:text-7xl font-bold text-luxury-charcoal mb-6">
              Our Values
            </h1>
            <p className="text-xl md:text-2xl text-luxury-charcoal/70 max-w-2xl mx-auto font-light">
              The principles that guide everything we do
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Values Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-24"
        >
          {coreValues.map((value, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div
                className={`${
                  index % 2 === 1 ? "md:order-2" : ""
                } space-y-6`}
              >
                <div className="flex items-center space-x-4">
                  <span className="text-6xl">{value.icon}</span>
                  <div>
                    <h2 className="luxury-heading text-3xl md:text-4xl font-bold text-luxury-charcoal">
                      {value.title}
                    </h2>
                    <p className={`text-lg font-medium ${value.textColor}`}>
                      {value.subtitle}
                    </p>
                  </div>
                </div>
                <p className="text-lg text-luxury-charcoal/80 leading-relaxed">
                  {value.description}
                </p>
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className={`${
                  index % 2 === 1 ? "md:order-1" : ""
                } relative`}
              >
                <div
                  className={`aspect-square rounded-3xl overflow-hidden shadow-luxury bg-gradient-to-br ${value.gradient} flex items-center justify-center`}
                >
                  <span className="text-9xl opacity-20">{value.icon}</span>
                </div>
                <div
                  className={`absolute -bottom-8 ${
                    index % 2 === 0 ? "-right-8" : "-left-8"
                  } w-40 h-40 bg-gradient-to-br ${value.gradient} rounded-full blur-3xl opacity-30`}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Impact Section */}
      <section className="bg-luxury-charcoal text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-12"
          >
            <div>
              <h2 className="luxury-heading text-4xl font-bold mb-4">
                Our Impact
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                Together, we're making a difference
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { number: "100%", label: "Natural Ingredients" },
                { number: "0%", label: "Harmful Chemicals" },
                { number: "50+", label: "Sustainable Partners" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
                >
                  <div className="luxury-heading text-5xl font-bold text-primary-300 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-lg text-white/90">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary-100 via-luxury-beige to-secondary-100 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="luxury-heading text-4xl font-bold text-luxury-charcoal">
              Experience the Difference
            </h2>
            <p className="text-lg text-luxury-charcoal/80 max-w-2xl mx-auto">
              Join thousands who have chosen quality, sustainability, and
              transparency. Discover products that align with your values.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/shop"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary"
              >
                Shop Now
              </motion.a>
              <motion.a
                href="/about"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary"
              >
                Learn More
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
