"use client";

import Hero from "../component/Hero";
import CategorySection from "../component/CategorySection";
import LanguageSection from "../component/LanguageSection";
import StreamingPlatforms from "../component/StreamingPlatforms";
import ContentRow from "../component/ContentRow";
import Footer from "../component/Footer";
import Navbar from "../component/Navbar";

export default function Home() {

  const continueWatchingItems = [
    {
      title: "The Midnight Club",
      image: "/images/APOCALYPSE-NOW.jpeg",
      rating: "8.2",
      year: "2022",
    },
    {
      title: "Outer Banks",
      image: "/images/arcane-full-series-1.jpg",
      rating: "8.1",
      year: "2020",
    },
    {
      title: "Manifest",
      image: "/images/avatar3-jurico.jpg",
      rating: "7.9",
      year: "2018",
    },
    {
      title: "The Haunting of Bly Manor",
      image: "/images/Avatar-3-Poster.jpg",
      rating: "8.4",
      year: "2020",
    },
    {
      title: "Dark",
      image: "/images/BB-Revisions_R2-1200x1600.jpg",
      rating: "8.8",
      year: "2017",
    },
  ];

  const trendingItems = [
    {
      title: "Stranger Things Season 5",
      image: "/images/hero-slider-1.png",
      rating: "8.7",
      year: "2024",
    },
    {
      title: "Wednesday",
      image: "/images/movie-poster-1.png",
      rating: "8.6",
      year: "2022",
    },
    {
      title: "Monster",
      image: "/images/movie-poster-2.png",
      rating: "8.5",
      year: "2022",
    },
    {
      title: "The Witcher",
      image: "/images/image-35.png",
      rating: "8.0",
      year: "2019",
    },
    {
      title: "Glow",
      image: "/images/image-36.png",
      rating: "8.3",
      year: "2017",
    },
    {
      title: "Beef",
      image: "/images/movie-poster-3.png",
      rating: "8.5",
      year: "2023",
    },
    {
      title: "Daisy Jones & The Six",
      image: "/images/image-37.png",
      rating: "8.1",
      year: "2023",
    },
    {
      title: "You Season 4",
      image: "/images/Rectangle-101.png",
      rating: "8.2",
      year: "2023",
    },
    {
      title: "The Glory",
      image: "/images/image-34.png",
      rating: "8.9",
      year: "2022",
    },
    {
      title: "Ginny & Georgia",
      image: "/images/image-32.png",
      rating: "7.8",
      year: "2021",
    },
  ];

  const newlyReleasedItems = [
    {
      title: "Beef",
      image: "/images/movie-poster-1.png",
      rating: "8.5",
      year: "2023",
    },
    {
      title: "Daisy Jones & The Six",
      image: "/images/movie-poster-2.png",
      rating: "8.1",
      year: "2023",
    },
    {
      title: "You Season 4",
      image: "/images/movie-poster-3.png",
      rating: "8.2",
      year: "2023",
    },
    {
      title: "The Glory",
      image: "/images/image-35.png",
      rating: "8.9",
      year: "2022",
    },
    {
      title: "Ginny & Georgia",
      image: "/images/image-36.png",
      rating: "7.8",
      year: "2021",
    },
  ];

  return (
    <>
      <div className="bg-[url('/images/bg-image.png')] bg-cover bg-center bg-fixed">
        <Navbar />
        <div className="min-h-screen rounded-2xl bg-black/50 backdrop-blur-md border border-white/20 m-3">
          <div className="p-3">
            <Hero />
          </div>

          <div className="ms-10 ">
            <CategorySection />
            <LanguageSection />
            <StreamingPlatforms />
            <ContentRow
              title="Continue Watching"
              items={continueWatchingItems}
              featured={false}
            />
            <ContentRow
              title="Trending Now"
              items={trendingItems}
              featured={true}
            />
            <ContentRow
              title="Newly Released"
              items={newlyReleasedItems}
              featured={false}
            />
            {/* <CreatorSection /> */}
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
}
