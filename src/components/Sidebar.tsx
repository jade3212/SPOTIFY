import { Home, Search, Library, Plus, Heart, BookOpen } from "lucide-react";
import { playlists } from "../data/musicData";

interface SidebarProps {
  activeView: string;
  onNavigate: (view: string) => void;
}

export default function Sidebar({ activeView, onNavigate }: SidebarProps) {
  return (
    <aside className="hidden md:flex flex-col w-[240px] min-w-[240px] bg-black text-white h-full">
      {/* Logo */}
      <div className="px-6 py-5">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate("home")}>
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#1ed760" viewBox="0 0 16 16">
            <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.669 11.538a.5.5 0 0 1-.686.165c-1.879-1.147-4.243-1.407-7.028-.77a.499.499 0 0 1-.222-.973c3.048-.696 5.662-.397 7.77.892a.5.5 0 0 1 .166.686m.979-2.178a.624.624 0 0 1-.858.205c-2.15-1.321-5.428-1.704-7.972-.932a.625.625 0 0 1-.362-1.194c2.905-.881 6.517-.454 8.986 1.063a.624.624 0 0 1 .206.858m.084-2.268C10.154 5.56 5.9 5.419 3.438 6.166a.748.748 0 1 1-.434-1.432c2.825-.857 7.523-.692 10.492 1.07a.747.747 0 1 1-.764 1.288"/>
          </svg>
          <span className="text-xl font-bold tracking-tight text-white">Spotify</span>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="px-2">
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => onNavigate("home")}
              className={`flex items-center gap-4 px-4 py-2 rounded-md w-full text-left text-sm font-bold transition-colors ${
                activeView === "home" ? "text-white" : "text-[#b3b3b3] hover:text-white"
              }`}
            >
              <Home size={24} />
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => onNavigate("search")}
              className={`flex items-center gap-4 px-4 py-2 rounded-md w-full text-left text-sm font-bold transition-colors ${
                activeView === "search" ? "text-white" : "text-[#b3b3b3] hover:text-white"
              }`}
            >
              <Search size={24} />
              Search
            </button>
          </li>
          <li>
            <button
              onClick={() => onNavigate("library")}
              className={`flex items-center gap-4 px-4 py-2 rounded-md w-full text-left text-sm font-bold transition-colors ${
                activeView === "library" ? "text-white" : "text-[#b3b3b3] hover:text-white"
              }`}
            >
              <Library size={24} />
              Your Library
            </button>
          </li>
        </ul>
      </nav>

      <div className="mt-6 px-2 space-y-1">
        <button className="flex items-center gap-4 px-4 py-2 rounded-md w-full text-left text-sm font-bold text-[#b3b3b3] hover:text-white transition-colors">
          <span className="flex items-center justify-center w-6 h-6 rounded-sm bg-[#b3b3b3] text-black group-hover:bg-white">
            <Plus size={14} strokeWidth={3} />
          </span>
          Create Playlist
        </button>
        <button
          onClick={() => onNavigate("liked")}
          className="flex items-center gap-4 px-4 py-2 rounded-md w-full text-left text-sm font-bold text-[#b3b3b3] hover:text-white transition-colors"
        >
          <span className="flex items-center justify-center w-6 h-6 rounded-sm bg-gradient-to-br from-[#450af5] to-[#c4efd9]">
            <Heart size={12} fill="white" className="text-white" />
          </span>
          Liked Songs
        </button>
        <button className="flex items-center gap-4 px-4 py-2 rounded-md w-full text-left text-sm font-bold text-[#b3b3b3] hover:text-white transition-colors">
          <span className="flex items-center justify-center w-6 h-6 rounded-sm bg-[#056952]">
            <BookOpen size={12} className="text-white" />
          </span>
          Your Episodes
        </button>
      </div>

      <hr className="border-[#282828] mx-6 my-2" />

      {/* Playlist list */}
      <div className="flex-1 overflow-y-auto px-2 pb-2 scrollbar-thin">
        <ul className="space-y-0.5">
          {playlists.map((pl) => (
            <li key={pl.id}>
              <button
                onClick={() => onNavigate(`playlist-${pl.id}`)}
                className="w-full text-left px-4 py-1.5 text-[13px] text-[#b3b3b3] hover:text-white transition-colors truncate"
              >
                {pl.title}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
