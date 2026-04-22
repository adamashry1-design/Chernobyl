import { motion, useScroll, useSpring } from "framer-motion";

const milestones = [
  { label: "Background", position: 0 },
  { label: "The Accident", position: 16.66 },
  { label: "Explosion", position: 33.33 },
  { label: "Aftermath", position: 50 },
  { label: "Evacuation", position: 66.66 },
  { label: "Impact", position: 83.33 },
  { label: "Today", position: 100 },
];

export default function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-0">
      {/* Vertical track */}
      <div className="relative h-[60vh] w-[2px] bg-white/10 rounded-full">
        <motion.div
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-amber-400 via-red-500 to-red-900 rounded-full origin-top"
          style={{ scaleY: scaleX, height: "100%" }}
        />
        {/* Milestone dots */}
        {milestones.map((m, i) => (
          <div
            key={i}
            className="absolute left-1/2 -translate-x-1/2 group"
            style={{ top: `${m.position}%` }}
          >
            <div
              className="w-3 h-3 rounded-full border-2 transition-all duration-300 cursor-pointer"
              style={{
                background:
                  scrollYProgress.get() * 100 >= m.position
                    ? "#f59e0b"
                    : "transparent",
                borderColor:
                  scrollYProgress.get() * 100 >= m.position
                    ? "#f59e0b"
                    : "rgba(255,255,255,0.3)",
              }}
            />
            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xs text-white/50 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              {m.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
