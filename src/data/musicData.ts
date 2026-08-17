export interface Track {
  id: number;
  title: string;
  artist: string;
  album: string;
  cover: string;
  duration: number; // seconds
  liked: boolean;
}

export interface Playlist {
  id: number;
  title: string;
  description: string;
  cover: string;
  tracks: Track[];
}

export interface Artist {
  id: number;
  name: string;
  image: string;
  genre: string;
}

// Real album covers from iTunes/Apple Music CDN (public artwork)
const covers = {
  afterHours:
    "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2b/b9/fe/2bb9fef5-d7f3-8345-25a9-db0e79fde4e4/20UMGIM11048.rgb.jpg/600x600bb.jpg",
  futureNostalgia:
    "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/e9/c5/a8/e9c5a8a0-d698-137b-2e85-cf3a8d9548f8/190295303372.jpg/600x600bb.jpg",
  justice:
    "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e0/92/da/e092da2d-9f6d-11dc-7843-2021e95a2b61/21UMGIM17518.rgb.jpg/600x600bb.jpg",
  planetHer:
    "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/4f/4b/ee/4f4bee71-d197-67ab-2a42-913dc416df0d/886449138869.jpg/600x600bb.jpg",
  montero:
    "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/4b/42/21/4b422136-2cfd-222c-ca7c-7573bf23139c/886449537204.jpg/600x600bb.jpg",
  fckLove3:
    "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a8/3a/22/a83a22f7-af18-7ef6-a7de-74816c532a44/886449475421.jpg/600x600bb.jpg",
  sour:
    "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/02/ed/8c/02ed8cab-c089-2fdd-7ce6-ab334a9a4e19/21UMGIM26093.rgb.jpg/600x600bb.jpg",
  dreamland:
    "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/44/2e/2e/442e2e48-677d-592a-5f5a-145c67236e75/21UMGIM85445.rgb.jpg/600x600bb.jpg",
  butter:
    "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9e/9f/73/9e9f7345-9c18-0983-4a94-bf75f2639cdd/196292339000_Cover.jpg/600x600bb.jpg",
  be:
    "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/22/f3/8f/22f38fb9-1690-326a-d891-7aa946c2b06f/195497623273_Cover.jpg/600x600bb.jpg",
  equals:
    "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/53/4a/01/534a01d1-d7c6-db04-7e00-b78cd4e50bfc/5054197180880.jpg/600x600bb.jpg",
  adele30:
    "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/73/6d/7c/736d7cfb-c79d-c9a9-4170-5e71d008dea1/886449666430.jpg/600x600bb.jpg",
  happierThanEver:
    "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/02/b7/6d/02b76dd3-4006-bc65-9f33-33b70a95222a/21UMGIM36684.rgb.jpg/600x600bb.jpg",
  positions:
    "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/8e/f9/a88ef97a-74c3-bedf-0574-ea0b83b40a38/20UMGIM94965.rgb.jpg/600x600bb.jpg",
  elDorado:
    "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ac/fe/35/acfe3571-3872-92c6-e208-072fe362d7c3/886449095070.jpg/600x600bb.jpg",
};

// Artist images (stock photos that resemble music artists)
export const artistImages = [
  "https://images.pexels.com/photos/33418892/pexels-photo-33418892.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/33418889/pexels-photo-33418889.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/4449136/pexels-photo-4449136.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/30089260/pexels-photo-30089260.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/13438143/pexels-photo-13438143.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/30068229/pexels-photo-30068229.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/1649675/pexels-photo-1649675.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/34626542/pexels-photo-34626542.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
];

