import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      title: "Simplified routine for everyday rituals",
      subtitle: "Discover premium cosmetics crafted with natural ingredients",
      cta: "Shop Cosmetics",
      link: "/shop?category=cosmetics",
      bg: "bg-gradient-to-br from-primary-200 via-luxury-beige to-primary-100",
      emoji: "💄",
    },
    {
      title: "Nourish your body, delight your senses",
      subtitle: "Artisanal food products made with love and care",
      cta: "Shop Food",
      link: "/shop?category=food",
      bg: "bg-gradient-to-br from-secondary-200 via-luxury-sand to-secondary-100",
      emoji: "🍯",
    },
    {
      title: "Elevate your daily moments",
      subtitle: "Quality products that make every day special",
      cta: "Explore Collection",
      link: "/shop",
      bg: "bg-gradient-to-br from-luxury-beige via-cream to-luxury-sand",
      emoji: "✨",
    },
  ];

  return (
    <div className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          bulletClass: "swiper-pagination-bullet !bg-luxury-charcoal/30",
          bulletActiveClass: "swiper-pagination-bullet-active !bg-luxury-charcoal",
        }}
        speed={1000}
        loop={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className={`relative w-full h-full ${slide.bg}`}>
              {/* Overlay for better text contrast */}
              <div className="absolute inset-0 bg-black/5" />

              {/* Parallax Background Elements */}
              <div className="absolute inset-0 overflow-hidden">
                <motion.div
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.3 }}
                  transition={{ duration: 1.5 }}
                  className="absolute top-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"
                />
                <motion.div
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.2 }}
                  transition={{ duration: 1.5, delay: 0.3 }}
                  className="absolute bottom-20 left-20 w-80 h-80 bg-white rounded-full blur-3xl"
                />
              </div>

              {/* Content */}
              <div className="relative h-full flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <AnimatePresence mode="wait">
                      {activeIndex === index && (
                        <motion.div
                          key={`content-${index}`}
                          initial={{ opacity: 0, y: 40 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -40 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="space-y-8"
                        >
                          <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="luxury-heading text-4xl md:text-6xl lg:text-7xl font-bold text-luxury-charcoal leading-tight"
                          >
                            {slide.title}
                          </motion.h1>

                          <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="text-xl md:text-2xl text-luxury-charcoal/70 leading-relaxed"
                          >
                            {slide.subtitle}
                          </motion.p>

                          <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                          >
                            <Link to={slide.link}>
                              <motion.button
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="btn-primary text-lg px-10 py-4"
                              >
                                {slide.cta}
                              </motion.button>
                            </Link>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Right Content - Large Emoji/Icon */}
                    <AnimatePresence mode="wait">
                      {activeIndex === index && (
                        <motion.div
                          key={`emoji-${index}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.8 }}
                          className="hidden md:flex items-center justify-center"
                        >
                          <motion.div
                            animate={{
                              y: [0, -20, 0],
                              rotate: [0, 5, -5, 0],
                            }}
                            transition={{
                              duration: 6,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            className="text-9xl lg:text-[12rem] drop-shadow-2xl"
                          >
                            {slide.emoji}
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Pagination Styles */}
      <style>{`
        .swiper-pagination {
          bottom: 2rem !important;
        }
        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          margin: 0 6px !important;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active {
          width: 32px;
          border-radius: 5px;
        }
      `}</style>
    </div>
  );
}
