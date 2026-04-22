import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";

const facts = [
  {
    value: "28",
    label: "Firefighters & workers died within weeks",
    detail: "Acute Radiation Syndrome",
  },
  {
    value: "600+",
    label: "First responders on site that night",
    detail: "Most unaware of the danger",
  },
  {
    value: "20,000",
    label: "Roentgens per hour at the core",
    detail: "A lethal dose in minutes",
  },
  {
    value: "5,000+",
    label: "Tons of sand, boron & lead dropped",
    detail: "Helicopter missions to smother fire",
  },
];

export default function Aftermath() {
  return (
    <section className="relative min-h-screen w-full bg-gradient-to-b from-black via-red-950/30 to-black py-24 px-6 flex items-center">
      {/* Subtle red glow overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,30,0,0.3) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Warning-style scan line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
        <motion.div
          className="absolute left-0 right-0 h-[2px] bg-red-500"
          animate={{ top: ["-10%", "110%"] }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <ScrollReveal>
          <div className="mb-16">
            <span className="text-red-400/60 text-sm tracking-[0.3em] uppercase">
              Chapter Four
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-3 mb-6">
              Immediate Aftermath
            </h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-red-500 to-transparent" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="right">
            <div className="space-y-6 text-white/70">
              <p className="text-lg leading-relaxed">
                When the explosion happened, firefighters from Pripyat were the first
                to arrive. They had <span className="text-red-400 font-medium">no knowledge</span> that
                the fire was radioactive. They fought the blaze with ordinary equipment,
                believing it was a routine electrical fire.
              </p>
              <p className="text-lg leading-relaxed">
                Many of these first responders received fatal radiation doses within minutes.
                They became known as the <span className="text-white font-medium">"liquidators"</span> —
                hundreds of thousands who would eventually be called upon to contain the disaster.
              </p>
              <div className="border-l-2 border-red-500/30 pl-4 mt-6">
                <p className="text-red-300/80 italic text-sm leading-relaxed">
                  "We didn't know it was the reactor. We thought it was just a fire on the roof.
                  The graphite was glowing. We had no dosimeters. No one told us anything."
                </p>
                <p className="text-white/30 text-xs mt-2">— Anonymous firefighter, 1986</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {facts.map((fact, i) => (
                <motion.div
                  key={i}
                  className="bg-white/5 rounded-xl p-6 border border-red-500/10 hover:border-red-500/30 transition-all duration-500 group"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-3xl font-bold text-red-400 group-hover:text-red-300 transition-colors">
                    {fact.value}
                  </div>
                  <div className="text-sm text-white/60 mt-2 leading-relaxed">
                    {fact.label}
                  </div>
                  <div className="text-xs text-white/25 mt-1">{fact.detail}</div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
