import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const smokeOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <motion.section
      ref={ref}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
      style={{ opacity }}
    >
      {/* Background image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/chernobyl-night.jpg')" }}
        />
        {/* Dark overlays for cinematic look */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
      </motion.div>

      {/* Animated smoke layers */}
      <motion.div className="absolute inset-0 z-[1]" style={{ opacity: smokeOpacity }}>
        <div className="absolute bottom-0 left-0 w-full h-1/3 smoke-layer-1" />
        <div className="absolute bottom-0 left-0 w-full h-1/4 smoke-layer-2" />
        <div className="absolute bottom-0 left-0 w-full h-1/5 smoke-layer-3" />
      </motion.div>

      {/* Flickering lights effect */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-[15%] left-[35%] w-1 h-1 bg-amber-300 rounded-full flicker-light" />
        <div className="absolute top-[18%] left-[42%] w-[2px] h-[2px] bg-amber-400 rounded-full flicker-light-delayed" />
        <div className="absolute top-[12%] left-[38%] w-[3px] h-[3px] bg-orange-400 rounded-full flicker-light-slow" />
        <div className="absolute top-[20%] left-[45%] w-1 h-1 bg-yellow-300 rounded-full flicker-light" />
        <div className="absolute top-[14%] left-[40%] w-[2px] h-[2px] bg-amber-500 rounded-full flicker-light-delayed" />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div style={{ y: textY }}>
          <motion.p
            className="text-amber-400/80 text-sm sm:text-base tracking-[0.3em] uppercase mb-6 font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            April 26, 1986 &middot; Pripyat, Ukrainian SSR
          </motion.p>

          <motion.h1
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-red-300 to-amber-200">
              Chernobyl
            </span>
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-2 font-light text-white/80">
              The Night That Changed History
            </span>
          </motion.h1>

          <motion.p
            className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.9 }}
          >
            The worst nuclear disaster in human history. A story of hubris, heroism, and the enduring cost of a single mistake.
          </motion.p>

          {/* Scroll indicator */}
          <motion.div
            className="mt-16 flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            <span className="text-white/30 text-xs tracking-widest uppercase">
              Scroll to uncover the story
            </span>
            <motion.div
              className="w-5 h-8 rounded-full border-2 border-white/20 flex items-start justify-center p-1"
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <div className="w-1 h-2 rounded-full bg-white/40" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
