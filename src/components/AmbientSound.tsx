import { useState, useCallback } from "react";

export default function AmbientSound() {
  const [playing, setPlaying] = useState(false);

  const toggle = useCallback(() => {
    setPlaying((p) => !p);
  }, []);

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white/60 hover:text-white/90 hover:bg-white/10 transition-all duration-300 text-sm"
      title={playing ? "Mute ambient sound" : "Play ambient sound"}
    >
      <span className="relative flex h-3 w-3">
        {playing && (
          <>
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500" />
          </>
        )}
        {!playing && (
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white/30" />
        )}
      </span>
      <span className="hidden sm:inline">
        {playing ? "Ambient On" : "Ambient Off"}
      </span>
    </button>
  );
}
