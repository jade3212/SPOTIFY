import { Play, Pause, Heart, Clock, MoreHorizontal, Search } from "lucide-react";
import { usePlayer } from "../context/PlayerContext";
import { playlists } from "../data/musicData";

interface PlaylistViewProps {
  playlistId: number;
}

const gradientColors = [
  "from-[#1a472a] to-[#121212]",
  "from-[#4a1942] to-[#121212]",
  "from-[#1e3a5f] to-[#121212]",
  "from-[#5c3d2e] to-[#121212]",
  "from-[#3d1e5c] to-[#121212]",
  "from-[#1e5c3d] to-[#121212]",
  "from-[#5c1e1e] to-[#121212]",
  "from-[#1e4b5c] to-[#121212]",
  "from-[#5c5c1e] to-[#121212]",
  "from-[#2e1e5c] to-[#121212]",
];

export default function PlaylistView({ playlistId }: PlaylistViewProps) {
  const playlist = playlists.find((p) => p.id === playlistId) || playlists[0];
  const { currentTrack, isPlaying, play, pause, toggleLike, liked, formatTime } = usePlayer();
  const gradient = gradientColors[(playlistId - 1) % gradientColors.length];

  const isCurrentPlaylist = playlist.tracks.some((t) => t.id === currentTrack?.id);

  return (
    <div>
      {/* Header */}
      <div className={`bg-gradient-to-b ${gradient} px-4 md:px-8 pt-8 md:pt-16 pb-6`}>
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 md:gap-6">
          <img
            src={playlist.cover}
            alt={playlist.title}
            className="w-40 h-40 md:w-56 md:h-56 rounded object-cover shadow-2xl shadow-black/40"
          />
          <div className="text-center sm:text-left">
            <p className="text-white text-xs uppercase font-bold mb-1">Playlist</p>
            <h1 className="text-white text-3xl md:text-5xl lg:text-7xl font-black mb-4 md:mb-6 leading-tight">
              {playlist.title}
            </h1>
            <p className="text-[#b3b3b3] text-sm mb-2">{playlist.description}</p>
            <div className="flex items-center gap-1 text-white text-sm justify-center sm:justify-start">
              <span className="font-bold">Spotify</span>
              <span className="text-[#b3b3b3] mx-1">•</span>
              <span className="text-[#b3b3b3]">{playlist.tracks.length} songs</span>
              <span className="text-[#b3b3b3] mx-1">•</span>
              <span className="text-[#b3b3b3]">
                {formatTime(playlist.tracks.reduce((a, t) => a + t.duration, 0))}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="px-4 md:px-8 py-5 flex items-center gap-6 bg-gradient-to-b from-black/20 to-transparent">
        <button
          onClick={() => {
            if (isCurrentPlaylist && isPlaying) {
              pause();
            } else {
              play(playlist.tracks[0], playlist.tracks);
            }
          }}
          className="w-14 h-14 bg-[#1ed760] rounded-full flex items-center justify-center hover:scale-105 hover:bg-[#1fdf64] transition-all shadow-lg"
        >
          {isCurrentPlaylist && isPlaying ? (
            <Pause size={24} fill="black" className="text-black" />
          ) : (
            <Play size={24} fill="black" className="text-black ml-1" />
          )}
        </button>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <Heart size={32} />
        </button>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <MoreHorizontal size={32} />
        </button>
        <div className="ml-auto hidden md:flex items-center gap-2 text-[#b3b3b3]">
          <Search size={16} />
          <span className="text-sm">Custom order</span>
        </div>
      </div>

      {/* Track List */}
      <div className="px-4 md:px-8">
        {/* Header Row */}
        <div className="grid grid-cols-[16px_4fr_3fr_minmax(80px,1fr)] md:grid-cols-[16px_6fr_4fr_3fr_minmax(80px,1fr)] gap-4 px-4 py-2 text-[#b3b3b3] text-xs uppercase tracking-wider border-b border-[#282828] mb-2">
          <span className="text-right">#</span>
          <span>Title</span>
          <span className="hidden md:block">Album</span>
          <span className="hidden md:block">Date added</span>
          <span className="flex justify-end">
            <Clock size={14} />
          </span>
        </div>

        {/* Tracks */}
        {playlist.tracks.map((track, idx) => {
          const isCurrent = currentTrack?.id === track.id;
          const isTrackLiked = liked.has(track.id);

          return (
            <div
              key={track.id}
              onClick={() => play(track, playlist.tracks)}
              className={`group grid grid-cols-[16px_4fr_3fr_minmax(80px,1fr)] md:grid-cols-[16px_6fr_4fr_3fr_minmax(80px,1fr)] gap-4 px-4 py-2 rounded-md hover:bg-white/10 cursor-pointer transition-colors ${
                isCurrent ? "bg-white/10" : ""
              }`}
            >
              <span className="flex items-center justify-end">
                <span
                  className={`text-sm group-hover:hidden ${
                    isCurrent ? "text-[#1ed760]" : "text-[#b3b3b3]"
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="hidden group-hover:block text-white">
                  {isCurrent && isPlaying ? (
                    <Pause size={14} fill="white" />
                  ) : (
                    <Play size={14} fill="white" />
                  )}
                </span>
              </span>
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={track.cover}
                  alt={track.title}
                  className="w-10 h-10 rounded object-cover flex-shrink-0"
                />
                <div className="min-w-0">
                  <p
                    className={`text-sm truncate ${
                      isCurrent ? "text-[#1ed760]" : "text-white"
                    }`}
                  >
                    {track.title}
                  </p>
                  <p className="text-[#b3b3b3] text-xs truncate hover:underline hover:text-white">
                    {track.artist}
                  </p>
                </div>
              </div>
              <span className="hidden md:flex items-center text-[#b3b3b3] text-sm truncate hover:underline hover:text-white cursor-pointer">
                {track.album}
              </span>
              <span className="hidden md:flex items-center text-[#b3b3b3] text-sm">
                2 days ago
              </span>
              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(track.id);
                  }}
                  className={`transition-colors ${
                    isTrackLiked
                      ? "text-[#1ed760]"
                      : "text-transparent group-hover:text-[#b3b3b3] hover:!text-white"
                  }`}
                >
                  <Heart size={14} fill={isTrackLiked ? "#1ed760" : "none"} />
                </button>
                <span className="text-[#b3b3b3] text-sm font-mono">
                  {formatTime(track.duration)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Spacer */}
      <div className="h-24" />
    </div>
  );
}
