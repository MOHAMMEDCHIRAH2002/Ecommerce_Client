import { useState } from "react";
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
      label: "SKINCARE SIMPLIFIED",
      title: "The next wave of natural skincare.",
      cta: "Discover",
      link: "/shop?category=cosmetics",
      bgColor: "#6b7456",
      productImage: "/BodyMilk.png",
    },
    {
      label: "MOISTURIZE & PROTECT",
      title: "Introducing the new Body Lotion",
      cta: "Shop now",
      link: "/shop?category=cosmetics",
      bgColor: "#4a6370",
      productImage: "/bodylotion.png",
    },
    {
      label: "LIMITED ITEMS",
      title: "Summer Sale",
      cta: "Shop sale",
      link: "/shop",
      bgColor: "#7ba2b8",
      productImage: "/BodyMilk.png",
    },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          bulletClass: "swiper-pagination-bullet !bg-white/50 !w-2.5 !h-2.5",
          bulletActiveClass: "swiper-pagination-bullet-active !bg-white !w-2.5 !h-2.5",
        }}
        speed={1500}
        loop={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative w-full h-full transition-colors duration-1000"
              style={{ backgroundColor: slide.bgColor }}
            >
              {/* Product Image - Centered */}
              <div className="absolute inset-0 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {activeIndex === index && (
                    <motion.div
                      key={`product-${index}`}
                      initial={{ opacity: 0, y: 100, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -50, scale: 0.9 }}
                      transition={{ 
                        duration: 1.2, 
                        ease: [0.6, 0.05, 0.01, 0.9],
                        delay: 0.1
                      }}
                      className="relative z-10"
                    >
                      <motion.img
                        src={slide.productImage}
                        alt="Product"
                        animate={{
                          y: [0, -12, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="h-[65vh] md:h-[70vh] lg:h-[75vh] w-auto object-contain drop-shadow-2xl"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Text Content - Bottom Left */}
              <div className="absolute bottom-0 left-0 right-0 z-20">
                <div className="max-w-[1600px] mx-auto px-6 lg:px-12 pb-16 lg:pb-20">
                  <AnimatePresence mode="wait">
                    {activeIndex === index && (
                      <motion.div
                        key={`text-${index}`}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="max-w-xl space-y-5 lg:space-y-6"
                      >
                        {/* Label */}
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5 }}
                          className="text-white/80 text-xs md:text-sm tracking-[0.3em] font-medium uppercase"
                        >
                          {slide.label}
                        </motion.p>

                        {/* Main Title */}
                        <motion.h1
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6, duration: 0.8 }}
                          className="text-white text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal leading-[1.1]"
                          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
                        >
                          {slide.title}
                        </motion.h1>

                        {/* CTA Button */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.8 }}
                        >
                          <Link to={slide.link}>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="px-9 md:px-11 py-3.5 md:py-4 border-2 border-white/30 text-white text-sm md:text-base tracking-wide rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
                            >
                              {slide.cta}
                            </motion.button>
                          </Link>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Pagination Styles */}
      <style>{`
        .swiper-pagination {
          bottom: 2.5rem !important;
          left: 50% !important;
          transform: translateX(-50%);
          width: auto !important;
          display: flex;
          gap: 12px;
          justify-content: center;
          z-index: 30;
        }
        .swiper-pagination-bullet {
          margin: 0 !important;
          transition: all 0.3s ease;
          opacity: 1 !important;
        }
        .swiper-pagination-bullet-active {
          background: white !important;
        }
      `}</style>
    </div>
  );
}

console.log("✅ Navbar + Hero Redesign (Framer Luxury Style) Complete");

