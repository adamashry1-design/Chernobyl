import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useInView } from "react-intersection-observer";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

export default function Explosion() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.9]);
  const flashOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.3, 0.5],
    [0, 1, 0]
  );

  const { ref: inViewRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (inView) {
      const newParticles: Particle[] = Array.from({ length: 60 }).map(
        (_, i) => ({
          id: i,
          x: (Math.random() - 0.5) * 600,
          y: (Math.random() - 0.5) * 600,
          size: Math.random() * 6 + 2,
          delay: Math.random() * 2,
          duration: Math.random() * 2 + 1,
          color: ["#ff4500", "#ff6b35", "#ffd700", "#ff4444", "#ffffff"][
            Math.floor(Math.random() * 5)
          ],
        })
      );
      setParticles(newParticles);
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full bg-black overflow-hidden flex items-center justify-center py-24 px-6"
    >
      {/* Flash overlay */}
      <motion.div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,200,50,0.6) 0%, rgba(255,100,0,0.3) 30%, transparent 70%)",
          opacity: flashOpacity,
        }}
      />

      {/* Particle container */}
      <div ref={inViewRef} className="absolute inset-0 z-10 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              background: p.color,
              left: "50%",
              top: "50%",
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            }}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={
              inView
                ? {
                    x: p.x,
                    y: p.y,
                    opacity: [0, 1, 0],
                  }
                : {}
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* Shockwave rings */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-orange-500/40"
            initial={{ width: 40, height: 40, opacity: 0 }}
            animate={
              inView
                ? {
                    width: [40, 500],
                    height: [40, 500],
                    opacity: [0.6, 0],
                  }
                : {}
            }
            transition={{
              duration: 3,
              delay: i * 0.6,
              ease: "easeOut",
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        className="relative z-30 text-center max-w-3xl mx-auto"
        style={{ scale }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-orange-400/60 text-sm tracking-[0.3em] uppercase">
            Chapter Three
          </span>
        </motion.div>

        <motion.h2
          className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mt-4 mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 via-red-400 to-yellow-300">
            The Explosion
          </span>
        </motion.h2>

        <motion.div
          className="space-y-4 text-white/60 text-lg leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p>
            At <span className="text-red-400 font-semibold">1:23:44 AM</span>,
            Reactor No. 4 erupted in a catastrophic steam explosion. The 1,000-ton
            concrete lid was blown off the reactor, and a second, more powerful
            explosion followed seconds later.
          </p>
          <p className="text-white/40">
            The reactor's graphite moderator caught fire, sending a plume of
            radioactive material high into the atmosphere. The core was now
            completely exposed to the open air, releasing unprecedented amounts
            of radiation.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {[
            { value: "400x", label: "More radiation than Hiroshima" },
            { value: "2", label: "Explosions in sequence" },
            { value: "1,000t", label: "Concrete lid blown off" },
            { value: "10 days", label: "Graphite fire burned" },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white/5 rounded-xl p-4 border border-white/5 text-center"
            >
              <div className="text-xl sm:text-2xl font-bold text-orange-400">
                {stat.value}
              </div>
              <div className="text-xs text-white/40 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
