const navLinks = ["News", "Highlights", "Standings", "Schedule"];

export default function Navbar() {
  return (
    <nav className="bg-[#0f2035]/90 backdrop-blur-sm border-b border-white/10 flex items-center px-8 h-14 gap-10">
      {/* Logo */}
      <div className="flex items-center gap-2 shrink-0">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <polygon points="14,2 26,8 26,20 14,26 2,20 2,8" fill="#1d6fa5" />
          <path d="M10 10 L14 7 L18 10 L16 16 H12 Z" fill="white" />
        </svg>
        <span className="text-white font-extrabold text-lg tracking-widest uppercase">Zportex</span>
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-8 ml-4">
        {navLinks.map((link) => (
          <a
            key={link}
            href="#"
            className="text-sm font-semibold text-gray-300 hover:text-white uppercase tracking-wide transition-colors"
          >
            {link}
          </a>
        ))}
        <div className="flex items-center gap-1 text-sm font-semibold text-gray-300 hover:text-white uppercase tracking-wide cursor-pointer transition-colors">
          Leagues <span className="text-xs">▾</span>
        </div>
      </div>

      {/* Right icons */}
      <div className="ml-auto flex items-center gap-5 text-gray-300">
        <button className="hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
        <div className="w-px h-5 bg-white/20"></div>
        <button className="hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
