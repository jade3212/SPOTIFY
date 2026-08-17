import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  Volume1,
  VolumeX,
  Heart,
  Maximize2,
  ListMusic,
  Monitor,
  Mic2,
} from "lucide-react";
import { usePlayer } from "../context/PlayerContext";
import { useRef, useState, useCallback } from "react";

export default function Player() {
  const {
    currentTrack,
    isPlaying,
    progress,
    volume,
    shuffle,
    repeat,
    liked,
    togglePlay,
    next,
    previous,
    seek,
    setVolume,
    toggleShuffle,
    toggleRepeat,
    toggleLike,
    formatTime,
  } = usePlayer();

  const progressRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);
  const [hoverProgress, setHoverProgress] = useState(false);
  const [hoverVolume, setHoverVolume] = useState(false);

  const handleProgressClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!progressRef.current || !currentTrack) return;
      const rect = progressRef.current.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      seek(pct * currentTrack.duration);
    },
    [currentTrack, seek]
  );

  const handleVolumeClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!volumeRef.current) return;
      const rect = volumeRef.current.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      setVolume(pct);
    },
    [setVolume]
  );

  if (!currentTrack) return null;

  const progressPct = (progress / currentTrack.duration) * 100;
  const volumePct = volume * 100;
  const isLiked = liked.has(currentTrack.id);

  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const RepeatIcon = repeat === "one" ? Repeat1 : Repeat;

  return (
    <footer className="h-[90px] bg-[#181818] border-t border-[#282828] flex items-center px-4 z-30 relative">
      {/* Left: Current Track */}
      <div className="flex items-center gap-3 w-[30%] min-w-0">
        <img
          src={currentTrack.cover}
          alt={currentTrack.title}
          className="w-14 h-14 rounded object-cover flex-shrink-0"
        />
        <div className="min-w-0 hidden sm:block">
          <p className="text-white text-sm font-normal truncate hover:underline cursor-pointer">
            {currentTrack.title}
          </p>
          <p className="text-[#b3b3b3] text-[11px] truncate hover:underline hover:text-white cursor-pointer">
            {currentTrack.artist}
          </p>
        </div>
        <button
          onClick={() => toggleLike(currentTrack.id)}
          className={`hidden sm:flex flex-shrink-0 items-center justify-center transition-colors ${
            isLiked ? "text-[#1ed760]" : "text-[#b3b3b3] hover:text-white"
          }`}
        >
          <Heart size={16} fill={isLiked ? "#1ed760" : "none"} />
        </button>
      </div>

      {/* Center: Controls + Progress */}
      <div className="flex-1 flex flex-col items-center max-w-[722px] mx-auto">
        {/* Controls */}
        <div className="flex items-center gap-3 md:gap-5 mb-1">
          <button
            onClick={toggleShuffle}
            className={`hidden sm:flex items-center justify-center w-8 h-8 transition-colors ${
              shuffle ? "text-[#1ed760]" : "text-[#b3b3b3] hover:text-white"
            }`}
          >
            <Shuffle size={16} />
          </button>
          <button
            onClick={previous}
            className="flex items-center justify-center w-8 h-8 text-[#b3b3b3] hover:text-white transition-colors"
          >
            <SkipBack size={18} fill="currentColor" />
          </button>
          <button
            onClick={togglePlay}
            className="flex items-center justify-center w-8 h-8 bg-white rounded-full hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause size={18} className="text-black" fill="black" />
            ) : (
              <Play size={18} className="text-black ml-0.5" fill="black" />
            )}
          </button>
          <button
            onClick={next}
            className="flex items-center justify-center w-8 h-8 text-[#b3b3b3] hover:text-white transition-colors"
          >
            <SkipForward size={18} fill="currentColor" />
          </button>
          <button
            onClick={toggleRepeat}
            className={`hidden sm:flex items-center justify-center w-8 h-8 transition-colors relative ${
              repeat !== "off" ? "text-[#1ed760]" : "text-[#b3b3b3] hover:text-white"
            }`}
          >
            <RepeatIcon size={16} />
            {repeat !== "off" && (
              <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#1ed760] rounded-full" />
            )}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 w-full">
          <span className="text-[#b3b3b3] text-[11px] min-w-[40px] text-right font-mono">
            {formatTime(progress)}
          </span>
          <div
            ref={progressRef}
            onClick={handleProgressClick}
            onMouseEnter={() => setHoverProgress(true)}
            onMouseLeave={() => setHoverProgress(false)}
            className="flex-1 h-3 flex items-center cursor-pointer group"
          >
            <div className="w-full h-1 bg-[#535353] rounded-full relative overflow-visible">
              <div
                className={`absolute h-full rounded-full left-0 top-0 transition-colors ${
                  hoverProgress ? "bg-[#1ed760]" : "bg-white"
                }`}
                style={{ width: `${progressPct}%` }}
              />
              {hoverProgress && (
                <div
                  className="absolute w-3 h-3 bg-white rounded-full top-1/2 -translate-y-1/2 shadow-md"
                  style={{ left: `${progressPct}%`, transform: `translate(-50%, -50%)` }}
                />
              )}
            </div>
          </div>
          <span className="text-[#b3b3b3] text-[11px] min-w-[40px] font-mono">
            {formatTime(currentTrack.duration)}
          </span>
        </div>
      </div>

      {/* Right: Volume + Extras */}
      <div className="w-[30%] hidden md:flex items-center justify-end gap-2">
        <button className="flex items-center justify-center w-8 h-8 text-[#b3b3b3] hover:text-white transition-colors">
          <Mic2 size={16} />
        </button>
        <button className="flex items-center justify-center w-8 h-8 text-[#b3b3b3] hover:text-white transition-colors">
          <ListMusic size={16} />
        </button>
        <button className="flex items-center justify-center w-8 h-8 text-[#b3b3b3] hover:text-white transition-colors">
          <Monitor size={16} />
        </button>
        <VolumeIcon
          size={16}
          className="text-[#b3b3b3] hover:text-white cursor-pointer flex-shrink-0"
          onClick={() => setVolume(volume === 0 ? 0.7 : 0)}
        />
        <div
          ref={volumeRef}
          onClick={handleVolumeClick}
          onMouseEnter={() => setHoverVolume(true)}
          onMouseLeave={() => setHoverVolume(false)}
          className="w-24 h-3 flex items-center cursor-pointer"
        >
          <div className="w-full h-1 bg-[#535353] rounded-full relative">
            <div
              className={`absolute h-full rounded-full left-0 top-0 transition-colors ${
                hoverVolume ? "bg-[#1ed760]" : "bg-white"
              }`}
              style={{ width: `${volumePct}%` }}
            />
            {hoverVolume && (
              <div
                className="absolute w-3 h-3 bg-white rounded-full top-1/2 shadow-md"
                style={{ left: `${volumePct}%`, transform: `translate(-50%, -50%)` }}
              />
            )}
          </div>
        </div>
        <button className="flex items-center justify-center w-8 h-8 text-[#b3b3b3] hover:text-white transition-colors">
          <Maximize2 size={14} />
        </button>
      </div>
    </footer>
  );
}
