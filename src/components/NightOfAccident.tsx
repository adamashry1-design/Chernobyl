import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useRef } from "react";

interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  alert?: boolean;
}

const events: TimelineEvent[] = [
  {
    time: "00:28",
    title: "Test Begins",
    description:
      "Operators start a safety test on Reactor No. 4 — a simulation of a power outage to test emergency systems.",
  },
  {
    time: "01:00",
    title: "Power Drop",
    description:
      "Reactor power drops far below the safe level. Operators disable automatic shutdown systems to continue the test.",
  },
  {
    time: "01:23:04",
    title: "Test Resumes",
    description:
      "Despite unstable conditions, the turbine test is restarted. Control rods are dangerously withdrawn.",
  },
  {
    time: "01:23:40",
    title: "SCRAM Initiated",
    description:
      "Emergency shutdown button is pressed. Control rods begin descending into the core — but it's already too late.",
    alert: true,
  },
];

export default function NightOfAccident() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: coreRef, inView: coreInView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-gradient-to-b from-black via-red-950/20 to-black py-24 px-6 flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full">
        <ScrollReveal>
          <div className="mb-20">
            <span className="text-red-400/60 text-sm tracking-[0.3em] uppercase">
              Chapter Two
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-3 mb-6">
              The Night of the Accident
            </h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-red-500 to-transparent" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Reactor visualization */}
          <ScrollReveal direction="right">
            <div
              ref={coreRef}
              className="relative aspect-square max-w-md mx-auto flex items-center justify-center"
            >
              {/* Reactor core visualization */}
              <div className="relative w-64 h-64">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border-4 border-white/10" />
                <div className="absolute inset-4 rounded-full border-2 border-white/5" />

                {/* Glowing core */}
                <motion.div
                  className="absolute inset-8 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,100,30,0.6) 0%, rgba(255,60,10,0.3) 40%, rgba(255,30,5,0.1) 70%, transparent 100%)",
                  }}
                  animate={
                    coreInView
                      ? {
                          scale: [1, 1.05, 1],
                          opacity: [0.7, 1, 0.7],
                        }
                      : {}
                  }
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "easeInOut",
                  }}
                />

                {/* Pulsing ring */}
                <motion.div
                  className="absolute inset-2 rounded-full border-2 border-orange-500/30"
                  animate={
                    coreInView
                      ? {
                          scale: [1, 1.15, 1],
                          opacity: [0.3, 0, 0.3],
                        }
                      : {}
                  }
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeOut",
                    delay: 0.5,
                  }}
                />

                {/* Warning glow */}
                <motion.div
                  className="absolute -inset-8 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,0,0,0.15) 0%, transparent 70%)",
                  }}
                  animate={
                    coreInView
                      ? {
                          opacity: [0, 0.6, 0],
                        }
                      : {}
                  }
                  transition={{
                    repeat: Infinity,
                    duration: 1,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />

                {/* Center dot */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-white/80" />
                </div>

                {/* Rotating indicator */}
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 8,
                    ease: "linear",
                  }}
                >
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1 h-4 bg-orange-500 rounded-full" />
                </motion.div>

                {/* Label */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center">
                  <span className="text-orange-400/60 text-xs font-mono tracking-wider">
                    REACTOR 4 — RBMK-1000
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Timeline */}
          <ScrollReveal direction="left" delay={0.2}>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-red-500/50 via-orange-500/30 to-transparent" />

              <div className="space-y-10 pl-12">
                {events.map((event, i) => (
                  <motion.div
                    key={i}
                    className="relative"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.15 }}
                  >
                    {/* Timeline dot */}
                    <div
                      className={`absolute -left-[calc(3rem+4px)] top-1 w-[9px] h-[9px] rounded-full border-2 ${
                        event.alert
                          ? "bg-red-500 border-red-400 shadow-lg shadow-red-500/50"
                          : "bg-amber-500/50 border-amber-400/50"
                      }`}
                    >
                      {event.alert && (
                        <span className="absolute inset-0 rounded-full animate-ping bg-red-500/50" />
                      )}
                    </div>

                    <div className="space-y-1">
                      <span
                        className={`text-xs font-mono tracking-wider ${
                          event.alert ? "text-red-400" : "text-white/40"
                        }`}
                      >
                        {event.time}
                      </span>
                      <h3
                        className={`text-lg font-semibold ${
                          event.alert ? "text-red-300" : "text-white/80"
                        }`}
                      >
                        {event.title}
                      </h3>
                      <p className="text-white/50 text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