export const allTracks: Track[] = [
  { id: 1, title: "Blinding Lights", artist: "The Weeknd", album: "After Hours", cover: covers.afterHours, duration: 201, liked: true },
  { id: 2, title: "Levitating", artist: "Dua Lipa", album: "Future Nostalgia", cover: covers.futureNostalgia, duration: 203, liked: false },
  { id: 3, title: "Save Your Tears", artist: "The Weeknd", album: "After Hours", cover: covers.afterHours, duration: 215, liked: true },
  { id: 4, title: "Peaches", artist: "Justin Bieber", album: "Justice", cover: covers.justice, duration: 198, liked: false },
  { id: 5, title: "Kiss Me More", artist: "Doja Cat", album: "Planet Her", cover: covers.planetHer, duration: 209, liked: true },
  { id: 6, title: "Montero (Call Me By Your Name)", artist: "Lil Nas X", album: "MONTERO", cover: covers.montero, duration: 137, liked: false },
  { id: 7, title: "Stay", artist: "The Kid LAROI & Justin Bieber", album: "F*CK LOVE 3: OVER YOU", cover: covers.fckLove3, duration: 141, liked: true },
  { id: 8, title: "good 4 u", artist: "Olivia Rodrigo", album: "SOUR", cover: covers.sour, duration: 178, liked: false },
  { id: 9, title: "Industry Baby", artist: "Lil Nas X & Jack Harlow", album: "MONTERO", cover: covers.montero, duration: 212, liked: true },
  { id: 10, title: "Heat Waves", artist: "Glass Animals", album: "Dreamland", cover: covers.dreamland, duration: 239, liked: false },
  { id: 11, title: "drivers license", artist: "Olivia Rodrigo", album: "SOUR", cover: covers.sour, duration: 242, liked: true },
  { id: 12, title: "Butter", artist: "BTS", album: "Butter", cover: covers.butter, duration: 164, liked: false },
  { id: 13, title: "Bad Habits", artist: "Ed Sheeran", album: "=", cover: covers.equals, duration: 231, liked: true },
  { id: 14, title: "Shivers", artist: "Ed Sheeran", album: "=", cover: covers.equals, duration: 208, liked: false },
  { id: 15, title: "Easy On Me", artist: "Adele", album: "30", cover: covers.adele30, duration: 225, liked: true },
  { id: 16, title: "deja vu", artist: "Olivia Rodrigo", album: "SOUR", cover: covers.sour, duration: 215, liked: false },
  { id: 17, title: "Happier Than Ever", artist: "Billie Eilish", album: "Happier Than Ever", cover: covers.happierThanEver, duration: 298, liked: true },
  { id: 18, title: "positions", artist: "Ariana Grande", album: "Positions", cover: covers.positions, duration: 172, liked: false },
  { id: 19, title: "Mood", artist: "24kGoldn ft. iann dior", album: "El Dorado", cover: covers.elDorado, duration: 141, liked: true },
  { id: 20, title: "Dynamite", artist: "BTS", album: "BE", cover: covers.be, duration: 199, liked: false },
];

export const playlists: Playlist[] = [
  {
    id: 1,
    title: "Today's Top Hits",
    description: "The biggest songs right now — Blinding Lights is hot!",
    cover: covers.afterHours,
    tracks: allTracks.slice(0, 6),
  },
  {
    id: 2,
    title: "RapCaviar",
    description: "New music from Lil Nas X, Doja Cat and more",
    cover: covers.montero,
    tracks: allTracks.slice(4, 10),
  },
  {
    id: 3,
    title: "All Out 2020s",
    description: "The biggest songs of the 2020s so far",
    cover: covers.futureNostalgia,
    tracks: allTracks.slice(0, 8),
  },
  {
    id: 4,
    title: "Pop Rising",
    description: "The best new pop — Olivia Rodrigo, Dua Lipa & more",
    cover: covers.sour,
    tracks: allTracks.slice(8, 14),
  },
  {
    id: 5,
    title: "Chill Hits",
    description: "Kick back to the best chill vibes",
    cover: covers.happierThanEver,
    tracks: allTracks.slice(2, 8),
  },
  {
    id: 6,
    title: "Mood Booster",
    description: "Get happy with these feel-good hits!",
    cover: covers.elDorado,
    tracks: allTracks.slice(6, 12),
  },
  {
    id: 7,
    title: "Mega Hit Mix",
    description: "A perfectly balanced mix of your favorites",
    cover: covers.positions,
    tracks: allTracks.slice(10, 16),
  },
  {
    id: 8,
    title: "Hot Hits UK",
    description: "The hottest tracks in the United Kingdom",
    cover: covers.equals,
    tracks: allTracks.slice(12, 18),
  },
  {
    id: 9,
    title: "Teen Beats",
    description: "Trending tracks for gen-z",
    cover: covers.fckLove3,
    tracks: allTracks.slice(14, 20),
  },
  {
    id: 10,
    title: "Global Top 50",
    description: "The most played tracks worldwide right now",
    cover: covers.justice,
    tracks: allTracks.slice(0, 6),
  },
];

export const artists: Artist[] = [
  { id: 1, name: "The Weeknd", image: artistImages[0], genre: "R&B" },
  { id: 2, name: "Dua Lipa", image: artistImages[1], genre: "Pop" },
  { id: 3, name: "Olivia Rodrigo", image: artistImages[2], genre: "Pop" },
  { id: 4, name: "Billie Eilish", image: artistImages[3], genre: "Alt Pop" },
  { id: 5, name: "Ed Sheeran", image: artistImages[4], genre: "Pop" },
  { id: 6, name: "Adele", image: artistImages[5], genre: "Pop" },
  { id: 7, name: "Lil Nas X", image: artistImages[6], genre: "Hip Hop" },
  { id: 8, name: "BTS", image: artistImages[7], genre: "K-Pop" },
];

export const recentlyPlayed = allTracks.slice(0, 6);

export const madeForYou: Playlist[] = playlists.slice(0, 6);
export const popularPlaylists: Playlist[] = playlists.slice(4, 10);
