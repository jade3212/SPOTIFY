import { useState, useRef, useCallback } from "react";
import { PlayerProvider } from "./context/PlayerContext";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Player from "./components/Player";
import HomeView from "./components/HomeView";
import PlaylistView from "./components/PlaylistView";
import MobileMenu from "./components/MobileMenu";

function AppContent() {
  const [activeView, setActiveView] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (mainRef.current) {
      setScrolled(mainRef.current.scrollTop > 40);
    }
  }, []);

  const navigateTo = useCallback((view: string) => {
    setActiveView(view);
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, []);

  const handlePlaylistClick = useCallback(
    (id: number) => {
      navigateTo(`playlist-${id}`);
    },
    [navigateTo]
  );

  const renderView = () => {
    if (activeView.startsWith("playlist-")) {
      const id = parseInt(activeView.replace("playlist-", ""), 10);
      return <PlaylistView playlistId={id} />;
    }
    return <HomeView onPlaylistClick={handlePlaylistClick} />;
  };

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden">
      <div className="flex flex-1 min-h-0">
        {/* Sidebar (desktop) */}
        <Sidebar activeView={activeView} onNavigate={navigateTo} />

        {/* Mobile Menu */}
        <MobileMenu
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          activeView={activeView}
          onNavigate={navigateTo}
        />

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-h-0 min-w-0">
          <div
            ref={mainRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto bg-[#121212] rounded-none md:rounded-lg md:m-2 md:mb-0 relative"
          >
            <TopBar
              onMenuToggle={() => setMobileMenuOpen(true)}
              scrolled={scrolled}
            />
            {renderView()}
          </div>
        </main>
      </div>

      {/* Player */}
      <Player />
    </div>
  );
}

export default function App() {
  return (
    <PlayerProvider>
      <AppContent />
    </PlayerProvider>
  );
}
