import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Leaf, Sparkles } from "lucide-react";

const GRAIN_TEXTURE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='320' height='320' filter='url(%23g)' opacity='1'/%3E%3C/svg%3E")`;

const HERO_BACKGROUND = `
  radial-gradient(ellipse 52% 56% at 16% 30%, rgba(243,196,138,0.3), transparent 72%),
  radial-gradient(ellipse 42% 44% at 86% 18%, rgba(250,218,178,0.34), transparent 72%),
  radial-gradient(ellipse 46% 40% at 54% 88%, rgba(235,205,162,0.2), transparent 72%),
  linear-gradient(168deg, #f9f0e5 0%, #fdf7ef 44%, #f8efe2 78%, #f5eada 100%)
`;

const STATS = [
  { value: "700+", label: "Products" },
  { value: "100%", label: "Natural" },
  { value: "2k+", label: "Customers" },
];

function StageCard({
  className,
  src,
  alt,
  label,
  imageClassName,
  reduceMotion,
  floatY = 12,
  rotate = 2,
  glow = "rgba(219,140,69,0.18)",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -floatY, 0],
                rotate: [0, rotate, 0],
              }
        }
        transition={{
          duration: 6.2,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="relative overflow-hidden rounded-[28px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.76)] p-3 shadow-[0_22px_50px_rgba(83,57,41,0.1)] backdrop-blur-xl sm:p-4"
      >
        <div
          aria-hidden
          className="absolute inset-x-[12%] bottom-1 h-10 rounded-full blur-2xl"
          style={{ background: `radial-gradient(ellipse, ${glow}, transparent 72%)` }}
        />
        <div className="absolute left-3 top-3 z-20 rounded-full bg-[rgba(255,250,245,0.88)] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)] shadow-[0_8px_18px_rgba(83,57,41,0.08)] sm:left-4 sm:top-4">
          {label}
        </div>
        <div className="relative z-10 overflow-hidden rounded-[22px] bg-[linear-gradient(180deg,rgba(255,247,238,0.92),rgba(243,229,216,0.88))]">
          <img src={src} alt={alt} className={imageClassName} />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden pt-28 md:pt-32 lg:pt-36"
      style={{ background: HERO_BACKGROUND }}
      aria-label="Vibio hero section"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: GRAIN_TEXTURE,
          backgroundSize: "320px 320px",
          opacity: 0.028,
          mixBlendMode: "multiply",
        }}
      />

      <motion.div
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.08, 1], opacity: [0.22, 0.4, 0.22] }
        }
        transition={{ duration: 8.5, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[8%] top-[16%] h-[340px] w-[340px] rounded-full blur-[70px] md:h-[420px] md:w-[420px]"
        style={{ background: "radial-gradient(circle, rgba(219,140,69,0.14), transparent 66%)" }}
      />
      <motion.div
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.06, 1], opacity: [0.16, 0.3, 0.16] }
        }
        transition={{
          duration: 10,
          delay: 1.6,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-[8%] right-[10%] h-[280px] w-[280px] rounded-full blur-[60px] md:h-[360px] md:w-[360px]"
        style={{ background: "radial-gradient(circle, rgba(140,154,112,0.12), transparent 68%)" }}
      />

      <div className="site-frame relative z-10">
        <div className="grid items-center gap-12 pb-14 lg:min-h-[calc(100vh-8rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16 xl:gap-20 xl:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mx-auto flex max-w-[560px] flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-[rgba(201,111,45,0.14)] bg-[rgba(255,250,245,0.68)] px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-[var(--accent-strong)] backdrop-blur-sm">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Natural - Organic - Certified
            </div>

            <div className="mt-7 space-y-1">
              {[
                { text: "Crafted for", accent: false },
                { text: "your daily", accent: false },
                { text: "ritual.", accent: true },
              ].map((line, index) => (
                <div key={line.text} className="overflow-hidden">
                  <motion.h1
                    initial={{ y: "108%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.82,
                      delay: 0.12 + index * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`text-[clamp(3.1rem,9vw,5.8rem)] leading-[0.9] tracking-[-0.04em] ${
                      line.accent ? "text-[var(--accent)] italic font-normal" : "text-[var(--text)] font-light"
                    }`}
                    style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                  >
                    {line.text}
                  </motion.h1>
                </div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.45 }}
              className="mt-6 max-w-[36rem] text-[0.98rem] leading-8 text-[var(--muted)] sm:text-[1.02rem]"
            >
              Premium botanical skincare, artisan coffee and curated herbal teas -
              each a conscious ritual for modern living.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.54 }}
              className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <Link to="/shop" className="lux-button min-w-[12rem]">
                Shop Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="ghost-button min-w-[10rem]">
                Our Story
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.64 }}
              className="mt-8 grid w-full max-w-[30rem] grid-cols-3 gap-3"
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[24px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.7)] px-3 py-4 shadow-[0_14px_30px_rgba(83,57,41,0.06)] backdrop-blur-sm"
                >
                  <div
                    className="text-[1.45rem] font-medium leading-none text-[var(--accent-strong)]"
                    style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[760px]"
          >
            <div className="relative h-[430px] sm:h-[540px] lg:h-[640px] xl:h-[700px]">
              <div className="absolute inset-x-[8%] inset-y-[8%] rounded-[40px] border border-[rgba(83,57,41,0.08)] bg-[linear-gradient(180deg,rgba(255,249,242,0.74),rgba(246,236,224,0.54))] shadow-[0_36px_80px_rgba(83,57,41,0.08)] backdrop-blur-xl sm:rounded-[46px]" />
              <div className="absolute inset-x-[18%] top-[17%] h-[48%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.76),transparent_70%)] blur-3xl" />

              <StageCard
                className="absolute left-[2%] top-[4%] z-30 w-[38%] sm:left-[4%] sm:top-[6%] sm:w-[31%] lg:w-[30%]"
                src="/Tea_For_HeroSection.png"
                alt="Herbal tea"
                label="Herbal tea"
                imageClassName="h-[170px] w-full object-contain px-4 py-6 sm:h-[210px] lg:h-[230px]"
                reduceMotion={reduceMotion}
                floatY={10}
                rotate={-2}
                glow="rgba(140,154,112,0.18)"
              />

              <motion.div
                initial={{ opacity: 0, y: 32, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 z-20 flex items-center justify-center px-[13%] sm:px-[15%] lg:px-[13%]"
              >
                <motion.div
                  animate={reduceMotion ? undefined : { y: [0, -16, 0] }}
                  transition={{
                    duration: 6.4,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative w-full max-w-[420px] sm:max-w-[470px] xl:max-w-[520px]"
                >
                  <div className="absolute inset-x-[10%] bottom-[5%] h-16 rounded-full bg-[radial-gradient(ellipse,rgba(212,162,55,0.28),transparent_72%)] blur-2xl sm:h-20" />
                  <div className="absolute inset-x-[6%] top-[16%] h-[56%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.64),transparent_72%)] blur-3xl" />
                  <img
                    src="/Oil_For_HeroSection.png"
                    alt="Botanical essential oil"
                    className="relative mx-auto h-[280px] w-auto object-contain drop-shadow-[0_34px_54px_rgba(96,65,14,0.18)] sm:h-[360px] lg:h-[500px] xl:h-[560px]"
                  />
                  <div className="absolute inset-x-[20%] bottom-[4%] h-5 rounded-full bg-[rgba(44,24,14,0.12)] blur-[10px]" />
                </motion.div>
              </motion.div>

              <StageCard
                className="absolute bottom-[8%] right-[2%] z-30 w-[42%] sm:right-[4%] sm:w-[35%] lg:bottom-[10%] lg:w-[34%]"
                src="/Coffe_For_HeroSection.png"
                alt="Artisan coffee"
                label="Artisan coffee"
                imageClassName="h-[180px] w-full object-contain px-4 py-5 sm:h-[225px] lg:h-[255px]"
                reduceMotion={reduceMotion}
                floatY={14}
                rotate={2}
                glow="rgba(120,76,36,0.18)"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.72, delay: 0.42 }}
                className="absolute right-[9%] top-[26%] z-40 flex h-[92px] w-[92px] items-center justify-center rounded-full border border-[rgba(83,57,41,0.14)] bg-[rgba(51,34,25,0.9)] text-center text-white shadow-[0_18px_40px_rgba(51,34,25,0.18)] sm:h-[112px] sm:w-[112px] lg:right-[11%] lg:top-[20%]"
              >
                <div>
                  <div className="text-[0.58rem] uppercase tracking-[0.2em] text-white/60 sm:text-[0.62rem]">
                    Certified
                  </div>
                  <div className="mt-1 text-2xl font-bold text-[var(--accent)] sm:text-3xl">100%</div>
                  <div className="text-[0.62rem] uppercase tracking-[0.16em] text-white/70">
                    botanical
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.5 }}
                className="absolute bottom-[14%] left-[4%] z-30 hidden max-w-[230px] rounded-[24px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.74)] px-4 py-4 shadow-[0_20px_40px_rgba(83,57,41,0.08)] backdrop-blur-xl sm:flex lg:left-[6%]"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[rgba(219,140,69,0.12)] text-[var(--accent-strong)]">
                  <Leaf className="h-4 w-4" />
                </div>
                <div className="ml-3">
                  <div className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
                    Premium blend
                  </div>
                  <div className="mt-1 text-sm leading-6 text-[var(--muted)]">
                    Skincare, coffee and tea curated with calm, natural textures.
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.62 }}
                className="absolute left-1/2 top-[10%] z-20 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.72)] px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--muted)] shadow-[0_14px_30px_rgba(83,57,41,0.06)] backdrop-blur-lg sm:inline-flex"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-strong)]" />
                Daily rituals made elegant
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
