import { X, Home, Search, Library, Heart, Plus, BookOpen } from "lucide-react";
import { playlists } from "../data/musicData";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeView: string;
  onNavigate: (view: string) => void;
}

export default function MobileMenu({ isOpen, onClose, activeView, onNavigate }: MobileMenuProps) {
  if (!isOpen) return null;

  const navigate = (view: string) => {
    onNavigate(view);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute left-0 top-0 bottom-0 w-[280px] bg-black overflow-y-auto animate-slideIn">
        <div className="flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="#1ed760" viewBox="0 0 16 16">
              <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.669 11.538a.5.5 0 0 1-.686.165c-1.879-1.147-4.243-1.407-7.028-.77a.499.499 0 0 1-.222-.973c3.048-.696 5.662-.397 7.77.892a.5.5 0 0 1 .166.686m.979-2.178a.624.624 0 0 1-.858.205c-2.15-1.321-5.428-1.704-7.972-.932a.625.625 0 0 1-.362-1.194c2.905-.881 6.517-.454 8.986 1.063a.624.624 0 0 1 .206.858m.084-2.268C10.154 5.56 5.9 5.419 3.438 6.166a.748.748 0 1 1-.434-1.432c2.825-.857 7.523-.692 10.492 1.07a.747.747 0 1 1-.764 1.288"/>
            </svg>
            <span className="text-white text-lg font-bold">Spotify</span>
          </div>
          <button onClick={onClose} className="text-[#b3b3b3] hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="px-2">
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => navigate("home")}
                className={`flex items-center gap-4 px-4 py-3 rounded-md w-full text-left text-sm font-bold transition-colors ${
                  activeView === "home" ? "text-white bg-white/10" : "text-[#b3b3b3]"
                }`}
              >
                <Home size={22} />
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate("search")}
                className={`flex items-center gap-4 px-4 py-3 rounded-md w-full text-left text-sm font-bold transition-colors ${
                  activeView === "search" ? "text-white bg-white/10" : "text-[#b3b3b3]"
                }`}
              >
                <Search size={22} />
                Search
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate("library")}
                className={`flex items-center gap-4 px-4 py-3 rounded-md w-full text-left text-sm font-bold transition-colors ${
                  activeView === "library" ? "text-white bg-white/10" : "text-[#b3b3b3]"
                }`}
              >
                <Library size={22} />
                Your Library
              </button>
            </li>
          </ul>
        </nav>

        <div className="mt-4 px-2 space-y-1">
          <button className="flex items-center gap-4 px-4 py-3 rounded-md w-full text-left text-sm font-bold text-[#b3b3b3]">
            <Plus size={18} />
            Create Playlist
          </button>
          <button
            onClick={() => navigate("liked")}
            className="flex items-center gap-4 px-4 py-3 rounded-md w-full text-left text-sm font-bold text-[#b3b3b3]"
          >
            <Heart size={18} />
            Liked Songs
          </button>
          <button className="flex items-center gap-4 px-4 py-3 rounded-md w-full text-left text-sm font-bold text-[#b3b3b3]">
            <BookOpen size={18} />
            Your Episodes
          </button>
        </div>

        <hr className="border-[#282828] mx-6 my-3" />

        <div className="px-2 pb-6">
          {playlists.map((pl) => (
            <button
              key={pl.id}
              onClick={() => navigate(`playlist-${pl.id}`)}
              className="w-full text-left px-4 py-2 text-[13px] text-[#b3b3b3] hover:text-white truncate"
            >
              {pl.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
