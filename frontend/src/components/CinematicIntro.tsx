import { useEffect, useState } from "react";

export default function CinematicIntro({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"draw" | "flash">("draw");

  useEffect(() => {
    // Switch to flash phase after drawing is almost complete
    const flashTimer = setTimeout(() => {
      setPhase("flash");
    }, 1500);

    // Call onComplete to unmount intro after flash finishes
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2400); // 1.5s draw + 0.9s flash (leaves 0.1s overlap for smooth transition)

    return () => {
      clearTimeout(flashTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden pointer-events-none">
      {/* Container for the logo to control scaling */}
      <div className={`flex flex-col items-center justify-center ${phase === "flash" ? "animate-zoom-flash" : ""}`}>
        
        {/* Glow behind the logo that intensifies */}
        <div className={`absolute w-64 h-64 rounded-full bg-blue-500/20 blur-3xl transition-opacity duration-1000 ${phase === "flash" ? "opacity-100" : "opacity-0"}`} />

        {/* Logo and Text */}
        <div className="flex items-center gap-4 relative z-10">
          <svg width="84" height="84" viewBox="0 0 28 28" fill="none" className="overflow-visible">
            {/* Outline that draws itself */}
            <polygon 
              points="14,2 26,8 26,20 14,26 2,20 2,8" 
              stroke="#1d6fa5" 
              strokeWidth="1"
              fill="transparent"
              className={phase === "draw" ? "animate-draw" : "hidden"} 
            />
            {/* Inner path that draws itself */}
            <path 
              d="M10 10 L14 7 L18 10 L16 16 H12 Z" 
              stroke="white" 
              strokeWidth="0.5"
              fill="transparent"
              className={phase === "draw" ? "animate-draw" : "hidden"} 
              style={{ animationDelay: "0.5s" }}
            />

            {/* Filled version that fades in right before flash */}
            <polygon 
              points="14,2 26,8 26,20 14,26 2,20 2,8" 
              fill="#1d6fa5" 
              className={`transition-opacity duration-500 ${phase === "flash" ? "opacity-100" : "opacity-0"}`}
            />
            <path 
              d="M10 10 L14 7 L18 10 L16 16 H12 Z" 
              fill="white" 
              className={`transition-opacity duration-500 ${phase === "flash" ? "opacity-100" : "opacity-0"}`}
            />
          </svg>
          
          <span className={`text-white font-extrabold text-6xl tracking-widest uppercase transition-opacity duration-1000 ${phase === "flash" ? "opacity-100" : "opacity-0"}`}>
            Zportex
          </span>
        </div>
      </div>
    </div>
  );
}
