import LiveScoreTicker from "../components/LiveScoreTicker";
import Navbar from "../components/Navbar";
import NextMatchCard from "../components/NextMatchCard";
import HighlightCard from "../components/HighlightCard";
const AnimatedText = ({ text, delayOffset = 0 }: { text: string; delayOffset?: number }) => {
  return (
    <>
      {text.split("").map((char, index) => {
        if (char === " ") {
          return <span key={index}> </span>;
        }
        return (
          <span
            key={index}
            className="inline-block animate-letter"
            style={{ animationDelay: `${delayOffset + index * 0.05}s` }}
          >
            {char}
          </span>
        );
      })}
    </>
  );
};

const highlights = [
  {
    title: "Surprise Strategy: How the New Coach Sparked a Comeback",
    dimmed: false,
  },
  {
    title: "Blockbuster Transfer: Star Player Joins Rival Club",
    dimmed: false,
  },
  {
    title: "Derby Thriller: Last-Minute Winning Goal",
    dimmed: true,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#071525] flex flex-col">
      <LiveScoreTicker />
      <Navbar />

      {/* Hero */}
      <div className="relative flex-1 overflow-hidden">
        {/* Stadium background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1e35] via-[#0d2540] to-[#071525]" />
        {/* Circular glow behind player */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[600px] rounded-full border border-white/5" />
          <div className="absolute w-[450px] h-[450px] rounded-full border border-white/5" />
          <div className="absolute w-[300px] h-[300px] rounded-full border border-white/5" />
          {/* Center spotlight */}
          <div className="absolute w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        {/* Content grid */}
        <div className="relative z-10 flex items-center justify-between h-full min-h-[580px] px-10 py-8">

          {/* LEFT — Next Matches */}
          <div className="flex flex-col gap-4">
            <NextMatchCard />
          </div>

          {/* CENTER — Main text + player */}
          <div className="flex-1 flex flex-col items-center justify-between h-full relative">
            {/* Top badge */}
            <div className="flex items-center gap-2 mt-2 self-start ml-4">
              <span className="text-white text-xs font-semibold uppercase tracking-widest">
                Official FIFA World Cup 2030 Streaming
              </span>
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                Live
              </span>
            </div>

            {/* Big headline */}
            <div className="text-center mt-4 select-none relative z-10">
              <h1 className="font-black text-white leading-none tracking-tight whitespace-nowrap" style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}>
                <AnimatedText text="ALL SPORTS. ALL DAY." />
              </h1>
              <h1 className="font-black text-yellow-400 leading-none tracking-tight whitespace-nowrap" style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}>
                <AnimatedText text="ALL IN ONE PLACE" delayOffset={1} />
              </h1>
            </div>

            {/* Player image — behind text (z-0) */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[180%] flex items-end pointer-events-none z-0">
              <img
                src="/messi.png"
                alt="Player"
                className="h-full object-contain object-bottom drop-shadow-2xl rotate-90"
                style={{ filter: "drop-shadow(0 0 40px rgba(59,130,246,0.3))" }}
              />
            </div>

            {/* Bottom section */}
            <div className="flex items-end justify-between w-full mt-auto z-10 pt-4">
              {/* Bottom-left tagline */}
              <p className="text-white text-xs font-semibold uppercase tracking-wide max-w-[200px] leading-relaxed">
                Breaking News, Live Scores, In-Depth Analysis—Direct to Your Feed
              </p>

              {/* Bottom-right CTAs */}
              <div className="flex items-center gap-4">
                <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold text-sm px-6 py-2.5 uppercase tracking-widest transition-colors">
                  Watch Live Scores
                </button>
                <button className="text-white font-semibold text-sm uppercase tracking-widest hover:text-yellow-400 transition-colors">
                  Get Latest Updates
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT — Highlights */}
          <div className="flex flex-col gap-3">
            {highlights.map((h, i) => (
              <HighlightCard key={i} title={h.title} dimmed={h.dimmed} />
            ))}
            {/* Scroll indicator */}
            <div className="flex flex-col items-center gap-1 mt-2 opacity-40">
              <div className="w-px h-8 bg-white" />
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
