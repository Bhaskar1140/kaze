import { useTrendingAnime } from './hooks/useAnimeData';
import Navbar from './Component/Navbar';
import HeroBanner from './Component/HeroBanner';
import AnimeRow from './Component/AnimeRow';

function App() {
  const { anime, loading, error } = useTrendingAnime();

  if (loading) return <div className="text-white p-10">Loading...</div>;
  if (error) return <div className="text-white p-10">Error loading anime</div>;

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      <Navbar />
      <HeroBanner anime={anime[0]} />
      <AnimeRow title="Trending Now" animeList={anime} />
    </div>
  );
}

export default App;