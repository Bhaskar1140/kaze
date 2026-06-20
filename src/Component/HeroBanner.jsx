import { useEffect, useState } from "react";
import { Play, Info, Volume1, VolumeOff } from "lucide-react";

const HeroBanner = ({ anime }) => {
  const [showTrailer, setShowTrailer] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const hasTrailer = anime?.trailer !== null && anime?.trailer !== undefined;

  useEffect(() => {
    if(!hasTrailer) return;

    const timer = setTimeout(() => setShowTrailer(true), 3000);
    return () => clearTimeout(timer);
  }, [hasTrailer]);
  return (
    <div className="relative w-full h-[70vh] overflow-hidden bg-black">
      {/* Background Layer */}
      <div className="absolute inset-0 ">
        {/*Static BackdropImage */}
        <img
          src={anime.backdrop}
          alt={anime.title}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${showTrailer ? "opacity-0" : "opacity-100"}`}
        />
        {/* Trailer Video */}
        {hasTrailer && (
        <iframe
          src={`https://www.youtube.com/embed/${anime.trailer}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=0`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 pointer-events-none ${showTrailer ? "opacity-100" : "opacity-0"}`}
          style={{
            width:'100vw',
            height:'100vh',
            objectFit:'cover',
            position:'absolute',
            top:'50%',
            left:'50%',
            transform:'translate(-50%, -50%) scale(1.2)'
          }}
          allow="autoplay; encrypted-media"
        />)}
      </div>
      {/* Gradient Overlay  */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-[#0a0e1a]/40 to-transparent">
        {/* Content */}
        <div className="absolute bottom-0 left-0 p-12 max-w-xl">
          {/* Genre tags */}
          <div className="flex gap-2 text-sm text-white/60 mb-3">
            {anime.genres.map((g) => (
              <span key={g}>{g}</span>
            ))}
          </div>
          {/* Title */}
          <h1 className="text-5xl font-bold text-white mb-4">{anime.title}</h1>
          {/* Meta */}
          <div className="flex items-center gap-3 text-sm text-white/70 mb-4">
            <span>⭐{anime.rating}</span>
            <span>•</span>
            <span>{anime.year}</span>
            <span>•</span>
            <span>{anime.episodes}</span>
          </div>

          {/* Synopsis */}
          <p className="text-white/70 mb-6 line-clamp-2">{anime.synopsis}</p>

          {/* Buttons */}
          <div className="flex gap-4">
            <button className="flex gap-2 items-center justify-center px-2 py-2 bg-[#00e5ff] text-black font-semibold rounded-md hover:bg-[#00e5ff]/90">
              <Play size={20} /> Watch Now
            </button>
            <button className="flex gap-2 items-center justify-center px-2 py-2 bg-white/20 text-white font-semibold rounded-md border border-white/30 hover:bg-white/30">
              <Info size={20} /> More Info
            </button>
          </div>
        </div>
      </div>
      {/* Mute toggle */}
<button
  onClick={() => setIsMuted(!isMuted)}
  className="absolute bottom-12 right-12 w-10 h-10 rounded-full bg-black/40 text-white/50 hover:text-white flex items-center justify-center hover:bg-black/60"
>
  {isMuted ? <VolumeOff size={20}/> : <Volume1 size={20}/>}
</button>
    </div>
  );
};

export default HeroBanner;
