import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";

export default function Background() {
  return (
    <section className="relative min-h-screen w-full bg-gradient-to-b from-black via-gray-950 to-black py-24 px-6 flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <ScrollReveal>
          <div className="mb-16">
            <span className="text-amber-500/60 text-sm tracking-[0.3em] uppercase">
              Chapter One
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-3 mb-6">
              The Chernobyl Nuclear Power Plant
            </h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-amber-500 to-transparent" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Map / Diagram area */}
          <ScrollReveal direction="right">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Stylized map */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-950 border border-white/5 overflow-hidden">
                {/* Grid lines */}
                <div className="absolute inset-0 opacity-10">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div
                      key={`h-${i}`}
                      className="absolute w-full h-[1px] bg-white"
                      style={{ top: `${(i + 1) * 8}%` }}
                    />
                  ))}
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div
                      key={`v-${i}`}
                      className="absolute h-full w-[1px] bg-white"
                      style={{ left: `${(i + 1) * 8}%` }}
                    />
                  ))}
                </div>

                {/* Ukraine outline (stylized) */}
                <svg
                  viewBox="0 0 200 200"
                  className="absolute inset-0 w-full h-full p-8"
                >
                  <path
                    d="M50 40 Q80 30 120 35 Q150 38 160 55 Q170 80 165 110 Q160 140 140 155 Q120 170 95 165 Q75 160 60 145 Q45 130 48 100 Q50 70 50 40Z"
                    fill="none"
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth="1"
                  />
                  {/* Pripyat river */}
                  <path
                    d="M100 30 Q110 60 108 90 Q105 120 100 150"
                    fill="none"
                    stroke="rgba(59,130,246,0.4)"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                  {/* Chernobyl marker */}
                  <motion.circle
                    cx="100"
                    cy="65"
                    r="4"
                    fill="#f59e0b"
                    animate={{
                      r: [4, 6, 4],
                      opacity: [1, 0.6, 1],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.circle
                    cx="100"
                    cy="65"
                    r="12"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="0.5"
                    animate={{
                      r: [12, 20, 12],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      ease: "easeInOut",
                    }}
                  />
                  {/* Label */}
                  <text
                    x="110"
                    y="68"
                    fill="rgba(255,255,255,0.7)"
                    fontSize="6"
                    fontFamily="monospace"
                  >
                    Chernobyl
                  </text>
                  {/* Kiev marker */}
                  <circle cx="115" cy="90" r="2" fill="rgba(255,255,255,0.4)" />
                  <text
                    x="120"
                    y="93"
                    fill="rgba(255,255,255,0.4)"
                    fontSize="5"
                    fontFamily="monospace"
                  >
                    Kiev
                  </text>
                </svg>
              </div>

              {/* Coordinates overlay */}
              <div className="absolute -bottom-6 left-0 right-0 text-center">
                <p className="text-white/30 text-xs font-mono tracking-wider">
                  51°23′N 30°06′E &middot; Northern Ukraine
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Text content */}
          <ScrollReveal direction="left" delay={0.2}>
            <div className="space-y-6 text-white/70">
              <p className="text-lg leading-relaxed">
                The <span className="text-white font-medium">V.I. Lenin Nuclear Power Plant</span> stood
                near the city of Pripyat in northern Ukraine, then part of the Soviet Union.
                It housed four RBMK-1000 reactors, each capable of generating 1,000 megawatts of electricity.
              </p>
              <p className="text-lg leading-relaxed">
                At the time, it was one of the most powerful nuclear stations in the world — a symbol
                of Soviet technological achievement. The nearby city of Pripyat was built to house
                the plant's workers and their families.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="bg-white/5 rounded-xl p-4 border border-white/5 text-center">
                  <div className="text-2xl font-bold text-amber-400">49,000</div>
                  <div className="text-xs text-white/40 mt-1">Residents in Pripyat</div>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/5 text-center">
                  <div className="text-2xl font-bold text-amber-400">4</div>
                  <div className="text-xs text-white/40 mt-1">RBMK Reactors</div>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/5 text-center">
                  <div className="text-2xl font-bold text-amber-400">1977</div>
                  <div className="text-xs text-white/40 mt-1">Plant Operational</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
