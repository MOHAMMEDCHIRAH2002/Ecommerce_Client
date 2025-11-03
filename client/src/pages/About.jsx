import { motion } from "framer-motion";

export default function About() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const values = [
    {
      icon: "🌿",
      title: "Natural Ingredients",
      description:
        "We source only the finest natural ingredients from sustainable farms around the world.",
    },
    {
      icon: "♻️",
      title: "Sustainability",
      description:
        "Our commitment to the planet drives every decision, from packaging to production.",
    },
    {
      icon: "✨",
      title: "Quality First",
      description:
        "Each product is crafted with meticulous attention to detail and tested rigorously.",
    },
    {
      icon: "💚",
      title: "Ethical Practices",
      description:
        "We believe in fair trade, cruelty-free products, and supporting local communities.",
    },
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-[60vh] overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-100 via-luxury-beige to-secondary-100" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-center px-4"
          >
            <h1 className="luxury-heading text-5xl md:text-7xl font-bold text-luxury-charcoal mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-luxury-charcoal/70 max-w-2xl mx-auto font-light">
              Crafting exceptional products that bring joy to everyday rituals
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Story Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={fadeInUp} className="space-y-6">
            <h2 className="luxury-heading text-4xl font-bold text-luxury-charcoal">
              Where It All Began
            </h2>
            <div className="space-y-4 text-luxury-charcoal/80 leading-relaxed">
              <p>
                Founded in 2020, ShopCOD was born from a simple belief: that
                everyday essentials should be both beautiful and sustainable. We
                started in a small workshop, experimenting with natural
                ingredients and eco-friendly formulations.
              </p>
              <p>
                Our journey began with a commitment to transparency, quality,
                and the environment. Every product we create is a testament to
                our dedication to these values, blending time-honored traditions
                with modern innovation.
              </p>
              <p>
                Today, we're proud to serve thousands of customers who share our
                vision for a more mindful, sustainable lifestyle. Each purchase
                supports our mission to make luxury accessible while respecting
                our planet.
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-luxury">
              <div className="w-full h-full bg-gradient-to-br from-primary-200 to-secondary-200 flex items-center justify-center">
                <span className="text-8xl">🌱</span>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary-300 rounded-full blur-3xl opacity-40" />
          </motion.div>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center max-w-3xl mx-auto space-y-6"
          >
            <motion.h2
              variants={fadeInUp}
              className="luxury-heading text-4xl font-bold text-luxury-charcoal"
            >
              Our Mission
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-luxury-charcoal/80 leading-relaxed"
            >
              To create exceptional, sustainable products that elevate everyday
              moments into mindful rituals. We're committed to transparency,
              quality, and making a positive impact on both people and the
              planet.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2
            variants={fadeInUp}
            className="luxury-heading text-4xl font-bold text-luxury-charcoal text-center mb-12"
          >
            What We Stand For
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-luxury transition-shadow duration-300"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-luxury-charcoal mb-3">
                  {value.title}
                </h3>
                <p className="text-luxury-charcoal/70 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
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
              Join Our Journey
            </h2>
            <p className="text-lg text-luxury-charcoal/80 max-w-2xl mx-auto">
              Discover products that make a difference. Every purchase supports
              our mission for a more sustainable future.
            </p>
            <motion.a
              href="/shop"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block btn-primary"
            >
              Explore Our Collection
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
