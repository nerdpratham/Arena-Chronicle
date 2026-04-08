export default function NextMatchCard() {
  return (
    <div className="bg-[#0d1b2e]/90 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden w-56 shrink-0">
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2 bg-[#1a3a5c]">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-2 h-3 bg-yellow-400 opacity-80" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }} />
          ))}
        </div>
        <span className="text-xs font-extrabold text-white uppercase tracking-widest">Next Matches</span>
      </div>

      {/* Match */}
      <div className="p-3 flex flex-col gap-2">
        {/* Team 1 */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#1a3a5c] rounded flex items-center justify-center border border-white/10">
            <span className="text-2xl">🇯🇵</span>
          </div>
          <span className="text-white font-extrabold text-lg uppercase tracking-wider">Japan</span>
        </div>

        {/* VS */}
        <div className="flex items-center gap-2">
          <div className="flex-1 h-px bg-white/10"></div>
          <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded uppercase">Versus</span>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>

        {/* Team 2 */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-16 bg-[#1a3a5c] rounded flex items-center justify-center border border-white/10 relative overflow-hidden">
            <span className="text-2xl">🇫🇷</span>
          </div>
          <span className="text-white font-extrabold text-lg uppercase tracking-wider">France</span>
        </div>

        {/* Match info */}
        <div className="flex items-center justify-between text-xs text-gray-400 mt-1 border-t border-white/10 pt-2">
          <span>18 JAN 2025</span>
          <span className="text-white font-semibold">22:00 WIB</span>
        </div>
      </div>
    </div>
  );
}
