import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function AnimeRow({ title, animeList }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative px-12 py-6">
      <h2 className="text-xl font-bold text-white mb-4">{title}</h2>

      <button
        onClick={() => scroll("left")}
        className="absolute left-2 top-1/2 z-10 ..."
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={() => scroll("right")}
        className="absolute right-2 top-1/2 z-10 ..."
      >
        <ChevronRight size={24} />
      </button>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide..."
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {animeList.map((anime, index) => (
          <div
            key={anime.id}
            className="relative flex-shrink-0 w-[180px] flex flex-col  gap-2..."
          >
            <div className="relative w-[180px] h-[270px] rounded-md overflow-hidden">
              <img
                src={anime.poster}
                alt={anime.title}
                className="absolute inset-0 w-[180px] h-[280px] object-cover ..."
              />
              // Gradient Text
              <span className="absolute bottom-0 left-1 text-6xl font-extrabold bg-gradient-to-r from-[#00e5ff] to-blue-600 bg-clip-text text-transparent z-10 leading-none pl-1 filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)] ">
                {index + 1}
              </span>
            </div>

            <span className="text-sm font-medium mt-2 text-slate-300 text-left line-clamp-2 w-full px-1">
              {anime.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
