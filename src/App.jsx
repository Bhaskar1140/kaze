import React from 'react'
import Navbar from "./Component/Navbar"
import HeroBanner from './Component/HeroBanner'

const App = () => {
const featuredAnime = {
  title: "Attack on Titan",
  backdrop: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1920",
  trailer: "NmxFxBiCrL4",  // Official AOT trailer
  rating: 9.1,
  year: 2013,
  episodes: 87,
  genres: ["Action", "Dark Fantasy", "Drama"],
  synopsis: "In a world ravaged by massive human-eating Titans..."
};
  
  return (
    <div>
      <Navbar />
      <HeroBanner anime={featuredAnime}/>
    </div>
  )
}

export default App
