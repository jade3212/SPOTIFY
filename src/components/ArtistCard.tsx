import { Play } from "lucide-react";
import type { Artist } from "../data/musicData";

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <div className="group bg-[#181818] hover:bg-[#282828] rounded-md p-4 transition-all duration-300 cursor-pointer">
      <div className="relative mb-4">
        <img
          src={artist.image}
          alt={artist.name}
          className="w-full aspect-square object-cover rounded-full shadow-lg shadow-black/50"
        />
        <button className="absolute bottom-2 right-2 w-12 h-12 bg-[#1ed760] rounded-full flex items-center justify-center shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 hover:bg-[#1fdf64]">
          <Play size={22} fill="black" className="text-black ml-0.5" />
        </button>
      </div>
      <h3 className="text-white font-bold text-sm truncate">{artist.name}</h3>
      <p className="text-[#b3b3b3] text-xs mt-1">Artist</p>
    </div>
  );
}
