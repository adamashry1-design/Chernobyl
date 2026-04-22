import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

function Counter({
  value,
  label,
  suffix = "",
}: {
  value: number;
  label: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = value;
    const duration = 2000;
    const step = Math.max(1, Math.floor(end / (duration / 16)));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl font-bold text-amber-400">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-xs sm:text-sm text-white/40 mt-2 max-w-[120px] mx-auto">
        {label}
      </div>
    </div>
  );
}

export default function LongTermImpact() {
  return (
    <section className="relative min-h-screen w-full bg-gradient-to-b from-black via-amber-950/10 to-black py-24 px-6 flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <ScrollReveal>
          <div className="mb-16">
            <span className="text-amber-400/60 text-sm tracking-[0.3em] uppercase">
              Chapter Six
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-3 mb-6">
              Long Term Impact
            </h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-amber-500 to-transparent" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal direction="right">
            <div className="space-y-6 text-white/70">
              <p className="text-lg leading-relaxed">
                The Chernobyl disaster released <span className="text-amber-400 font-medium">
                400 times more radioactive material</span> than the atomic bomb dropped on Hiroshima.
                Radioactive fallout spread across Europe, with Belarus receiving over 70% of the contamination.
              </p>

              <div className="bg-white/5 rounded-2xl p-6 border border-white/5 space-y-4">
                <h3 className="text-white/90 font-semibold text-lg">
                  The Exclusion Zone
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-amber-400 text-lg font-bold">2,600 km²</div>
                    <div className="text-white/30 text-xs">Exclusion Zone area</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-amber-400 text-lg font-bold">30 km</div>
                    <div className="text-white/30 text-xs">Radius around plant</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-amber-400 text-lg font-bold">~350,000</div>
                    <div className="text-white/30 text-xs">People relocated</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-amber-400 text-lg font-bold">20,000 yrs</div>
                    <div className="text-white/30 text-xs">Until fully habitable</div>
                  </div>
                </div>
              </div>

              <p className="leading-relaxed">
                The World Health Organization estimates that the disaster caused thousands
                of thyroid cancer cases, particularly among children exposed to radioactive
                iodine. The full health impact may never be precisely known.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.2}>
            <div className="space-y-8">
              {/* Radiation comparison bar */}
              <div className="space-y-6">
                <h3 className="text-white/80 font-medium text-sm tracking-wider uppercase">
                  Radiation Dose Comparison
                </h3>
                {[
                  {
                    label: "Chest X-Ray",
                    value: 0.1,
                    color: "bg-blue-500/60",
                    unit: "mSv",
                  },
                  {
                    label: "Annual Background",
                    value: 3,
                    color: "bg-green-500/60",
                    unit: "mSv",
                  },
                  {
                    label: "CT Scan",
                    value: 10,
                    color: "bg-yellow-500/60",
                    unit: "mSv",
                  },
                  {
                    label: "Acute Radiation Sickness",
                    value: 1000,
                    color: "bg-orange-500/60",
                    unit: "mSv",
                  },
                  {
                    label: "Reactor Core (per hour)",
                    value: 300000,
                    color: "bg-red-500/60",
                    unit: "mSv",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="space-y-1"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                    <div className="flex justify-between text-xs text-white/50">
                      <span>{item.label}</span>
                      <span>
                        {item.value.toLocaleString()} {item.unit}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${item.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Math.min(100, (Math.log10(item.value + 1) / 6) * 100)}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 + 0.3 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Counter stats */}
              <div className="grid grid-cols-2 gap-6 pt-4">
                <Counter value={116000} label="People evacuated (1986)" />
                <Counter value={600000} label="Liquidators involved" />
                <Counter value={4000} label="Estimated cancer deaths" />
                <Counter value={7000000000} label="Estimated cost (USD)" suffix="+" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
