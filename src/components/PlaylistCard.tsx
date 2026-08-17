import { Play } from "lucide-react";
import { usePlayer } from "../context/PlayerContext";
import type { Playlist } from "../data/musicData";

interface PlaylistCardProps {
  playlist: Playlist;
  onClick: () => void;
}

export default function PlaylistCard({ playlist, onClick }: PlaylistCardProps) {
  const { play } = usePlayer();

  return (
    <div
      onClick={onClick}
      className="group bg-[#181818] hover:bg-[#282828] rounded-md p-4 transition-all duration-300 cursor-pointer relative"
    >
      <div className="relative mb-4">
        <img
          src={playlist.cover}
          alt={playlist.title}
          className="w-full aspect-square object-cover rounded-md shadow-lg shadow-black/50"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            play(playlist.tracks[0], playlist.tracks);
          }}
          className="absolute bottom-2 right-2 w-12 h-12 bg-[#1ed760] rounded-full flex items-center justify-center shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 hover:bg-[#1fdf64]"
        >
          <Play size={22} fill="black" className="text-black ml-0.5" />
        </button>
      </div>
      <h3 className="text-white font-bold text-sm truncate">{playlist.title}</h3>
      <p className="text-[#b3b3b3] text-xs mt-1 line-clamp-2">{playlist.description}</p>
    </div>
  );
}
