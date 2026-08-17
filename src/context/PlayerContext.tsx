import { createContext, useContext, useState, useCallback, useRef, useEffect, type ReactNode } from "react";
import { allTracks, type Track } from "../data/musicData";

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number; // 0 to duration
  volume: number; // 0 to 1
  shuffle: boolean;
  repeat: "off" | "all" | "one";
  queue: Track[];
  queueIndex: number;
  liked: Set<number>;
}

interface PlayerContextType extends PlayerState {
  play: (track?: Track, queue?: Track[]) => void;
  pause: () => void;
  togglePlay: () => void;
  next: () => void;
  previous: () => void;
  seek: (time: number) => void;
  setVolume: (vol: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  toggleLike: (trackId: number) => void;
  formatTime: (seconds: number) => string;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlayerState>({
    currentTrack: allTracks[0],
    isPlaying: false,
    progress: 0,
    volume: 0.7,
    shuffle: false,
    repeat: "off",
    queue: allTracks,
    queueIndex: 0,
    liked: new Set(allTracks.filter((t) => t.liked).map((t) => t.id)),
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Timer for progress
  useEffect(() => {
    if (state.isPlaying && state.currentTrack) {
      intervalRef.current = setInterval(() => {
        setState((prev) => {
          const newProgress = prev.progress + 1;
          if (prev.currentTrack && newProgress >= prev.currentTrack.duration) {
            // Auto next
            const nextIndex = prev.queueIndex + 1;
            if (prev.repeat === "one") {
              return { ...prev, progress: 0 };
            }
            if (nextIndex < prev.queue.length) {
              return {
                ...prev,
                currentTrack: prev.queue[nextIndex],
                queueIndex: nextIndex,
                progress: 0,
              };
            }
            if (prev.repeat === "all") {
              return {
                ...prev,
                currentTrack: prev.queue[0],
                queueIndex: 0,
                progress: 0,
              };
            }
            return { ...prev, isPlaying: false, progress: 0 };
          }
          return { ...prev, progress: newProgress };
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [state.isPlaying, state.currentTrack?.id]);

  const play = useCallback((track?: Track, queue?: Track[]) => {
    setState((prev) => {
      if (track) {
        const newQueue = queue || prev.queue;
        const idx = newQueue.findIndex((t) => t.id === track.id);
        return {
          ...prev,
          currentTrack: track,
          isPlaying: true,
          progress: 0,
          queue: newQueue,
          queueIndex: idx >= 0 ? idx : 0,
        };
      }
      return { ...prev, isPlaying: true };
    });
  }, []);

  const pause = useCallback(() => {
    setState((prev) => ({ ...prev, isPlaying: false }));
  }, []);

  const togglePlay = useCallback(() => {
    setState((prev) => ({ ...prev, isPlaying: !prev.isPlaying }));
  }, []);

  const next = useCallback(() => {
    setState((prev) => {
      let nextIndex: number;
      if (prev.shuffle) {
        nextIndex = Math.floor(Math.random() * prev.queue.length);
      } else {
        nextIndex = prev.queueIndex + 1;
        if (nextIndex >= prev.queue.length) {
          nextIndex = prev.repeat === "all" ? 0 : prev.queueIndex;
        }
      }
      return {
        ...prev,
        currentTrack: prev.queue[nextIndex],
        queueIndex: nextIndex,
        progress: 0,
      };
    });
  }, []);

  const previous = useCallback(() => {
    setState((prev) => {
      if (prev.progress > 3) {
        return { ...prev, progress: 0 };
      }
      const prevIndex = Math.max(0, prev.queueIndex - 1);
      return {
        ...prev,
        currentTrack: prev.queue[prevIndex],
        queueIndex: prevIndex,
        progress: 0,
      };
    });
  }, []);

  const seek = useCallback((time: number) => {
    setState((prev) => ({ ...prev, progress: Math.max(0, time) }));
  }, []);

  const setVolume = useCallback((vol: number) => {
    setState((prev) => ({ ...prev, volume: Math.max(0, Math.min(1, vol)) }));
  }, []);

  const toggleShuffle = useCallback(() => {
    setState((prev) => ({ ...prev, shuffle: !prev.shuffle }));
  }, []);

  const toggleRepeat = useCallback(() => {
    setState((prev) => {
      const modes: Array<"off" | "all" | "one"> = ["off", "all", "one"];
      const idx = modes.indexOf(prev.repeat);
      return { ...prev, repeat: modes[(idx + 1) % 3] };
    });
  }, []);

  const toggleLike = useCallback((trackId: number) => {
    setState((prev) => {
      const newLiked = new Set(prev.liked);
      if (newLiked.has(trackId)) {
        newLiked.delete(trackId);
      } else {
        newLiked.add(trackId);
      }
      return { ...prev, liked: newLiked };
    });
  }, []);

  const formatTime = useCallback((seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  }, []);

  return (
    <PlayerContext.Provider
      value={{
        ...state,
        play,
        pause,
        togglePlay,
        next,
        previous,
        seek,
        setVolume,
        toggleShuffle,
        toggleRepeat,
        toggleLike,
        formatTime,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}
