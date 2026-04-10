import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Facebook, Instagram, Sparkles } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 md:pt-28 lg:pt-32">
      <div className="floating-orb animate-pulse-glow left-[-80px] top-[120px] h-48 w-48 bg-[rgba(245,196,139,0.34)]" />
      <div className="floating-orb animate-pulse-glow right-[8%] top-[180px] h-36 w-36 bg-[rgba(244,214,185,0.48)]" />
      <div className="floating-orb bottom-[60px] left-[40%] h-44 w-44 bg-[rgba(242,177,113,0.18)]" />

      <div className="site-frame">
        <div className="hidden min-h-[760px] lg:block">
          <div className="relative min-h-[760px]">
            <motion.div
              variants={fadeUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="absolute left-[17%] top-8 z-20 max-w-[560px]"
            >
              <span className="section-eyebrow">Natural cosmetics, coffee and tea</span>
              <h1 className="section-title mt-6 text-[clamp(5rem,8vw,7rem)] leading-[0.9] text-[var(--text)]">
                Let your skin naturally renew{" "}
                <span className="text-[var(--accent)]">itself</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="absolute left-0 top-8 z-10 w-[220px] rounded-[34px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,248,240,0.82)] p-4 shadow-[0_24px_48px_rgba(83,57,41,0.08)]"
            >
              <div className="mx-auto mb-3 aspect-square w-28 overflow-hidden rounded-full border border-[rgba(83,57,41,0.1)] bg-[rgba(250,240,230,0.8)] p-2">
                <img
                  src="/cosmetic_story.jpg"
                  alt="Natural ritual"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <p className="text-sm leading-6 text-[var(--muted)]">
                Warm longevity rituals with botanical skincare and organic blends.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
              className="absolute left-[15px] bottom-[88px] z-20"
            >
              <div className="relative w-[255px]">
                <div className="absolute -left-6 top-10 h-28 w-28 rounded-full bg-[rgba(229,188,134,0.32)] blur-2xl" />
                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [-3, 1, -3] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative rounded-[34px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.92)] p-4 shadow-[0_26px_48px_rgba(83,57,41,0.1)]"
                >
                  <div className="mx-auto flex h-[180px] w-[180px] items-center justify-center rounded-full bg-[linear-gradient(180deg,#f1ded0_0%,#ebd2bf_100%)]">
                    <img
                      src="/BodyMilk.png"
                      alt="Vibio body milk"
                      className="h-[185px] w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)]"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <p
                      className="text-[1.65rem] leading-none text-[var(--muted)]"
                      style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                    >
                      View all products
                    </p>
                    <Link
                      to="/shop"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-white"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="absolute right-[3%] top-[80px] z-10 w-[245px]"
            >
              <div className="relative h-[160px]">
                <div className="absolute right-0 top-0 h-[80px] w-[160px] rounded-[62%_38%_46%_54%/60%_52%_48%_40%] bg-[rgba(240,192,143,0.72)] blur-[1px]" />
                <div className="absolute left-8 top-14 flex items-center gap-3 text-[var(--muted)]">
                  <Sparkles className="h-4 w-4 text-[var(--accent-strong)]" />
                  <span className="text-sm">Botanical glow formula</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.28 }}
              className="absolute left-[49%] top-[54%] z-20 flex h-[122px] w-[122px] -translate-x-1/2 items-center justify-center rounded-full border border-[rgba(83,57,41,0.18)] bg-[rgba(58,41,31,0.92)] text-center text-white shadow-[0_18px_38px_rgba(58,41,31,0.22)]"
            >
              <div>
                <div className="text-[0.66rem] uppercase tracking-[0.22em] text-white/65">Certified</div>
                <div className="mt-1 text-3xl font-bold text-[var(--accent)]">100%</div>
                <div className="text-[0.75rem] uppercase tracking-[0.15em] text-white/70">Natural</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28, x: 26 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.9, delay: 0.12 }}
              className="absolute right-[6%] bottom-[92px] z-20 w-[315px]"
            >
              <div className="relative">
                <div className="absolute right-6 top-8 h-32 w-32 rounded-full bg-[rgba(227,185,135,0.4)] blur-3xl" />
                <motion.div
                  animate={{ y: [0, -12, 0], rotate: [2, -2, 2] }}
                  transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative rounded-[34px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.94)] p-5 shadow-[0_26px_50px_rgba(83,57,41,0.1)]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-[160px] w-[160px] items-center justify-center rounded-full bg-[linear-gradient(180deg,#f3e0d1_0%,#e8cfbb_100%)]">
                      <img
                        src="/bodylotion.png"
                        alt="Vibio cream"
                        className="h-[170px] w-auto object-contain drop-shadow-[0_16px_22px_rgba(0,0,0,0.18)]"
                      />
                    </div>
                    <div className="max-w-[120px]">
                      <p className="text-[0.72rem] uppercase tracking-[0.22em] text-[var(--accent-strong)]">
                        Daily repair
                      </p>
                      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                        Fast-absorbing hydration designed for calm, luminous skin.
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-end">
                    <Link
                      to="/shop?category=cosmetics"
                      className="text-[1.75rem] text-[var(--accent-strong)]"
                      style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                    >
                      Shop now
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.85, delay: 0.35 }}
              className="absolute left-[17%] top-[460px] z-20 max-w-[385px]"
            >
              <p className="text-base leading-8 text-[var(--muted)]">
                Luxury skincare, natural coffee, and herbal tea curated to turn everyday rituals
                into something calmer, softer, and more memorable.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <Link to="/shop?category=cosmetics" className="lux-button">
                  Shop skincare
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/shop?category=food" className="ghost-button">
                  Explore drinks
                </Link>
              </div>
            </motion.div>

            <div className="absolute right-0 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-4">
              {[Instagram, Facebook].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#site-footer"
                  whileHover={{ y: -3 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(83,57,41,0.12)] bg-[rgba(255,250,245,0.85)] text-[var(--text)] shadow-[0_12px_24px_rgba(83,57,41,0.08)]"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="pb-12 lg:hidden">
          <div className="relative overflow-hidden rounded-[34px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.88)] px-5 pb-8 pt-8 shadow-[0_24px_48px_rgba(83,57,41,0.08)]">
            <div className="floating-orb left-[-20px] top-[120px] h-28 w-28 bg-[rgba(245,196,139,0.28)]" />
            <span className="section-eyebrow">Natural cosmetics, coffee and tea</span>
            <h1 className="section-title mt-5 text-[3.5rem] leading-[0.9] text-[var(--text)]">
              Let your skin naturally renew{" "}
              <span className="text-[var(--accent)]">itself</span>
            </h1>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Luxury rituals made from botanicals, natural coffee blends, and comforting tea
              essentials.
            </p>

            <div className="relative mt-8 h-[280px]">
              <div className="absolute left-0 top-8 flex h-[172px] w-[172px] items-center justify-center rounded-full bg-[linear-gradient(180deg,#f3e0d1_0%,#e8cfbb_100%)]">
                <img
                  src="/BodyMilk.png"
                  alt="Vibio body milk"
                  className="h-[188px] w-auto object-contain drop-shadow-[0_18px_20px_rgba(0,0,0,0.18)]"
                />
              </div>
              <div className="absolute right-0 top-0 flex h-[150px] w-[150px] items-center justify-center rounded-full bg-[linear-gradient(180deg,#f5e7da_0%,#edd6c4_100%)]">
                <img
                  src="/bodylotion.png"
                  alt="Vibio cream"
                  className="h-[160px] w-auto object-contain drop-shadow-[0_18px_20px_rgba(0,0,0,0.18)]"
                />
              </div>
              <div className="absolute bottom-0 left-1/2 flex h-[94px] w-[94px] -translate-x-1/2 items-center justify-center rounded-full bg-[rgba(58,41,31,0.92)] text-center text-white shadow-[0_18px_38px_rgba(58,41,31,0.22)]">
                <div>
                  <div className="text-2xl font-bold text-[var(--accent)]">100%</div>
                  <div className="text-[0.65rem] uppercase tracking-[0.18em] text-white/70">
                    natural
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/shop?category=cosmetics" className="lux-button w-full">
                Shop skincare
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/shop?category=food" className="ghost-button w-full">
                Explore drinks
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
