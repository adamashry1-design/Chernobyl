import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";

export default function Today() {
  return (
    <section className="relative min-h-screen w-full bg-gradient-to-b from-black via-green-950/10 to-black py-24 px-6 flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage: "url('/images/chernobyl-today.jpg')",
            backgroundAttachment: "fixed",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/50 to-black/90" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <ScrollReveal>
          <div className="mb-16">
            <span className="text-green-400/60 text-sm tracking-[0.3em] uppercase">
              Chapter Seven
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-3 mb-6">
              Chernobyl Today
            </h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-green-500 to-transparent" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="right">
            <div className="space-y-6 text-white/70">
              <p className="text-lg leading-relaxed">
                Nearly four decades later, Chernobyl tells a story of unexpected resilience.
                Nature has reclaimed the exclusion zone in ways scientists never predicted.
                Wolves, bears, wild horses, and over 200 bird species now thrive in the
                absence of humans.
              </p>

              <div className="bg-white/5 rounded-2xl p-6 border border-green-500/10 space-y-4">
                <h3 className="text-green-300 font-semibold">
                  The New Safe Confinement
                </h3>
                <p className="text-sm leading-relaxed">
                  In 2016, a massive steel arch — the largest movable structure ever built —
                  was slid over the damaged reactor. The New Safe Confinement, standing 108
                  meters tall, is designed to contain the radioactive remains for the next
                  100 years.
                </p>
                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="text-center">
                    <div className="text-green-400 text-xl font-bold">108m</div>
                    <div className="text-white/25 text-xs">Height</div>
                  </div>
                  <div className="text-center">
                    <div className="text-green-400 text-xl font-bold">36,000t</div>
                    <div className="text-white/25 text-xs">Weight</div>
                  </div>
                  <div className="text-center">
                    <div className="text-green-400 text-xl font-bold">€2.1B</div>
                    <div className="text-white/25 text-xs">Cost</div>
                  </div>
                </div>
              </div>

              <p className="leading-relaxed">
                The exclusion zone has become an unlikely tourist destination, drawing
                thousands of visitors each year who come to witness the haunting beauty
                of abandoned Soviet cities being slowly consumed by forest.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.2}>
            <div className="space-y-6">
              {/* Wildlife cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    emoji: "🐺",
                    title: "Wolves",
                    desc: "Population 7x higher than surrounding areas",
                  },
                  {
                    emoji: "🐴",
                    title: "Przewalski's Horses",
                    desc: "Endangered species now thriving in the zone",
                  },
                  {
                    emoji: "🐻",
                    title: "Brown Bears",
                    desc: "Returned after a century of absence",
                  },
                  {
                    emoji: "🦅",
                    title: "Eagles & Raptors",
                    desc: "200+ bird species documented",
                  },
                ].map((animal, i) => (
                  <motion.div
                    key={i}
                    className="bg-white/5 rounded-xl p-5 border border-white/5 hover:border-green-500/20 transition-all duration-500 group"
                    whileHover={{ scale: 1.03 }}
                  >
                    <div className="text-3xl mb-2">{animal.emoji}</div>
                    <h4 className="text-white/80 text-sm font-medium group-hover:text-green-300 transition-colors">
                      {animal.title}
                    </h4>
                    <p className="text-white/30 text-xs mt-1 leading-relaxed">
                      {animal.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Legacy reflection */}
              <motion.div
                className="border-l-2 border-green-500/20 pl-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <p className="text-white/50 italic text-sm leading-relaxed">
                  Chernobyl stands as both a warning and a testament — a reminder of
                  the cost of negligence, and proof that life, in all its stubborn
                  persistence, finds a way forward.
                </p>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>

        {/* Closing statement */}
        <ScrollReveal delay={0.4}>
          <div className="mt-24 text-center">
            <div className="w-16 h-[1px] bg-white/10 mx-auto mb-8" />
            <p className="text-white/30 text-sm tracking-widest uppercase">
              April 26, 1986 — Never Forget
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
