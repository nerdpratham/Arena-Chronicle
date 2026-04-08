interface HighlightCardProps {
  title: string;
  category?: string;
  dimmed?: boolean;
}

export default function HighlightCard({ title, category, dimmed = false }: HighlightCardProps) {
  return (
    <div className={`relative flex items-end overflow-hidden rounded-sm border border-white/10 h-24 w-48 cursor-pointer group ${dimmed ? "opacity-50" : ""}`}>
      {/* Background gradient placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a3a5c] to-[#0a1624]" />
      {/* Grass/field texture hint */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1e5c3a55_0%,_transparent_70%)]" />

      {/* Play button */}
      <div className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/40 transition-all shrink-0">
        <svg className="w-3 h-3 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>

      {/* Text overlay */}
      <div className="relative z-10 p-2">
        {category && (
          <span className="block text-yellow-400 text-[9px] font-bold uppercase tracking-wider mb-0.5">{category}</span>
        )}
        <p className="text-white text-[10px] font-bold leading-tight uppercase">{title}</p>
      </div>
    </div>
  );
}
