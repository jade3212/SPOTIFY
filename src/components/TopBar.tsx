import { ChevronLeft, ChevronRight, User, Menu } from "lucide-react";

interface TopBarProps {
  onMenuToggle: () => void;
  scrolled: boolean;
}

export default function TopBar({ onMenuToggle, scrolled }: TopBarProps) {
  return (
    <header
      className={`sticky top-0 z-20 flex items-center justify-between px-4 md:px-8 py-3 transition-colors duration-300 ${
        scrolled ? "bg-[#121212]/95 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          onClick={onMenuToggle}
          className="md:hidden flex items-center justify-center w-8 h-8 rounded-full bg-black/40 text-white"
        >
          <Menu size={18} />
        </button>

        <div className="hidden md:flex items-center gap-2">
          <button className="flex items-center justify-center w-8 h-8 rounded-full bg-black/70 text-white hover:bg-black/90 transition">
            <ChevronLeft size={22} />
          </button>
          <button className="flex items-center justify-center w-8 h-8 rounded-full bg-black/70 text-white hover:bg-black/90 transition">
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="hidden md:block px-4 py-1.5 text-sm font-bold text-[#b3b3b3] hover:text-white hover:scale-105 transition-all">
          Sign up
        </button>
        <button className="px-6 md:px-8 py-2 md:py-2.5 bg-white text-black text-sm font-bold rounded-full hover:scale-105 transition-transform">
          Log in
        </button>
        <button className="flex items-center justify-center w-8 h-8 rounded-full bg-black text-white hover:bg-[#282828] transition md:hidden">
          <User size={16} />
        </button>
      </div>
    </header>
  );
}
