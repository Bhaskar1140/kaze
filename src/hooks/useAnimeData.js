import { useState, useEffect } from 'react';

const ANILIST_URL = 'https://graphql.anilist.co';
const KITSU_URL = 'https://kitsu.io/api/edge';

const TRENDING_QUERY = `
  query {
    Page(page: 1, perPage: 10) {
      media(type: ANIME, sort: TRENDING_DESC) {
        id
        title { english romaji }
        coverImage { large }
        bannerImage
        description
        episodes
        averageScore
        genres
        seasonYear
        status
      }
    }
  }
`;

async function fetchKitsuBanner(title) {
  try {
    const res = await fetch(`${KITSU_URL}/anime?filter[text]=${encodeURIComponent(title)}`);
    const data = await res.json();
    return data.data[0]?.attributes?.coverImage?.original || null;
  } catch {
    return null;
  }
}

async function fetchJikanTrailer(malId) {
  if (!malId) return null;
  try {
    const res = await fetch(`https://api.jikan.moe/v4/anime/${malId}/videos`);
    const data = await res.json();
    return data.data?.promo?.[0]?.trailer?.youtube_id || null;
  } catch {
    return null;
  }
}

export function useTrendingAnime() {
  const [anime, setAnime] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(ANILIST_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: TRENDING_QUERY }),
    })
      .then((res) => res.json())
      .then(async (data) => {
        const mapped = data.data.Page.media.map((a) => ({
          id: a.id,
          malId: a.idMal,
          title: a.title.english || a.title.romaji,
          poster: a.coverImage.large,
          backdrop: a.bannerImage,
          synopsis: a.description,
          rating: a.averageScore / 10,
          episodes: a.episodes,
          year: a.seasonYear,
          genres: a.genres,
          status: a.status,
        }));

        // Kitsu fallback for missing banners
        const enriched = await Promise.all(
          mapped.map(async (anime) => {
            const [kitsuBanner, jikanTrailer] = await Promise.all([
              !anime.backdrop ? fetchKitsuBanner(anime.title) : null,
              anime.malId ? fetchJikanTrailer(anime.malId) : null,
            ]);

            return {
              ...anime,
              backdrop: anime.backdrop || kitsuBanner || anime.poster,
              trailer: jikanTrailer,
            };
          })
        );

        setAnime(withBanners);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, []);

  return { anime, loading, error };
}