import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";

export default function Evacuation() {
  return (
    <section className="relative min-h-screen w-full bg-gradient-to-b from-black via-gray-950 to-black py-24 px-6 flex items-center overflow-hidden">
      {/* Background image overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url('/images/pripyat-abandoned.jpg')",
            backgroundAttachment: "fixed",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/60 to-black/90" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <ScrollReveal>
          <div className="mb-16">
            <span className="text-gray-400/60 text-sm tracking-[0.3em] uppercase">
              Chapter Five
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-3 mb-6">
              Evacuation of Pripyat
            </h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-gray-400 to-transparent" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="right">
            <div className="space-y-6">
              <motion.div
                className="bg-white/5 rounded-2xl p-8 border border-white/5 backdrop-blur-sm"
                whileHover={{ borderColor: "rgba(255,255,255,0.15)" }}
              >
                <div className="text-6xl font-bold text-white/20 mb-2">36</div>
                <div className="text-white/80 text-lg font-medium">
                  Hours After the Explosion
                </div>
                <p className="text-white/50 mt-2 leading-relaxed">
                  It took 36 hours before authorities ordered the evacuation of
                  Pripyat. For an entire day and a half, 49,000 people lived their
                  normal lives just 3 kilometers from an open reactor core.
                </p>
              </motion.div>

              <div className="space-y-4 text-white/70">
                <p className="leading-relaxed">
                  On April 27, 1,100 buses arrived in the city. Residents were told
                  it would be a temporary evacuation — three days at most. They packed
                  light. Many left their pets behind. They would never return.
                </p>
                <p className="leading-relaxed">
                  The evacuation took only <span className="text-white font-medium">three hours</span>.
                  An entire city, emptied. What remained was a ghost town — apartments
                  with meals still on tables, schoolbooks left open on desks, toys
                  scattered in kindergarten yards.
                </p>
              </div>

              <div className="border-l-2 border-white/10 pl-4 mt-6">
                <p className="text-white/40 italic text-sm leading-relaxed">
                  "Attention! Due to the accident at the Chernobyl nuclear power plant,
                  an unfavorable radiation situation is developing. The temporary
                  evacuation of residents is being organized."
                </p>
                <p className="text-white/20 text-xs mt-2">
                  — Official announcement, April 27, 1986
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Stylized abandoned city visual */}
          <ScrollReveal direction="left" delay={0.2}>
            <div className="relative aspect-[4/5] max-w-sm mx-auto">
              {/* Stylized building silhouettes */}
              <div className="absolute inset-0 flex flex-col justify-end gap-2 opacity-40">
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-full bg-gradient-to-t from-white/10 to-transparent rounded-t-sm"
                    style={{
                      height: `${Math.random() * 40 + 30}%`,
                      opacity: 0.3 + Math.random() * 0.4,
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 0.3 + Math.random() * 0.4, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                  />
                ))}
              </div>

              {/* Broken windows grid */}
              <div className="absolute inset-0 flex flex-col justify-end">
                {Array.from({ length: 6 }).map((_, row) => (
                  <div key={row} className="flex justify-around px-2">
                    {Array.from({ length: 5 }).map((_, col) => (
                      <motion.div
                        key={`${row}-${col}`}
                        className={`w-3 h-4 ${
                          Math.random() > 0.5 ? "bg-white/5" : "bg-black/40"
                        }`}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: row * 0.15 + col * 0.05 }}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Empty ferris wheel silhouette (iconic Pripyat symbol) */}
              <div className="absolute top-[15%] left-1/2 -translate-x-1/2">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 80 80"
                  className="opacity-30"
                >
                  <circle
                    cx="40"
                    cy="40"
                    r="35"
                    fill="none"
                    stroke="white"
                    strokeWidth="0.5"
                  />
                  {Array.from({ length: 8 }).map((_, i) => {
                    const angle = (i * Math.PI * 2) / 8;
                    const x2 = 40 + Math.cos(angle) * 35;
                    const y2 = 40 + Math.sin(angle) * 35;
                    return (
                      <line
                        key={i}
                        x1="40"
                        y1="40"
                        x2={x2}
                        y2={y2}
                        stroke="white"
                        strokeWidth="0.3"
                      />
                    );
                  })}
                  <circle cx="40" cy="40" r="3" fill="none" stroke="white" strokeWidth="0.5" />
                </svg>
              </div>

              <div className="absolute bottom-0 left-0 right-0 text-center pb-4">
                <p className="text-white/20 text-xs tracking-wider">
                  Pripyat — Abandoned since 1986
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
