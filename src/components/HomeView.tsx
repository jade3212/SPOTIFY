import { useRef } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import PlaylistCard from "./PlaylistCard";
import ArtistCard from "./ArtistCard";
import { usePlayer } from "../context/PlayerContext";
import {
  recentlyPlayed,
  madeForYou,
  popularPlaylists,
  artists,
  playlists,
} from "../data/musicData";

interface HomeViewProps {
  onPlaylistClick: (id: number) => void;
}

function ScrollSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 300;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4 px-2">
        <h2 className="text-white text-2xl font-bold hover:underline cursor-pointer">
          {title}
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-[#b3b3b3] text-xs font-bold uppercase tracking-wider hover:underline cursor-pointer hidden sm:block">
            Show all
          </span>
          <button
            onClick={() => scroll("left")}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#b3b3b3] hover:text-white transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#b3b3b3] hover:text-white transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2 snap-x"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {children}
      </div>
    </section>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function HomeView({ onPlaylistClick }: HomeViewProps) {
  const { play } = usePlayer();

  // Get 6 quick-access playlists for the grid
  const quickPlaylists = playlists.slice(0, 6);

  return (
    <div>
      {/* Greeting + Quick Access Grid */}
      <div
        className="px-4 md:px-8 pt-4 pb-8"
        style={{
          background:
            "linear-gradient(180deg, #1a3a2a 0%, #121212 100%)",
        }}
      >
        <h1 className="text-white text-2xl md:text-3xl font-bold mb-5">
          {getGreeting()}
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
          {quickPlaylists.map((pl) => (
            <button
              key={pl.id}
              onClick={() => onPlaylistClick(pl.id)}
              className="group flex items-center bg-white/10 hover:bg-white/20 rounded overflow-hidden transition-colors h-12 md:h-16"
            >
              <img
                src={pl.cover}
                alt={pl.title}
                className="h-full aspect-square object-cover"
              />
              <span className="text-white text-xs md:text-sm font-bold px-3 flex-1 text-left truncate">
                {pl.title}
              </span>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity mr-3">
                <span className="w-10 h-10 bg-[#1ed760] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                  <Play size={18} fill="black" className="text-black ml-0.5" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main scrollable content */}
      <div className="px-4 md:px-6 pt-4">
        {/* Recently Played */}
        <section className="mb-8">
          <h2 className="text-white text-2xl font-bold mb-4 px-2">
            Recently played
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 px-2">
            {recentlyPlayed.map((track) => (
              <div
                key={track.id}
                onClick={() => play(track)}
                className="group bg-[#181818] hover:bg-[#282828] rounded-md p-3 md:p-4 transition-all duration-300 cursor-pointer relative"
              >
                <div className="relative mb-3 md:mb-4">
                  <img
                    src={track.cover}
                    alt={track.title}
                    className="w-full aspect-square object-cover rounded-md shadow-lg shadow-black/50"
                  />
                  <button className="absolute bottom-2 right-2 w-10 h-10 md:w-12 md:h-12 bg-[#1ed760] rounded-full flex items-center justify-center shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105">
                    <Play
                      size={20}
                      fill="black"
                      className="text-black ml-0.5"
                    />
                  </button>
                </div>
                <h3 className="text-white font-bold text-xs md:text-sm truncate">
                  {track.title}
                </h3>
                <p className="text-[#b3b3b3] text-[11px] md:text-xs mt-1 truncate">
                  {track.artist}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Made For You */}
        <ScrollSection title="Made for you">
          {madeForYou.map((pl) => (
            <div key={pl.id} className="min-w-[160px] md:min-w-[180px] flex-shrink-0 snap-start">
              <PlaylistCard
                playlist={pl}
                onClick={() => onPlaylistClick(pl.id)}
              />
            </div>
          ))}
        </ScrollSection>

        {/* Popular Playlists */}
        <ScrollSection title="Popular playlists">
          {popularPlaylists.map((pl) => (
            <div key={pl.id} className="min-w-[160px] md:min-w-[180px] flex-shrink-0 snap-start">
              <PlaylistCard
                playlist={pl}
                onClick={() => onPlaylistClick(pl.id)}
              />
            </div>
          ))}
        </ScrollSection>

        {/* Popular Artists */}
        <ScrollSection title="Popular artists">
          {artists.map((a) => (
            <div key={a.id} className="min-w-[160px] md:min-w-[180px] flex-shrink-0 snap-start">
              <ArtistCard artist={a} />
            </div>
          ))}
        </ScrollSection>

        {/* More playlists */}
        <ScrollSection title="Charts">
          {playlists.slice(2, 8).map((pl) => (
            <div key={pl.id} className="min-w-[160px] md:min-w-[180px] flex-shrink-0 snap-start">
              <PlaylistCard
                playlist={pl}
                onClick={() => onPlaylistClick(pl.id)}
              />
            </div>
          ))}
        </ScrollSection>

        {/* Footer */}
        <footer className="border-t border-[#282828] mt-8 pt-8 pb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-[#b3b3b3] text-sm mb-8">
            <div>
              <h3 className="text-white font-bold mb-3">Company</h3>
              <ul className="space-y-2">
                <li className="hover:text-white hover:underline cursor-pointer">About</li>
                <li className="hover:text-white hover:underline cursor-pointer">Jobs</li>
                <li className="hover:text-white hover:underline cursor-pointer">For the Record</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-3">Communities</h3>
              <ul className="space-y-2">
                <li className="hover:text-white hover:underline cursor-pointer">For Artists</li>
                <li className="hover:text-white hover:underline cursor-pointer">Developers</li>
                <li className="hover:text-white hover:underline cursor-pointer">Advertising</li>
                <li className="hover:text-white hover:underline cursor-pointer">Investors</li>
                <li className="hover:text-white hover:underline cursor-pointer">Vendors</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-3">Useful links</h3>
              <ul className="space-y-2">
                <li className="hover:text-white hover:underline cursor-pointer">Support</li>
                <li className="hover:text-white hover:underline cursor-pointer">Free Mobile App</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-3">Spotify Plans</h3>
              <ul className="space-y-2">
                <li className="hover:text-white hover:underline cursor-pointer">Premium Individual</li>
                <li className="hover:text-white hover:underline cursor-pointer">Premium Duo</li>
                <li className="hover:text-white hover:underline cursor-pointer">Premium Family</li>
                <li className="hover:text-white hover:underline cursor-pointer">Premium Student</li>
                <li className="hover:text-white hover:underline cursor-pointer">Spotify Free</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-[#b3b3b3] text-xs border-t border-[#282828] pt-6">
            <span className="hover:text-white cursor-pointer">Legal</span>
            <span className="hover:text-white cursor-pointer">Safety & Privacy Center</span>
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Cookies</span>
            <span className="hover:text-white cursor-pointer">About Ads</span>
            <span className="hover:text-white cursor-pointer">Accessibility</span>
            <span className="ml-auto">© 2024 Spotify AB</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
